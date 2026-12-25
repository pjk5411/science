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
  if (!S[top]) return { hint: '필요한 조건을 정확하게 확인했어요.' };
  return { light: { weak: '빛을 받았는지 확인하기', hint: '어느 부분에 빛이 닿았는지 먼저 봐요.' }, co2: { weak: '재료 확인하기', hint: '이산화 탄소가 있어야 양분을 만들어요.' }, green: { weak: '만드는 곳 확인하기', hint: '엽록체가 있는 초록 부분에서 만들어요.' } }[top];
};

/* ---------- 식물과 에너지 2차시 · 스마트팜 조절실 (손맛 조준: 꾹 눌러 값을 올리고 알맞은 때에 뗀다) ----------
   핵심 관계: 빛·이산화 탄소는 어느 정도 이상이면 더 늘지 않음(그만 올려야 아낌), 온도는 너무 높으면 급격히 감소.
   판마다 작물의 꺾이는 값이 달라 숫자를 외울 수 없음. 그래프는 손을 뗀 뒤에만 보임. 60초, 연습 2판 */
const FARM_STAT = { light: 0, co2: 0, temp: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="farm"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="farm"] .ghud,.gm[data-game="farm"] .ghud *{font-size:30px!important}.gm[data-game="farm"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="farm"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="farm"] .gnote{font-size:24px}.gm[data-game="farm"] .gside .small{font-size:23px}' +
    '.gm[data-game="farm"] .gb{min-height:68px;font-size:26px}.gm[data-game="farm"].playing .ghow{display:none}' +
    '#sc-game[data-game="farm"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="farm"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FARM = { gate: true, id: 'farm', title: '스마트팜 조절실', link: '2차시 광합성에 영향을 주는 조건',
  how: '① 단추를 꾹 누르면 값이 올라가요. ② 산소 계기를 살펴요. ③ 빛·이산화 탄소는 더 늘지 않기 시작할 때, 온도는 가장 많을 때 손을 떼요. 낭비 없이 맞히면 3점이에요. 첫 두 판은 연습이에요.',
  note: '판마다 작물이 달라 알맞은 값도 달라요. 기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 빛을 끝까지 올려 전기를 낭비했어요. 계기가 멈추면 바로 손을 뗄게요. 온도는 계기가 줄기 전에 멈춰야 해요.',
  NAME: { light: '빛의 세기', co2: '이산화 탄소 농도', temp: '온도' },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  B: { x: 672, y: 420, w: 388, h: 150 },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.PL1; if (P) for (let i = 0; i < 5; i++) { P.leaf(cx, 80 + i * 16, 590, 140, 96, -2.1 + i * .3, { shadow: true }); P.leaf(cx, 960 + i * 16, 590, 140, 96, -2.1 + i * .3, { shadow: true }); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('스마트팜 조절실', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !FARM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in FARM_STAT) FARM_STAT[k] = 0; }
    this.score = 0; this.best = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단추를 꾹 눌러요.' : '단추를 꾹 눌러 올리고 알맞은 때에 떼요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.25, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else {
        if (this.hold) { this.x = Math.min(1, this.x + dt * this.speed); if (this.x >= 1) this.release(); }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '3점 ' + this.best + '번'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (FARM._pracDone) return; FARM._pracDone = true; this.done = true; this.hold = false; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.x = 0; this.hold = false;
    let kind;
    if (this.prac) kind = this.round === 1 ? 'light' : 'temp';
    else { if (!this.bag.length) { this.bag = ['light', 'co2', 'temp']; for (let i = 2; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } } kind = this.bag.pop(); }
    this.kind = kind;
    this.peak = kind === 'temp' ? .44 + Math.random() * .3 : .36 + Math.random() * .4;   // 온도: 22~34 ℃
    this.speed = kind === 'temp' ? .15 : .2;
  },
  /* 0~1 조절값 → 산소 발생 (0~1) */
  f(x) { const k = this.peak; if (this.kind !== 'temp') return Math.min(1, x / k); return x <= k ? .15 + .85 * Math.pow(x / k, 1.2) : Math.max(0, 1 - Math.pow((x - k) / .22, 1.4)); },
  deg(x) { return Math.round(5 + 40 * x); },
  release() {
    if (!this.hold) return; this.hold = false; if (this.x < .04) { this.x = 0; return; }
    const d = this.x - this.peak; let s, why;
    if (this.kind === 'temp') {
      const a = Math.abs(d * 40); s = a <= 2.5 ? 3 : a <= 5 ? 2 : a <= 8 ? 1 : 0;
      why = s === 3 ? '가장 활발한 온도에 맞췄어요.' : d > 0 ? '너무 뜨거우면 광합성량이 급격히 줄어요.' : '아직 낮아서 더 늘 수 있었어요.';
    } else {
      s = d >= -.04 && d <= .12 ? 3 : d >= -.1 && d <= .22 ? 2 : d > .22 ? 1 : 0;
      why = s === 3 ? '더 늘지 않기 시작할 때 멈췄어요.' : d > 0 ? '더 올려도 늘지 않아 낭비예요.' : '아직 더 늘 수 있었어요.';
    }
    if (!this.prac) { this.score += s; if (s === 3) this.best++; if (s < 3) FARM_STAT[this.kind]++; }
    this.res = { s, why }; this.pause = 3.2; msg((s ? '+' + s + '점 ' : '0점 ') + why, s >= 2 ? 'ok' : 'no');
  },
  down(e) { if (this.done || this.res) return; const p = this.p(e), b = this.B; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) this.hold = true; },
  up() { if (!this.done && !this.res) this.release(); },
  farm(t) {
    const P = window.PL1, x = this.x, kind = this.kind;
    this.box({ x: 40, y: 150, w: 470, h: 420 }, '#142338', '#6b7f9c');
    cx.save(); cx.beginPath(); cx.roundRect(40, 150, 470, 420, 14); cx.clip();
    const lamp = kind === 'light' ? .1 + .9 * x : .6;
    const g = cx.createLinearGradient(0, 200, 0, 540); g.addColorStop(0, 'rgba(255,238,150,' + (lamp * .6) + ')'); g.addColorStop(1, 'rgba(255,238,150,0)'); cx.fillStyle = g; cx.fillRect(60, 190, 430, 350);
    cx.fillStyle = '#cdd6e2'; cx.fillRect(90, 172, 370, 20); cx.fillStyle = '#fff6b0'; for (let i = 0; i < 10; i++) { cx.beginPath(); cx.arc(112 + i * 36, 193, 9, 0, Math.PI); cx.fill(); }
    const hot = kind === 'temp' && x > this.peak + .12, col = hot ? { a: '#c4a766', b: '#96753a', c: '#6d5022', v: 'rgba(235,210,160,.5)' } : undefined;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) P.leaf(cx, 140 + i * 135, 520, 100, 68, -Math.PI / 2 + (j - 2.5) * .42, { shadow: true, col });
    cx.fillStyle = '#8c98a8'; cx.fillRect(70, 518, 410, 34);
    if (kind === 'co2') { const n = Math.round(x * 30); for (let i = 0; i < n; i++) { const px = 85 + (i * 97) % 380 + Math.sin(t + i) * 6, py = 240 + (i * 53) % 190 + Math.cos(t * 1.2 + i) * 5; [[-10, '#e5675a'], [10, '#e5675a'], [0, '#a9b2c0']].forEach((a) => { cx.fillStyle = a[1]; cx.beginPath(); cx.arc(px + a[0], py, 7, 0, 7); cx.fill(); }); } }
    cx.restore();
    /* 산소 계기 */
    this.box({ x: 530, y: 150, w: 120, h: 420 }, '#10202e', '#6b7f9c');
    this.fit('산소', 590, 186, 108, 28, '#8effb4', 900); this.fit('발생', 590, 216, 108, 28, '#8effb4', 900);
    const v = x > 0 ? this.f(x) : 0; cx.fillStyle = '#27364d'; cx.fillRect(566, 232, 48, 320); cx.fillStyle = '#8effb4'; cx.fillRect(566, 552 - 320 * v, 48, 320 * v);
    cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 2; for (let i = 1; i < 8; i++) { cx.beginPath(); cx.moveTo(566, 552 - i * 40); cx.lineTo(614, 552 - i * 40); cx.stroke(); }
  },
  graph() {
    const g = { x: 696, y: 190, w: 340, h: 160 };
    this.box({ x: 672, y: 150, w: 388, h: 250 }, '#10202e', '#6b7f9c');
    if (!this.res) { this.fit('지금 ' + this.NAME[this.kind], 866, 214, 360, 32, '#cfe0ff', 800); this.fit(this.kind === 'temp' ? this.deg(this.x) + ' ℃' : '눈금 ' + Math.round(this.x * 100), 866, 296, 360, 72, '#ffd60a', 900); this.fit('손을 떼면 그래프가 나와요', 866, 370, 360, 24, 'rgba(255,255,255,.6)', 700); return; }
    this.fit('이 작물의 그래프', 866, 182, 360, 26, '#cfe0ff', 800);
    const X = (u) => g.x + u * g.w, Y = (v) => g.y + g.h - v * g.h * .92;
    cx.strokeStyle = '#cfe0ff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(g.x, g.y); cx.lineTo(g.x, g.y + g.h); cx.lineTo(g.x + g.w, g.y + g.h); cx.stroke();
    cx.strokeStyle = '#8effb4'; cx.lineWidth = 6; cx.beginPath(); for (let i = 0; i <= 80; i++) cx[i ? 'lineTo' : 'moveTo'](X(i / 80), Y(this.f(i / 80))); cx.stroke();
    cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(X(this.x), g.y + g.h); cx.lineTo(X(this.x), Y(this.f(this.x))); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(X(this.x), Y(this.f(this.x)), 11, 0, 7); cx.fill();
    this.fit('내가 멈춘 곳 ●  ·  ' + this.NAME[this.kind] + ' →', 866, 384, 360, 24, '#ffd60a', 800);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '작물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.kind || !window.PL1) { cx.restore(); return; }
    this.box({ x: 40, y: 62, w: 1020, h: 74 }, '#22344c', '#ffd60a');
    this.fit(this.kind === 'temp' ? '온도 조절: 광합성이 가장 활발할 때 손을 떼요' : this.NAME[this.kind] + ' 조절: 낭비 없이, 더 늘지 않기 시작할 때 떼요', 550, 111, 990, 36, '#ffd60a', 900);
    this.farm(performance.now() / 1000); this.graph();
    const b = this.B; this.box(b, this.res ? '#2c2c2e' : this.hold ? '#ffd60a' : '#0a84ff', this.res ? '#8e8e93' : '#fff');
    this.fit(this.res ? (this.res.s ? '+' + this.res.s + '점' : '0점') : this.hold ? '올리는 중… 떼면 멈춤' : '꾹 눌러 올려요', b.x + b.w / 2, b.y + 92, b.w - 30, 42, this.hold ? '#000' : '#fff', 900);
    this.fit('산소 계기를 보며 알맞은 때를 찾아요', 550, 604, 760, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.farm = function () {
  const S = FARM_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '세 조건의 관계를 정확히 썼어요.' };
  return { light: { weak: '빛의 세기 맞추기', hint: '어느 정도 이상이면 더 늘지 않아요. 계기가 멈추면 떼요.' }, co2: { weak: '이산화 탄소 맞추기', hint: '농도도 어느 정도 이상이면 더 늘지 않아요.' }, temp: { weak: '온도 맞추기', hint: '너무 높으면 급격히 줄어요. 줄기 시작하면 늦어요.' } }[top];
};

/* ---------- 식물과 에너지 3차시 · 헛소문 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 드나드는 기체 · ● 호흡하는 곳과 때 · ■ 양분과 에너지, 마지막 한 방 ★ 옳은 말 가려내기. 60초, 처음 세 문제는 연습.
   화면의 보기는 옳은 것 하나와 흔한 헛소문 두 개. 답하기 전에는 정답 표시가 없다. */
const RU_STAT = { gas: [0, 0], where: [0, 0], energy: [0, 0], fin: [0, 0] };
const RU_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const RU_KIND = ['gas', 'where', 'energy'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const RU_BANK = {
  gas: [
    ['어두운 상자 속 시금칫잎, 산소의 양은?', '줄어들어요', '늘어나요', '그대로예요', '호흡에 산소를 써요.'],
    ['어두운 상자 속 시금칫잎, 이산화 탄소의 양은?', '늘어나요', '줄어들어요', '그대로예요', '호흡하면 이산화 탄소가 나와요.'],
    ['삶은 콩만 든 용기, 산소의 양은?', '그대로예요', '빠르게 줄어요', '늘어나요', '삶은 콩의 세포는 살아 있지 않아요.'],
    ['싹 트는 콩이 든 봉지의 공기를 석회수에 넣으면?', '뿌옇게 흐려져요', '그대로 맑아요', '파랗게 변해요', '이산화 탄소가 많이 들어 있어요.'],
    ['식물이 호흡할 때 받아들여 쓰는 기체는?', '산소', '이산화 탄소', '수소', '산소로 양분을 분해해요.'],
    ['식물이 호흡할 때 내보내는 기체는?', '이산화 탄소', '산소', '수소', '양분이 분해되어 나와요.']],
  where: [
    ['식물의 호흡이 일어나는 곳은?', '살아 있는 모든 세포', '잎의 세포만', '엽록체가 있는 세포만', '모든 살아 있는 세포에 에너지가 필요해요.'],
    ['식물이 호흡하는 때는?', '낮에도 밤에도', '밤에만', '광합성을 안 할 때만', '살아 있는 동안 늘 호흡해요.'],
    ['다음 가운데 호흡하는 것은?', '흙 속의 뿌리', '삶은 감자', '플라스틱 모형 잎', '살아 있는 뿌리 세포는 호흡해요.'],
    ['다음 가운데 호흡하는 것은?', '피어 있는 꽃', '삶은 콩', '마른 나무 의자', '살아 있는 꽃의 세포는 호흡해요.'],
    ['햇빛 밝은 낮의 잎은?', '광합성도 호흡도 해요', '광합성만 해요', '호흡만 해요', '낮에도 호흡은 멈추지 않아요.'],
    ['겨울에 잎이 다 진 나무는?', '살아 있어 호흡해요', '호흡을 완전히 멈춰요', '광합성만 해요', '줄기와 뿌리의 살아 있는 세포가 호흡해요.']],
  energy: [
    ['호흡에서 분해되는 것은?', '포도당 같은 양분', '빛', '산소 입자만', '양분을 분해해 에너지를 얻어요.'],
    ['식물이 호흡을 하는 까닭은?', '에너지를 얻으려고', '양분을 만들려고', '빛을 저장하려고', '얻은 에너지로 생명활동을 해요.'],
    ['싹 트는 콩의 보온병이 따뜻해진 까닭은?', '호흡에서 열이 나와서', '보온병이 열을 만들어서', '광합성을 해서', '얻은 에너지의 일부가 열로 나가요.'],
    ['호흡이 주로 일어나는 세포 속 장소는?', '마이토콘드리아', '엽록체', '세포벽', '마이토콘드리아에서 주로 일어나요.'],
    ['호흡으로 얻은 에너지를 쓰는 일은?', '싹 틔우고 자라기', '빛을 만들기', '산소를 저장하기', '자라는 데 에너지가 들어요.'],
    ['식물이 호흡에 쓰는 양분은 어디에서 올까?', '광합성으로 만든 것', '흙에서 빨아들인 것', '공기에서 바로 온 것', '식물은 광합성으로 양분을 만들어요.']],
  fin: [
    ['옳은 말은?', '뿌리도 낮과 밤 호흡해요', '뿌리는 호흡하지 않아요', '식물은 밤에만 호흡해요', '살아 있는 세포는 늘 호흡해요.'],
    ['옳은 말은?', '낮에도 잎은 호흡해요', '낮에는 호흡을 쉬어요', '호흡하면 양분이 생겨요', '낮에는 광합성이 더 활발할 뿐이에요.'],
    ['옳은 말은?', '호흡은 양분을 분해해요', '호흡은 빛이 필요해요', '잎에서만 호흡해요', '호흡은 빛이 없어도 일어나요.'],
    ['옳은 말은?', '호흡에 산소를 써요', '호흡하면 산소가 나와요', '삶은 콩도 호흡해요', '산소를 쓰고 이산화 탄소를 내보내요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="rumor"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="rumor"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const RUMOR = { gate: true, id: 'rumor', n: 3, title: '헛소문 대왕 물리치기', link: '3차시 식물의 호흡',
  how: '반 전체가 식물의 숨에 대해 헛소문을 퍼뜨리는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 낮에는 호흡을 안 한다고 골랐어요. 뿌리와 꽃까지 살아 있는 세포는 늘 호흡한다는 걸 먼저 떠올릴게요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !RUMOR._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !RUMOR._hooked) { RUMOR._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== RUMOR._lastHp) { RUMOR._lastHp = h; RUMOR._fresh = true; } }); }
    RUMOR._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (RUMOR._fresh) { RUMOR._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 헛소문 대왕을 물리쳤어요!' : '헛소문 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (RUMOR._pracDone) return; RUMOR._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : RU_KIND[(this.team + this.qn) % 3], bank = RU_BANK[kind];
    const n = Math.floor(this.qn / 3); let i = (this.seed + this.round * 7 + this.team * 2 + n + this.qn * (kind === 'fin' ? 1 : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i], opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 3; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = RU_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('헛소문 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#ffc58a'); g.addColorStop(1, '#a8451f'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; RU_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '헛소문 대왕을 물리쳤어요!' : '헛소문 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; RU_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { RU_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < 3; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; RU_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + 59, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rumor = function () {
  const nm = { gas: '드나드는 기체', where: '호흡하는 곳과 때', energy: '양분과 에너지', fin: '옳은 말 고르기' },
    tip = { gas: '산소를 쓰고 이산화 탄소를 내보내요.', where: '살아 있는 모든 세포에서 낮에도 밤에도 일어나요.', energy: '양분을 분해해 에너지를 얻고, 일부는 열이 돼요.', fin: '언제, 어디서, 무엇이 드나드는지 하나씩 확인해요.' };
  let worst = null, wr = 0; Object.keys(RU_STAT).forEach((k) => { const s = RU_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '헛소문에 속지 않았어요.' };
};

/* ---------- 식물과 에너지 4차시 · 밀폐 상자 탐정 (사건 추리: 가려진 상자 속 일을 단서로 알아냄. 적게 열수록 높은 점수) ----------
   핵심 관계: 겉으로 드나든 기체만으로는 속을 다 알 수 없는 때가 있다(변화 없음 = 같은 양으로 함께 일어남 또는 둘 다 안 함,
   산소 감소 = 광합성이 더 적음 또는 호흡만). 단서 3가지: 산소 센서 · 빛 · 잎. 틀리면 −1. 60초, 연습 2상자 */
const SE_STAT = { out: 0, same: 0, less: 0, dark: 0, none: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="sealed"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="sealed"] .ghud,.gm[data-game="sealed"] .ghud *{font-size:30px!important}.gm[data-game="sealed"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="sealed"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="sealed"] .gnote{font-size:24px}.gm[data-game="sealed"] .gside .small{font-size:23px}' +
    '.gm[data-game="sealed"] .gb{min-height:68px;font-size:26px}.gm[data-game="sealed"].playing .ghow{display:none}' +
    '#sc-game[data-game="sealed"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="sealed"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SEALED = { gate: true, id: 'sealed', title: '밀폐 상자 탐정', link: '4차시 광합성과 호흡의 관계',
  how: '① 단서 카드를 눌러 열어요. ② 상자 속에서 일어나는 일을 골라요. 단서 1개로 맞히면 3점, 2개면 2점, 3개면 1점. 연 단서로 정할 수 없는데 맞히면 1점, 틀리면 −1점이에요. 첫 두 상자는 연습이에요.',
  note: '상자는 막혀 있고 안에는 잎이 들어 있어요. 빛은 상자마다 달라요. 기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 산소가 그대로라서 바로 골랐는데 삶은 잎이었어요. 다음에는 잎이 살아 있는지도 열어 볼게요.',
  CHOICE: ['광합성이 호흡보다 많아요', '광합성과 호흡의 양이 같아요', '광합성이 호흡보다 적어요', '호흡만 해요', '광합성도 호흡도 안 해요'],
  KEY: ['out', 'same', 'less', 'dark', 'none'],
  /* o: 산소 센서(1 늘어남, 0 그대로, -1 줄어듦), l: 빛(2 밝음, 1 약함, 0 없음), a: 살아 있는 잎, c: 정답 */
  CASE: [{ o: 1, l: 2, a: 1, c: 0 }, { o: 0, l: 1, a: 1, c: 1 }, { o: -1, l: 1, a: 1, c: 2 }, { o: -1, l: 0, a: 1, c: 3 }, { o: 0, l: 2, a: 0, c: 4 }, { o: 0, l: 1, a: 0, c: 4 }, { o: 0, l: 0, a: 0, c: 4 }],
  CLUE: [['o', '산소 센서'], ['l', '빛'], ['a', '잎']],
  val(k, v) { return k === 'o' ? (v > 0 ? '산소가 늘었어요' : v < 0 ? '산소가 줄었어요' : '산소가 그대로예요') : k === 'l' ? ['빛이 없어요', '빛이 약해요', '빛이 밝아요'][v] : v ? '살아 있는 잎' : '삶은 잎'; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  clue(i) { return { x: 40, y: 290 + i * 104, w: 420, h: 90 }; },
  opt(i) { return { x: 490, y: 142 + i * 92, w: 570, h: 80 }; },
  mystery(x, y, s) { this.box({ x: x - 110 * s, y: y - 70 * s, w: 220 * s, h: 140 * s }, '#2b3342', '#cfe0ff', 3); this.box({ x: x - 122 * s, y: y - 90 * s, w: 244 * s, h: 26 * s }, '#4a5670', '#cfe0ff', 2); this.fit('?', x, y + 26 * s, 100 * s, 72 * s, '#ffd60a', 900); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.mystery(100, 530, .7); this.mystery(1000, 530, .7);
    this.box({ x: 210, y: 160, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('밀폐 상자 탐정', 550, 268, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 348, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SEALED._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in SE_STAT) SE_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.case = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 눌러 열어요.' : '단서를 열고 상자 속 일을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 상자 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SEALED._pracDone) return; SEALED._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = {};
    /* 다섯 가지 답이 한 번씩 섞여 나옴. 연습은 산소가 늘어난 상자 → 그대로인 상자 */
    let c;
    if (this.prac) c = this.round === 1 ? 0 : 1;
    else { if (!this.bag.length) { this.bag = [0, 1, 2, 3, 4]; for (let i = 4; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } } c = this.bag.pop(); }
    const list = this.CASE.filter((s) => s.c === c); let pick = list[Math.floor(Math.random() * list.length)];
    this.case = pick;
  },
  /* 연 단서와 맞는 상자들의 답이 하나뿐인가 */
  sure() { const keys = Object.keys(this.open); return new Set(this.CASE.filter((s) => keys.every((k) => s[k] === this.case[k])).map((s) => s.c)).size === 1; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.clue(i))) { this.open[this.CLUE[i][0]] = 1; msg(''); return; }
    for (let i = 0; i < 5; i++) if (inb(this.opt(i))) { this.pick(i); return; }
  },
  pick(i) {
    const n = Object.keys(this.open).length, c = this.case.c;
    if (!n) { msg('단서를 하나는 열어요.', 'no'); return; }
    const good = i === c, sure = this.sure(), s = good ? (sure ? 4 - n : 1) : -1;
    const why = ['광합성에서 생긴 산소가 남아 늘었어요.', '살아 있는 잎이라 두 일이 다 일어나고, 양이 같아 변화가 없어요.', '빛이 약해 광합성이 호흡보다 적어요.', '빛이 없어 호흡만 해요.', '삶은 잎은 광합성도 호흡도 하지 않아요.'][c];
    if (!this.prac) { this.score += s; if (good) this.hit++; else SE_STAT[this.KEY[c]]++; }
    this.res = { i, good, s }; this.pause = good ? 2.6 : 3.4; this.open = { o: 1, l: 1, a: 1 };
    msg((good ? '+' + s + '점 ' + (sure ? '' : '(운이 따랐어요) ') : '−1점 ') + why, good ? 'ok' : 'no');
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '상자 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.case) { cx.restore(); return; }
    this.fit('이 상자 속에서는 무슨 일이?', 550, 108, 1000, 38, '#ffd60a', 900);
    this.mystery(250, 208, .82);
    this.CLUE.forEach((c, i) => {
      const b = this.clue(i), on = this.open[c[0]];
      this.box(b, on ? '#22344c' : '#0a63c9', on ? '#ffd60a' : '#cfe0ff');
      if (on) { this.fit(c[1], b.x + b.w / 2, b.y + 32, b.w - 30, 24, '#cfe0ff', 700); this.fit(this.val(c[0], this.case[c[0]]), b.x + b.w / 2, b.y + 73, b.w - 30, 36, '#fff', 900); }
      else this.fit('🔍 ' + c[1] + ' 열기', b.x + b.w / 2, b.y + 58, b.w - 30, 34, '#fff', 900);
    });
    this.CHOICE.forEach((t, i) => {
      const b = this.opt(i), r = this.res, ans = r && i === this.case.c, mine = r && i === r.i;
      this.box(b, ans ? '#1f6a3a' : mine ? '#7a2a24' : '#2c2c2e', ans ? '#30d158' : mine ? '#ff6b6b' : '#8e8e93');
      this.fit(t + (ans ? ' ✓' : mine ? ' ✗' : ''), b.x + b.w / 2, b.y + 52, b.w - 30, 36, '#fff', 800);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.sealed = function () {
  const S = SE_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '겉으로 보이는 변화와 속의 일을 잘 나눠 봤어요.' };
  return { out: { weak: '산소가 늘어난 상자', hint: '산소가 남는 것은 광합성이 더 많다는 뜻이에요.' }, same: { weak: '변화가 없는 상자', hint: '살아 있는 잎이면 두 일이 같은 양으로 일어날 수 있어요.' }, less: { weak: '약한 빛의 상자', hint: '빛이 있어도 광합성이 호흡보다 적을 수 있어요.' }, dark: { weak: '빛 없는 상자', hint: '빛이 없으면 호흡만 해요.' }, none: { weak: '삶은 잎 상자', hint: '삶은 잎은 살아 있지 않아 두 일 모두 하지 않아요.' } }[top];
};

/* ---------- 식물과 에너지 5차시 · 굶주림 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 옮기기 · ● 쓰기 · ■ 저장, 마지막 한 방 ★ 단원 전체. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. */
const HU_STAT = { move: [0, 0], use: [0, 0], store: [0, 0], fin: [0, 0] };
const HU_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const HU_KIND = ['move', 'use', 'store'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const HU_BANK = {
  move: [
    ['낮에 많은 식물의 잎에 잠시 저장되는 것은?', '녹말', '지방', '산소', '포도당이 녹말로 바뀌어 잠시 저장돼요.'],
    ['주로 밤에 옮겨 갈 때의 모습은?', '설탕', '녹말', '이산화 탄소', '물에 잘 녹는 설탕으로 바뀌어요.'],
    ['잎에서 만든 양분이 지나가는 통로는?', '체관', '물관', '기공', '양분은 체관을 따라 옮겨 가요.'],
    ['녹말을 그대로 옮기기 어려운 까닭은?', '물에 잘 녹지 않아서', '색이 없어서', '기체라서', '녹말은 물에 잘 녹지 않아요.'],
    ['아이오딘 반응이 가장 진한 잎은?', '맑은 날 저녁의 잎', '이른 아침의 잎', '이틀 동안 어둠에 둔 잎', '낮 동안 만든 녹말이 쌓여 있어요.'],
    ['잎에서 옮겨 간 양분이 닿는 곳은?', '뿌리·열매 등 여러 곳', '잎에만', '흙 속에만', '위아래 여러 기관으로 가요.']],
  use: [
    ['호흡으로 양분을 분해해 얻는 것은?', '생명활동에 쓸 에너지', '빛', '무기 양분', '양분을 분해해 에너지를 얻어요.'],
    ['싹이 자란 양파가 쭈글해진 까닭은?', '저장한 양분을 써서', '광합성을 많이 해서', '햇빛에 녹아서', '저장한 양분을 에너지와 재료로 썼어요.'],
    ['땅속의 씨가 싹틀 때 쓰는 양분은?', '씨에 저장한 양분', '흙 속의 햇빛', '공기 속의 녹말', '씨에 저장해 둔 양분을 써요.'],
    ['양분이 몸을 만드는 데 쓰인 예는?', '새잎과 줄기가 자란다', '아침에 해가 뜬다', '빗물이 흙에 스민다', '양분은 몸을 이루는 성분이 돼요.'],
    ['뿌리 세포가 호흡에 쓰는 양분은?', '잎에서 옮겨 온 것', '흙에서 빨아들인 포도당', '뿌리가 광합성한 것', '잎에서 만들어 체관으로 와요.']],
  store: [
    ['뿌리에 녹말을 주로 저장하는 것은?', '고구마', '감자', '양파', '고구마는 뿌리, 감자는 줄기예요.'],
    ['줄기에 녹말을 주로 저장하는 것은?', '감자', '고구마', '땅콩', '감자는 줄기에 저장해요.'],
    ['씨에 지방을 주로 저장하는 것은?', '땅콩', '사탕수수', '감자', '땅콩과 깨는 지방을 저장해요.'],
    ['줄기에 설탕을 저장하는 것은?', '사탕수수', '콩', '포도', '사탕수수 줄기에서 설탕을 얻어요.'],
    ['씨에 단백질을 많이 저장하는 것은?', '콩', '양파', '포도', '콩은 단백질이 많아요.'],
    ['비늘잎에 양분을 저장하는 것은?', '양파', '감자', '깨', '양파의 겹겹은 잎이에요.']],
  fin: [
    ['옳은 말은?', '남은 양분은 저장해요', '저장만 하고 쓰지 않아요', '양분은 모두 흙에서 와요', '만들고, 쓰고, 남으면 저장해요.'],
    ['옳은 말은?', '낮에도 잎은 호흡해요', '낮에는 호흡을 쉬어요', '밤에도 광합성만 해요', '호흡은 늘 일어나요.'],
    ['옳은 말은?', '광합성에 빛이 필요해요', '광합성에 산소를 써요', '광합성은 뿌리에서만 해요', '빛에너지를 흡수해 양분을 만들어요.'],
    ['옳은 말은?', '양분은 체관으로 가요', '양분은 물관으로만 가요', '양분은 잎에만 있어요', '체관은 양분이 지나가는 통로예요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="hunger"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hunger"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const HUNGER = { gate: true, id: 'hunger', n: 5, title: '굶주림 대왕 물리치기', link: '5차시 양분의 저장과 이용',
  how: '반 전체가 식물의 양분 창고를 노리는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 감자를 뿌리라고 골랐어요. 눈이 있는 감자는 줄기, 고구마는 뿌리라고 나눠 기억할게요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !HUNGER._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !HUNGER._hooked) { HUNGER._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== HUNGER._lastHp) { HUNGER._lastHp = h; HUNGER._fresh = true; } }); }
    HUNGER._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (HUNGER._fresh) { HUNGER._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 굶주림 대왕을 물리쳤어요!' : '굶주림 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (HUNGER._pracDone) return; HUNGER._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : HU_KIND[(this.team + this.qn) % 3], bank = HU_BANK[kind];
    const n = Math.floor(this.qn / 3); let i = (this.seed + this.round * 7 + this.team * 2 + n + this.qn * (kind === 'fin' ? 1 : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i], opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 3; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = HU_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('굶주림 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#c9b6ff'); g.addColorStop(1, '#4a3a8f'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; HU_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '굶주림 대왕을 물리쳤어요!' : '굶주림 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; HU_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { HU_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < 3; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; HU_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + 59, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hunger = function () {
  const nm = { move: '양분 옮기기', use: '양분 쓰기', store: '양분 저장', fin: '단원 전체' },
    tip = { move: '낮의 녹말이 설탕으로 바뀌어 체관으로 가요.', use: '호흡의 에너지원이 되고, 몸을 만들어요.', store: '뿌리·줄기·잎·열매·씨와 저장 물질을 함께 떠올려요.', fin: '만들기, 호흡, 옮기기를 차례로 생각해요.' };
  let worst = null, wr = 0; Object.keys(HU_STAT).forEach((k) => { const s = HU_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '양분 창고를 잘 지켰어요.' };
};

const GAMES = { iodine: IODINE, farm: FARM, rumor: RUMOR, sealed: SEALED, hunger: HUNGER }; let G = GAMES[root.dataset.game]; if (!G) return;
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
