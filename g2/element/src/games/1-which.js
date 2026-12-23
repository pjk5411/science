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
