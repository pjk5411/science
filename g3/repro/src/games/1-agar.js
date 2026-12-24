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
