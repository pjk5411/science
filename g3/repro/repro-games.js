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

/* ---------- 생식과 유전 10차시 · 뒤죽박죽 유전 괴물 (반 협동 보스전) ----------
   ▲ 생식세포 · ● 자손의 모습 · ■ 유전 원리, 마지막 한 방 ★ 유전자형에 맞는 동물 그림 네 장에서 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 rp10-core.js(RP10).
   만든 사람: jaeverse 과학 박재국 */
const MX_STAT = { gam: [0, 0], kid: [0, 0], rule: [0, 0], fin: [0, 0] };
const MX_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MX_KIND = ['gam', 'kid', 'rule'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] · fin 은 [묻는 말, 옳은 그림, 틀린 그림 셋, 까닭] */
const MX_BANK = {
  gam: [
    ['RrYy 완두의 생식세포가 될 수 있는 것은?', 'Ry', 'Rr', 'Yy', '모양 유전자 하나와 색 유전자 하나예요.'],
    ['RrYy 완두가 만드는 생식세포는 몇 가지?', '4가지', '2가지', '16가지', 'RY, Ry, rY, ry예요.'],
    ['rrYy 완두가 만드는 생식세포는?', 'rY, ry', 'rr, Yy', 'RY, ry', 'r은 꼭 들어가고 Y 또는 y가 함께 가요.'],
    ['RRYy 완두가 만드는 생식세포는?', 'RY, Ry', 'RR, Yy', 'RY, ry', 'R은 꼭 들어가고 Y 또는 y가 함께 가요.'],
    ['LlBB인 동물의 생식세포는?', 'LB, lB', 'Ll, BB', 'LW, lB', '쌍마다 하나씩 들어가요.'],
    ['llWW인 동물의 생식세포는 몇 가지?', '1가지', '2가지', '4가지', 'lW 한 가지예요.']],
  kid: [
    ['LlWB인 동물의 모습은?', '긴 털, 검은 반점', '긴 털, 흰색', '짧은 털, 검은 반점', 'L이 있으면 긴 털, WB는 검은 반점이에요.'],
    ['llWW인 동물의 모습은?', '짧은 털, 흰색', '긴 털, 흰색', '짧은 털, 검은색', 'll은 짧은 털, WW는 흰색이에요.'],
    ['생식세포 LW와 lB가 수정한 자손은?', 'LlWB', 'LLWB', 'llWW', '하나씩 물려받아 쌍을 이뤄요.'],
    ['llWW × llBB의 자손의 모습은?', '짧은 털, 검은 반점', '짧은 털, 흰색', '짧은 털, 검은색', '자손은 모두 llWB예요.'],
    ['rrYy인 완두씨의 모습은?', '주름지고 노란색', '둥글고 노란색', '주름지고 초록색', 'rr은 주름진, Y가 있으면 노란색이에요.'],
    ['Rryy인 완두씨의 모습은?', '둥글고 초록색', '둥글고 노란색', '주름지고 초록색', 'R이 있으면 둥근, yy는 초록색이에요.']],
  rule: [
    ['두 형질의 유전자 쌍이 서로 영향 없이 나뉘는 원리는?', '독립의 법칙', '우열의 원리', '분리의 법칙', '두 쌍이 각각 따로 분리돼요.'],
    ['쌍인 대립유전자가 서로 다른 생식세포로 가는 원리는?', '분리의 법칙', '독립의 법칙', '우열의 원리', '한 생식세포에는 하나만 가요.'],
    ['털 색 대립유전자 W와 B의 관계는?', '우열 관계가 없다', 'W가 우성이다', 'B가 우성이다', 'WB는 검은 반점이에요.'],
    ['RrYy끼리 교배한 자손의 둥근 것 : 주름진 것은?', '약 3 : 1', '약 9 : 1', '약 1 : 1', '모양만 따로 세면 3 : 1이에요.'],
    ['나무 막대를 하나씩 뽑는 것은 무엇을 나타낼까?', '생식세포에 담기', '수정', 'DNA 복제', '대립유전자가 하나씩 들어가요.'],
    ['뽑은 막대끼리 짝짓는 것은 무엇을 나타낼까?', '수정', '감수분열', '체세포분열', '생식세포 두 개가 만나요.']],
  fin: [
    ['llWB인 동물은?', 'sM', 'LM', 'sW', 'sB', '짧은 털에 검은 반점이에요.'],
    ['LlWW인 동물은?', 'LW', 'sW', 'LM', 'LB', '긴 털에 흰색이에요.'],
    ['LLBB인 동물은?', 'LB', 'sB', 'LM', 'LW', '긴 털에 검은색이에요.'],
    ['llBB인 동물은?', 'sB', 'LB', 'sM', 'sW', '짧은 털에 검은색이에요.']]
};
/* 그림: 첫 글자 = 털 길이(L 긴 털 · s 짧은 털), 둘째 = 털 색(W 흰색 · M 검은 반점 · B 검은색) */
const MX_PIC = (x, y, key) => { window.RP10.pet(cx, x, y + 6, .84, key[0], key[1]); };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="mixm"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mixm"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const MXG = { gate: true, id: 'mixm', n: 10, title: '뒤죽박죽 유전 괴물', link: '10차시 멘델의 유전 원리 (2)',
  how: '반 전체가 유전자를 뒤죽박죽 섞으려는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 생식세포에 Rr이 들어간다고 골랐어요. 모양 유전자 하나와 색 유전자 하나가 들어가요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !MXG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !MXG._hooked) { MXG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== MXG._lastHp) { MXG._lastHp = h; MXG._fresh = true; } }); }
    MXG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (MXG._fresh) { MXG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '유전 괴물을 물리쳤어요!' : '유전 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (MXG._pracDone) return; MXG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : MX_KIND[(this.team + this.qn) % 3], bank = MX_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { const pics = [a[1], a[2], a[3], a[4]]; for (let j = 3; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = pics[j]; pics[j] = pics[k]; pics[k] = t; }
      this.q = { kind, q: a[0], right: a[1], pics, opts: ['A', 'B', 'C', 'D'], ans: pics.indexOf(a[1]), why: a[5] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 40 + i * 260, y: 290, w: 240, h: 300 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = MX_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('유전 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.2) * 4; cx.save(); cx.translate(x + wob, y);
    const g = cx.createRadialGradient(-10, -14, 6, 0, 0, 62); g.addColorStop(0, '#d5dde8'); g.addColorStop(1, '#66718c'); cx.fillStyle = g;
    cx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, r = 50 + Math.sin(a * 6 + t * 3) * 7; const X = Math.cos(a) * r, Y = Math.sin(a) * r * .9; if (i) cx.lineTo(X, Y); else cx.moveTo(X, Y); } cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -4, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-14, 18].forEach((a) => { cx.beginPath(); cx.arc(a, -2, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-28, -20); cx.lineTo(-6, -13); cx.moveTo(30, -20); cx.lineTo(8, -13); cx.stroke(); cx.beginPath(); cx.arc(0, 26, 12, 3.6, 5.8); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; MX_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '유전 괴물을 물리쳤어요!' : '유전 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; MX_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { MX_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; MX_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = showOk ? 5 : 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { MX_PIC(bt.x + bt.w / 2, bt.y + 128, q.pics[i]); text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + 278, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mixm = function () {
  const nm = { gam: '생식세포', kid: '자손의 모습', rule: '유전 원리', fin: '동물 그림' },
    tip = { gam: '생식세포에는 쌍마다 하나씩 들어가요.', kid: '두 형질을 하나씩 따로 확인해 봐요.', rule: '분리는 한 쌍 안에서, 독립은 두 쌍 사이에서의 이야기예요.', fin: '털 길이를 먼저, 털 색을 다음에 살펴요.' };
  let worst = null, wr = 0; Object.keys(MX_STAT).forEach((k) => { const s = MX_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '두 가지 형질을 잘 생각해 보았어요.' };
};

/* ---------- 생식과 유전 11차시 · 유전 연구 확신 걸기 (확신 걸기: 답하기 전에 확신 카드를 건다) ----------
   핵심 관계: 사람의 유전 연구가 어려운 까닭 · 가계도 기호 · 쌍둥이 일치율 해석 · 알맞은 연구 방법 고르기.
   확신 1·2·3 = +1/0 · +2/−1 · +3/−2. 60초, 연습 2문제. 자료는 모두 가상. 그림은 rp11-core.js(RP11) */
const HG_STAT = { hard: 0, ped: 0, twin: 0, how: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="hgen"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="hgen"] .ghud,.gm[data-game="hgen"] .ghud *{font-size:30px!important}.gm[data-game="hgen"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="hgen"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="hgen"] .gnote{font-size:24px}.gm[data-game="hgen"] .gside .small{font-size:23px}' +
    '.gm[data-game="hgen"] .gb{min-height:68px;font-size:26px}.gm[data-game="hgen"].playing .ghow{display:none}' +
    '#sc-game[data-game="hgen"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hgen"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
/* q 질문, o 보기, a 정답, e 까닭, 그림: sym [남, 형질] · twin [일란성, 이란성] · fam 가계도 · icon 글 */
const HG_Q = [
  { k: 'ped', q: '가계도에서 이 기호는?', sym: [true, false], o: ['남자', '여자'], a: 0, e: '남자는 사각형, 여자는 원으로 나타내요.' },
  { k: 'ped', q: '색칠한 이 기호는?', sym: [false, true], o: ['특정 형질 남자', '특정 형질 여자'], a: 1, e: '원은 여자, 다른 색은 특정 형질을 나타내요.' },
  { k: 'ped', q: '노란 선으로 이은 두 사람의 관계는?', fam: 'pair', o: ['부부', '부모와 자손'], a: 0, e: '부부는 가로선으로 이어요.' },
  { k: 'ped', q: '노란 선이 나타내는 관계는?', fam: 'child', o: ['부부', '부모와 자손'], a: 1, e: '자손은 부부를 이은 선에서 세로선으로 연결해요.' },
  { k: 'twin', q: '유전의 영향을 많이 받는 형질은 어느 결과?', icon: '일치율 비교 (가상)', o: ['일란성 0.9 · 이란성 0.4', '일란성 0.3 · 이란성 0.3'], a: 0, e: '일란성의 일치율이 훨씬 높아요.' },
  { k: 'twin', q: '이 형질의 결과를 바르게 해석하면?', twin: [.32, .29], o: ['환경의 영향이 상대적으로 크다', '유전의 영향이 상대적으로 크다'], a: 0, e: '두 무리가 비슷하게 낮아요.' },
  { k: 'twin', q: '이 형질의 결과를 바르게 해석하면?', twin: [.86, .42], o: ['환경의 영향이 상대적으로 크다', '유전의 영향이 상대적으로 크다'], a: 1, e: '일란성의 일치율이 훨씬 높아요.' },
  { k: 'twin', q: '일란성의 일치율이 1.0보다 낮다는 것은?', twin: [.7, .3], o: ['환경의 영향도 있다', '유전의 영향이 없다'], a: 0, e: '유전자 구성이 거의 같아도 형질이 다를 수 있어요.' },
  { k: 'how', q: '여러 세대에 걸쳐 형질이 전달된 모습을 보려면?', icon: '어떤 연구 방법?', o: ['가계도 조사', '쌍둥이 연구'], a: 0, e: '가계도에는 여러 세대의 관계와 형질이 나타나요.' },
  { k: 'how', q: '형질에 미치는 유전과 환경의 영향을 비교하려면?', icon: '어떤 연구 방법?', o: ['가계도 그리기만', '쌍둥이 연구'], a: 1, e: '일란성과 이란성쌍둥이의 일치율을 비교해요.' },
  { k: 'how', q: '많은 사람의 자료에서 유전의 특징을 알아보려면?', icon: '어떤 연구 방법?', o: ['교배 실험', '통계 조사'], a: 1, e: '사람은 교배 실험을 할 수 없어요.' },
  { k: 'hard', q: '사람의 유전 연구가 어려운 까닭으로 옳은 것은?', icon: '완두 ↔ 사람', o: ['한 세대가 길다', '자손 수가 아주 많다'], a: 0, e: '여러 세대를 관찰하는 데 오랜 시간이 걸려요.' },
  { k: 'hard', q: '키가 연속적으로 나타나는 까닭은?', icon: '사람의 키', o: ['유전자가 없어서', '여러 유전자와 환경의 영향'], a: 1, e: '여러 쌍의 유전자와 환경이 함께 영향을 미쳐요.' }
];
const HGEN = { gate: true, id: 'hgen', title: '유전 연구 확신 걸기', link: '11차시 사람의 유전 연구 방법',
  how: '① 확신 카드를 먼저 걸어요(1·2·3). ② 답을 골라요. 맞으면 건 만큼 얻고, 틀리면 (건 수 − 1)만큼 잃어요.',
  note: '자료는 모두 가상이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 두 무리의 일치율이 둘 다 높으면 유전 때문이라고 생각했는데, 먼저 차이를 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  BET: [0, 1, 2].map((i) => ({ x: 214 + i * 232, y: 428, w: 208, h: 70 })),
  ans() { return this.cur.o.map((t, i) => ({ x: 40 + i * 520, y: 518, w: 500, h: 92 })); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP11; if (S) [[true, false], [false, true], [true, true], [false, false]].forEach((v, i) => S.sym(cx, 310 + i * 160, 310, 56, v[0], v[1]));
    this.fit('유전 연구 확신 걸기', 550, 130, 800, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 500, 800, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !HGEN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in HG_STAT) HG_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신부터 걸어요.' : '확신부터 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HGEN._pracDone) return; HGEN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.bet = 0;
    if (this.prac) this.cur = HG_Q[this.round === 1 ? 0 : 6];
    else { if (!this.bag.length) this.bag = HG_Q.slice().sort(() => Math.random() - .5); this.cur = this.bag.pop(); }
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.BET[i])) { this.bet = i + 1; msg('이제 답을 골라요.'); this.draw(); return; }
    const B = this.ans();
    for (let i = 0; i < B.length; i++) if (inb(B[i])) {
      if (!this.bet) { msg('확신 카드를 먼저 걸어요!', 'no'); return; }
      const ok = i === this.cur.a, add = ok ? this.bet : -(this.bet - 1);
      if (!this.prac) { this.score += add; if (ok) this.hit++; else HG_STAT[this.cur.k]++; }
      this.res = { ok, pick: i }; this.pause = 3.4;
      msg((ok ? '맞았어요 ' : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  picture(q) {
    const S = window.RP11;
    this.box(30, 104, 1040, 312, '#14263a', '#3b5572', 2);
    /* 그림은 y 352 위에 그려 정답 설명 상자(358~)와 겹치지 않게 */
    if (q.sym) S.sym(cx, 550, 228, 90, q.sym[0], q.sym[1]);
    else if (q.fam) S.tree(cx, 411, 92, .42, { hi: q.fam });
    else if (q.twin) {
      [['일란성', q.twin[0], '#ffd60a', 160], ['이란성', q.twin[1], '#8fd3ff', 232]].forEach((v) => { this.fit(v[0], 190, v[3] + 14, 170, 36, '#fff', 900); this.box(300, v[3] - 24, 600, 52, 'rgba(255,255,255,.08)'); this.box(300, v[3] - 24, 600 * v[1], 52, v[2]); this.fit(v[1].toFixed(2), 970, v[3] + 14, 120, 36, '#fff', 900); });
      this.fit('일치율 (가상의 자료)', 550, 330, 600, 28, '#cfd8ea', 800);
    } else this.fit(q.icon, 550, 248, 900, 54, '#cfe0ff', 900);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!window.RP11 || !q) { cx.restore(); return; }
    this.fit(q.q, 550, 84, 1060, 36, '#ffd60a', 900);
    this.picture(q);
    if (r) { this.box(60, 358, 980, 52, 'rgba(3,10,18,.95)', '#7cf29a', 2); this.fit(q.e, 550, 395, 950, 30, '#7cf29a', 800); }
    this.fit('확신', 140, 475, 130, 34, '#cfe0ff', 900);
    this.BET.forEach((b, i) => { const on = this.bet === i + 1; this.box(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#243449', '#ffd60a', on ? 5 : 2); this.fit(['1 · 글쎄', '2 · 아마', '3 · 확실'][i], b.x + b.w / 2, b.y + 47, b.w - 16, 32, on ? '#111' : '#fff', 900); });
    this.ans().forEach((b, i) => { const col = r ? (i === q.a ? '#1f8a3f' : i === r.pick ? '#a3352c' : '#2c3a4e') : '#0a66c2'; this.box(b.x, b.y, b.w, b.h, col, '#fff', 3); this.fit(q.o[i] + (r && i === q.a ? ' ✓' : ''), b.x + b.w / 2, b.y + 60, b.w - 24, 40, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hgen = function () {
  const S = HG_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '연구 방법과 자료를 잘 읽었어요.' };
  return { twin: { weak: '일치율 해석', hint: '일란성과 이란성의 일치율 차이를 먼저 비교해요.' },
    ped: { weak: '가계도 기호', hint: '남자는 사각형, 여자는 원, 부부는 가로선이에요.' },
    how: { weak: '연구 방법 고르기', hint: '무엇을 알고 싶은지에 따라 방법이 달라요.' },
    hard: { weak: '연구가 어려운 까닭', hint: '세대 길이, 자손 수, 교배 실험, 환경의 영향을 떠올려요.' } }[top];
};

/* ---------- 생식과 유전 12차시 · 가계도 탐정 (사건 추리: 가족을 적게 열고 맞힐수록 높은 점수) ----------
   핵심 관계: 마른 귀지는 ee. 젖은 귀지는 EE 또는 Ee 이고, ee 인 부모나 자녀가 있으면 Ee.
   정답과 「단서가 충분한가」는 가능한 유전자형 조합을 전부 따져 구한다(RP12 와 같은 방법).
   점수 = 5 − 연 사람 수(최소 1점). 단서가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. */
const PG_STAT = { guess: 0, w: { ee: 0, Ee: 0, '?': 0 } };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="pedg"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="pedg"] .ghud,.gm[data-game="pedg"] .ghud *{font-size:30px!important}.gm[data-game="pedg"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="pedg"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="pedg"] .gnote{font-size:24px}.gm[data-game="pedg"] .gside .small{font-size:23px}' +
    '.gm[data-game="pedg"] .gb{min-height:68px;font-size:26px}.gm[data-game="pedg"].playing .ghow{display:none}' +
    '#sc-game[data-game="pedg"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="pedg"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PG_ANS = ['ee', 'Ee', '?'];
const PG_TXT = { ee: 'ee', Ee: 'Ee', '?': 'EE 또는 Ee' };
const PG_WHY = {
  ee: '마른 귀지는 열성형질이라 겉으로 나타났다면 ee예요.',
  Ee: '젖은 귀지인데 부모나 자녀에게 마른 귀지(ee)가 있으면 e를 지닌 Ee예요.',
  '?': '젖은 귀지이고 부모와 자녀에게서 e를 확인할 수 없으면 EE인지 Ee인지 정할 수 없어요.'
};
/* 0 아버지 · 1 어머니 · 2 본인 · 3 배우자 · 4 자녀 */
const PG_PAR = [null, null, [0, 1], null, [2, 3]];
const PG_NAME = ['아버지', '어머니', '아들·딸', '배우자', '자녀'];
/* 가능한 모든 유전자형 조합 */
const PG_ALL = (function () {
  const G = ['EE', 'Ee', 'ee'], out = [];
  const kid = (g, a, b) => [0, 1].some((i) => [0, 1].some((j) => { const s = a[i] + b[j]; return (s === 'eE' ? 'Ee' : s) === g; }));
  for (let n = 0; n < 243; n++) { const g = []; let m = n; for (let i = 0; i < 5; i++) { g.push(G[m % 3]); m = m / 3 | 0; } if (PG_PAR.every((p, i) => !p || kid(g[i], g[p[0]], g[p[1]]))) out.push(g); }
  return out;
})();
/* 연 사람들의 표현형(dry[i])과 모순 없는 조합에서 대상 t 의 결론 */
function pgSet(dry, open, t) { const s = {}; PG_ALL.forEach((g) => { if (dry.every((d, i) => !open[i] || (g[i] === 'ee') === d)) s[g[t]] = 1; }); return s; }
function pgCat(s) { const k = Object.keys(s); return k.length === 1 && k[0] !== 'EE' ? k[0] : '?'; }
/* 더 열어도 결론이 바뀌지 않으면 단서가 충분 */
function pgSure(dry, open, t) {
  let first = null;
  for (const g of PG_ALL) {
    const d = g.map((v) => v === 'ee');
    if (!dry.every((x, i) => !open[i] || x === d[i])) continue;
    const c = pgCat(pgSet(d, [1, 1, 1, 1, 1], t));
    if (first === null) first = c; else if (c !== first) return false;
  }
  return true;
}
function pgMake(prev) {
  let want; do { want = PG_ANS[Math.random() * 3 | 0]; } while (want === prev && Math.random() < .6);
  for (;;) {
    const g = PG_ALL[Math.random() * PG_ALL.length | 0], dry = g.map((v) => v === 'ee'), t = [0, 2, 4][Math.random() * 3 | 0];
    if (pgCat(pgSet(dry, [1, 1, 1, 1, 1], t)) === want) return { a: want, dry, t, male: [true, false, Math.random() < .5, null, Math.random() < .5] };
  }
}
const PEDG = { gate: true, id: 'pedg', title: '가계도 탐정', link: '12차시 가계도 분석',
  how: '① ★의 유전자형을 알아내요. 가려진 사람을 필요한 만큼만 눌러 열어요. ② 유전자형을 골라요. 확실하게 맞히면 (5 − 연 사람 수)점, 틀리면 −1점이에요.',
  note: '색칠 = 마른 귀지(열성), 흰색 = 젖은 귀지(우성). 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) ★이 젖은 귀지여서 바로 골랐는데, 자녀가 마른 귀지인지 더 열어 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  PS: [[250, 130], [470, 130], [360, 278], [580, 278], [470, 420]],
  ANS: [0, 1, 2].map((i) => ({ x: 14 + i * 362, y: 512, w: 348, h: 98 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.fit('가계도 탐정', 550, 250, 900, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 360, 900, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PEDG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; PG_STAT.guess = 0; PG_STAT.w = { ee: 0, Ee: 0, '?': 0 }; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 가려진 사람을 눌러 열어요.' : '가족을 열고, ★의 유전자형을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판은 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 가계도 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PEDG._pracDone) return; PEDG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = pgMake(this.cur ? this.cur.a : ''); this.cur.male[3] = !this.cur.male[2]; this.open = [false, false, false, false, false]; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e);
    for (let i = 0; i < 5; i++) if (Math.hypot(p.x - this.PS[i][0], p.y - this.PS[i][1]) < 58) { if (!this.open[i]) { this.open[i] = true; msg(PG_NAME[i] + '을(를) 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 3; i++) { const b = this.ANS[i]; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      const n = this.open.filter(Boolean).length;
      if (!n) { msg('한 사람 이상 열어요!', 'no'); return; }
      const g = PG_ANS[i], ok = g === this.cur.a, sure = pgSure(this.cur.dry, this.open, this.cur.t);
      const add = ok ? (sure ? Math.max(1, 5 - n) : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) PG_STAT.guess++; } else PG_STAT.w[this.cur.a]++; }
      this.res = { ok, sure, pick: i }; this.pause = 3.6; this.open = [true, true, true, true, true];
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 단서가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    } }
  },
  person(i) {
    const q = this.cur, x = this.PS[i][0], y = this.PS[i][1], on = this.open[i];
    if (on) window.RP11.sym(cx, x, y, 40, q.male[i], q.dry[i]);
    else { cx.fillStyle = '#34465f'; cx.beginPath(); if (q.male[i]) cx.rect(x - 40, y - 40, 80, 80); else cx.arc(x, y, 42, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.stroke(); }
    if (i === q.t) { cx.strokeStyle = '#ff6b9d'; cx.lineWidth = 7; cx.beginPath(); cx.arc(x, y, 62, 0, 6.2832); cx.stroke(); this.fit('★', x - 74, y - 34, 40, 38, '#ff6b9d', 900); }
    const side = i === 0 || i === 2 ? -1 : 1, tx = x + side * (side > 0 ? 104 : 122);
    this.fit(PG_NAME[i], tx, y - 2, 104, 28, '#cfd8ea', 800);
    this.fit(on ? (q.dry[i] ? '마른' : '젖은') : '눌러 열기', tx, y + 34, 108, 26, on ? (q.dry[i] ? '#ffb45c' : '#fff') : '#ffd60a', 900);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '가계도 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!q) { cx.restore(); return; }
    const L = (a, b, c2, d) => { cx.strokeStyle = '#dbe4f5'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(a, b); cx.lineTo(c2, d); cx.stroke(); };
    L(250, 130, 470, 130); L(360, 130, 360, 278); L(360, 278, 580, 278); L(470, 278, 470, 420);
    for (let i = 0; i < 5; i++) this.person(i);
    this.box(742, 66, 344, 424, '#101f30', '#2d4560', 2);
    this.fit('★의 유전자형은?', 914, 118, 320, 36, '#ff9fc0', 900);
    if (r) {
      this.fit(PG_TXT[q.a], 914, 208, 320, 56, '#7cf29a', 900);
      cx.font = '800 30px "Pretendard Variable",Pretendard,sans-serif'; const out = []; let c = '';
      PG_WHY[q.a].split(' ').forEach((v) => { const t = c ? c + ' ' + v : v; if (c && cx.measureText(t).width > 310) { out.push(c); c = v; } else c = t; }); out.push(c);
      cx.fillStyle = '#fff'; cx.textAlign = 'center'; out.forEach((t, i) => cx.fillText(t, 914, 268 + i * 44));
    } else {
      ['젖은 귀지 E (우성)', '마른 귀지 e (열성)', '적게 열고 맞힐수록', '점수가 높아요'].forEach((t, i) => this.fit(t, 914, 210 + i * 52, 316, 30, i < 2 ? '#fff' : '#a9bbd4'));
    }
    this.ANS.forEach((b, i) => {
      const good = r && PG_ANS[i] === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#1f6b39' : bad ? '#6b2b2b' : '#1d4a7a', good ? '#30d158' : bad ? '#ff6b6b' : '#fff', good || bad ? 6 : 3);
      this.fit(PG_TXT[PG_ANS[i]] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 65, b.w - 20, 46, '#fff', 900);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pedg = function () {
  const S = PG_STAT, n = S.w.ee + S.w.Ee + S.w['?'];
  if (!n && !S.guess) return { hint: '필요한 가족을 골라 유전자형을 알아냈어요.' };
  if (S.guess > n) return { weak: '단서 확인하기', hint: '더 열어도 답이 바뀌지 않는지 생각한 뒤 골라요.' };
  const m = PG_ANS.slice().sort((a, b) => S.w[b] - S.w[a])[0];
  return { weak: PG_TXT[m] + ' 구별하기', hint: PG_WHY[m] };
};

/* ---------- 생식과 유전 2차시 · 염색체 짝 수사대 (사건 추리: 증거를 적게 열수록 높은 점수) ----------
   핵심 관계: 상동염색체는 크기와 모양이 같고, 같은 자리에 같은 생김새를 결정하는 유전자가 있다. 유전정보는 다를 수 있다.
   증거 1·2·3·4장 → 4·3·2·1점, 증거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. 그림은 rp2-core.js(RP2) */
const CH_STAT = { guess: 0, look: 0, info: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="chx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="chx"] .ghud,.gm[data-game="chx"] .ghud *{font-size:30px!important}.gm[data-game="chx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="chx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="chx"] .gnote{font-size:24px}.gm[data-game="chx"] .gside .small{font-size:23px}' +
    '.gm[data-game="chx"] .gb{min-height:68px;font-size:26px}.gm[data-game="chx"].playing .ghow{display:none}' +
    '#sc-game[data-game="chx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="chx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const CH_TR = { '몸 색': ['갈색', '검은'], '날개 모양': ['긴', '흔적'], '눈 색': ['갈색', '주홍'], '털 모양': ['곧은', '굽은'] };
const CH_EV = ['길이', '잘록한 곳', '유전자 자리', '유전정보'];
const chPick = (a) => a[Math.random() * a.length | 0];
const chShuf = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
/* 염색체 = {len 0~2, cen 0~1, tr:[위 생김새, 아래 생김새], al:[0|1,0|1]} */
function chMake() {
  const names = Object.keys(CH_TR);
  const X = { len: Math.random() * 3 | 0, cen: Math.random() * 2 | 0, tr: chShuf(names).slice(0, 2), al: [Math.random() * 2 | 0, Math.random() * 2 | 0] };
  const copy = () => ({ len: X.len, cen: X.cen, tr: X.tr.slice(), al: X.al.slice() });
  const ans = copy(); const flip = Math.random() * 2 | 0; ans.al[flip] = 1 - ans.al[flip];   /* 짝: 유전정보는 다를 수 있음 */
  const change = (o, k) => {
    if (k === 0) o.len = (o.len + 1 + (Math.random() * 2 | 0)) % 3;
    else if (k === 1) o.cen = 1 - o.cen;
    else { const rest = names.filter((n) => X.tr.indexOf(n) < 0); o.tr[Math.random() * 2 | 0] = chPick(rest); }
  };
  const kinds = chShuf([0, 1, 2]);
  const many = Math.random() < .5;   /* 두 가지가 다른 후보가 섞이면 증거 2장으로 풀리는 판 */
  const D = [0, 1, 2].map((i) => { const o = copy(); change(o, kinds[i]); if (many && i > 0) change(o, kinds[0]); if (i && Math.random() < .5) o.al = ans.al.slice(); return o; });
  const list = chShuf([ans].concat(D));
  return { X, list, a: list.indexOf(ans) };
}
function chFits(q, open) {
  return q.list.map((o) => (!open[0] || o.len === q.X.len) && (!open[1] || o.cen === q.X.cen) && (!open[2] || (o.tr[0] === q.X.tr[0] && o.tr[1] === q.X.tr[1])));
}
const CH_LEN = [150, 188, 226], CH_CEN = [.5, .28];
const CHX = { gate: true, id: 'chx', title: '염색체 짝 수사대', link: '2차시 염색체와 유전자',
  how: '① 가려진 염색체 X의 증거 카드를 필요한 만큼만 열어요. ② X의 상동염색체를 A~D에서 골라요. 증거를 적게 열고 맞히면 4·3·2·1점, 틀리면 −1점이에요.',
  note: '가상의 생물 염색체 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 유전정보가 똑같은 것을 골랐는데, 크기와 모양, 유전자 자리를 먼저 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  EVB: [0, 1, 2, 3].map((i) => ({ x: 14, y: 96 + i * 130, w: 292, h: 120 })),
  CAND: [0, 1, 2, 3].map((i) => ({ x: 322 + i * 193, y: 96, w: 185, h: 510 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP2; if (S) { S.pairArt(cx, 130, 320, 0, S.VIOLET, 1.3); S.pairArt(cx, 970, 320, 1, S.VIOLET, 1.3); }
    this.fit('염색체 짝 수사대', 550, 260, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 360, 640, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !CHX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; CH_STAT.guess = 0; CH_STAT.look = 0; CH_STAT.info = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열어 봐요.' : '증거를 열고, 짝을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '찾은 짝 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CHX._pracDone) return; CHX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = chMake(); this.open = [false, false, false, false]; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (inb(this.EVB[i])) { if (!this.open[i]) { this.open[i] = true; msg(CH_EV[i] + ' 증거를 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 4; i++) if (inb(this.CAND[i])) {
      const n = this.open.filter(Boolean).length;
      if (!n) { msg('증거를 한 장 이상 열어요!', 'no'); return; }
      const ok = i === this.cur.a, sure = chFits(this.cur, this.open).filter(Boolean).length === 1;
      const add = ok ? (sure ? 5 - n : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) CH_STAT.guess++; if (this.open[3]) CH_STAT.info++; } else CH_STAT.look++; }
      this.res = { ok, sure, pick: i }; this.pause = 2.8;
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 증거가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  evidence(i, b) {
    const S = window.RP2, X = this.cur.X, on = this.open[i];
    this.box(b.x, b.y, b.w, b.h, on ? '#1b3450' : '#243449', on ? '#4cc9f0' : '#ffd60a', on ? 3 : 2);
    this.fit(CH_EV[i], b.x + 74, b.y + 34, 132, 28, '#9fd3ff', 900);
    if (!on) { this.fit('눌러서 열기', b.x + b.w / 2, b.y + 86, b.w - 20, 30, '#ffd60a'); return; }
    const mx = b.x + 214;
    if (i === 0) { const h = CH_LEN[X.len] * .44; cx.strokeStyle = '#fff'; cx.lineWidth = 4; const y0 = b.y + 60 - h / 2; [[mx, y0, mx, y0 + h], [mx - 14, y0, mx + 14, y0], [mx - 14, y0 + h, mx + 14, y0 + h]].forEach((v) => { cx.beginPath(); cx.moveTo(v[0], v[1]); cx.lineTo(v[2], v[3]); cx.stroke(); }); this.fit(['짧은 편', '중간', '긴 편'][X.len], b.x + 76, b.y + 86, 130, 32); }
    if (i === 1) { this.fit(['가운데', '위쪽'][X.cen], b.x + 76, b.y + 86, 130, 32); S.chrom(cx, mx, b.y + 10, { len: 100, w: 22, cen: CH_CEN[X.cen] }); }
    if (i === 2) X.tr.forEach((t, j) => this.fit((j ? '아래: ' : '위: ') + t, b.x + b.w / 2, b.y + 70 + j * 36, b.w - 20, 28));
    if (i === 3) X.tr.forEach((t, j) => this.fit(CH_TR[t][X.al[j]] + ' (' + t + ')', b.x + b.w / 2, b.y + 70 + j * 36, b.w - 20, 28));
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res, S = window.RP2; if (!S || !q) { cx.restore(); return; }
    this.fit('가려진 염색체 X의 상동염색체는?', 550, 80, 1060, 34, '#ffd60a', 900);
    this.EVB.forEach((b, i) => this.evidence(i, b));
    this.CAND.forEach((b, i) => {
      const o = q.list[i], good = r && i === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#163f26' : bad ? '#4a2020' : '#14263a', good ? '#30d158' : bad ? '#ff6b6b' : '#3b5572', good || bad ? 5 : 2);
      this.fit('ABCD'[i] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 44, b.w - 16, 40, '#fff', 900);
      const len = CH_LEN[o.len], top = b.y + 66 + (226 - len) / 2;
      S.chrom(cx, b.x + b.w / 2, top, { len: len, w: 36, cen: CH_CEN[o.cen], bands: [{ u: .16, h: .08, col: S.GC[0] }, { u: .8, h: .08, col: S.GC[1] }] });
      o.tr.forEach((t, j) => { const y = b.y + 312 + j * 96; this.box(b.x + 8, y, b.w - 16, 88, '#0c1824', S.GC[j], 3); this.fit((j ? '아래 · ' : '위 · ') + t, b.x + b.w / 2, y + 34, b.w - 30, 24, S.GC[j]); this.fit(CH_TR[t][o.al[j]] + ' 유전자', b.x + b.w / 2, y + 70, b.w - 30, 28); });
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.chx = function () {
  const S = CH_STAT;
  if (!S.guess && !S.look && !S.info) return { hint: '크기와 모양, 유전자 자리를 잘 비교했어요.' };
  if (S.look >= S.guess && S.look >= S.info) return { weak: '상동염색체 찾기', hint: '상동염색체는 크기와 모양이 같고, 같은 자리에 같은 생김새를 결정하는 유전자가 있어요.' };
  if (S.guess >= S.info) return { weak: '증거 확인하기', hint: '후보가 하나만 남는지 확인한 뒤 골라요.' };
  return { weak: '유전정보 증거', hint: '상동염색체의 유전정보는 서로 다를 수 있어서, 짝을 찾는 데에는 크기·모양·유전자 자리를 먼저 봐요.' };
};

/* ---------- 생식과 유전 3차시 · 그 순간에 멈춰! (손맛 조준: 꾹 눌러 체세포분열을 진행하고 알맞은 때에 손을 뗌) ----------
   1차시 확신 걸기, 2차시 사건 추리와 다른 방식.
   핵심 관계: 분열 전 DNA 복제 → 전기 → 중기 → 후기 → 말기와 세포질분열은 이어지는 과정이다.
   알맞은 때의 한가운데 3점, 그 시기 안 2점, 빗나가면 0점. 세 번째 문제마다 「나누어진 세포 1개의 염색체 수」 고르기(+2 / −1).
   60초, 처음 두 문제는 연습. 시기 이름은 손을 뗀 뒤에만. 그림은 rp3-core.js(RP3) */
const MT_STAT = { rep: 0, pro: 0, meta: 0, ana: 0, tel: 0, num: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="mito"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="mito"] .ghud,.gm[data-game="mito"] .ghud *{font-size:30px!important}.gm[data-game="mito"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="mito"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="mito"] .gnote{font-size:24px}.gm[data-game="mito"] .gside .small{font-size:23px}' +
    '.gm[data-game="mito"] .gb{min-height:68px;font-size:26px}.gm[data-game="mito"].playing .ghow{display:none}' +
    '#sc-game[data-game="mito"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mito"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
/* 진행 값 p(0~5)에서 lo~hi 는 2점, a~b 는 3점 */
const MITO = { gate: true, id: 'mito', title: '그 순간에 멈춰!', link: '3차시 체세포분열',
  how: '① 찾을 때를 읽어요. ② 「꾹 누르기」를 누르고 있으면 분열이 진행돼요. 그때가 되면 손을 떼요. 딱 맞으면 3점, 비슷하면 2점. ③ 세 번째마다 염색체 수를 골라요(맞으면 +2, 틀리면 −1).',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 염색분체가 분리되는 때를 중기로 생각했어요. 가운데 배열된 다음에 분리된다고 기억할래요.',
  Q: [
    { k: 'rep', t: ['DNA가 복제되었지만', '염색체는 아직 안 보이는 때'], lo: .75, hi: 1.12, a: .86, b: 1.04, n: '분열 전' },
    { k: 'pro', t: ['전기', '핵막이 사라지며 염색체가 나타남'], lo: 1.35, hi: 2.15, a: 1.65, b: 2.05, n: '전기' },
    { k: 'meta', t: ['염색체가 세포 가운데에', '배열되는 때'], lo: 2.75, hi: 3.15, a: 2.88, b: 3.08, n: '중기' },
    { k: 'ana', t: ['염색분체가 분리되어', '양쪽 끝으로 이동하는 때'], lo: 3.15, hi: 4.05, a: 3.3, b: 3.8, n: '후기' },
    { k: 'tel', t: ['말기', '세포질이 나누어지기 시작함'], lo: 4.15, hi: 4.85, a: 4.3, b: 4.7, n: '말기' },
    { k: 'meta', t: ['중기', '염색체를 가장 관찰하기 좋은 때'], lo: 2.75, hi: 3.15, a: 2.88, b: 3.08, n: '중기' },
    { k: 'ana', t: ['후기', ''], lo: 3.15, hi: 4.05, a: 3.3, b: 3.8, n: '후기' }
  ],
  NUMS: [[46, '사람'], [8, '초파리'], [24, '벼'], [24, '토마토'], [4, '어떤 생물']],
  btn: { x: 812, y: 300, w: 258, h: 250 },
  nbtn(i) { return { x: 812, y: 186 + i * 132, w: 258, h: 108 }; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  cell(p, x, y, s) { if (!window.RP3) return; cx.save(); cx.translate(x, y); cx.scale(s, s); window.RP3.draw(cx, p, { t: performance.now() / 1000 }); cx.restore(); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.cell(3, 290, 320, .55);
    this.box({ x: 570, y: 200, w: 500, h: 220 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('그 순간에 멈춰!', 820, 296, 460, 56, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 820, 372, 460, 30, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !MITO._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(MT_STAT).forEach((k) => { MT_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.u = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '찾을 때를 읽고 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판이 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (this.hold) { this.u += dt * .95; if (this.u >= 5) { this.u = 5; this.hold = false; this.judge(); } }
      this.draw(); });
  },
  endPrac() { if (MITO._pracDone) return; MITO._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.u = 0;
    this.type = !this.prac && this.round % 3 === 0 ? 'num' : 'aim';
    if (this.type === 'num') { this.nq = this.NUMS[Math.floor(Math.random() * this.NUMS.length)]; return; }
    if (this.prac) this.q = this.Q[this.round === 1 ? 2 : 3];
    else { if (!this.bag.length) this.bag = this.Q.slice().sort(() => Math.random() - .5); this.q = this.bag.pop(); }
  },
  judge() {
    const q = this.q, u = this.u, good = u >= q.lo && u <= q.hi, add = good ? (u >= q.a && u <= q.b ? 3 : 2) : 0;
    this.res = { good, add };
    if (!this.prac) { this.score += add; if (good) this.hit++; else MT_STAT[q.k]++; }
    this.pause = good ? 1.4 : 2.4;
    msg(good ? (add === 3 ? '딱 맞았어요! +3점' : '맞았어요 +2점') : (u < q.lo ? '조금 일렀어요.' : '지나갔어요.'), good ? 'ok' : 'no');
  },
  choose(i) {
    const good = i === 1, add = good ? 2 : -1;
    this.res = { good, add, pick: i };
    this.score = Math.max(0, this.score + add); if (good) this.hit++; else MT_STAT.num++;
    this.pause = good ? 1.3 : 2.4; msg(good ? '맞았어요 +2점' : '아쉬워요 −1점', good ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e);
    const inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.type === 'num') { [0, 1, 2].forEach((i) => { if (!this.res && inb(this.nbtn(i))) this.choose(i); }); return; }
    if (inb(this.btn)) { this.hold = true; this.u = 0; msg(''); }
  },
  up() { if (this.hold && !this.done && !this.res) { this.hold = false; if (this.u > .15) this.judge(); else { this.u = 0; msg('조금 더 꾹 눌러요.', ''); } } },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const R = this.res;
    if (!window.RP3 || !this.q) { cx.restore(); return; }
    this.box({ x: 30, y: 62, w: 1040, h: 112 }, '#1c2d45', '#ffd60a', 3);
    if (this.type === 'aim') {
      const t = this.q.t;
      if (t[1]) { this.fit(t[0], 550, 110, 1000, 40, '#fff', 900); this.fit(t[1], 550, 156, 1000, 36, '#ffd60a', 900); } else this.fit(t[0], 550, 134, 1000, 48, '#fff', 900);
      this.cell(this.u, 400, 390, .72);
      const b = this.btn; this.box(b, this.hold ? '#30a14e' : R ? '#2c3a4e' : '#0a66c2', '#fff', 4);
      this.fit('꾹', b.x + b.w / 2, b.y + 112, b.w - 20, 84, '#fff', 900); this.fit(this.hold ? '떼면 멈춤' : '누르기', b.x + b.w / 2, b.y + 196, b.w - 20, 40, '#fff', 900);
      if (R) this.fit(R.good ? '지금은 「' + this.q.n + '」' : '찾는 때는 「' + this.q.n + '」', 941, 252, 260, 34, R.good ? '#7cf29a' : '#ff9d8f', 900);
    } else {
      const n = this.nq[0];
      this.fit('염색체가 ' + n + '개인 ' + this.nq[1] + '의 체세포가 분열하면,', 550, 110, 1000, 36, '#fff', 900);
      this.fit('새로 생긴 세포 1개의 염색체는 몇 개?', 550, 156, 1000, 36, '#ffd60a', 900);
      this.cell(R ? 5 : 2, 400, 383, .66);
      [n / 2, n, n * 2].forEach((v, i) => { const b = this.nbtn(i), right = R && i === 1, mine = R && i === R.pick; this.box(b, right ? '#1f7a3d' : mine ? '#8a2f2b' : '#0a66c2', '#fff', 3); this.fit((right ? '○ ' : mine ? '✕ ' : '') + v + '개', b.x + b.w / 2, b.y + 70, b.w - 20, 46); });
      this.fit('세포 그림은 염색체 4개 모형', 400, 608, 640, 26, '#cfe0ff');
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mito = function () {
  const S = MT_STAT, list = [['rep', '분열 전 DNA 복제', 'DNA는 염색체가 나타나기 전에 복제돼요.'], ['pro', '전기', '핵막이 사라지면서 염색체가 나타나요.'], ['meta', '중기', '염색체가 세포 가운데에 배열돼요.'], ['ana', '후기', '가운데 배열된 다음에 염색분체가 분리돼요.'], ['tel', '말기', '염색체가 풀어지고 핵막이 나타나며 세포질이 나누어져요.'], ['num', '분열 뒤 염색체 수', '체세포분열 뒤 염색체 수는 처음과 같아요.']];
  list.sort((a, b) => S[b[0]] - S[a[0]]);
  return S[list[0][0]] ? { weak: list[0][1], hint: list[0][2] } : { hint: '분열의 차례를 잘 알고 있어요.' };
};

/* ---------- 생식과 유전 4차시 · 흐림 괴물 물리치기 (반 협동 보스전) ----------
   ▲ 표본 만드는 차례 · ● 그 과정의 까닭 · ■ 관찰한 세포 해석, 마지막 한 방 ★ 사진 네 장에서 단계 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 rp4-core.js(RP4).
   만든 사람: jaeverse 과학 박재국 */
const BK4R_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK4R_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK4R_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] · fin 의 옳은 답은 단계 번호(1 전기 2 중기 3 후기 4 말기) */
const BK4R_BANK = {
  organ: [
    ['뿌리 끝을 잘라 가장 먼저 담그는 것은?', '에탄올 + 아세트산', '묽은 염산', '아세트산 카민 용액', '먼저 세포의 활동을 멈춰요(고정).'],
    ['고정한 뿌리 조각을 다음에 담그는 것은?', '묽은 염산', '아세트산 카민 용액', '증류수만', '연하게 만들어요(해리).'],
    ['해리한 뿌리 조각을 씻는 것은?', '증류수', '에탄올 + 아세트산', '아세트산 카민 용액', '증류수로 염산을 씻어요.'],
    ['끝부분에 색을 입히는 용액은?', '아세트산 카민 용액', '묽은 염산', '증류수', '핵과 염색체가 붉게 염색돼요.'],
    ['염색한 뿌리 조각을 잘게 찢는 도구는?', '해부 침', '칼', '고무 달린 연필', '해부 침으로 찢어요(분리).'],
    ['덮개 유리를 덮은 뒤에 하는 일은?', '두드리고 눌러 주기', '염산에 담그기', '해부 침으로 찢기', '세포를 한 겹으로 펴요(압착).']],
  step: [
    ['에탄올과 아세트산에 담그는 까닭은?', '세포의 모습을 유지하려고', '색을 입히려고', '분열을 빠르게 하려고', '세포의 활동이 멈춰요.'],
    ['묽은 염산에 담가 데우는 까닭은?', '뿌리를 연하게 하려고', '핵을 붉게 하려고', '세포를 더 크게 하려고', '세포가 잘 분리돼요.'],
    ['아세트산 카민 용액을 떨어뜨리는 까닭은?', '핵과 염색체를 잘 보려고', '세포를 연하게 하려고', '유리를 깨끗이 하려고', '붉게 염색돼요.'],
    ['해부 침으로 잘게 찢는 까닭은?', '세포를 흩어 놓으려고', '염색체를 자르려고', '세포 수를 늘리려고', '뭉친 조각을 떼어 놓아요.'],
    ['거름종이로 감싸 누르는 까닭은?', '세포를 한 겹으로 펴려고', '분열을 멈추려고', '색을 지우려고', '여분의 용액도 없애요.'],
    ['양파 뿌리 끝을 쓰는 까닭은?', '체세포분열이 활발해서', '세포가 하나뿐이어서', '염색체가 없어서', '분열 중인 세포를 찾을 수 있어요.']],
  stuff: [
    ['시야에서 가장 많이 보이는 세포는?', '분열 전의 세포', '중기의 세포', '후기의 세포', '분열하지 않는 시간이 훨씬 길어요.'],
    ['표본의 세포를 10분 동안 보면?', '모습이 그대로이다', '다음 단계로 바뀐다', '둘로 나누어진다', '고정한 세포는 활동이 멈췄어요.'],
    ['분열 과정의 순서를 알아내는 방법은?', '여러 세포를 차례로 놓기', '한 세포를 오래 보기', '세포 크기순으로 놓기', '단계가 다른 세포를 모아요.'],
    ['염색체가 세포 가운데에 배열된 세포는?', '중기', '전기', '후기', '중기의 특징이에요.'],
    ['염색분체가 양쪽 끝으로 이동하면?', '후기', '중기', '말기', '후기의 특징이에요.'],
    ['세포 가운데에 세포판이 생기는 것은?', '식물 세포', '동물 세포', '분열 전의 세포', '양파는 식물이에요.']],
  fin: [
    ['염색체가 가운데에 배열된 세포는?', 2, '', '', '중기예요.'],
    ['염색분체가 분리되어 이동하는 세포는?', 3, '', '', '후기예요.'],
    ['세포 가운데에 세포판이 생기는 세포는?', 4, '', '', '말기예요.'],
    ['핵막이 사라지고 염색체가 나타난 세포는?', 1, '', '', '전기예요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="root"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="root"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const ROOTG = { gate: true, id: 'root', n: 4, title: '흐림 괴물 물리치기', link: '4차시 체세포분열 관찰',
  how: '반 전체가 현미경 시야를 흐리게 하는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 묽은 염산을 색 입히는 것으로 골랐어요. 염산은 뿌리를 연하게 해요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !ROOTG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !ROOTG._hooked) { ROOTG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== ROOTG._lastHp) { ROOTG._lastHp = h; ROOTG._fresh = true; } }); }
    ROOTG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (ROOTG._fresh) { ROOTG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '흐림 괴물을 몰아냈어요!' : '흐림 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (ROOTG._pracDone) return; ROOTG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK4R_KIND[(this.team + this.qn) % 3], bank = BK4R_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { const want = a[1], sts = [1, 2, 3, 4].sort(() => Math.random() - .5); this.q = { kind, q: a[0], right: a[1], sts, opts: ['A', 'B', 'C', 'D'], ans: sts.indexOf(want), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 40 + i * 260, y: 290, w: 240, h: 300 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK4R_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('흐림 괴물을 몰아냈어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.2) * 4; cx.save(); cx.translate(x + wob, y);
    const g = cx.createRadialGradient(-10, -14, 6, 0, 0, 62); g.addColorStop(0, '#d5dde8'); g.addColorStop(1, '#66718c'); cx.fillStyle = g;
    cx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, r = 50 + Math.sin(a * 6 + t * 3) * 7; const X = Math.cos(a) * r, Y = Math.sin(a) * r * .9; if (i) cx.lineTo(X, Y); else cx.moveTo(X, Y); } cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -4, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-14, 18].forEach((a) => { cx.beginPath(); cx.arc(a, -2, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-28, -20); cx.lineTo(-6, -13); cx.moveTo(30, -20); cx.lineTo(8, -13); cx.stroke(); cx.beginPath(); cx.arc(0, 26, 12, 3.6, 5.8); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK4R_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '흐림 괴물을 몰아냈어요!' : '흐림 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK4R_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK4R_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK4R_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = showOk ? 5 : 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { window.RP4.cell(cx, bt.x + bt.w / 2, bt.y + 122, 210, 210, q.sts[i], q.sts[i] * 19 + 3); text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + 278, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.root = function () {
  const nm = { organ: '표본 만드는 차례', step: '과정의 까닭', stuff: '관찰 결과 해석', fin: '사진 속 단계' },
    tip = { organ: '고정 → 해리 → 염색 → 분리 → 압착이에요.', step: '고정은 모습 유지, 해리는 연하게, 압착은 한 겹이에요.', stuff: '고정한 세포는 바뀌지 않아서 여러 세포를 모아 차례로 놓아요.', fin: '염색체가 어디에 있는지 살펴요.' };
  let worst = null, wr = 0; Object.keys(BK4R_STAT).forEach((k) => { const s = BK4R_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '과정과 까닭을 잘 알고 있어요.' };
};

/* ---------- 생식과 유전 5차시 · 생식세포 확신 걸기 (확신 걸기: 답하기 전에 확신 카드를 건다) ----------
   핵심 관계: DNA 복제 1번, 분열 2번. 감수 1분열에서 상동염색체, 감수 2분열에서 염색분체 분리. 생식세포의 염색체 수는 절반.
   확신 1·2·3 = +1/0 · +2/−1 · +3/−2. 60초, 연습 2문제. 그림은 rp5-core.js(RP5) */
const GM_STAT = { sep: 0, num: 0, proc: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gam"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gam"] .ghud,.gm[data-game="gam"] .ghud *{font-size:30px!important}.gm[data-game="gam"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gam"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gam"] .gnote{font-size:24px}.gm[data-game="gam"] .gside .small{font-size:23px}' +
    '.gm[data-game="gam"] .gb{min-height:68px;font-size:26px}.gm[data-game="gam"].playing .ghow{display:none}' +
    '#sc-game[data-game="gam"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gam"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
/* q 질문, o 보기, a 정답, e 까닭, p 분열 그림 위치, n 체세포 염색체 수, s 정자·난자 그림 */
const GM_Q = [
  { k: 'num', q: '이 생물의 생식세포 1개에 든 염색체는?', n: 8, o: ['4개', '8개', '16개'], a: 0, e: '생식세포의 염색체 수는 체세포의 절반이에요.' },
  { k: 'proc', q: '생식세포가 만들어질 때 DNA 복제와 분열은?', n: 4, o: ['복제 1번 · 분열 2번', '복제 2번 · 분열 2번'], a: 0, e: 'DNA는 첫 번째 분열 전에 한 번만 복제돼요.' },
  { k: 'sep', q: '지금 양쪽으로 나뉘고 있는 것은?', p: 3.62, o: ['상동염색체', '염색분체'], a: 0, e: '짝을 이루었던 상동염색체가 분리돼요. 감수 1분열이에요.' },
  { k: 'sep', q: '지금 양쪽으로 나뉘고 있는 것은?', p: 6.55, o: ['상동염색체', '염색분체'], a: 1, e: '각 염색체의 염색분체가 분리돼요. 감수 2분열이에요.' },
  { k: 'proc', q: '짝지은 염색체가 가운데에 배열된 이 모습은?', p: 3, o: ['감수 1분열', '감수 2분열'], a: 0, e: '상동염색체가 짝을 이룬 2가 염색체는 감수 1분열에서 보여요.' },
  { k: 'proc', q: '짝을 짓지 않은 염색체가 배열된 이 모습은?', p: 5.99, o: ['감수 1분열', '감수 2분열'], a: 1, e: '두 세포에서 염색체가 한 줄로 배열돼요. 감수 2분열이에요.' },
  { k: 'num', q: '염색체 수가 절반으로 줄어드는 때는?', p: 1.999, o: ['DNA 복제', '감수 1분열', '감수 2분열'], a: 1, e: '상동염색체가 서로 다른 딸세포로 들어가기 때문이에요.' },
  { k: 'num', q: '감수 2분열을 하는 동안 염색체 수는?', p: 5.99, o: ['절반이 된다', '변하지 않는다'], a: 1, e: '염색분체가 분리될 뿐, 딸세포의 염색체 수는 그대로예요.' },
  { k: 'proc', q: '모세포 1개가 감수분열을 마치면 딸세포는?', n: 4, o: ['2개', '4개', '8개'], a: 1, e: '연속해서 두 번 분열하여 4개가 돼요.' },
  { k: 'num', q: '염색체 23개인 정자와 난자가 합쳐지면?', s: 1, o: ['23개', '46개', '92개'], a: 1, e: '23 + 23 = 46. 부모와 같은 수가 돼요.' },
  { k: 'proc', q: '여자의 모세포 1개에서 생기는 난자는?', s: 2, o: ['1개', '2개', '4개'], a: 0, e: '4개 가운데 1개만 난자가 되고, 세포질을 많이 가져요.' },
  { k: 'num', q: '첫 번째 분열을 마친 딸세포 1개의 염색체는?', n: 12, o: ['6개', '12개', '24개'], a: 0, e: '감수 1분열에서 이미 절반이 돼요.' }
];
const GAM = { gate: true, id: 'gam', title: '생식세포 확신 걸기', link: '5차시 생식세포 형성 과정',
  how: '① 확신 카드를 먼저 걸어요(1·2·3). ② 답을 골라요. 맞으면 건 만큼 얻고, 틀리면 (건 수 − 1)만큼 잃어요.',
  note: '세포 그림은 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 두 번째 분열에서도 염색체 수가 줄어든다고 생각했는데, 염색분체가 나뉠 뿐이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  BET: [0, 1, 2].map((i) => ({ x: 214 + i * 232, y: 428, w: 208, h: 70 })),
  ans() { const n = this.cur.o.length, w = n === 3 ? 340 : 440, gap = 20, x0 = (1100 - n * w - (n - 1) * gap) / 2; return this.cur.o.map((t, i) => ({ x: x0 + i * (w + gap), y: 518, w, h: 92 })); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP5; if (S) { S.egg(cx, 870, 310, 130); S.sperm(cx, 250, 310, 1.3, 0, 0); }
    this.fit('생식세포 확신 걸기', 550, 110, 700, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 540, 800, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GAM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; GM_STAT.sep = 0; GM_STAT.num = 0; GM_STAT.proc = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0; this.at = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신부터 걸어요.' : '확신부터 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.at += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판은 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GAM._pracDone) return; GAM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.bet = 0; this.at = 0;
    if (this.prac) this.cur = GM_Q[this.round === 1 ? 0 : 2];
    else { if (!this.bag.length) this.bag = GM_Q.slice().sort(() => Math.random() - .5); this.cur = this.bag.pop(); }
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.BET[i])) { this.bet = i + 1; msg('이제 답을 골라요.'); this.draw(); return; }
    const B = this.ans();
    for (let i = 0; i < B.length; i++) if (inb(B[i])) {
      if (!this.bet) { msg('확신 카드를 먼저 걸어요!', 'no'); return; }
      const ok = i === this.cur.a, add = ok ? this.bet : -(this.bet - 1);
      if (!this.prac) { this.score += add; if (ok) this.hit++; else GM_STAT[this.cur.k]++; }
      this.res = { ok, pick: i }; this.pause = 3.4; this.at = 0;
      msg((ok ? '맞았어요 ' : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  picture(q) {
    const S = window.RP5;
    this.box(30, 104, 1040, 312, '#14263a', '#3b5572', 2);
    /* 그림은 y 352 위에 그려 정답 설명 상자(358~)와 겹치지 않게 */
    if (q.p != null) { cx.save(); cx.translate(550, 230); cx.scale(.45, .45); S.draw(cx, q.p, { t: this.t }); cx.restore(); }
    else if (q.n) {
      const base = [0, 1, 2, 3], L = []; for (let i = 0; i < q.n; i++) L.push(base[i % 4]);
      S.cell(cx, 580, 228, q.n > 4 ? 180 : 140, 112, L);
      this.fit('체세포의 염색체 ' + q.n + '개', 210, 240, 290, 32, '#fff', 900);
    } else if (q.s === 1) {
      S.sperm(cx, 480, 228, 1.2, 0, this.t); S.egg(cx, 670, 228, 100);
      this.fit('정자 23개', 160, 240, 220, 34, '#9fd3ff', 900); this.fit('난자 23개', 900, 240, 220, 34, '#ffb3d6', 900);
    } else {
      [[490, 170], [610, 170], [490, 290], [610, 290]].forEach((v) => { cx.fillStyle = 'rgba(232,172,108,.55)'; cx.strokeStyle = '#fff0d8'; cx.lineWidth = 4; cx.beginPath(); cx.arc(v[0], v[1], 55, 0, 6.29); cx.fill(); cx.stroke(); });
      this.fit('만들어진 세포 4개', 220, 240, 300, 32, '#fff', 900);
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!window.RP5 || !q) { cx.restore(); return; }
    this.fit(q.q, 550, 84, 1060, 36, '#ffd60a', 900);
    this.picture(q);
    if (r) { this.box(60, 358, 980, 52, 'rgba(3,10,18,.95)', '#7cf29a', 2); this.fit(q.e, 550, 395, 950, 30, '#7cf29a', 800); }
    this.fit('확신', 140, 475, 130, 34, '#cfe0ff', 900);
    this.BET.forEach((b, i) => { const on = this.bet === i + 1; this.box(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#243449', '#ffd60a', on ? 5 : 2); this.fit(['1 · 글쎄', '2 · 아마', '3 · 확실'][i], b.x + b.w / 2, b.y + 47, b.w - 16, 32, on ? '#111' : '#fff', 900); });
    this.ans().forEach((b, i) => { const col = r ? (i === q.a ? '#1f8a3f' : i === r.pick ? '#a3352c' : '#2c3a4e') : '#0a66c2'; this.box(b.x, b.y, b.w, b.h, col, '#fff', 3); this.fit(q.o[i] + (r && i === q.a ? ' ✓' : ''), b.x + b.w / 2, b.y + 60, b.w - 24, 40, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gam = function () {
  const S = GM_STAT;
  if (!S.sep && !S.num && !S.proc) return { hint: '두 번의 분열을 잘 구별했어요.' };
  if (S.sep >= S.num && S.sep >= S.proc) return { weak: '무엇이 분리되는지', hint: '감수 1분열에서는 상동염색체, 감수 2분열에서는 염색분체가 분리돼요.' };
  if (S.num >= S.proc) return { weak: '염색체 수', hint: '감수 1분열에서 절반이 되고, 감수 2분열에서는 그대로예요.' };
  return { weak: '복제와 분열의 횟수', hint: 'DNA 복제는 한 번, 분열은 연속해서 두 번이에요.' };
};

/* ---------- 생식과 유전 6차시 · 어느 분열일까? 세포 탐정 (사건 추리: 증거를 적게 열수록 높은 점수) ----------
   핵심 관계: 체세포분열은 1번, 감수분열은 감수 1분열(상동염색체 분리, 염색체 수 절반)과 감수 2분열(DNA 복제 없이 염색분체 분리)로 이어진다.
   증거 1·2·3·4장 → 4·3·2·1점, 증거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. 그림은 rp6-core.js(RP6) */
const DV_STAT = { guess: 0, w: [0, 0, 0] };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="divx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="divx"] .ghud,.gm[data-game="divx"] .ghud *{font-size:30px!important}.gm[data-game="divx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="divx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="divx"] .gnote{font-size:24px}.gm[data-game="divx"] .gside .small{font-size:23px}' +
    '.gm[data-game="divx"] .gb{min-height:68px;font-size:26px}.gm[data-game="divx"].playing .ghow{display:none}' +
    '#sc-game[data-game="divx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="divx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const DV_EV = ['일어난 곳', 'DNA 복제', '나뉘는 것', '염색체 수'];
const DV_NAME = ['체세포분열', '감수 1분열', '감수 2분열'];
const DV_WHY = [
  '염색분체가 분리되고 염색체 수가 그대로예요. DNA를 복제한 뒤 1번만 일어나요.',
  '짝을 이루었던 상동염색체가 분리되어 염색체 수가 절반이 돼요.',
  'DNA를 다시 복제하지 않고 염색분체가 분리돼요. 염색체 수는 그대로예요.'];
/* 문제 = {a: 0 체 · 1 감1 · 2 감2, v: 증거 글, s: 증거마다 가능한 분열} */
function dvMake(prev) {
  let a; do { a = Math.random() * 3 | 0; } while (a === prev && Math.random() < .6);
  const place = a ? '생식기관' : ['양파의 뿌리 끝', '상처 난 피부', '생식기관'][Math.random() * 3 | 0];
  const gon = place === '생식기관';
  return { a: a,
    v: [place, a === 2 ? '직전에 하지 않음' : '직전에 함', a === 1 ? '상동염색체' : '염색분체', a === 1 ? '절반이 됨' : '변하지 않음'],
    s: [gon ? [0, 1, 2] : [0], a === 2 ? [2] : [0, 1], a === 1 ? [1] : [0, 2], a === 1 ? [1] : [0, 2]] };
}
function dvLeft(q, open) { return [0, 1, 2].filter((d) => q.s.every((set, i) => !open[i] || set.indexOf(d) >= 0)); }
const DIVX = { gate: true, id: 'divx', title: '어느 분열일까? 세포 탐정', link: '6차시 두 분열의 비교',
  how: '① 비밀 세포의 증거 카드를 필요한 만큼만 열어요. ② 어느 분열인지 골라요. 증거를 적게 열고 맞히면 4·3·2·1점, 틀리면 −1점이에요.',
  note: '간단한 세포 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 생식기관이라서 감수분열을 골랐는데, 생식기관에서도 체세포분열이 일어나요. 나뉘는 것을 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  EVB: [0, 1, 2, 3].map((i) => ({ x: 14 + i * 271, y: 100, w: 259, h: 150 })),
  ANS: [0, 1, 2].map((i) => ({ x: 14 + i * 362, y: 490, w: 348, h: 115 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.fit('어느 분열일까? 세포 탐정', 550, 270, 900, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 370, 900, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !DIVX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; DV_STAT.guess = 0; DV_STAT.w = [0, 0, 0]; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열어 봐요.' : '증거를 열고, 분열을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 세포 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (DIVX._pracDone) return; DIVX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = dvMake(this.cur ? this.cur.a : -1); this.open = [false, false, false, false]; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (inb(this.EVB[i])) { if (!this.open[i]) { this.open[i] = true; msg(DV_EV[i] + ' 증거를 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 3; i++) if (inb(this.ANS[i])) {
      const n = this.open.filter(Boolean).length;
      if (!n) { msg('증거를 한 장 이상 열어요!', 'no'); return; }
      const ok = i === this.cur.a, sure = dvLeft(this.cur, this.open).length === 1;
      const add = ok ? (sure ? 5 - n : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) DV_STAT.guess++; } else DV_STAT.w[this.cur.a]++; }
      this.res = { ok, sure, pick: i }; this.pause = 3.6;
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 증거가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  wrap(s, x, y, mw, px, lh) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const w = s.split(' '), L = []; let c = ''; w.forEach((v) => { const t = c ? c + ' ' + v : v; if (c && cx.measureText(t).width > mw) { L.push(c); c = v; } else c = t; }); L.push(c); cx.fillStyle = '#fff'; cx.textAlign = 'left'; L.forEach((t, i) => cx.fillText(t, x, y + (i - (L.length - 1) / 2) * lh)); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '세포 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res, K = window.RP6; if (!q) { cx.restore(); return; }
    this.fit('비밀 세포에서 일어나는 분열은?', 550, 76, 1060, 36, '#ffd60a', 900);
    this.EVB.forEach((b, i) => {
      const on = this.open[i];
      this.box(b.x, b.y, b.w, b.h, on ? '#1b3450' : '#243449', on ? '#4cc9f0' : '#ffd60a', on ? 3 : 2);
      this.fit(DV_EV[i], b.x + b.w / 2, b.y + 46, b.w - 16, 30, '#9fd3ff', 900);
      this.fit(on ? q.v[i] : '눌러서 열기', b.x + b.w / 2, b.y + 110, b.w - 16, 32, on ? '#fff' : '#ffd60a', 900);
    });
    this.box(14, 264, 1072, 212, '#101f30', '#2d4560', 2);
    if (r && K) {
      cx.save(); cx.beginPath(); cx.rect(20, 268, 360, 204); cx.clip();
      if (q.a === 0) K.pair(cx, 200, 370, .34, 0, 3.6, 0); else K.pair(cx, 200, 370, .34, 1, q.a === 1 ? 3.6 : 6.7, 0);
      cx.restore();
      cx.textAlign = 'left'; cx.fillStyle = '#7cf29a'; cx.font = '900 36px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText(DV_NAME[q.a], 400, 320);
      this.wrap(DV_WHY[q.a], 400, 400, 660, 30, 44);
    } else { this.fit('?', 550, 400, 200, 120, '#3b5572', 900); this.fit('증거를 열고 아래에서 골라요', 550, 455, 1000, 28, '#a9bbd4'); }
    this.ANS.forEach((b, i) => {
      const good = r && i === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#1f6b39' : bad ? '#6b2b2b' : '#1d4a7a', good ? '#30d158' : bad ? '#ff6b6b' : '#fff', good || bad ? 6 : 3);
      this.fit(DV_NAME[i] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 70, b.w - 20, 40, '#fff', 900);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.divx = function () {
  const S = DV_STAT, n = S.w[0] + S.w[1] + S.w[2];
  if (!n && !S.guess) return { hint: '나뉘는 것과 염색체 수의 변화를 잘 비교했어요.' };
  if (S.guess > n) return { weak: '증거 확인하기', hint: '그 증거로 분열이 하나만 남는지 확인한 뒤 골라요.' };
  const m = S.w.indexOf(Math.max(S.w[0], S.w[1], S.w[2]));
  return { weak: DV_NAME[m], hint: DV_WHY[m] };
};

/* ---------- 생식과 유전 7차시 · 순서 도둑 잡기 (반 협동 보스전) ----------
   ▲ 과정의 순서 · ● 난할의 특징 · ■ 장소와 시기, 마지막 한 방 ★ 난할 모습 그림 네 장에서 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 rp7-core.js(RP7).
   만든 사람: jaeverse 과학 박재국 */
const CLV_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const CLV_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const CLV_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] · fin 은 [묻는 말, 옳은 그림, 틀린 그림 셋, 까닭] */
const CLV_BANK = {
  organ: [
    ['수정 다음에 일어나는 일은?', '난할', '착상', '출산', '수정란은 곧 분열을 시작해요.'],
    ['난할을 거듭한 다음에 일어나는 일은?', '착상', '수정', '출산', '자궁 안쪽 벽에 파묻혀요.'],
    ['착상한 다음에 만들어지는 것은?', '태반', '난자', '정자', '태반과 탯줄로 연결돼요.'],
    ['태반이 만들어진 뒤의 과정은?', '기관이 생기고 태어남', '수정', '착상', '체세포분열을 반복해요.'],
    ['발생에서 가장 먼저 있는 것은?', '수정란', '태아', '태반', '정자와 난자가 결합해 생겨요.'],
    ['세포가 조직을 만든 다음에 생기는 것은?', '기관', '수정란', '생식세포', '세포 → 조직 → 기관이에요.']],
  step: [
    ['난할이 진행될수록 세포 수는?', '늘어난다', '줄어든다', '그대로이다', '분열할 때마다 늘어나요.'],
    ['난할이 진행될수록 세포 하나의 크기는?', '작아진다', '커진다', '그대로이다', '커지는 시기가 거의 없어요.'],
    ['난할이 일어나는 동안 전체 크기는?', '거의 그대로이다', '두 배씩 커진다', '절반씩 작아진다', '수정란과 거의 같아요.'],
    ['난할은 어떤 분열일까?', '체세포분열', '감수분열', '분열이 아니다', '염색체 수가 그대로예요.'],
    ['사람 수정란의 염색체 수는?', '46개', '23개', '92개', '23개 + 23개예요.'],
    ['8세포 때 세포 하나의 염색체 수는?', '46개', '23개', '368개', '체세포분열이에요.']],
  stuff: [
    ['수정이 일어나는 곳은?', '수란관', '자궁', '난소', '수란관에서 정자를 만나요.'],
    ['착상이 일어나는 곳은?', '자궁 안쪽 벽', '난소', '수란관', '자궁 안쪽 벽에 파묻혀요.'],
    ['착상이 일어나는 때는?', '수정 후 약 1주일', '수정하는 순간', '태어나기 직전', '수정과 착상은 다른 때예요.'],
    ['대부분의 기관이 만들어지는 때는?', '수정 후 약 8주', '수정 후 약 1주일', '수정 후 약 38주', '이때부터 태아라고 해요.'],
    ['태어나는 때는 수정 후 약 며칠?', '266일', '8일', '56일', '약 38주예요.'],
    ['태아에서 모체로 가는 것은?', '이산화 탄소와 노폐물', '산소', '영양소', '태반을 통해 주고받아요.']],
  fin: [
    ['수정란이 3번 난할한 모습은?', 'c8', 'b8', 'c4', 'c1', '8개이고 전체 크기는 거의 같아요.'],
    ['수정란이 2번 난할한 모습은?', 'c4', 'b4', 'c2', 'c8', '4개이고 전체 크기는 거의 같아요.'],
    ['수정란이 1번 난할한 모습은?', 'c2', 'b2', 'c4', 'c1', '2개이고 세포 하나는 작아져요.'],
    ['난할을 가장 많이 한 모습은?', 'c8', 'c2', 'c4', 'c1', '세포 수가 많고 하나는 작아요.']]
};
/* 그림: c1·c2·c4·c8 = 난할(전체 크기 그대로), b2·b4·b8 = 세포가 작아지지 않은 틀린 모습 */
const CLV_PIC = (x, y, key) => { const K = window.RP7, n = +key.slice(1), R = 40;
  if (key[0] === 'c') { K.cleave(cx, x, y, 66, Math.log2(n)); return; }
  const G = { 2: [[-1, 0], [1, 0]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 8: [[-2, -1.75], [0, -1.75], [2, -1.75], [-1, 0], [1, 0], [-2, 1.75], [0, 1.75], [2, 1.75]] };
  const r = n === 8 ? 31 : n === 4 ? 46 : 56; K.zona(cx, x, y, n === 8 ? 106 : 104);   /* 덩어리가 커진 모습(막도 함께 그림) */
  G[n].forEach((p) => K.ball(cx, x + p[0] * r, y + p[1] * r, r)); };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="cleave"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="cleave"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const CLVG = { gate: true, id: 'cleave', n: 7, title: '순서 도둑 잡기', link: '7차시 수정란이 개체가 되는 과정',
  how: '반 전체가 과정의 순서를 뒤섞는 순서 도둑과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 난할하면 덩어리가 커진다고 골랐어요. 전체 크기는 거의 같고 세포 하나가 작아져요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !CLVG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !CLVG._hooked) { CLVG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== CLVG._lastHp) { CLVG._lastHp = h; CLVG._fresh = true; } }); }
    CLVG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (CLVG._fresh) { CLVG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '순서 도둑을 잡았어요!' : '순서 도둑 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (CLVG._pracDone) return; CLVG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : CLV_KIND[(this.team + this.qn) % 3], bank = CLV_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { const pics = [a[1], a[2], a[3], a[4]]; for (let j = 3; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = pics[j]; pics[j] = pics[k]; pics[k] = t; }
      this.q = { kind, q: a[0], right: a[1], pics, opts: ['A', 'B', 'C', 'D'], ans: pics.indexOf(a[1]), why: a[5] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 40 + i * 260, y: 290, w: 240, h: 300 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = CLV_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('순서 도둑을 잡았어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.2) * 4; cx.save(); cx.translate(x + wob, y);
    const g = cx.createRadialGradient(-10, -14, 6, 0, 0, 62); g.addColorStop(0, '#d5dde8'); g.addColorStop(1, '#66718c'); cx.fillStyle = g;
    cx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, r = 50 + Math.sin(a * 6 + t * 3) * 7; const X = Math.cos(a) * r, Y = Math.sin(a) * r * .9; if (i) cx.lineTo(X, Y); else cx.moveTo(X, Y); } cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -4, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-14, 18].forEach((a) => { cx.beginPath(); cx.arc(a, -2, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-28, -20); cx.lineTo(-6, -13); cx.moveTo(30, -20); cx.lineTo(8, -13); cx.stroke(); cx.beginPath(); cx.arc(0, 26, 12, 3.6, 5.8); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; CLV_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '순서 도둑을 잡았어요!' : '순서 도둑' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; CLV_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { CLV_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; CLV_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = showOk ? 5 : 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { CLV_PIC(bt.x + bt.w / 2, bt.y + 128, q.pics[i]); text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + 278, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.cleave = function () {
  const nm = { organ: '과정의 순서', step: '난할의 특징', stuff: '장소와 시기', fin: '난할 모습 그림' },
    tip = { organ: '수정 → 난할 → 착상 → 태반 → 출산이에요.', step: '세포 수는 늘고, 세포 하나는 작아지고, 전체 크기는 거의 같아요.', stuff: '수정은 수란관, 착상은 자궁 안쪽 벽에서 일어나요.', fin: '세포 수와 전체 크기를 함께 살펴요.' };
  let worst = null, wr = 0; Object.keys(CLV_STAT).forEach((k) => { const s = CLV_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '과정과 특징을 잘 알고 있어요.' };
};

/* ---------- 생식과 유전 8차시 · 꽃가루 배달 (손맛 조준: 꾹 눌러 꽃가루를 날리고 알맞은 꽃 위에서 손을 뗌) ----------
   6차시 사건 추리, 7차시 반 협동 보스전과 다른 방식.
   핵심 관계: 자가수분 = 같은 그루, 타가수분 = 다른 그루, 순종끼리 이으면 순종, 대립형질이 다른 두 순종의 교배 = 잡종.
   첫 번에 알맞은 꽃 3점, 두 번째 2점, 그래도 아니면 0점. 꽃 사이에 떨어지면 점수 없이 다시.
   60초, 처음 두 문제는 연습. 정답 꽃은 손을 뗀 뒤에만. 그림은 rp8-core.js(RP8) */
const PL_STAT = { self: 0, cross: 0, hybrid: 0, pure: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="pollen"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="pollen"] .ghud,.gm[data-game="pollen"] .ghud *{font-size:30px!important}.gm[data-game="pollen"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="pollen"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="pollen"] .gnote{font-size:24px}.gm[data-game="pollen"] .gside .small{font-size:23px}' +
    '.gm[data-game="pollen"] .gb{min-height:68px;font-size:26px}.gm[data-game="pollen"].playing .ghow{display:none}' +
    '#sc-game[data-game="pollen"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="pollen"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const POLLEN = { gate: true, id: 'pollen', title: '꽃가루 배달', link: '8차시 멘델의 유전 실험',
  how: '① 주문을 읽어요. ② 「꾹 누르기」를 누르고 있으면 꽃가루가 날아가요. 알맞은 꽃 위에서 손을 떼요. 첫 번에 맞히면 3점, 두 번째는 2점.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 타가수분인데 같은 그루의 다른 꽃에 뿌렸어요. 같은 그루의 꽃이면 자가수분이라고 기억할래요.',
  KIND: { Y: ['순종', '노란 씨'], G: ['순종', '초록 씨'], H: ['잡종', '노란 씨'] },
  btn: { x: 440, y: 512, w: 220, h: 96 },
  X: [115, 265, 475, 625, 835, 985],
  k() { return Math.min(W / 1100, H / 619); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.RP8) { window.RP8.plant(cx, 180, 560, 360, 0); window.RP8.plant(cx, 920, 560, 320, 2); }
    this.box({ x: 300, y: 200, w: 500, h: 220 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('꽃가루 배달', 550, 296, 460, 56, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 372, 460, 30, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !POLLEN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(PL_STAT).forEach((k) => { PL_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.u = 0; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '주문을 읽고 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 주문 ' + this.hit + '개'); return false; } }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) {
        if (this.res.retry) { this.res = null; this.u = 0; msg('한 번 더! 주문을 다시 읽어요.', ''); }
        else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } } }
      else if (this.hold) { this.u += dt * 330; if (this.u >= 1060) { this.u = 1060; this.hold = false; this.judge(); } }
      this.draw(); });
  },
  endPrac() { if (POLLEN._pracDone) return; POLLEN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.u = 0; this.miss = 0;
    const sh = (a) => a.slice().sort(() => Math.random() - .5);
    this.plants = sh(['Y', 'G', 'H']);
    if (!this.bag.length) this.bag = sh(['self', 'cross', 'hybrid', 'pure', 'self', 'cross', 'hybrid', 'pure']);
    this.k_ = this.prac ? (this.round === 1 ? 'self' : 'cross') : this.bag.pop();
    const pureAt = [0, 1, 2].filter((i) => this.plants[i] !== 'H');
    this.src = this.k_ === 'hybrid' || this.k_ === 'pure' ? pureAt[Math.floor(Math.random() * 2)] : Math.floor(Math.random() * 3);
  },
  names: ['가', '나', '다'],
  order() {
    const n = '「' + this.names[this.src] + '」', col = this.plants[this.src] === 'G' ? '초록색' : '노란색';
    if (this.k_ === 'self') return [n + ' 꽃가루를 담았어요.', '자가수분이 되는 꽃에 뿌려요.'];
    if (this.k_ === 'cross') return [n + ' 꽃가루를 담았어요.', '타가수분이 되는 꽃에 뿌려요.'];
    if (this.k_ === 'hybrid') return [n + ' 순종의 꽃가루를 담았어요.', '모두 잡종인 씨를 얻으려면?'];
    return [n + ' 순종의 꽃가루를 담았어요.', col + ' 순종 씨를 이어서 얻으려면?'];
  },
  ok(flower) {
    const g = Math.floor(flower / 2), a = this.plants[this.src], b = this.plants[g];
    if (this.k_ === 'self' || this.k_ === 'pure') return g === this.src;
    if (this.k_ === 'cross') return g !== this.src;
    return b !== 'H' && b !== a;
  },
  judge() {
    const x = 40 + this.u; let f = -1; this.X.forEach((v, i) => { if (Math.abs(x - v) <= 58) f = i; });
    if (f < 0) { this.res = { f, retry: true }; this.pause = .9; msg('꽃을 빗나갔어요. 다시 날려요.', 'no'); return; }
    const good = this.ok(f), add = good ? (this.miss ? 2 : 3) : 0;
    if (good) { this.res = { f, good }; if (!this.prac) { this.score += add; this.hit++; } this.pause = 1.4; msg('알맞은 꽃이에요! +' + add + '점', 'ok'); }
    else if (!this.miss) { this.miss = 1; this.res = { f, good, retry: true }; this.pause = 1.4; msg('이 꽃이 아니에요.', 'no'); if (!this.prac) PL_STAT[this.k_]++; }
    else { this.res = { f, good, show: true }; this.pause = 2.4; msg('알맞은 꽃은 초록 동그라미예요.', 'no'); }
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), b = this.btn;
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.u = 0; msg(''); }
  },
  up() { if (this.hold && !this.done && !this.res) { this.hold = false; if (this.u > 30) this.judge(); else { this.u = 0; msg('조금 더 꾹 눌러요.', ''); } } },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const R = this.res, K = window.RP8;
    if (!K || !this.plants) { cx.restore(); return; }
    this.box({ x: 30, y: 62, w: 1040, h: 112 }, '#1c2d45', '#ffd60a', 3);
    const t = this.order(); this.fit(t[0], 550, 110, 1000, 38, '#fff', 900); this.fit(t[1], 550, 156, 1000, 38, '#ffd60a', 900);
    for (let g = 0; g < 3; g++) {
      const x = 190 + g * 360, kd = this.KIND[this.plants[g]];
      this.box({ x: x - 165, y: 190, w: 330, h: 310 }, 'rgba(255,255,255,.07)', null);
      K.path(cx, [x, 440, x - 40, 400, x - 75, 380, x - 75, 330], null, '#6ca544', 9);
      K.path(cx, [x, 440, x + 40, 400, x + 75, 380, x + 75, 330], null, '#6ca544', 9);
      K.leaf(cx, x, 420, -.25, 1); K.leaf(cx, x, 420, Math.PI + .25, 1);
      K.bloom(cx, x - 75, 316, 1.25); K.bloom(cx, x + 75, 316, 1.25);
      this.fit('「' + this.names[g] + '」 그루', x, 232, 300, 34, '#fff', 900);
      this.fit(kd[0] + ' · ' + kd[1], x, 478, 300, 30, this.plants[g] === 'G' ? '#b8ec86' : '#ffe680', 800);
    }
    this.X.forEach((v, i) => { if (R && ((R.show && this.ok(i)) || (R.f === i))) { cx.strokeStyle = (R.show && this.ok(i)) || R.good ? '#30d158' : '#ff6b6b'; cx.lineWidth = 6; cx.beginPath(); cx.arc(v, 316, 58, 0, 6.2832); cx.stroke(); } });
    const gx = 40 + (R ? (R.f >= 0 ? this.X[R.f] - 40 : this.u) : this.u);
    cx.strokeStyle = 'rgba(255,255,255,.25)'; cx.lineWidth = 3; cx.setLineDash([8, 10]); cx.beginPath(); cx.moveTo(40, 262); cx.lineTo(1060, 262); cx.stroke(); cx.setLineDash([]);
    for (let i = 0; i < 9; i++) { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(gx + Math.cos(i * 2.4 + this.t * 4) * (6 + i), 262 + Math.sin(i * 2.4 + this.t * 4) * (4 + i), 5, 0, 6.2832); cx.fill(); }
    const b = this.btn; this.box(b, this.hold ? '#30a14e' : R ? '#2c3a4e' : '#0a66c2', '#fff', 4);
    this.fit(this.hold ? '떼면 뿌려요' : '꾹 누르기', b.x + b.w / 2, b.y + 61, b.w - 20, 40, '#fff', 900);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pollen = function () {
  const S = PL_STAT, list = [['self', '자가수분', '같은 그루의 꽃가루가 암술머리에 붙는 것이에요.'], ['cross', '타가수분', '다른 그루의 꽃가루가 암술머리에 붙는 것이에요.'], ['hybrid', '잡종', '대립형질이 다른 두 순종을 교배해요.'], ['pure', '순종', '순종은 자가수분해도 같은 특징만 나타나요.']];
  list.sort((a, b) => S[b[0]] - S[a[0]]);
  return S[list[0][0]] ? { weak: list[0][1], hint: list[0][2] } : { hint: '수분과 순종을 잘 구별하고 있어요.' };
};

/* ---------- 생식과 유전 9차시 · 씨앗 유전자 탐정 (사건 추리: 단서를 적게 열수록 높은 점수) ----------
   핵심 관계: 우성 표현형은 YY 또는 Yy, 열성 표현형은 yy. 부모에게서 하나씩 받는다. 자손을 적게 보면 YY인지 확실하지 않다.
   점수 = 5 − 연 단서의 값(1·1·1·2), 최소 1점. 단서가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. */
const SX_STAT = { guess: 0, w: { YY: 0, Yy: 0, yy: 0 } };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="seedx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="seedx"] .ghud,.gm[data-game="seedx"] .ghud *{font-size:30px!important}.gm[data-game="seedx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="seedx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="seedx"] .gnote{font-size:24px}.gm[data-game="seedx"] .gside .small{font-size:23px}' +
    '.gm[data-game="seedx"] .gb{min-height:68px;font-size:26px}.gm[data-game="seedx"].playing .ghow{display:none}' +
    '#sc-game[data-game="seedx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="seedx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SX_G = ['YY', 'Yy', 'yy'];
const SX_EV = [['씨의 색', 1], ['부모', 1], ['자손 씨 5개', 1], ['자손 씨 200개', 2]];
const SX_WHY = {
  YY: '자가수분한 씨 200개가 모두 노란색이면 YY예요. 5개만 보면 Yy에서도 모두 노란색일 수 있어요.',
  Yy: '노란색인데 초록색 자손이 나오거나 초록색 부모에게서 y를 받았다면 Yy예요.',
  yy: '초록색은 열성형질이라 겉으로 나타났다면 yy예요.'
};
function sxMix(n) { let a = 0; for (let i = 0; i < n; i++) if (Math.random() < .25) a++; return a; }
/* 문제: a = 정답, v = 단서 글, s = 단서마다 가능한 유전자형 */
function sxMake(prev) {
  let a; do { a = SX_G[Math.random() * 3 | 0]; } while (a === prev && Math.random() < .6);
  const v = [], s = [];
  v[0] = a === 'yy' ? '초록색' : '노란색'; s[0] = a === 'yy' ? ['yy'] : ['YY', 'Yy'];
  const wide = Math.random() < .35;
  if (wide) { v[1] = '둘 다 노란색'; s[1] = ['YY', 'Yy', 'yy']; }
  else if (a === 'YY') { v[1] = '한쪽이 순종 노란색'; s[1] = ['YY', 'Yy']; }
  else { v[1] = '한쪽이 초록색'; s[1] = ['Yy', 'yy']; }
  if (a === 'yy') { v[2] = '모두 초록색'; s[2] = ['yy']; v[3] = '모두 초록색'; s[3] = ['yy']; }
  else {
    const g5 = a === 'Yy' ? sxMix(5) : 0, g = Math.min(g5, 4);
    v[2] = g ? '노랑 ' + (5 - g) + ' · 초록 ' + g : '모두 노란색'; s[2] = g ? ['Yy'] : ['YY', 'Yy'];
    if (a === 'Yy') { const n = 44 + (Math.random() * 13 | 0); v[3] = '노랑 ' + (200 - n) + ' · 초록 ' + n; s[3] = ['Yy']; }
    else { v[3] = '모두 노란색'; s[3] = ['YY']; }
  }
  return { a, v, s };
}
function sxLeft(q, open) { return SX_G.filter((g) => q.s.every((set, i) => !open[i] || set.indexOf(g) >= 0)); }
const SEEDX = { gate: true, id: 'seedx', title: '씨앗 유전자 탐정', link: '9차시 유전자형과 표현형',
  how: '① 비밀 완두의 단서를 필요한 만큼만 열어요. 자손 씨는 비밀 완두를 자가수분한 결과예요. ② 유전자형을 골라요. 확실하게 맞히면 (5 − 연 단서 값)점, 틀리면 −1점이에요.',
  note: 'Y 노란색(우성), y 초록색(열성). 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 자손 씨 5개가 모두 노란색이라 YY라고 했는데, 더 많이 보니 Yy였을 수 있어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  EVB: [0, 1, 2, 3].map((i) => ({ x: 14 + i * 271, y: 120, w: 259, h: 180 })),
  ANS: [0, 1, 2].map((i) => ({ x: 14 + i * 362, y: 490, w: 348, h: 115 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.fit('씨앗 유전자 탐정', 550, 250, 900, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 360, 900, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SEEDX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; SX_STAT.guess = 0; SX_STAT.w = { YY: 0, Yy: 0, yy: 0 }; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 열어 봐요.' : '단서를 열고, 유전자형을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판은 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 완두 ' + this.hit + '그루'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SEEDX._pracDone) return; SEEDX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = sxMake(this.cur ? this.cur.a : ''); this.open = [false, false, false, false]; },
  cost() { return SX_EV.reduce((t, e, i) => t + (this.open[i] ? e[1] : 0), 0); },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (inb(this.EVB[i])) { if (!this.open[i]) { this.open[i] = true; msg('「' + SX_EV[i][0] + '」 단서를 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 3; i++) if (inb(this.ANS[i])) {
      const cost = this.cost();
      if (!cost) { msg('단서를 한 장 이상 열어요!', 'no'); return; }
      const g = SX_G[i], ok = g === this.cur.a, sure = sxLeft(this.cur, this.open).length === 1;
      const add = ok ? (sure ? Math.max(1, 5 - cost) : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) SX_STAT.guess++; } else SX_STAT.w[this.cur.a]++; }
      this.res = { ok, sure, pick: i }; this.pause = 3.6;
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 단서가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  lines(s, x, y, mw, px, lh, col) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const L = []; (s.indexOf(' · ') >= 0 && cx.measureText(s).width > mw ? s.split(' · ') : [s]).forEach((part) => { let c = ''; part.split(' ').forEach((v) => { const t = c ? c + ' ' + v : v; if (c && cx.measureText(t).width > mw) { L.push(c); c = v; } else c = t; }); L.push(c); }); cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; L.forEach((t, i) => cx.fillText(t, x, y + (i - (L.length - 1) / 2) * lh)); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '완두 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!q) { cx.restore(); return; }
    this.fit('비밀 완두의 유전자형은?', 550, 92, 1060, 38, '#ffd60a', 900);
    this.EVB.forEach((b, i) => {
      const on = this.open[i];
      this.box(b.x, b.y, b.w, b.h, on ? '#1b3450' : '#243449', on ? '#4cc9f0' : '#ffd60a', on ? 3 : 2);
      this.fit(SX_EV[i][0], b.x + b.w / 2, b.y + 48, b.w - 16, 32, '#9fd3ff', 900);
      if (on) this.lines(q.v[i], b.x + b.w / 2, b.y + 122, b.w - 18, 32, 40);
      else { this.fit('눌러서 열기', b.x + b.w / 2, b.y + 112, b.w - 16, 30, '#ffd60a', 900); this.fit('값 ' + SX_EV[i][1], b.x + b.w / 2, b.y + 158, b.w - 16, 26, '#a9bbd4'); }
    });
    this.box(14, 316, 1072, 160, '#101f30', '#2d4560', 2);
    if (r) {
      window.RP8.seed(cx, 110, 396, 60, q.a === 'yy' ? 'G' : 'Y', { name: true });
      this.fit(q.a, 270, 420, 150, 70, '#7cf29a', 900);
      this.lines(SX_WHY[q.a], 720, 406, 690, 30, 44);
    } else this.fit('단서를 열고 아래에서 골라요 · 적게 열수록 높은 점수', 550, 408, 1040, 32, '#a9bbd4');
    this.ANS.forEach((b, i) => {
      const good = r && SX_G[i] === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#1f6b39' : bad ? '#6b2b2b' : '#1d4a7a', good ? '#30d158' : bad ? '#ff6b6b' : '#fff', good || bad ? 6 : 3);
      this.fit(SX_G[i] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 76, b.w - 20, 52, '#fff', 900);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.seedx = function () {
  const S = SX_STAT, n = S.w.YY + S.w.Yy + S.w.yy;
  if (!n && !S.guess) return { hint: '단서를 알맞게 골라 유전자형을 좁혔어요.' };
  if (S.guess > n) return { weak: '단서 확인하기', hint: '그 단서로 유전자형이 하나만 남는지 확인한 뒤 골라요.' };
  const m = SX_G.slice().sort((a, b) => S.w[b] - S.w[a])[0];
  return { weak: m + ' 구별하기', hint: SX_WHY[m] };
};

const GAMES = { agar: AGAR, mixm: MXG, hgen: HGEN, pedg: PEDG, chx: CHX, mito: MITO, root: ROOTG, gam: GAM, divx: DIVX, cleave: CLVG, pollen: POLLEN, seedx: SEEDX }; let G = GAMES[root.dataset.game]; if (!G) return;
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
