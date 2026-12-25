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
