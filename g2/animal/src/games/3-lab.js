/* ---------- 동물과 에너지 3차시 · 분해될까? 확신 걸기 (확신 1·2·3을 걸고 시험관의 결과를 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 효소마다 분해하는 영양소가 정해져 있고, 쓸개즙은 흩어 놓기만 하며, 벽이 넓게 닿을수록 많이 흡수한다. 60초, 연습 2장면.
   그림은 an3-core.js(AN3). 결과는 답한 뒤에만 보임 */
const LB_STAT = { pair: 0, bile: 0, area: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="lab"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="lab"] .ghud,.gm[data-game="lab"] .ghud *{font-size:30px!important}.gm[data-game="lab"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="lab"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="lab"] .gnote{font-size:24px}.gm[data-game="lab"] .gside .small{font-size:23px}' +
    '.gm[data-game="lab"] .gb{min-height:68px;font-size:26px}.gm[data-game="lab"].playing .ghow{display:none}' +
    '#sc-game[data-game="lab"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="lab"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const LAB = { gate: true, id: 'lab', title: '분해될까? 확신 걸기', link: '3차시 작게, 그리고 몸속으로',
  how: '① 시험관 속 영양소와 붓는 액을 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 결과를 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 장면은 연습이에요.',
  note: '모두 체온 정도에서 충분히 기다린 뒤의 결과예요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 쓸개즙이 지방을 분해한다고 골라서 틀렸어요. 다음에는 작게 나누는 것과 분해하는 것을 구별해 생각할게요.',
  /* n: 영양소, l: 붓는 액, a: 0 = 첫 번째 보기, k: 따져야 할 것, r: 답한 뒤 모습 */
  POOL: [
    { n: 'starch', l: '침', a: 0, k: 'pair', r: 1, why: '침의 아밀레이스가 녹말을 엿당으로 분해해요.' },
    { n: 'starch', l: '위액', a: 1, k: 'pair', r: 0, why: '위액에는 녹말을 분해하는 효소가 없어요.' },
    { n: 'starch', l: '이자액', a: 0, k: 'pair', r: 1, why: '이자액에도 아밀레이스가 있어요.' },
    { n: 'protein', l: '침', a: 1, k: 'pair', r: 0, why: '아밀레이스는 단백질을 분해하지 못해요.' },
    { n: 'protein', l: '위액', a: 0, k: 'pair', r: 1, why: '위액의 펩신이 단백질을 분해해요.' },
    { n: 'protein', l: '이자액', a: 0, k: 'pair', r: 1, why: '작은창자에서 만난 이자액의 트립신이 분해해요.' },
    { n: 'fat', l: '침', a: 1, k: 'pair', r: 0, why: '침에는 지방을 분해하는 효소가 없어요.' },
    { n: 'fat', l: '이자액', a: 0, k: 'pair', r: 1, why: '이자액의 라이페이스가 지방을 분해해요.' },
    { n: 'glucose', l: '침', a: 1, k: 'pair', r: 0, why: '포도당은 이미 흡수할 수 있는 작은 물질이에요.' },
    { n: 'fat', l: '쓸개즙', a: 1, k: 'bile', r: 1, t: 1, why: '쓸개즙은 작은 방울로 나눌 뿐 분해하지 않아요.' },
    { n: 'starch', l: '쓸개즙', a: 1, k: 'bile', r: 0, why: '쓸개즙에는 소화효소가 없어요.' },
    { n: 'protein', l: '쓸개즙', a: 1, k: 'bile', r: 0, why: '쓸개즙에는 소화효소가 없어요.' },
    { wall: [0, 0, 1, 1], a: 1, k: 'area', why: 'B가 닿는 넓이가 더 넓어요.' },
    { wall: [1, 1, 1, 0], a: 0, k: 'area', why: 'A에는 돌기까지 있어 더 넓게 닿아요.' },
    { wall: [1, 0, 0, 0], a: 0, k: 'area', why: '주름이 있는 A가 더 넓게 닿아요.' }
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
    const P = window.AN1; if (P) { P.tube(cx, 90, 190, 100, 300, [['rgba(150,200,240,.35)', .55]]); P.tube(cx, 1010, 190, 100, 300, [['rgba(255,220,120,.35)', .55]]); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('분해될까? 확신 걸기', 550, 298, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !LAB._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in LB_STAT) LB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 결과를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (LAB._pracDone) return; LAB._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 4 : 12]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  opts() { const Q = this.Q; return Q.wall ? ['A 벽이 더 많이 흡수', 'B 벽이 더 많이 흡수'] : Q.t ? ['지방산 등으로 분해된다', '작은 방울로 흩어지기만 한다'] : ['분해되어 다른 물질이 생긴다', '분해되지 않는다']; },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else LB_STAT[Q.k]++; }
    this.res = { ok, i, t: 0 }; this.pause = ok ? 2.6 : 4.2;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 2; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene(t) {
    const M = window.AN3, P = window.AN1, Q = this.Q, r = this.res, p = r ? Math.min(1, r.t / 1.3) : 0;
    cx.save(); cx.beginPath(); cx.roundRect(40, 160, 530, 320, 18); cx.clip(); cx.fillStyle = '#14263a'; cx.fillRect(40, 160, 530, 320);
    if (Q.wall) {
      [0, 1].forEach((i) => {
        cx.save(); cx.translate(40, i ? 312 : 152); cx.scale(.5, .36); cx.translate(-30, -40); M.drawWall(cx, Q.wall[i * 2], Q.wall[i * 2 + 1], t); cx.restore();
        this.box({ x: 52, y: (i ? 326 : 170), w: 52, h: 46 }, '#ffd60a', 0); this.fit(i ? 'B' : 'A', 78, (i ? 362 : 206), 40, 32, '#000', 900);
      });
      this.fit('관의 길이는 같아요', 305, 468, 300, 22, '#cfe0ff', 700);
    } else {
      const names = { starch: '녹말', protein: '단백질', fat: '지방', glucose: '포도당' };
      P.tube(cx, 190, 174, 230, 292, [['rgba(150,200,240,.2)', .9]]);
      const y = 350, res = r && Q.r;
      if (Q.n === 'fat') M.fats(cx, 190, y, .66, res ? p : 0, res && !Q.t ? Math.max(0, (p - .5) * 2) : 0);
      else if (Q.n === 'glucose') { cx.save(); cx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; cx.lineTo(190 + Math.cos(a) * 26, y + Math.sin(a) * 26); } cx.closePath(); cx.fillStyle = '#ffe9a8'; cx.fill(); cx.strokeStyle = '#8a6a20'; cx.lineWidth = 3; cx.stroke(); cx.restore(); }
      else M.chain(cx, Q.n, 190, y, .56, 0, res ? (Q.n === 'protein' && Q.l === '위액' ? 1 : Q.n === 'starch' && Q.l === '침' ? 1 : 2) : 0, p, t);
      this.box({ x: 118, y: 434, w: 144, h: 40 }, 'rgba(6,10,16,.92)', 0); this.fit(names[Q.n], 190, 464, 136, 29, '#fff', 900);
      const col = { '침': 'rgba(225,240,255,.9)', '위액': '#e8dc8a', '이자액': '#ffd27a', '쓸개즙': '#8fbf3f' }[Q.l];
      cx.save(); cx.translate(440, 366); P.bottle(cx, 0, 0, col, 1.15); cx.restore();
      this.box({ x: 370, y: 396, w: 140, h: 48 }, 'rgba(6,10,16,.92)', '#9fd3ff'); this.fit(Q.l, 440, 431, 130, 32, '#9fd3ff', 900);
      cx.strokeStyle = '#fff'; cx.lineWidth = 7; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(380, 250); cx.lineTo(322, 250); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(306, 250); cx.lineTo(328, 236); cx.lineTo(328, 264); cx.fill();
      this.fit('붓기', 350, 228, 80, 24, '#cfe0ff', 800);
    }
    cx.restore();
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !window.AN3) { cx.restore(); return; }
    this.box({ x: 40, y: 66, w: 1020, h: 78 }, '#22344c', '#ffd60a'); this.fit(Q.wall ? '같은 시간에 영양소를 더 많이 흡수하는 벽은?' : '이 액을 만나면 어떻게 될까?', 550, 118, 990, 38, '#ffd60a', 900);
    this.scene(performance.now() / 1000);
    const o = this.opts();
    for (let i = 0; i < 2; i++) { const b = this.opt(i), right = r && i === Q.a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 62, b.w - 30, 34, '#fff', 900); }
    this.fit('확신 걸기', 200, 552, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '이제 결과를 골라요' : '먼저 확신을 걸어요', 994, 552, 180, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit('그림은 모형이에요', 550, 606, 700, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.lab = function () {
  const S = LB_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '효소의 짝과 닿는 넓이를 정확하게 확인했어요.' };
  return { pair: { weak: '효소의 짝', hint: '어떤 액에 무슨 효소가 있는지 떠올려요.' }, bile: { weak: '쓸개즙의 일', hint: '쓸개즙은 작은 방울로 나눌 뿐 분해하지 않아요.' }, area: { weak: '닿는 넓이', hint: '주름과 돌기가 많을수록 넓게 닿아요.' } }[top];
};
