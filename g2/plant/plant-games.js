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
/* ---------- 식물과 에너지 1차시 · 아이오딘 예보관 (확신 1·2·3을 걸고 실험 결과를 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 빛 · 이산화 탄소 · 초록색 부분(엽록체)이 모두 있을 때 양분이 만들어진다. 잎은 모두 실험 전에 녹말을 없앤 것. 60초, 연습 2장면.
   그림은 pl1-core.js(PL1). 결과 색은 답한 뒤에만 보임 */
const IO_STAT = { light: 0, co2: 0, green: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="iodine"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="iodine"] .ghud,.gm[data-game="iodine"] .ghud *{font-size:30px!important}.gm[data-game="iodine"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="iodine"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="iodine"] .gnote{font-size:24px}.gm[data-game="iodine"] .gside .small{font-size:23px}' +
    '.gm[data-game="iodine"] .gb{min-height:68px;font-size:26px}.gm[data-game="iodine"].playing .ghow{display:none}' +
    '#sc-game[data-game="iodine"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="iodine"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const IODINE = { gate: true, id: 'iodine', title: '아이오딘 예보관', link: '1차시 식물이 양분을 만드는 일',
  how: '① 실험 장치를 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 결과를 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 장면은 연습이에요.',
  note: '잎은 모두 실험 전에 어두운 곳에 두어 녹말을 없앴어요. 기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 무늬가 있는 잎의 흰 부분을 헷갈렸어요. 다음에는 빛과 이산화 탄소뿐 아니라 초록색 부분인지도 볼게요.',
  /* t: 장치, q: 묻는 말, a: 0 = 첫 번째 보기, k: 따져야 할 조건 */
  POOL: [
    { t: 'sun', q: '햇빛에 둔 검정말잎', a: 0, k: 'light', why: '빛을 받아 녹말이 생겼어요.' },
    { t: 'foil', q: '포일로 감싸 햇빛에 둔 검정말잎', a: 1, k: 'light', why: '빛이 닿지 않아 녹말이 생기지 않았어요.' },
    { t: 'band', p: 0, q: '햇빛에 둔 잎의 A 부분 (포일을 떼고 확인)', a: 1, k: 'light', why: 'A는 포일에 가려 빛을 받지 못했어요.' },
    { t: 'band', p: 1, q: '햇빛에 둔 잎의 B 부분 (포일을 떼고 확인)', a: 0, k: 'light', why: 'B는 가리지 않아 빛을 받았어요.' },
    { t: 'closet', q: '어두운 상자에 둔 검정말잎', a: 1, k: 'light', why: '빛에너지가 없었어요.' },
    { t: 'led', q: '어두운 상자 안에서 LED 빛을 비춘 검정말잎', a: 0, k: 'light', why: '햇빛이 아니어도 빛에너지가 있으면 만들어요.' },
    { t: 'vari', p: 0, q: '햇빛에 둔 무늬 잎의 흰 부분', a: 1, k: 'green', why: '흰 부분의 세포에는 엽록체가 거의 없어요.' },
    { t: 'vari', p: 1, q: '햇빛에 둔 무늬 잎의 초록 부분', a: 0, k: 'green', why: '초록 부분에는 엽록체가 있어요.' },
    { t: 'noco2', q: '이산화 탄소를 없앤 물에 넣고 막아 햇빛에 둔 검정말잎', a: 1, k: 'co2', why: '재료인 이산화 탄소가 없었어요.' },
    { t: 'box', on: 1, leaf: 1, q: '밀폐 용기 속 시금칫잎에 LED를 켜면?', a: 0, k: 'co2', why: '잎이 이산화 탄소를 재료로 썼어요.' },
    { t: 'box', on: 0, leaf: 1, q: '밀폐 용기 속 시금칫잎, LED를 끄면?', a: 1, k: 'light', why: '빛이 없으면 광합성을 하지 않아요.' },
    { t: 'box', on: 1, leaf: 0, q: '잎이 없는 밀폐 용기에 LED를 켜면?', a: 1, k: 'green', why: '빛만으로는 줄지 않아요. 잎이 써야 줄어요.' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 600, y: 180 + i * 122, w: 460, h: 100 }; },
  bet(i) { return { x: 330 + i * 190, y: 508, w: 170, h: 66 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.PL1; if (P) { P.leaf(cx, 40, 590, 320, 220, -1.05, { shadow: true }); P.sprig(cx, 990, 590, 330, 0, {}); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('아이오딘 예보관', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !IODINE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in IO_STAT) IO_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 결과를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (IODINE._pracDone) return; IODINE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 10]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  opts() { return this.Q.t === 'box' ? ['이산화 탄소가 줄어든다', '줄어들지 않는다'] : ['청람색으로 변한다', '청람색이 되지 않는다']; },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else IO_STAT[Q.k]++; }
    this.res = { ok, i }; this.pause = ok ? 2.4 : 4.2;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 2; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene(t) {
    const P = window.PL1, Q = this.Q, r = this.res, dark = Q.t === 'closet' || Q.t === 'led' || (Q.t === 'box' && !Q.on);
    cx.save(); cx.beginPath(); cx.roundRect(40, 160, 530, 320, 18); cx.clip();
    cx.fillStyle = Q.t === 'closet' || Q.t === 'led' || Q.t === 'box' ? '#10141b' : '#24507a'; cx.fillRect(40, 160, 530, 320);
    if (!dark && Q.t !== 'box' && Q.t !== 'led') P.sun(cx, 505, 222, 30, t);
    if (Q.t === 'sun' || Q.t === 'foil' || Q.t === 'closet' || Q.t === 'led' || Q.t === 'noco2') {
      if (Q.t === 'led') P.ledLamp(cx, 305, 186, true);
      const x = 305;
      P.tube(cx, x, 232, 96, 226, 'rgba(120,200,255,.22)', () => P.sprig(cx, x, 446, 174, t, {}), .9, true);
      if (Q.t === 'foil') P.foil(cx, x, 230, 108, 234);
      if (Q.t === 'closet') { cx.fillStyle = 'rgba(0,0,0,.55)'; cx.fillRect(40, 160, 530, 320); cx.strokeStyle = '#8a6a48'; cx.lineWidth = 14; cx.strokeRect(150, 204, 310, 300); this.fit('빛이 들지 않는 상자', 305, 188, 400, 24, '#d9c4a4'); }
      if (Q.t === 'noco2') this.fit('이산화 탄소 없음', 140, 330, 180, 24, '#ffd60a', 900);
    } else if (Q.t === 'band' || Q.t === 'vari') {
      P.leaf(cx, 90, 420, 390, 250, -.18, { shadow: true, vari: Q.t === 'vari' });
      cx.save(); cx.translate(90, 420); cx.rotate(-.18); cx.translate(78, 0);
      if (Q.t === 'band') P.foil(cx, 150, -138, 92, 272);
      cx.restore();
      const m = Q.t === 'vari' ? (Q.p ? { x: 372, y: 386, n: '초록 부분' } : { x: 322, y: 283, n: '흰 부분' }) : (Q.p ? { x: 468, y: 340, n: 'B' } : { x: 320, y: 368, n: 'A' });
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(m.x, m.y, 24, 0, 7); cx.stroke();
      this.box({ x: m.x - 62, y: 440, w: 124, h: 36 }, 'rgba(6,10,16,.9)', 0); this.fit(m.n + ' ○', m.x, 467, 116, 27, '#ffd60a', 900);
      cx.beginPath(); cx.moveTo(m.x, m.y + 24); cx.lineTo(m.x, 440); cx.stroke();
    } else {
      if (Q.on) P.ledLamp(cx, 305, 190, true); else P.ledLamp(cx, 305, 190, false);
      cx.fillStyle = 'rgba(160,205,240,.12)'; cx.beginPath(); cx.roundRect(160, 290, 290, 170, 20); cx.fill(); cx.strokeStyle = 'rgba(225,240,255,.8)'; cx.lineWidth = 3; cx.stroke(); cx.fillStyle = 'rgba(130,185,235,.55)'; cx.fillRect(150, 274, 310, 22);
      if (Q.leaf) for (let i = 0; i < 4; i++) P.leaf(cx, 178 + i * 52, 436 - (i % 2) * 28, 98, 72, -.55 + (i % 2) * .25, { shadow: true });
      else this.fit('잎 없음', 305, 390, 200, 30, 'rgba(255,255,255,.7)');
    }
    cx.restore();
    if (r && Q.t !== 'box') {
      const blue = Q.a === 0; cx.fillStyle = 'rgba(8,12,20,.94)'; cx.beginPath(); cx.roundRect(48, 168, 142, 134, 16); cx.fill();
      P.leaf(cx, 64, 252, 108, 70, -.35, { col: blue ? P.BLUE : P.IOD }); this.fit(blue ? '청람색' : '변화 없음', 119, 290, 130, 24, '#fff', 900);
    }
    if (r && Q.t === 'box') { this.box({ x: 370, y: 426, w: 190, h: 46 }, 'rgba(8,12,20,.94)', '#8effb4'); this.fit('CO₂ ' + (Q.a === 0 ? '↓ 줄어요' : '줄지 않아요'), 465, 458, 176, 25, '#8effb4', 900); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !window.PL1) { cx.restore(); return; }
    this.box({ x: 40, y: 66, w: 1020, h: 78 }, '#22344c', '#ffd60a'); this.fit(Q.q, 550, 118, 990, 38, '#ffd60a', 900);
    this.scene(performance.now() / 1000);
    const o = this.opts();
    for (let i = 0; i < 2; i++) { const b = this.opt(i), right = r && i === Q.a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 62, b.w - 30, 34, '#fff', 900); }
    this.fit(Q.t === 'box' ? '용기 속 공기를 재면?' : '색을 뺀 뒤 아이오딘 용액을 떨어뜨리면?', 830, 444, 450, 25, '#cfe0ff', 700);
    this.fit('확신 걸기', 200, 552, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '이제 결과를 골라요' : '먼저 확신을 걸어요', 994, 552, 180, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit('잎은 모두 실험 전에 녹말을 없앴어요', 550, 606, 700, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.iodine = function () {
  const S = IO_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '필요한 조건을 정확하게 따졌어요.' };
  return { light: { weak: '빛을 받았는지 따지기', hint: '어느 부분에 빛이 닿았는지 먼저 봐요.' }, co2: { weak: '재료 따지기', hint: '이산화 탄소가 있어야 양분을 만들어요.' }, green: { weak: '만드는 곳 따지기', hint: '엽록체가 있는 초록 부분에서 만들어요.' } }[top];
};

const GAMES = { iodine: IODINE }; let G = GAMES[root.dataset.game]; if (!G) return;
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
