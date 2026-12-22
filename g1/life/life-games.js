/* 생물의 구성과 다양성 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 생물의 구성과 다양성 1차시 · 현미경 수사대 (사건 추리) ----------
   이름표가 떨어진 표본이 나옴. 단서 4장(① 한 개의 모양 · ② 모여 있는 모습 · ③ 염색한 뒤 · ④ 염색 전에 1분 지켜보기) 중 한 장은 처음부터 열려 있고,
   필요한 것만 더 열어 입안 상피세포 · 양파 표피세포 · 아메바 · 기포 중 정체를 고름.
   맞히면 5 − 더 연 단서 수, 열린 단서로 하나로 좁혀지지 않았는데 맞히면 1점(어림짐작 방지), 틀리면 −1점과 힌트. 정답과 모든 단서는 답한 뒤에만 보임.
   과학 약속: 입안 상피세포·아메바는 모양이 일정하지 않고 핵이 있음. 아메바는 단세포생물로 모양을 바꾸며 움직임. 양파 표피세포는 길쭉하고 빈틈없이 나란함.
   기포는 세포가 아니며 매끈한 동그라미에 테두리가 검고 굵고, 염색해도 핵이 없음. 크기는 화면에 맞게 바꿈.
   60초. 맨 처음 한 판은 연습(기록 없음). */
