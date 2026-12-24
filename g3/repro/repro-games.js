/* 자극과 반응 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 생식과 유전 1차시 · 우무 확신 걸기 (확신 걸기: 답하기 전에 확신 카드를 건다) ----------
   핵심 관계: 크기가 작을수록 부피에 대한 표면적의 비가 크다. 자르면 부피는 같고 표면적은 늘어난다.
   A · B · 같아요. 확신 1·2·3 = +1/0 · +2/−1 · +3/−2. 60초, 연습 2문제. 그림은 rp1-core.js(RP1) */
const AG_STAT = { ratio: 0, sum: 0, dye: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="agar"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="agar"] .ghud,.gm[data-game="agar"] .ghud *{font-size:30px!important}.gm[data-game="agar"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="agar"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="agar"] .gnote{font-size:24px}.gm[data-game="agar"] .gside .small{font-size:23px}' +
    '.gm[data-game="agar"] .gb{min-height:68px;font-size:26px}.gm[data-game="agar"].playing .ghow{display:none}' +
    '#sc-game[data-game="agar"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="agar"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
/* 한 쪽: {s: 한 변(cm), n: 개수} */
const AG_Q = [
  { k: 'ratio', q: '부피에 대한 표면적의 비가 더 큰 쪽은?', A: { s: 1, n: 1 }, B: { s: 3, n: 1 } },
  { k: 'sum', q: '표면적을 모두 더한 값이 더 큰 쪽은?', A: { s: 2, n: 1 }, B: { s: 1, n: 8 } },
  { k: 'dye', q: '색소 용액에 10분 담그면 가운데까지 물드는 쪽은?', A: { s: 2, n: 1 }, B: { s: 1, n: 1 } },
  { k: 'sum', q: '전체 부피가 더 큰 쪽은?', A: { s: 2, n: 1 }, B: { s: 1, n: 8 }, v: 1 },
  { k: 'ratio', q: '부피에 대한 표면적의 비가 더 큰 쪽은?', A: { s: 1, n: 8 }, B: { s: 1, n: 1 } },
  { k: 'ratio', q: '부피에 대한 표면적의 비가 더 큰 쪽은?', A: { s: 4, n: 1 }, B: { s: 2, n: 8 } },
  { k: 'sum', q: '표면적을 모두 더한 값이 더 큰 쪽은?', A: { s: 1, n: 8 }, B: { s: 2, n: 2 } },
  { k: 'sum', q: '표면적을 모두 더한 값이 더 큰 쪽은?', A: { s: 1, n: 4 }, B: { s: 2, n: 1 } },
  { k: 'dye', q: '물질이 겉에서 가운데까지 더 빨리 닿는 쪽은?', A: { s: 1, n: 1 }, B: { s: 3, n: 1 } },
  { k: 'dye', q: '색소 용액에 10분 담그면 가운데까지 물드는 쪽은?', A: { s: 1, n: 8 }, B: { s: 1, n: 1 } },
  { k: 'ratio', q: '물질 교환이 더 잘 이루어지는 세포 모형은?', A: { s: 3, n: 1 }, B: { s: 1.5, n: 8 } }
];
const agVal = (o) => ({ v: o.n * o.s * o.s * o.s, sa: o.n * 6 * o.s * o.s, r: 6 / o.s });
function agAns(q) {
  const a = agVal(q.A), b = agVal(q.B);
  if (q.k === 'dye') { const x = q.A.s, y = q.B.s; return x === y ? 2 : x < y ? 0 : 1; }
  const x = q.v ? a.v : q.k === 'sum' ? a.sa : a.r, y = q.v ? b.v : q.k === 'sum' ? b.sa : b.r;
  return Math.abs(x - y) < 1e-6 ? 2 : x > y ? 0 : 1;
}
const AGAR = { gate: true, id: 'agar', title: '우무 확신 걸기', link: '1차시 세포분열이 필요한 까닭',
  how: '① 확신 카드를 먼저 걸어요(1·2·3). ② A, B, 같아요 가운데 골라요. 맞으면 건 만큼 얻고, 틀리면 (건 수 − 1)만큼 잃어요.',
  note: '우무 조각 그림이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 조각이 많으면 비가 크다고 생각했는데, 크기가 같은 조각은 개수가 늘어도 비가 같았어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  BET: [0, 1, 2].map((i) => ({ x: 214 + i * 232, y: 428, w: 208, h: 70 })),
  ANS: [{ x: 30, y: 518, w: 340, h: 92 }, { x: 730, y: 518, w: 340, h: 92 }, { x: 390, y: 518, w: 320, h: 92 }],
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP1; if (S) { S.pieces(cx, S.iso(170, 250, 66), [0, 0, 0], [0, 0, 0]); S.pieces(cx, S.iso(930, 250, 56), [1, 1, 1], [1, 1, 1]); }
    this.fit('우무 확신 걸기', 550, 110, 700, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 540, 800, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !AGAR._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; AG_STAT.ratio = 0; AG_STAT.sum = 0; AG_STAT.dye = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0; this.at = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신부터 걸어요.' : '확신부터 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.at += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판은 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (AGAR._pracDone) return; AGAR._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.bet = 0; this.at = 0;
    if (this.prac) this.cur = AG_Q[this.round === 1 ? 0 : 1];
    else { if (!this.bag.length) this.bag = AG_Q.slice().sort(() => Math.random() - .5); this.cur = this.bag.pop(); }
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.BET[i])) { this.bet = i + 1; msg('이제 답을 골라요.'); this.draw(); return; }
    for (let i = 0; i < 3; i++) if (inb(this.ANS[i])) {
      if (!this.bet) { msg('확신 카드를 먼저 걸어요!', 'no'); return; }
      const ok = i === agAns(this.cur), add = ok ? this.bet : -(this.bet - 1);
      if (!this.prac) { this.score += add; if (ok) this.hit++; else AG_STAT[this.cur.k]++; }
      this.res = { ok, pick: i }; this.pause = 2.8; this.at = 0;
      msg((ok ? '맞았어요 ' : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  side(o, ox, label) {
    const S = window.RP1, u = Math.min(52, 150 / (o.s * (o.n === 8 ? 2.6 : o.n > 1 ? 2.2 : 1.6)));
    const k = o.n === 8 ? [1, 1, 1] : o.n === 4 ? [1, 1, 0] : o.n === 2 ? [1, 0, 0] : [0, 0, 0];
    this.box(ox - 255, 100, 510, 318, '#14263a', '#3b5572', 2);
    this.fit(label + ' · 한 변 ' + o.s + ' cm ' + o.n + '개', ox, 138, 480, 30, '#fff', 900);
    const P = S.iso(ox, 0, u), a = o.s, g = .3 * a, L = [];
    for (let i = 0; i <= k[0]; i++) for (let j = 0; j <= k[1]; j++) for (let m = 0; m <= k[2]; m++) L.push([i * (a + g), j * (a + g), m * (a + g * .8), i + j + m]);
    const W3 = a * (1 + k[0]) + g * k[0], D3 = a * (1 + k[1]) + g * k[1], H3 = a * (1 + k[2]) + g * .8 * k[2];
    const cy = (this.res ? 222 : 272), mid = (W3 + D3) / 4 * u - H3 / 2 * u;
    const sc = this.res ? .7 : 1;
    cx.save(); cx.translate(ox, cy); cx.scale(sc, sc); cx.translate(-ox - (W3 - D3) / 2 * .866 * u, -mid);
    L.sort((p, q) => p[3] - q[3]).forEach((p) => S.block(cx, P, p[0], p[1], p[2], a, a, a));
    cx.restore();
    if (this.res) {
      const v = agVal(o), f = (n) => Math.round(n * 100) / 100;
      if (this.cur.k === 'dye') { S.section(cx, ox, 348, a, Math.min(40, 90 / a), S.depth(Math.min(10, this.at * 7))); this.fit('단면', ox - 150, 356, 100, 28, '#cfe0ff'); }
      else { this.fit('표면적 ' + f(v.sa) + ' · 부피 ' + f(v.v), ox, 350, 480, 30, '#ffd60a'); this.fit('표면적÷부피 ' + f(v.r), ox, 394, 480, 32, '#7cf29a'); }
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!window.RP1 || !q) { cx.restore(); return; }
    this.fit(q.q, 550, 84, 1060, 36, '#ffd60a', 900);
    this.side(q.A, 275, 'A'); this.side(q.B, 825, 'B');
    this.fit('확신', 140, 475, 130, 34, '#cfe0ff', 900);
    this.BET.forEach((b, i) => { const on = this.bet === i + 1; this.box(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#243449', '#ffd60a', on ? 5 : 2); this.fit(['1 · 글쎄', '2 · 아마', '3 · 확실'][i], b.x + b.w / 2, b.y + 47, b.w - 16, 32, on ? '#111' : '#fff', 900); });
    const ans = agAns(q);
    this.ANS.forEach((b, i) => { const col = r ? (i === ans ? '#1f8a3f' : i === r.pick ? '#a3352c' : '#2c3a4e') : '#0a66c2'; this.box(b.x, b.y, b.w, b.h, col, '#fff', 3); this.fit(['A', 'B', '같아요'][i] + (r && i === ans ? ' ✓' : ''), b.x + b.w / 2, b.y + 60, b.w - 20, 40, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.agar = function () {
  const S = AG_STAT;
  if (!S.ratio && !S.sum && !S.dye) return { hint: '표면적과 부피의 관계를 잘 썼어요.' };
  if (S.ratio >= S.sum && S.ratio >= S.dye) return { weak: '부피에 대한 표면적의 비', hint: '비는 조각의 개수가 아니라 조각 하나의 크기에 따라 달라져요. 작을수록 커요.' };
  if (S.sum >= S.dye) return { weak: '전체 표면적과 부피', hint: '자르면 부피는 그대로이고, 새로 생긴 겉면만큼 표면적이 늘어나요.' };
  return { weak: '가운데까지 물드는 조각', hint: '작은 조각은 겉에서 가운데까지의 거리가 짧아요.' };
};

const GAMES = { agar: AGAR }; let G = GAMES[root.dataset.game]; if (!G) return;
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
