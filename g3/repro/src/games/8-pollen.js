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
