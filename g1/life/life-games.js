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
// data-stw="1240" (게임마다 고름): 무대를 넓혀 여백 없이 크게. 게임 그림은 W/1100 배율로 그리므로 그대로 커짐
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

/* ---------- 생물의 구성과 다양성 2차시 · 이 세포 누구 것? (확신 걸기) ----------
   세포 그림·설명을 보고, 먼저 확신 카드(1 · 2 · 3)를 고른 뒤 세 보기 중 하나를 답함. 확신 1: +1/0 · 2: +2/−1 · 3: +3/−2 (0점 아래로는 안 내려감).
   핵심 관계: 공통 구조 / 식물 세포의 구조 / 구조와 하는 일 / 모양과 하는 일. 답하기 전에는 그림에 이름표가 없고, 답한 뒤에 한 줄 설명.
   60초, 맨 처음 두 장면은 연습(기록 없음). 1차시(사건 추리)와 다른 방식. */
const WH_STAT = { part: 0, partx: 0, job: 0, jobx: 0, shape: 0, shapex: 0, plant: 0, plantx: 0, b3: 0 };
const WH_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const WH_WHO = ['동물 세포', '식물 세포', '둘 다'];
/* pic: a 동물 · p 잎 · o 양파 · r 적혈구 · n 신경 · e 상피 / mark: 표시할 구조 */
const WH_SC = [
  { k: 'part', pic: 'p', mark: 'mi', q: '화살표가 가리키는 구조가 하는 일은?', o: ['광합성', '에너지를 얻음', '생명활동 조절'], a: 1, why: '마이토콘드리아예요. 양분을 분해해 생명활동에 필요한 에너지를 얻어요.' },
  { k: 'part', pic: 'a', mark: 'nu', q: '화살표가 가리키는 구조가 하는 일은?', o: ['생명활동 조절', '광합성', '모양을 단단히 유지'], a: 0, why: '핵이에요. 유전정보가 들어 있어 생명활동을 조절해요.' },
  { k: 'part', pic: 'p', mark: 'chl', q: '화살표가 가리키는 구조가 하는 일은?', o: ['에너지를 얻음', '광합성', '물질 출입 조절'], a: 1, why: '엽록체예요. 빛에너지를 흡수해 양분을 만드는 광합성을 해요.' },
  { k: 'part', pic: 'p', mark: 'wall', q: '화살표가 가리키는 가장 바깥 구조는?', o: ['세포막', '세포벽', '핵막'], a: 1, why: '세포벽이에요. 세포막 바깥에 있고 세포를 보호해요.' },
  { k: 'part', pic: 'a', mark: 'mem', q: '화살표가 가리키는 구조가 하는 일은?', o: ['물질의 출입 조절', '광합성', '유전정보 저장'], a: 0, why: '세포막이에요. 세포를 둘러싸고 물질의 출입을 조절해요.' },
  { k: 'plant', pic: null, q: '세포벽이 있는 세포는?', o: WH_WHO, a: 1, why: '세포벽은 식물 세포에 있어요. 동물 세포에는 없어요.' },
  { k: 'plant', pic: null, q: '마이토콘드리아가 있는 세포는?', o: WH_WHO, a: 2, why: '식물 세포에도 마이토콘드리아가 있어요. (사람의 적혈구처럼 없는 특별한 세포도 있어요.)' },
  { k: 'plant', pic: null, q: '세포막이 있는 세포는?', o: WH_WHO, a: 2, why: '동물 세포와 식물 세포 모두 세포막이 있어요. 식물 세포는 그 바깥에 세포벽이 더 있어요.' },
  { k: 'plant', pic: 'o', q: '엽록체가 없는 이 세포는?', o: ['동물 세포', '식물 세포', '세포가 아님'], a: 1, why: '세포벽이 있는 식물 세포예요. 양파 표피처럼 엽록체가 없는 식물 세포도 있어요.' },
  { k: 'shape', pic: 'r', q: '이 모양의 세포가 하는 일은?', o: ['산소 운반', '신호 전달', '표면 보호'], a: 0, why: '적혈구예요. 가운데가 오목한 원반 모양이고 산소를 운반해요.' },
  { k: 'shape', pic: 'n', q: '이 모양의 세포가 하는 일은?', o: ['산소 운반', '신호 전달', '표면 보호'], a: 1, why: '신경세포예요. 길게 뻗은 돌기로 신호를 전달해요.' },
  { k: 'shape', pic: 'e', q: '이 모양의 세포가 하는 일은?', o: ['산소 운반', '신호 전달', '표면 보호'], a: 2, why: '상피세포예요. 촘촘히 붙어 표면을 덮고 보호해요.' },
  { k: 'job', pic: null, q: '몸의 끝에서 먼 곳까지 신호를 보내기에 알맞은 모양은?', o: ['오목한 원반', '길게 뻗은 가지', '촘촘한 네모'], a: 1, why: '신경세포처럼 길게 뻗은 모양이 알맞아요.' },
  { k: 'job', pic: null, q: '좁은 혈관을 휘어 지나가기에 알맞은 모양은?', o: ['오목한 원반', '길게 뻗은 가지', '단단한 벽이 있는 상자'], a: 0, why: '적혈구처럼 잘 휘는 오목한 원반 모양이 알맞아요.' }
];
const WHG = { gate: true, id: 'whose', n: 2, title: '이 세포 누구 것?', link: '2차시 세포의 구조와 기능',
  how: '질문과 그림을 보고, 먼저 확신 카드를 고른 뒤 답을 눌러요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 두 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 식물 세포에는 마이토콘드리아가 없다고 생각해 확신 3을 걸었다가 깎였어요. 다음엔 둘 다 있는 구조를 먼저 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 660 + i * 142, y: 110, w: 130, h: 100, c: i + 1 })); },
  btns() { return [0, 1, 2].map((i) => ({ x: 660, y: 270 + i * 100, w: 424, h: 88, i })); },
  init() {
    this.prac = !WHG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(WH_STAT).forEach((k) => { WH_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = -1; this.st = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '확신을 크게 걸수록 얻는 것도 잃는 것도 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHG._pracDone) return; WHG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = WH_SC.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 9 : 6;
    this.cur = WH_SC[k]; this.last = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(i) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const S = this.cur, good = i === S.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, pick: i };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; WH_STAT[S.k]++; if (!good) WH_STAT[S.k + 'x']++; if (c === 3) WH_STAT.b3++; }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점'), good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4.2;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.i); });
  },
  move() {}, up() {},
  pic(S) {
    const L = window.LF2, x = 16, y = 146, w = 620, h = 300, mx = x + w / 2, my = y + h / 2; if (!L) return;
    cx.save(); WH_RR(x, y, w, h, 14); cx.fillStyle = '#111a28'; cx.fill(); cx.clip();
    const arr = (tx, ty, fx, fy) => { cx.strokeStyle = cx.fillStyle = '#ffd60a'; cx.lineWidth = 7; const an = Math.atan2(ty - fy, tx - fx); cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(tx - Math.cos(an) * 14, ty - Math.sin(an) * 14); cx.stroke(); cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(tx - Math.cos(an - .45) * 24, ty - Math.sin(an - .45) * 24); cx.lineTo(tx - Math.cos(an + .45) * 24, ty - Math.sin(an + .45) * 24); cx.fill(); };
    if (S.pic === 'a') { L.animal(cx, mx, my, 136, {}); if (S.mark === 'nu') arr(mx + L.AN[0] * 136 - 22, my + L.AN[1] * 136, x + 60, y + 40); if (S.mark === 'mem') arr(mx - .97 * 136, my + .2 * 136, x + 40, y + 255); }
    else if (S.pic === 'p' || S.pic === 'o') { const px = mx - 135, py = y + 15; L.plant(cx, px, py, 270, 270, { noChl: S.pic === 'o', t: 22 });
      if (S.mark === 'mi') arr(px + L.PM[0][0] * 270 + 12, py + L.PM[0][1] * 270, x + w - 50, y + 130);
      if (S.mark === 'chl') arr(px + L.PC[4][0] * 270 + 14, py + L.PC[4][1] * 270, x + w - 50, y + 90);
      if (S.mark === 'wall') arr(px + 270 - 6, py + 205, x + w - 50, y + 265); }
    else if (S.pic === 'r') L.rbc(cx, mx, my, 120);
    else if (S.pic === 'n') L.neuron(cx, x + 160, my, 40, 340);
    else if (S.pic === 'e') { for (let i = 0; i < 4; i++) L.epi(cx, mx - 220 + i * 110, my - 60, 110, 130); }
    else text('?', mx, my + 50, '#ffd60a', 150, 'center');
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur;
    cx.fillStyle = '#1c1c1f'; WH_RR(16, 68, 620, 68, 14); cx.fill(); this.fitText(S.q, 326, 114, 596, 36, '#ffd60a');
    this.pic(S);
    cx.fillStyle = !this.res ? '#1c1c1f' : this.res.good ? '#173a26' : '#3d2023'; WH_RR(16, 456, 620, 150, 14); cx.fill();
    if (!this.res) this.wrap('구조와 모양, 하는 일을 떠올려 봐요. 설명은 답한 뒤에 보여요.', 34, 504, 584, 29, '#c7c7cc', 42);
    else this.wrap((this.res.good ? '○ ' : '✕ ') + S.why, 34, 500, 584, 28, '#fff', 42);
    text('① 얼마나 확신해요?', 660, 96, '#c7c7cc', 27, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; WH_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 44, on ? '#000' : '#fff', 34, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 27, 'center'); });
    text('② 답을 골라요', 660, 254, '#c7c7cc', 27, 'left');
    this.btns().forEach((b) => { const r = this.res, win = r && b.i === S.a, bad = r && r.pick === b.i && !r.good; cx.fillStyle = win ? '#1f8a45' : bad ? '#a63a34' : (!this.conf || r) ? '#3a3a3c' : '#0A84FF'; WH_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      this.fitText((win ? '○ ' : bad ? '✕ ' : '') + S.o[b.i], b.x + b.w / 2, b.y + b.h / 2 + 11, b.w - 24, 36, !this.conf && !r ? '#c7c7cc' : '#fff'); });
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 16) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const word of s.split(' ')) { const t = line ? line + ' ' + word : word; if (line && cx.measureText(t).width > w) { text(line, x, yy, col, size, 'left'); line = word; yy += lh; } else line = t; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.whose = function () {
  if (!WH_STAT.partx && !WH_STAT.jobx && !WH_STAT.shapex && !WH_STAT.plantx) return { hint: WH_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const R = (k) => (WH_STAT[k] ? WH_STAT[k + 'x'] / WH_STAT[k] : 0);
  const list = [['part', '구조가 하는 일', '핵은 조절, 마이토콘드리아는 에너지, 엽록체는 광합성, 세포막은 출입 조절이에요.'], ['plant', '두 세포의 구조 비교', '세포벽과 엽록체만 식물 세포 쪽이고, 나머지는 둘 다 있어요.'], ['shape', '모양 보고 일 찾기', '원반은 산소 운반, 길게 뻗은 것은 신호, 촘촘한 네모는 표면 보호예요.'], ['job', '일에 알맞은 모양', '먼 곳, 좁은 곳, 넓은 면에 각각 어떤 모양이 유리한지 떠올려 봐요.']];
  let best = list[0]; list.forEach((l) => { if (R(l[0]) > R(best[0])) best = l; });
  return { weak: best[1], hint: best[2] };
};

/* ---------- 생물의 구성과 다양성 3차시 · 줌! 어느 단계? (손맛 조준) ----------
   그림과 설명을 보고 어느 구성 단계인지 정한 뒤, 「줌」 단추를 꾹 눌러 바늘을 ①(세포)~⑤(개체)로 올리다가 손을 뗌. 누를수록 빨라지고, 끝에 닿으면 되돌아 내려옴.
   알맞은 번호의 가운데 절반 5점 · 그 번호 안 3점 · 다른 번호 0점. 60초, 맨 처음 두 문제는 연습(기록 없음).
   핵심 관계: 동물은 ③ 기관 ④ 기관계, 식물은 ③ 조직계 ④ 기관 — 같은 「기관」이라도 번호가 다름. 단계 이름은 손을 뗀 뒤에만 보임.
   1차시 사건 추리 · 2차시 확신 걸기와 다른 방식. */
const ZI_STAT = { near: 0, cell: 0, org: 0, sys: 0, n: 0 };
const ZI_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const ZI_Q = [
  { K: 'A', a: 0, p: 'lv0', q: '위 안쪽의 상피세포 하나', why: '생물을 이루는 가장 작은 단계, 세포예요.' },
  { K: 'A', a: 0, p: 'neuron', q: '길게 뻗은 신경세포 하나', why: '크고 길어도 세포 하나예요.' },
  { K: 'A', a: 1, p: 'lv1', q: '비슷한 상피세포가 나란히 모인 것', why: '모양과 기능이 비슷한 세포가 모인 조직이에요.' },
  { K: 'A', a: 1, p: 'muscle', q: '비슷한 근육세포가 모인 것', why: '모양과 기능이 비슷한 세포가 모인 조직이에요.' },
  { K: 'A', a: 2, p: 'lv2', q: '사람의 위', why: '여러 조직이 모인 기관이에요. 동물에서는 ③번이에요.' },
  { K: 'A', a: 2, p: 'heart', q: '사람의 심장', why: '여러 조직이 모인 기관이에요. 동물에서는 ③번이에요.' },
  { K: 'A', a: 3, p: 'lv3', q: '위, 간, 창자가 함께 일하는 무리', why: '관련된 기관이 모인 기관계(소화계)예요.' },
  { K: 'A', a: 3, p: 'vessels', q: '심장과 혈관이 함께 일하는 무리', why: '관련된 기관이 모인 기관계(순환계)예요.' },
  { K: 'A', a: 4, p: 'lv4', q: '사람 한 명', why: '독립된 하나의 생물, 개체예요.' },
  { K: 'P', a: 0, p: 'lv0', q: '잎의 세포 하나', why: '생물을 이루는 가장 작은 단계, 세포예요.' },
  { K: 'P', a: 1, p: 'lv1', q: '비슷한 잎 세포가 나란히 모인 것', why: '모양과 기능이 비슷한 세포가 모인 조직이에요.' },
  { K: 'P', a: 2, p: 'stem', q: '뿌리에서 잎까지 이어진 조직 무리', why: '식물에만 있는 조직계예요.' },
  { K: 'P', a: 3, p: 'lv3', q: '식물의 잎', why: '잎도 기관이에요. 식물은 조직계 다음이라 ④번이에요.' },
  { K: 'P', a: 3, p: 'flower', q: '식물의 꽃', why: '꽃도 기관이에요. 식물은 조직계 다음이라 ④번이에요.' },
  { K: 'P', a: 4, p: 'lv4', q: '꽃이 핀 식물 한 포기', why: '독립된 하나의 생물, 개체예요.' }
];
const ZI_BTN = { x: 846, y: 330, w: 240, h: 270 }, ZI_G = { x: 640, y: 74, w: 176, h: 526 };
const ZIG = { gate: true, id: 'zoomin', n: 3, title: '줌! 어느 단계?', link: '3차시 생물의 구성 단계',
  how: '그림과 설명을 보고 어느 구성 단계인지 정해요. 「줌」 단추를 꾹 누르면 바늘이 ① 세포에서 ⑤ 개체 쪽으로 올라가요(누를수록 빨라져요). 알맞은 번호의 가운데에서 손을 떼면 5점, 그 번호 안이면 3점이에요. 동물과 식물은 단계의 순서가 달라요! 맨 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 잎을 동물의 기관처럼 ③번에 맞혔다가 틀렸어요. 식물은 조직계가 먼저 있어서 잎은 ④번이라는 걸 기억할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !ZIG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(ZI_STAT).forEach((k) => { ZI_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bag = []; this.last = -1; this.t = 0; this.next();
    msg(this.prac ? '연습이에요(기록 없음). 줌 단추를 꾹 눌렀다가 떼요.' : '동물인지 식물인지 먼저 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000), dt = Math.min(.05, raw); last = now; this.t += dt;
      if (this.hold) { this.ht += dt; this.v += this.dir * (1 + 1.1 * Math.min(1.5, this.ht)) * dt; if (this.v >= 5) { this.v = 5; this.dir = -1; } if (this.v <= 0) { this.v = 0; this.dir = 1; } }
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (ZIG._pracDone) return; ZIG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = ZI_Q.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 5 : 12;
    this.cur = ZI_Q[k]; this.last = k; this.res = null; this.v = 0; this.dir = 1; this.hold = false; this.ht = 0; this.round++;
  },
  release() {
    if (!this.hold) return; this.hold = false; if (this.ht < .08) { this.v = 0; msg('꾹 눌러야 바늘이 올라가요.', ''); return; }
    const S = this.cur, z = Math.min(4, Math.floor(this.v)), good = z === S.a, mid = good && Math.abs(this.v - S.a - .5) <= .25, pnt = mid ? 5 : good ? 3 : 0;
    this.res = { z, good, pnt };
    if (!this.prac) { this.score += pnt; if (good) { this.hit++; if (!mid) ZI_STAT.near++; } else if (S.K === 'P' && S.a >= 2 && S.a < 4) ZI_STAT.sys++; else if (S.a === 2 || S.a === 3) ZI_STAT.org++; else ZI_STAT.cell++; ZI_STAT.n++; }
    msg(mid ? '딱 가운데!' + (this.prac ? '' : ' +5점') : good ? '맞았어요.' + (this.prac ? '' : ' +3점') + ' (가운데면 5점)' : '아쉬워요. 이건 ' + (S.a + 1) + '번 ' + window.LF3.NM[S.K][S.a] + ' 단계예요.', good ? 'ok' : 'no'); this.pause = good ? 2.4 : 4.2;
  },
  down(e) { if (this.done || this.res || this.pause > 0) return; const p = this.p(e), b = ZI_BTN; if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.hold = true; this.ht = 0; this.v = 0; this.dir = 1; } },
  move() {}, up() { this.release(); },
  pic(S) {
    const L = window.LF3, x = 16, y = 158, w = 600, h = 296, mx = x + w / 2, my = y + h / 2; if (!L) return;
    cx.save(); ZI_RR(x, y, w, h, 14); cx.fillStyle = '#111a28'; cx.fill(); cx.clip();
    if (S.p.slice(0, 2) === 'lv') { const i = +S.p[2]; L.lv(cx, S.K, i, mx, my, [.56, .62, .56, .54, .55][i]); }
    else if (S.p === 'neuron') window.LF2.neuron(cx, x + 150, my, 38, 340);
    else if (S.p === 'muscle') L.muscle(cx, mx - 200, my - 90, 400, 180);
    else if (S.p === 'heart') { cx.translate(mx - 1.2 * 24, my - 25.4 * 24); cx.scale(24, 24); L.heart(cx); }
    else if (S.p === 'vessels') { cx.translate(mx, my - 31 * 7.4); cx.scale(7.4, 7.4); L.person(cx, true); L.vessels(cx); }
    else if (S.p === 'flower') L.flower(cx, mx, my, 120, .2);
    else if (S.p === 'stem') { cx.save(); cx.translate(x + 150, my); cx.scale(.53, .53); L.flora(cx); cx.restore(); [['leafSec', 74], ['stemSec', 148], ['rootSec', 224]].forEach((z, i) => { cx.save(); cx.translate(x + 420, y + z[1]); cx.scale(.17, .17); L[z[0]](cx, { v: 1 }); cx.restore(); }); }
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur, A = S.K === 'A', r = this.res, g = ZI_G, zh = g.h / 5;
    cx.fillStyle = '#1c1c1f'; ZI_RR(16, 74, 600, 74, 14); cx.fill(); cx.fillStyle = A ? '#ffb4a8' : '#a6df7c'; ZI_RR(26, 84, 104, 54, 27); cx.fill(); text(A ? '동물' : '식물', 78, 122, '#1b1b1d', 32, 'center'); this.fitText(S.q, 374, 123, 466, 33, '#ffd60a');
    this.pic(S);
    cx.fillStyle = !r ? '#1c1c1f' : r.good ? '#173a26' : '#3d2023'; ZI_RR(16, 464, 600, 136, 14); cx.fill();
    if (!r) this.wrap('이것은 몇 번 단계일까요? 번호를 정하고 줌 단추를 꾹 눌러요.', 34, 516, 566, 30, '#c7c7cc', 44); else this.wrap((r.good ? '○ ' : '✕ ') + S.why, 34, 516, 566, 30, '#fff', 44);
    for (let i = 0; i < 5; i++) { const y = g.y + g.h - (i + 1) * zh, win = r && i === S.a, bad = r && i === r.z && !r.good; cx.fillStyle = win ? '#1f8a45' : bad ? '#a63a34' : i % 2 ? '#243247' : '#1b2637'; ZI_RR(g.x, y + 3, g.w, zh - 6, 12); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 2; cx.setLineDash([8, 7]); cx.beginPath(); cx.moveTo(g.x + 8, y + zh * .25); cx.lineTo(g.x + g.w - 8, y + zh * .25); cx.moveTo(g.x + 8, y + zh * .75); cx.lineTo(g.x + g.w - 8, y + zh * .75); cx.stroke(); cx.setLineDash([]);
      text('①②③④⑤'[i], g.x + 36, y + zh / 2 + 14, '#fff', 40, 'center'); if (r) this.fitText(window.LF3.NM[S.K][i], g.x + 116, y + zh / 2 + 11, 108, 32, '#fff'); }
    const ny = g.y + g.h - this.v / 5 * g.h; cx.fillStyle = '#ffd60a'; cx.fillRect(g.x - 6, ny - 4, g.w + 12, 8); cx.beginPath(); cx.moveTo(g.x + g.w + 4, ny); cx.lineTo(g.x + g.w + 28, ny - 16); cx.lineTo(g.x + g.w + 28, ny + 16); cx.fill();
    const b = ZI_BTN, rd = !r && !(this.pause > 0); cx.fillStyle = !rd ? '#3a3a3c' : this.hold ? '#0060c0' : '#0A84FF'; ZI_RR(b.x, b.y + (this.hold ? 6 : 0), b.w, b.h, 32); cx.fill();
    const bx = b.x + b.w / 2, by = b.y + 108 + (this.hold ? 6 : 0); cx.strokeStyle = '#fff'; cx.lineWidth = 11; cx.lineCap = 'round'; cx.beginPath(); cx.arc(bx - 8, by - 8, 40, 0, 6.283); cx.stroke(); cx.beginPath(); cx.moveTo(bx + 22, by + 22); cx.lineTo(bx + 50, by + 50); cx.stroke();
    text(r ? (this.prac ? (r.good ? '잘했어요' : '다시 봐요') : '+' + r.pnt + '점') : this.hold ? '지금 떼요!' : '꾹 눌러 줌', bx, b.y + 224 + (this.hold ? 6 : 0), '#fff', 38, 'center');
    this.wrap('⑤ 가장 큰 단계', 862, 120, 226, 28, '#c7c7cc', 38); this.wrap('① 가장 작은 단계', 862, 166, 236, 28, '#c7c7cc', 38); this.wrap('점선 사이가 5점!', 862, 240, 226, 30, '#ffd60a', 38);
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 16) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const word of s.split(' ')) { const t = line ? line + ' ' + word : word; if (line && cx.measureText(t).width > w) { text(line, x, yy, col, size, 'left'); line = word; yy += lh; } else line = t; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.zoomin = function () {
  const s = ZI_STAT, m = Math.max(s.sys, s.org, s.cell);
  if (!m) return s.near > 1 ? { weak: '가운데에서 손 떼기', hint: '단계는 모두 맞혔어요. 점선 사이에 들어올 때 손을 떼면 5점이에요.' } : { hint: '모두 맞혔어요. 이제 더 빠르게 도전해 봐요.' };
  if (s.sys === m) return { weak: '식물의 조직계와 기관', hint: '식물은 조직 다음에 조직계가 있어요. 그래서 잎과 꽃은 ④번 기관이에요.' };
  if (s.org === m) return { weak: '동물의 기관과 기관계', hint: '위나 심장 하나는 기관, 관련된 기관이 여럿 모이면 기관계예요.' };
  return { weak: '세포·조직·개체 구분', hint: '하나뿐이면 세포, 비슷한 세포가 모이면 조직, 살아가는 하나의 생물이면 개체예요.' };
};

/* ---------- 생물의 구성과 다양성 4차시 · 똑같아 대마왕 (반 협동 보스전) ----------
   반 전체가 모두를 똑같이 만들려는 「똑같아 대마왕」과 싸운다. 문제 세 갈래를 모둠마다 다른 차례로 돌아가며 푼다.
   ① 변이 가려내기 ② 땅 색을 보고 여러 세대 뒤 많아질 털색 추리 ③ 두 곳의 생물다양성 비교.
   보스 체력이 「마지막 한 방」 아래로 내려가면 병이 도는 밭 문제(변이 + 다양성)가 나온다.
   개인 기록 = 60초 동안 맞힌 점수(마지막 한 방 2점). 처음 세 문제는 연습.
   1차시 사건 추리 · 2차시 확신 걸기 · 3차시 손맛 조준과 다른 방식. */
const SS_STAT = { var: [0, 0], sel: [0, 0], div: [0, 0], fin: [0, 0] };
const SS_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const SS_KIND = ['var', 'sel', 'div'];
const SS_VAR = [['같은 바지락끼리 껍데기 무늬가 달라요', 1, ['c', 1], ['c', 3]], ['바지락과 호랑이의 생김새가 달라요', 0, ['c', 0], ['t', 0]], ['같은 호랑이끼리 눈 위 줄무늬가 달라요', 1, ['t', 0], ['t', 2]], ['호랑이와 토끼의 생김새가 달라요', 0, ['t', 1], ['r', 1]], ['같은 토끼끼리 털색이 달라요', 1, ['r', 0], ['r', 2]], ['토끼와 바지락의 생김새가 달라요', 0, ['r', 1], ['c', 5]], ['같은 바지락끼리 껍데기 색이 달라요', 1, ['c', 4], ['c', 0]], ['바나나와 토끼의 생김새가 달라요', 0, ['p', 0], ['r', 2]]];
function SS_PIC(o, x, y) { const L = window.LF4, k = o[0], v = o[1]; if (k === 'c') L.clam(cx, x, y, 1.5, v, 0); else if (k === 't') L.tiger(cx, x, y, 1.15, v); else if (k === 'r') L.rabbit(cx, x, y + 6, 2.3, v, false); else L.plant(cx, x, y + 4, 2.4, v, 0); }
function SS_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  if (kind === 'var') { const v = SS_VAR[I(SS_VAR.length)]; return { kind, q: v[0], sub: '이 차이는 무엇일까?', pics: [v[2], v[3]], opts: ['변이예요', '종류가 다른 차이예요'], ans: v[1] ? 0 : 1, why: v[1] ? '같은 종류 안에서 나타난 차이는 변이예요.' : '서로 다른 종류끼리의 차이는 변이가 아니에요.', hint: '두 생물이 같은 종류인지 먼저 봐요.' }; }
  if (kind === 'sel') { const dark = I(2) === 0, st = shuf([0, 0, 0, 1, 1, 1, 2, 2, 2]);
    return { kind, q: (dark ? '검은 흙' : '밝은 모래') + ' 땅에서 여러 세대 뒤', sub: '가장 많아질 털색은?', land: dark, pop: st, opts: ['밝은 색', '중간 색', '어두운 색'], ans: dark ? 2 : 0, why: '땅 색과 비슷해 눈에 덜 띄는 토끼가 더 살아남아 자손을 남겨요.', hint: '어떤 색이 천적 눈에 덜 띌까요?' }; }
  if (kind === 'div') { const P = [[[5, 5, 5, 5], [17, 1, 1, 1]], [[4, 4, 4, 4, 4], [10, 10]], [[7, 7, 6], [18, 1, 1]], [[5, 5, 5, 5], [7, 7, 6]], [[10, 10], [19, 1]]][I(5)], sw = I(2);
    const g = sw ? [P[1], P[0]] : [P[0], P[1]];
    return { kind, q: '식물 20그루를 조사했어요', sub: '종류의 다양함이 더 높은 곳은?', g, opts: ['「가」 지역', '「나」 지역'], ans: sw ? 1 : 0, why: '종류가 많고 고르게 살수록 다양성이 높아요.', hint: '종류 수를 세고, 한 종류에 몰려 있는지 봐요.' }; }
  const n = 2 + I(2), opts = shuf(['A 한 품종만 심은 밭', 'A·B·C·D를 섞어 심은 밭']);
  return { kind: 'fin', q: 'A 품종이 약한 병이 돌아요', sub: (n === 2 ? '대부분을 잃을 위험이 큰 밭은?' : '살아남는 그루가 있을 밭은?'), opts, ans: opts.indexOf(n === 2 ? 'A 한 품종만 심은 밭' : 'A·B·C·D를 섞어 심은 밭'), why: '특징이 여러 가지면 병이 돌아도 견디는 것이 남을 수 있어요.', hint: '병에 견디는 차이가 있는 밭은 어느 쪽일까요?' };
}
const SSG = { gate: true, id: 'samesame', n: 4, title: '똑같아 대마왕', link: '4차시 변이와 생물다양성',
  how: '반 전체가 똑같아 대마왕과 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 토끼가 색을 바꾼다고 생각해서 틀렸어요. 눈에 덜 띄는 토끼가 더 살아남는 거라는 걸 먼저 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SSG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SSG._hooked) { SSG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SSG._lastHp) { SSG._lastHp = h; SSG._fresh = true; } }); }
    SSG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (SSG._fresh) { SSG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 똑같아 대마왕을 물리쳤어요!' : '대마왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SSG._pracDone) return; SSG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : SS_KIND[(this.team + this.qn) % 3];
    this.q = SS_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 108 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = SS_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('똑같아 대마왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  devil(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    cx.fillStyle = '#8f5cc2'; cx.beginPath(); cx.moveTo(-40, 6); cx.bezierCurveTo(-46, -28, -22, -40, -18, -38); cx.lineTo(-30, -62); cx.lineTo(-6, -44); cx.bezierCurveTo(-2, -46, 2, -46, 6, -44); cx.lineTo(30, -62); cx.lineTo(18, -38); cx.bezierCurveTo(22, -40, 46, -28, 40, 6); cx.bezierCurveTo(36, 40, -36, 40, -40, 6); cx.fill();
    cx.fillStyle = '#fff'; [-14, 14].forEach((a) => { cx.beginPath(); cx.ellipse(a, -10, 9, 7, 0, 0, 6.2832); cx.fill(); }); cx.fillStyle = '#1c1c1e'; [-14, 14].forEach((a) => { cx.beginPath(); cx.arc(a, -9, 3.5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(-24, -24); cx.lineTo(-6, -17); cx.moveTo(24, -24); cx.lineTo(6, -17); cx.moveTo(-14, 14); cx.quadraticCurveTo(0, 6, 14, 14); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q || !window.LF4) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; SS_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 120); cx.scale(.74, .74); this.devil(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '똑같아 대마왕을 물리쳤어요!' : '똑같아 대마왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; SS_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { SS_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    text(q.q, 550, 204, '#fff', 34, 'center'); text(q.sub, 550, 246, '#ffd60a', 30, 'center');
    const L = window.LF4;
    if (q.kind === 'sel') { cx.fillStyle = q.land ? '#4a3628' : '#e3d1a8'; SS_RR(140, 268, 820, 200, 16); cx.fill(); q.pop.forEach((v, i) => L.rabbit(cx, 200 + i * 88, 336 + (i % 2) * 76, 1.05, v, i % 3 === 0)); }
    else if (q.kind === 'div') { const COL = ['#ff8f8a', '#ffffff', '#b98cff', '#7cc8ff', '#ffd60a'], MK = ['●', '▲', '■', '◆', '★'];
      q.g.forEach((arr, k2) => { const x0 = k2 ? 558 : 16; cx.fillStyle = '#1f3a29'; SS_RR(x0, 268, 526, 200, 16); cx.fill(); text(k2 ? '「나」' : '「가」', x0 + 16, 298, '#fff', 24, 'left'); let n = 0;
        arr.forEach((c2, v) => { for (let j = 0; j < c2; j++, n++) text(MK[v], x0 + 40 + (n % 10) * 49, 368 + Math.floor(n / 10) * 66, COL[v], 38, 'center'); }); }); }
    else if (q.kind === 'fin') { [0, 1].forEach((k2) => { const mixed = q.opts[k2].indexOf('섞어') >= 0, x0 = k2 ? 558 : 16; cx.fillStyle = '#4d3b2a'; SS_RR(x0, 268, 526, 200, 16); cx.fill(); for (let i = 0; i < 4; i++) { const v = mixed ? i : 0; L.plant(cx, x0 + 80 + i * 122, 362, 1.35, v, 0); text('ABCD'[v], x0 + 80 + i * 122, 452, '#fff', 24, 'center'); } }); }
    else { [0, 1].forEach((k2) => { const x0 = k2 ? 558 : 16; cx.fillStyle = '#8a7a64'; SS_RR(x0, 268, 526, 200, 16); cx.fill(); SS_PIC(q.pics[k2], x0 + 263, 368); }); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; SS_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + 66, '#fff', q.kind === 'fin' ? 30 : 34, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.samesame = function () {
  const nm = { var: '변이 구별하기', sel: '살아남는 쪽 추리', div: '생물다양성 비교', fin: '변이와 다양성 함께 생각하기' },
    tip = { var: '같은 종류 안의 차이인지 먼저 봐요.', sel: '땅 색과 비슷해 눈에 덜 띄는 쪽이 더 살아남아 자손을 남겨요.', div: '종류 수와 고르게 사는지를 함께 봐요.', fin: '특징이 여러 가지면 견디는 것이 남을 수 있어요.' };
  let worst = null, wr = 0; Object.keys(SS_STAT).forEach((k) => { const s = SS_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '같은 종류 안의 차이가 다양할수록 환경이 바뀌어도 살아남는 것이 있어요.' };
};

/* ---------- 생물의 구성과 다양성 5차시 · 같은 종일까? (사건 추리) ----------
   두 생물이 이름과 함께 나옴. 단서 4장(① 먹이 ② 사는 곳 ③ 태어나는 자손 ④ 자손의 번식)은 모두 닫혀 있고,
   필요한 것만 열어 「같은 종 / 다른 종」을 판정함.
   맞히면 5 − 연 단서 수, 판정에 꼭 필요한 단서를 안 열고 맞히면 1점(어림짐작 방지), 틀리면 −1점.
   판정에 필요한 단서: 자손이 태어나지 않음 → ③ 하나 / 태어나면 ③·④ (④를 열면 ③도 알 수 있으므로 ④만으로 인정)
   과학 약속: 생물학적 종. 노새처럼 번식 능력이 (대부분) 없으면 다른 종. 먹이·사는 곳만으로는 판정할 수 없음.
   말×당나귀는 지도서에 없는 예시. 60초. 맨 처음 한 판은 연습(기록 없음). */
const SK_STAT = { miss: 0, lucky: 0, look: 0, mule: 0, hit: 0, open: 0 };
const SK_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
/* same 같은 종 / kid 자손이 태어남 / fa·fb 먹이 / pa·pb 사는 곳 */
const SK_CASES = [
  { a: 'jindo', b: 'pungsan', same: 1, kid: 'puppy', fa: '사료', fb: '사료', pa: '사람과 함께 마을', pb: '사람과 함께 마을' },
  { a: 'horse', b: 'donkey', same: 0, kid: 'mule', fa: '풀', fb: '풀', pa: '목장', pb: '목장' },
  { a: 'horse', b: 'whorse', same: 1, kid: 'horse', fa: '풀', fb: '풀', pa: '목장', pb: '목장' },
  { a: 'cat', b: 'cat2', same: 1, kid: 'cat', fa: '사료', fb: '생선·쥐', pa: '집 안', pb: '골목' },
  { a: 'jindo', b: 'cat2', same: 0, kid: null, fa: '사료', fb: '사료', pa: '사람과 함께 집', pb: '사람과 함께 집' },
  { a: 'shark', b: 'orca', same: 0, kid: null, fa: '물고기', fb: '물고기', pa: '바다', pb: '바다' }
];
const SKG = { gate: true, id: 'samekind', n: 1, title: '같은 종일까?', link: '5차시 생물 분류와 종',
  how: '두 동물이 같은 종인지 밝혀요. 단서는 모두 닫혀 있어요. 꼭 필요한 것만 눌러 열고 [같은 종] 또는 [다른 종]을 눌러요. 적게 열수록 점수가 커요(1장이면 4점, 2장이면 3점). 결정적인 단서 없이 짐작으로 맞히면 1점, 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 닮은 모습만 보고 같은 종이라고 했는데 틀렸어요. 다음에는 자손이 새끼를 낳을 수 있는지 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  card(i) { return { x: 14 + (i % 4) * 269, y: 236, w: 263, h: 250 }; },
  btn(i) { return { x: 160 + i * 400, y: 506, w: 380, h: 100 }; },
  init() {
    this.prac = !SKG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(SK_STAT).forEach((k) => { SK_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.res = null; this.st = 0; this.last = null; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 단서를 골라 열고 판정해요.' : '적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝힌 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 단서 ' + (SK_STAT.open / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (SKG._pracDone) return; SKG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    if (!this.bag.length) this.bag = SK_CASES.concat([SK_CASES[1]]).sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    if (this.prac) cs = SK_CASES[1];   /* 연습: 닮았고 자손도 태어나지만 다른 종 */
    this.last = cs; this.cs = cs; this.open = [false, false, false, false]; this.res = null; this.st = 0; this.round++;
  },
  confirm(say) {
    if (this.res || this.pause > 0) return;
    const c = this.cs, n = this.open.filter(Boolean).length, good = (say === 0) === !!c.same, sure = c.kid ? this.open[3] : (this.open[2] || this.open[3]), gain = good ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    this.res = { good, gain, say };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; SK_STAT.hit++; SK_STAT.open += n; if (!sure) SK_STAT.lucky++; } else { SK_STAT.miss++; if (c.a === 'horse' && c.b === 'donkey') SK_STAT.mule++; else SK_STAT.look++; } }
    const why = c.same ? '자손이 다시 새끼를 낳을 수 있으니 같은 종이에요.' : c.kid ? '노새는 태어나지만 대부분 새끼를 낳지 못해요. 그래서 말과 당나귀는 다른 종이에요.' : '둘 사이에서는 자손이 태어나지 않아요. 다른 종이에요.';
    msg(good ? (sure ? '정답! ' : '맞았지만 결정적인 단서가 없었어요. ') + (this.prac ? '' : '+' + gain + '점 ') + why : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return; const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.card(i))) this.open[i] = true;
    for (let i = 0; i < 2; i++) if (hit(this.btn(i))) this.confirm(i);
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(), L = window.LF5, c = this.cs; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    [[c.a, 390, false], [c.b, 710, true]].forEach((q) => { cx.fillStyle = '#eeede2'; SK_RR(q[1] - 135, 64, 270, 162, 14); cx.fill(); L.animal(cx, q[0], q[1], 136, .76, q[2]); cx.fillStyle = 'rgba(11,19,32,.85)'; SK_RR(q[1] - 70, 190, 140, 32, 8); cx.fill(); text(L.NM[q[0]], q[1], 214, '#fff', 22, 'center'); });
    text('×', 550, 150, '#ffd60a', 50, 'center');
    const nm = ['먹이', '사는 곳', '자손', '자손의 번식'];
    for (let i = 0; i < 4; i++) { const b = this.card(i), on = this.open[i] || !!this.res, m = b.x + b.w / 2; cx.fillStyle = on ? '#1a2536' : '#2c2c2e'; SK_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = this.open[i] ? '#64aaff' : '#58585c'; cx.lineWidth = 2; cx.stroke();
      text((i + 1) + ' · ' + nm[i], m, b.y + 36, on ? '#8cc2ff' : '#ffd60a', 24, 'center');
      if (!on) { text('?', m, b.y + 160, '#6c6c70', 80, 'center'); text('눌러서 열기', m, b.y + 224, '#c7c7cc', 21, 'center'); continue; }
      if (i === 0) { text(c.fa === c.fb ? '같아요' : '달라요', m, b.y + 130, '#fff', 40, 'center'); text(c.fa === c.fb ? c.fa : c.fa + ' / ' + c.fb, m, b.y + 190, '#c7d2e0', 20, 'center'); }
      if (i === 1) { text(c.pa === c.pb ? '같은 곳' : '다른 곳', m, b.y + 130, '#fff', 40, 'center'); text(c.pa === c.pb ? c.pa : c.pa + ' / ' + c.pb, m, b.y + 190, '#c7d2e0', 20, 'center'); }
      if (i === 2) { if (c.kid) { cx.fillStyle = '#eeede2'; SK_RR(b.x + 30, b.y + 54, b.w - 60, 132, 10); cx.fill(); L.animal(cx, c.kid, m, b.y + 124, .55); text('자손이 태어나요', m, b.y + 224, '#fff', 23, 'center'); } else { text('×', m, b.y + 140, '#ff8a80', 76, 'center'); text('태어나지 않아요', m, b.y + 224, '#fff', 23, 'center'); } }
      if (i === 3) { if (!c.kid) { text('—', m, b.y + 140, '#aeb8c6', 60, 'center'); text('자손이 없어요', m, b.y + 224, '#fff', 23, 'center'); } else { text(c.same ? '낳아요' : '못 낳아요', m, b.y + 130, c.same ? '#7cf29a' : '#ffb4a8', 40, 'center'); text(c.same ? '자손도 새끼를 낳아요' : '대부분 새끼를 못 낳아요', m, b.y + 190, '#fff', 21, 'center'); } }
    }
    ['같은 종', '다른 종'].forEach((s, i) => { const b = this.btn(i), r = this.res, right = r && (i === 0) === !!c.same, wrong = r && r.say === i && !right;
      cx.fillStyle = right ? '#1f6a3a' : wrong ? '#6a2626' : r ? '#2c2c2e' : '#0A84FF'; SK_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); if (right) { cx.strokeStyle = '#7cf29a'; cx.lineWidth = 4; cx.stroke(); }
      text(s + (r && r.say === i ? (this.prac ? '' : '  ' + (r.gain > 0 ? '+' : '') + r.gain + '점') : ''), b.x + b.w / 2, b.y + 63, '#fff', 36, 'center'); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.samekind = function () {
  const s = SK_STAT;
  if (s.mule) return { weak: '노새가 태어나는 말과 당나귀', hint: '자손이 태어나는 것만으로는 부족해요. 그 자손이 새끼를 낳을 수 있어야 같은 종이에요.' };
  if (s.look) return { weak: '닮은 모습·먹이·사는 곳으로 판단하기', hint: '닮았거나 같은 곳에 살거나 같은 것을 먹어도 다른 종일 수 있어요. 자손과 자손의 번식을 확인해요.' };
  if (s.lucky) return { weak: '결정적인 단서 없이 짐작하기', hint: '같은 종인지는 자손이 새끼를 낳는지로 확인해요.' };
  return { hint: s.hit && s.open / s.hit > 1.5 ? '모두 맞혔어요. 「자손의 번식」 하나로도 알 수 있었어요.' : '모두 맞혔어요. 단서도 아껴 썼어요.' };
};

/* ---------- 생물의 구성과 다양성 6차시 · 어느 계일까? (확신 걸기) ----------
   생물 그림과 관찰 기록 세 줄을 보고, 확신 카드(1·2·3)를 먼저 고른 뒤 다섯 계 가운데 하나를 누름.
   맞히면 건 수만큼 +, 틀리면 (건 수 − 1)만큼 −. 60초. 맨 처음 두 문제는 연습(기록 없음).
   과학 약속: 5계는 나란한 무리. 스트렙토미세스는 쓰지 않음. 정답과 까닭은 고른 뒤에만. */
const KG_STAT = { miss: {}, hit: 0, big: 0 };
const KG_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const KG_WHY = ['핵이 없으면 원핵생물계예요.', '핵은 있지만 균사·발달한 기관이 없고 식물·동물·균에 들지 않아요.', '몸이 균사로 되어 있고 광합성을 안 하면 균계예요.', '기관이 발달했고 광합성을 하면 식물계예요.', '세포벽이 없고 먹이를 먹으면 동물계예요.'];
const KGG = { gate: true, id: 'kingdom', n: 1, title: '어느 계일까?', link: '6차시 생물의 5계',
  how: '생물과 관찰 기록을 봐요. 먼저 얼마나 자신 있는지 1·2·3 가운데 하나를 걸고, 계 이름을 눌러요. 맞히면 건 만큼 점수를 얻고, 틀리면 1을 걸었을 때 0점, 2는 1점, 3은 2점을 잃어요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 광합성을 해서 미역을 식물계로 골랐어요. 다음에는 기관이 발달했는지 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  chip(i) { return { x: 500 + i * 196, y: 340, w: 180, h: 74 }; },
  btn(i) { return { x: 14 + i * 216, y: 462, w: 208, h: 140 }; },
  init() {
    this.prac = !KGG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; KG_STAT.miss = {}; KG_STAT.hit = 0; KG_STAT.big = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.res = null; this.bet = 0; this.bag = []; this.last = null; this.pracN = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 걸고 계를 골라요.' : '확신을 먼저 걸고 계를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.pracN >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 생물 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (KGG._pracDone) return; KGG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) this.bag = Object.keys(window.LF6.SP).sort(() => Math.random() - .5);
    let k = this.bag.pop(); if (k === this.last && this.bag.length) { this.bag.unshift(k); k = this.bag.pop(); }
    if (this.prac) k = this.pracN ? 'shiitake' : 'kelp';
    this.last = k; this.cur = k; this.res = null; this.bet = 0; this.round++;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e), hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.chip(i))) { this.bet = i + 1; msg(this.bet + '을 걸었어요. 이제 계를 골라요.', ''); return; }
    for (let i = 0; i < 5; i++) if (hit(this.btn(i))) { if (!this.bet) { msg('먼저 1·2·3 가운데 하나를 걸어요.', 'no'); return; } this.answer(i); return; }
  },
  answer(i) {
    const sp = window.LF6.SP[this.cur], good = i === sp.k, gain = good ? this.bet : -(this.bet - 1);
    this.res = { say: i, good, gain };
    if (this.prac) this.pracN++; else { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; KG_STAT.hit++; } else { KG_STAT.miss[sp.k] = (KG_STAT.miss[sp.k] || 0) + 1; if (this.bet === 3) KG_STAT.big++; } }
    msg((good ? '정답! ' : '아쉬워요. ') + (this.prac ? '' : (gain > 0 ? '+' : '') + gain + '점 · ') + KG_WHY[sp.k], good ? 'ok' : 'no');
    this.pause = good ? 1.8 : 3.8;
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(), L = window.LF6, sp = L.SP[this.cur]; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#eeede2'; KG_RR(20, 70, 440, 360, 18); cx.fill(); L.org(cx, this.cur, 240, 220, 1.7); text(sp.nm, 240, 404, '#2a241b', 36, 'center');
    cx.fillStyle = '#1a2536'; KG_RR(484, 70, 596, 210, 16); cx.fill(); text('관찰 기록', 508, 108, '#8cc2ff', 24, 'left');
    sp.obs.forEach((o, i) => text('· ' + o, 508, 158 + i * 46, '#fff', 30, 'left'));
    text('얼마나 자신 있나요?', 782, 320, '#ffd60a', 26, 'center');
    for (let i = 0; i < 3; i++) { const b = this.chip(i), on = this.bet === i + 1; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; KG_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 2; cx.stroke(); text((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 48, on ? '#1a1400' : '#fff', 30, 'center'); }
    L.KD.forEach((d, i) => { const b = this.btn(i), r = this.res, right = r && i === sp.k, wrong = r && r.say === i && !right; cx.fillStyle = r && !right && !wrong ? '#2c2c2e' : wrong ? '#6a2626' : d.col; KG_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); if (right) { cx.strokeStyle = '#fff'; cx.lineWidth = 6; cx.stroke(); } text(d.nm, b.x + b.w / 2, b.y + 82, '#fff', 30, 'center'); if (right) text('정답', b.x + b.w / 2, b.y + 122, '#fff', 22, 'center'); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kingdom = function () {
  const N = ['원핵생물계', '원생생물계', '균계', '식물계', '동물계'], m = KG_STAT.miss;
  let w = null; Object.keys(m).forEach((i) => { if (w === null || m[i] > m[w]) w = i; });
  if (w === null) return { hint: KG_STAT.hit ? '모두 맞혔어요. 어떤 기록이 결정적이었는지 말해 봐요.' : '관찰 기록을 먼저 읽고 골라 봐요.' };
  return { weak: N[w] + ' 생물', hint: KG_WHY[w] };
};

/* ---------- 생물의 구성과 다양성 7차시 · 몇 종류가 흔들릴까 (손맛 조준) ----------
   그물에서 빠진 생물(빨간 ×)을 보고, [누르고 있기] 단추를 꾹 눌러 바늘을 올려
   「함께 사라질 수 있는 생물의 수」(0~4)에서 손을 뗌. 뗀 뒤에 그물이 차례로 바뀜.
   딱 맞히면 3점, 하나 차이 1점. 60초. 맨 처음 두 문제는 연습(기록 없음).
   과학 약속: 먹이가 모두 사라진 생물만 센다(예시 모형). 결과는 손을 뗀 뒤에만. */
const WA_STAT = { hit: 0, over: 0, under: 0 };
const WA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
/* [그물 번호, 빼는 생물] */
const WA_CASES = [[0, 'grass'], [0, 'hopper'], [0, 'frog'], [0, 'snake'], [0, 'hawk'], [1, 'grass'], [1, 'oak'], [1, 'frog'], [1, 'hopper'], [1, 'snake'], [1, 'flower']];
const WAG = { gate: true, id: 'webaim', n: 1, title: '몇 종류가 흔들릴까?', link: '7차시 생물다양성보전의 필요성',
  how: '그물에서 한 생물(빨간 ×)이 사라졌어요. 먹이가 모두 없어져 함께 사라질 수 있는 생물은 몇 종류일까요? [누르고 있기]를 꾹 눌러 바늘을 올리고, 알맞은 수에서 손을 떼요. 딱 맞으면 3점, 하나 차이면 1점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 그물이 복잡한데도 많이 사라진다고 골랐어요. 다음에는 다른 먹이가 남아 있는지 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  btn() { return { x: 776, y: 488, w: 304, h: 116 }; },
  init() {
    this.prac = !WAG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; WA_STAT.hit = 0; WA_STAT.over = 0; WA_STAT.under = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bag = []; this.last = null; this.pracN = 0; this.hold = false; this.val = 0; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 꾹 눌러 수를 정하고 떼요.' : '남아 있는 다른 먹이를 잘 살펴요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw;
      if (this.hold) this.val = Math.min(4, this.val + raw * 1.7);
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.pracN >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '딱 맞힌 그물 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WAG._pracDone) return; WAG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) this.bag = WA_CASES.slice().sort(() => Math.random() - .5);
    let q = this.bag.pop(); if (q === this.last && this.bag.length) { this.bag.unshift(q); q = this.bag.pop(); }
    if (this.prac) q = this.pracN ? WA_CASES[7] : WA_CASES[2];
    this.last = q; this.q = q; this.res = null; this.val = 0; this.round++; this.r = window.LF7.spread(window.LF7.WEBS[q[0]], q[1]);
  },
  down(e) { if (this.done || this.res || this.pause > 0) return; const p = this.p(e), b = this.btn(); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.hold = true; this.val = 0; } },
  move() {},
  up() {
    if (!this.hold || this.done || this.res) return; this.hold = false;
    const say = Math.min(4, Math.floor(this.val + .25)), a = this.r.gone.length, d = Math.abs(say - a), gain = d === 0 ? 3 : d === 1 ? 1 : 0;
    this.val = say; this.res = { say, gain }; this.t = 0;
    if (this.prac) this.pracN++; else { this.score += gain; if (!d) { this.hit++; WA_STAT.hit++; } else if (say > a) WA_STAT.over++; else WA_STAT.under++; }
    const names = this.r.gone.map((k) => window.LF7.NM[k]).join(', ');
    msg((d === 0 ? '딱 맞았어요! ' : d === 1 ? '하나 차이예요. ' : '아쉬워요. ') + (this.prac ? '' : '+' + gain + '점 · ') + (a ? names + '까지 ' + a + '종류가 사라질 수 있어요.' : '다른 먹이가 남아 함께 사라지는 생물이 없어요.'), d === 0 ? 'ok' : 'no');
    this.pause = 3.6;
  },
  draw() {
    const k = this.sc(), L = window.LF7, web = L.WEBS[this.q[0]]; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '그물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.save(); cx.translate(8, 58); cx.scale(.78, .82); L.drawWeb(cx, web, this.q[1], this.res ? this.r : { gone: [], less: [], more: [] }, this.res ? Math.floor(this.t / .5) : 0); cx.restore();
    text('함께 사라질 수 있는 생물', 928, 100, '#ffd60a', 24, 'center');
    for (let i = 0; i <= 4; i++) { const y = 440 - i * 68, on = Math.floor(this.val + .25) === i && (this.hold || this.res), ans = this.res && i === this.r.gone.length; cx.fillStyle = ans ? '#1f8a45' : on ? '#ffd60a' : '#2c2c2e'; WA_RR(840, y - 30, 176, 58, 12); cx.fill(); text(i + '종류', 928, y + 10, on && !ans ? '#1a1400' : '#fff', 30, 'center'); if (ans) text('정답', 1052, y + 8, '#7cf29a', 22, 'center'); }
    if (!this.res) { const y = 440 - this.val * 68; cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(830, y); cx.lineTo(806, y - 15); cx.lineTo(806, y + 15); cx.closePath(); cx.fill(); }
    const b = this.btn(); cx.fillStyle = this.res ? '#2c2c2e' : this.hold ? '#0060c0' : '#0A84FF'; WA_RR(b.x, b.y, b.w, b.h, 20); cx.fill(); text(this.hold ? '떼면 결정!' : '누르고 있기', b.x + b.w / 2, b.y + 70, '#fff', 36, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.webaim = function () {
  const s = WA_STAT;
  if (s.over > s.under) return { weak: '남은 먹이를 지나치기', hint: '먹이가 하나라도 남아 있으면 바로 사라지지는 않아요. 화살표를 모두 따라가 봐요.' };
  if (s.under) return { weak: '줄줄이 번지는 영향', hint: '먹이가 사라진 생물을 먹던 생물도 살펴봐요. 영향은 한 단계에서 끝나지 않아요.' };
  return { hint: s.hit ? '잘 맞혔어요. 어떤 그물이 더 잘 버텼는지 말해 봐요.' : '바늘이 알맞은 수에 왔을 때 손을 떼요.' };
};

/* ---------- 생물의 구성과 다양성 8차시 · 생물 지킴이 (반 협동 보스전, 단원 마무리) ----------
   반 전체가 생물의 살 곳을 삼키는 「회색 먹보」와 싸운다. 문제 세 갈래를 모둠마다 다른 차례로 푼다.
   ① 그림 보고 감소 원인 고르기 ② 원인에 알맞은 노력 고르기 ③ 단원 전체 옳은 것 고르기.
   보스 체력이 「마지막 한 방」 아래면 실천을 누가 하는지 고르는 문제.
   개인 기록 = 60초 동안 맞힌 점수(마지막 한 방 2점). 처음 세 문제는 연습. 7차시 손맛 조준과 다름. */
const KP_STAT = { cause: [0, 0], fix: [0, 0], unit: [0, 0], fin: [0, 0] };
const KP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const KP_KIND = ['cause', 'fix', 'unit'];
const KP_UNIT = [['세포에 대해 옳은 것은?', '생물을 이루는 기본 단위예요', '식물에만 있어요'], ['동물의 몸에 있는 단계는?', '기관계', '조직계'], ['변이에 대해 옳은 것은?', '같은 종류 안에서 나타나는 차이예요', '다른 종류끼리의 차이예요'], ['같은 종이라고 할 수 있는 것은?', '번식 능력이 있는 자손을 낳아요', '생김새가 닮았어요'], ['세균이 속하는 계는?', '원핵생물계', '균계'], ['버섯이 속하는 계는?', '균계', '식물계'], ['생태계평형이 잘 유지되는 곳은?', '생물 종류가 많은 곳', '생물 종류가 적은 곳'], ['생물다양성을 지키면 좋은 점은?', '식량과 약의 재료를 얻어요', '생물 사이의 관계가 사라져요']];
const KP_ACT = [['야생 생물 캐 오지 않기', 0], ['반려 외래종 버리지 않기', 0], ['국립공원 지정하기', 1], ['생태통로 설치하기', 1], ['생물다양성협약 맺기', 2], ['람사르 협약 맺기', 2]];
function KP_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = window.LF8.CAUSE;
  if (kind === 'cause' || kind === 'fix') {
    const k = I(4), others = shuf([0, 1, 2, 3].filter((v) => v !== k)).slice(0, 2), ids = shuf([k].concat(others));
    if (kind === 'cause') return { kind, k, q: C[k].what, sub: '생물다양성이 줄어드는 원인은?', opts: ids.map((v) => C[v].nm), ans: ids.indexOf(k), why: C[k].nm + '의 예예요.', hint: '그림에서 무엇이 달라졌는지 봐요.' };
    return { kind, k, q: C[k].nm, sub: '가장 알맞은 노력은?', opts: ids.map((v) => C[v].fix), ans: ids.indexOf(k), why: C[k].done + '.', hint: '원인을 직접 줄이는 것을 골라요.' };
  }
  if (kind === 'unit') { const u = KP_UNIT[I(KP_UNIT.length)], sw = I(2); return { kind, q: u[0], sub: '단원 정리', opts: sw ? [u[2], u[1]] : [u[1], u[2]], ans: sw ? 1 : 0, why: u[1] + '.', hint: '단원에서 해 본 실험을 떠올려 봐요.' }; }
  const a = KP_ACT[I(KP_ACT.length)];
  return { kind: 'fin', q: '「' + a[0] + '」', sub: '주로 누가 하는 실천일까요?', opts: ['개인', '사회·국가', '국제'], ans: a[1], why: '개인, 사회·국가, 국제가 함께해야 해요.', hint: '나 혼자 할 수 있는 일인지 생각해 봐요.' };
}
const KPG = { gate: true, id: 'keeper', n: 8, title: '생물 지킴이', link: '8차시 보전 방법과 단원 정리',
  how: '반 전체가 서식지를 삼키는 회색 먹보와 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 외래종 문제인데 온실 기체 줄이기를 골랐어요. 다음에는 원인을 직접 줄이는 방법인지 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !KPG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !KPG._hooked) { KPG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== KPG._lastHp) { KPG._lastHp = h; KPG._fresh = true; } }); }
    KPG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (KPG._fresh) { KPG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 회색 먹보를 물리쳤어요!' : '먹보 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (KPG._pracDone) return; KPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : KP_KIND[(this.team + this.qn) % 3];
    this.q = KP_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 112 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = KP_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('회색 먹보를 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  eater(x, y, t) { const w = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + w);
    cx.fillStyle = '#8b929c'; cx.beginPath(); cx.moveTo(-46, 30); cx.bezierCurveTo(-58, -6, -40, -30, -26, -24); cx.bezierCurveTo(-22, -48, 14, -50, 22, -28); cx.bezierCurveTo(46, -36, 60, 0, 46, 30); cx.bezierCurveTo(24, 42, -26, 42, -46, 30); cx.fill();
    cx.fillStyle = '#fff'; [-14, 16].forEach((a) => { cx.beginPath(); cx.ellipse(a, -12, 9, 8, 0, 0, 6.2832); cx.fill(); }); cx.fillStyle = '#1c1c1e'; [-13, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -10, 4, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#2b1216'; cx.beginPath(); cx.moveTo(-24, 8); cx.bezierCurveTo(-8, 30, 12, 30, 28, 8); cx.bezierCurveTo(10, 16, -8, 16, -24, 8); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q || !window.LF8) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; KP_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 114); cx.scale(.74, .74); this.eater(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '회색 먹보를 물리쳤어요!' : '회색 먹보' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; KP_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { KP_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    if (q.kind === 'cause' || q.kind === 'fix') { cx.save(); cx.translate(60, 188); window.LF8.scene(cx, q.k, 396, 270, this.t, false); cx.restore(); text(q.sub, 780, 260, '#ffd60a', 32, 'center');
      const words = q.q.split(' '), lines = ['']; cx.font = '800 32px Pretendard Variable, Pretendard, system-ui'; words.forEach((w) => { const t2 = (lines[lines.length - 1] + ' ' + w).trim(); if (cx.measureText(t2).width > 540 && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t2; });
      lines.forEach((s, i) => text(s, 780, 340 + i * 48, '#fff', 32, 'center')); }
    else { text(q.sub, 550, 250, '#ffd60a', 30, 'center'); text(q.q, 550, 340, '#fff', 40, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; KP_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const label = q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''); let px = 32; cx.font = '800 32px Pretendard Variable, Pretendard, system-ui'; while (px > 18 && cx.measureText(label).width * px / 32 > bt.w - 24) px -= 2;
      text(label, bt.x + bt.w / 2, bt.y + 68, '#fff', px, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.keeper = function () {
  const nm = { cause: '감소 원인 구별하기', fix: '원인에 맞는 노력 고르기', unit: '단원 개념', fin: '실천의 주체' },
    tip = { cause: '무엇이 달라져서 살기 어려워졌는지 봐요.', fix: '원인을 직접 줄이는 방법인지 확인해 봐요.', unit: '틀린 내용의 차시를 다시 열어 봐요.', fin: '혼자 할 수 있는지, 법이나 나라 사이 약속이 필요한지 생각해요.' };
  let worst = null, wr = 0; Object.keys(KP_STAT).forEach((k) => { const s = KP_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '원인을 알면 알맞은 노력이 보여요.' };
};

const GAMES = { cellcase: CCG, whose: WHG, zoomin: ZIG, samesame: SSG, samekind: SKG, kingdom: KGG, webaim: WAG, keeper: KPG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