const CC_STAT = { miss: 0, hit: 0, open: 0, lucky: 0, bub: 0, am: 0 };
const CC_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const CC_NM = ['입안 상피세포', '양파 표피세포', '아메바', '기포'];
/* sh 0 제각각 · 1 길쭉한 네모 · 2 매끈한 동그라미 / ar 0 흩어짐 · 1 빈틈없이 나란히 · 2 하나만 / nu 핵 / mv 움직임 */
const CC_CASES = [{ a: 0, sh: 0, ar: 0, nu: 1, mv: 0 }, { a: 0, sh: 0, ar: 2, nu: 1, mv: 0 }, { a: 1, sh: 1, ar: 1, nu: 1, mv: 0 }, { a: 2, sh: 0, ar: 2, nu: 1, mv: 1 }, { a: 2, sh: 0, ar: 0, nu: 1, mv: 1 }, { a: 3, sh: 2, ar: 0, nu: 0, mv: 0 }, { a: 3, sh: 2, ar: 2, nu: 0, mv: 0 }];
const CC_KEY = ['sh', 'ar', 'nu', 'mv'];
const CC_TX = { sh: ['모양이 일정하지 않아요', '길쭉한 네모 모양이에요', '매끈한 동그라미예요'], ar: ['여러 개가 흩어져 있어요', '빈틈없이 나란히 있어요', '보이는 곳에 하나만 있어요'], nu: ['둥근 핵이 없어요', '둥근 핵이 보여요'], mv: ['모양이 그대로예요', '모양을 바꾸며 움직여요'] };
const CCG = { gate: true, id: 'cellcase', n: 1, title: '현미경 수사대', link: '1차시 세포 관찰',
  how: '이름표가 떨어진 표본이 나와요. 단서 하나는 이미 열려 있어요. 나머지 단서 중 꼭 필요한 것만 눌러 열고, 정체를 골라 [이거예요!]를 눌러요. 더 연 단서가 적을수록 점수가 커요(안 열면 5점, 한 장마다 1점씩 줄어요). 단서가 모자란데 짐작으로 맞히면 1점, 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 크기는 화면에 맞게 바꿔 그렸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 모양이 일정하지 않은 것만 보고 입안 세포라고 했는데 아메바였어요. 다음에는 1분 동안 지켜보기 단서를 열어 움직이는지 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  card(i) { return { x: 14 + (i % 2) * 330, y: 58 + Math.floor(i / 2) * 276, w: 320, h: 266, i }; },
  cand(i) { return { x: 684, y: 100 + i * 92, w: 402, h: 82, i }; },
  okB() { return { x: 684, y: 498, w: 402, h: 102 }; },
  init() {
    this.prac = !CCG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(CC_STAT).forEach((k) => { CC_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = -1; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 단서를 보고 표본의 정체를 골라요.' : '더 연 단서가 적을수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝힌 표본 ' + this.hit + '개' + (this.hit ? ' · 평균 더 연 단서 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (CCG._pracDone) return; CCG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    if (!this.bag.length) this.bag = CC_CASES.concat([CC_CASES[2]]).sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    let f = Math.floor(Math.random() * 4); if (this.prac) { cs = CC_CASES[3]; f = 0; }   /* 연습: 모양만으로는 입안 세포와 아메바를 가를 수 없음 */
    this.last = cs; this.cs = cs; this.first = f; this.open = [0, 1, 2, 3].map((i) => i === f); this.guess = -1; this.res = null; this.st = 0; this.round++; this.seed = 3 + Math.floor(Math.random() * 40);
  },
  left2() { return [...new Set(CC_CASES.filter((q) => CC_KEY.every((k, i) => !this.open[i] || q[k] === this.cs[k])).map((q) => q.a))]; },
  confirm() {
    if (this.res || this.pause > 0) return; if (this.guess < 0) { msg('정체를 하나 골라요.', 'no'); return; }
    const more = this.open.filter(Boolean).length - 1, a = this.cs.a, good = this.guess === a, only = this.left2().length === 1, gain = good ? (only ? 5 - more : 1) : -1;
    this.res = { good, gain }; this.st = 0; const possible = this.left2();
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += more; CC_STAT.hit++; CC_STAT.open += more; if (!only) CC_STAT.lucky++; } else { CC_STAT.miss++; if (a === 3 || this.guess === 3) CC_STAT.bub++; if (a === 2 || this.guess === 2) CC_STAT.am++; } }
    const why = ['입안 상피세포는 모양이 제각각이고 핵이 있으며, 스스로 모양을 바꾸며 움직이지 않아요.', '양파 표피세포는 길쭉하고 빈틈없이 나란히 붙어 있어요.', '아메바는 세포 하나로 된 생물이에요. 모양을 바꾸며 움직여요.', '기포는 세포가 아니에요. 매끈한 동그라미이고 염색해도 핵이 없어요.'][a];
    msg(good ? (only ? '정답! ' : '맞았지만 단서가 모자랐어요. ' + possible.map((i) => CC_NM[i]).join(', ') + ' 중 하나까지만 좁혀졌어요.') + (this.prac ? '' : ' +' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.4 : 4.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return; const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    for (let i = 0; i < 4; i++) { if (hit(this.card(i))) this.open[i] = true; if (hit(this.cand(i))) this.guess = i; }
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  /* 단서 그림: 답을 그대로 보여 주지 않게 그 단서에 해당하는 것만 */
  pic(i, x, y, w, h) {
    const L = window.LF1, c = this.cs, t = this.st, mx = x + w / 2, my = y + h / 2; cx.save(); CC_RR(x, y, w, h, 10); cx.fillStyle = '#eeede2'; cx.fill(); cx.clip();
    const blob = (bx, by, r, s, col) => { L.rpoly(cx, L.cheekPts(s, r).map((q) => [q[0] + bx, q[1] + by])); cx.fillStyle = col || '#b9bdb6'; cx.fill(); cx.strokeStyle = '#6f746c'; cx.lineWidth = 3; cx.stroke(); };
    const bar = (bx, by, bw, bh) => { cx.beginPath(); cx.moveTo(bx, by + 5); cx.lineTo(bx + bw, by); cx.lineTo(bx + bw - 10, by + bh); cx.lineTo(bx + 8, by + bh - 3); cx.closePath(); cx.fillStyle = '#b9bdb6'; cx.fill(); cx.strokeStyle = '#6f746c'; cx.lineWidth = 3; cx.stroke(); };
    if (i === 0) { if (c.sh === 0) blob(mx, my, 58, this.seed); else if (c.sh === 1) bar(mx - 118, my - 28, 236, 56); else { cx.beginPath(); cx.arc(mx, my, 54, 0, 6.2832); cx.fillStyle = '#b9bdb6'; cx.fill(); cx.strokeStyle = '#6f746c'; cx.lineWidth = 3; cx.stroke(); } }
    else if (i === 1) { /* 모습만: 점으로 자리를 나타냄 */
      if (c.ar === 1) for (let r = 0; r < 5; r++) for (let k = -1; k < 4; k++) { cx.fillStyle = '#b9bdb6'; cx.fillRect(x + k * 96 + (r % 2) * 48, y + r * 32, 92, 28); }
      else (c.ar === 0 ? [[.16, .3], [.4, .66], [.58, .24], [.78, .6], [.9, .24], [.2, .8]] : [[.5, .5]]).forEach((q) => { cx.beginPath(); cx.arc(x + q[0] * w, y + q[1] * h, 15, 0, 6.2832); cx.fillStyle = '#8f948c'; cx.fill(); }); }
    else if (i === 2) { cx.fillStyle = '#c3d2ea'; cx.fillRect(x, y, w, h); if (c.nu) L.nucleus(cx, mx, my, 32, 28, .3, '#2546a6', true); else { cx.strokeStyle = '#7f90b0'; cx.lineWidth = 3; cx.setLineDash([8, 7]); cx.beginPath(); cx.arc(mx, my, 30, 0, 6.2832); cx.stroke(); cx.setLineDash([]); } }
    else { const u = c.mv ? t : 0, P = []; for (let k = 0; k < 36; k++) { const a = k / 36 * 6.2832, r = 46 * (.74 + .2 * Math.sin(3 * a + u * 1.6) + .15 * Math.sin(5 * a - u * 1.1 + 1)); P.push([mx + (c.mv ? Math.sin(t * .7) * 46 : 0) + Math.cos(a) * r * 1.2, my + Math.sin(a) * r]); }
      if (c.mv) { cx.beginPath(); P.forEach((q, k) => k ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); cx.fillStyle = '#b9bdb6'; cx.fill(); cx.strokeStyle = '#6f746c'; cx.lineWidth = 3; cx.stroke(); }
      else { cx.fillStyle = '#b9bdb6'; CC_RR(mx - 46, my - 34, 92, 68, 16); cx.fill(); cx.strokeStyle = '#6f746c'; cx.lineWidth = 3; cx.stroke(); text('가림', mx, my + 8, '#4c514a', 20, 'center'); }
      const s = Math.min(60, Math.floor(t * 20)); text(s + '초', x + w - 12, y + 26, '#4c514a', 18, 'right'); }
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '표본 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const nm = ['한 개의 모양', '모여 있는 모습', '염색한 뒤', '염색 전 1분 보기'];
    for (let i = 0; i < 4; i++) { const b = this.card(i), on = this.open[i] || !!this.res; cx.fillStyle = on ? '#1a2536' : '#2c2c2e'; CC_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#58585c'; cx.lineWidth = 2; cx.stroke();
      text((i + 1) + ' · ' + nm[i], b.x + 16, b.y + 34, on ? '#8cc2ff' : '#ffd60a', 23, 'left'); if (i === this.first) text('열려 있음', b.x + b.w - 14, b.y + 33, '#aeb8c6', 16, 'right');
      if (on) { this.pic(i, b.x + 12, b.y + 50, b.w - 24, 158); text(CC_TX[CC_KEY[i]][this.cs[CC_KEY[i]]], b.x + b.w / 2, b.y + 244, '#fff', 22, 'center'); }
      else { text('?', b.x + b.w / 2, b.y + 158, '#6c6c70', 80, 'center'); text('눌러서 열기', b.x + b.w / 2, b.y + 224, '#c7c7cc', 21, 'center'); } }
    text(this.res ? '정답: ' + CC_NM[this.cs.a] : '이 표본의 정체는?', 684, 84, this.res ? (this.res.good ? '#7cf29a' : '#ffb4a8') : '#fff', 24, 'left');
    for (let i = 0; i < 4; i++) { const b = this.cand(i), sel = this.guess === i, right = this.res && i === this.cs.a, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; CC_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(CC_NM[i], b.x + 24, b.y + 51, '#fff', 27, 'left'); text(['동물 세포', '식물 세포', '단세포생물', '세포가 아님'][i], b.x + b.w - 20, b.y + 50, '#aeb8c6', 19, 'right'); }
    const o = this.okB(), rd = this.guess >= 0 && !this.res; cx.fillStyle = rd ? '#0A84FF' : '#3a3a3c'; CC_RR(o.x, o.y, o.w, o.h, 18); cx.fill();
    text(this.res ? (this.prac ? (this.res.good ? '잘했어요' : '다시 봐요') : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점') : '이거예요!', o.x + o.w / 2, o.y + 64, this.res ? (this.res.good ? '#7cf29a' : '#ff8a80') : rd ? '#fff' : '#aeaeb2', 33, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 실수를 많이 했는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.cellcase = function () {
  const s = CC_STAT;
  if (!s.miss && s.lucky) return { weak: '단서가 모자란 채 짐작하기', hint: '모양이 제각각이면 입안 세포일 수도, 아메바일 수도 있어요. 움직이는지 보는 단서를 열어 확인해요.' };
  if (!s.miss) return { hint: s.hit && s.open / s.hit > 1.5 ? '모두 맞혔어요. 다음엔 열린 단서로 후보를 먼저 지워 봐요.' : '모두 맞혔어요. 단서도 아껴 썼어요.' };
  if (s.am >= s.bub && s.am) return { weak: '입안 상피세포와 아메바 헷갈리기', hint: '둘 다 모양이 제각각이고 핵이 있어요. 아메바는 살아 있는 단세포생물이라 모양을 바꾸며 움직여요.' };
  if (s.bub) return { weak: '세포와 기포 헷갈리기', hint: '기포는 세포가 아니에요. 매끈한 동그라미이고 염색해도 핵이 없어요.' };
  return { weak: '세포의 모양과 배열', hint: '양파 표피세포는 길쭉하고 빈틈없이 나란해요. 입안 상피세포는 모양이 제각각이에요.' };
};

const GAMES = { cellcase: CCG }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); root.classList.remove('playing'); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', BIG ? 42 : 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + (BIG ? 44 : 34), '#a1a1a8', BIG ? 28 : 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text(G.title, W / 2, H / 2, '#fff', BIG ? 50 : 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + (BIG ? 54 : 44), '#a1a1a8', BIG ? 28 : 20, 'center'); hud('');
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
