/* ---------- 동물과 에너지 7차시 · 어느 쪽으로? 확신 걸기 (확신 1·2·3을 걸고 알갱이가 주로 건너가는 쪽을 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 기체는 많은 쪽에서 적은 쪽으로 퍼지고, 넓게 닿을수록 많이 오간다. 60초, 연습 2장면.
   그림은 an7-core.js(AN7). 결과는 답한 뒤에만 보임 */
const GB_STAT = { count: 0, place: 0, area: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gasbet"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gasbet"] .ghud,.gm[data-game="gasbet"] .ghud *{font-size:30px!important}.gm[data-game="gasbet"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gasbet"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gasbet"] .gnote{font-size:24px}.gm[data-game="gasbet"] .gside .small{font-size:23px}' +
    '.gm[data-game="gasbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="gasbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="gasbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gasbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GASBET = { gate: true, id: 'gasbet', title: '어느 쪽으로? 확신 걸기', link: '7차시 숨이 닿는 곳',
  how: '① 얇은 벽 양쪽을 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 장면은 연습이에요.',
  note: '알갱이 수가 보이면 수를, 안 보이면 그곳이 어디인지를 보고 생각해요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 조직세포 쪽에 산소가 더 많다고 생각해서 틀렸어요. 세포는 산소를 계속 쓰니까 적다는 것을 먼저 떠올릴게요.',
  /* l·r: 양쪽 이름, g: 기체, n: 보이는 알갱이 수(없으면 숨김), h: 실제 곳의 [왼,오] 수, a: 0 왼→오, 1 오→왼, 2 치우치지 않음 */
  POOL: [
    { l: '허파꽈리', r: '폐의 모세혈관', g: 'o', h: [12, 4], a: 0, k: 'place', why: '들이쉰 공기가 든 허파꽈리에 산소가 더 많아요.' },
    { l: '허파꽈리', r: '폐의 모세혈관', g: 'c', h: [3, 11], a: 1, k: 'place', why: '온몸을 돌고 온 혈액에 이산화 탄소가 더 많아요.' },
    { l: '온몸의 모세혈관', r: '조직세포', g: 'o', h: [12, 4], a: 0, k: 'place', why: '세포는 산소를 계속 써서 산소가 적어요.' },
    { l: '온몸의 모세혈관', r: '조직세포', g: 'c', h: [3, 11], a: 1, k: 'place', why: '세포에서 이산화 탄소가 계속 생겨요.' },
    { l: '조직세포', r: '온몸의 모세혈관', g: 'o', h: [4, 12], a: 1, k: 'place', why: '산소는 혈액에서 세포 쪽으로 가요.' },
    { l: '폐의 모세혈관', r: '허파꽈리', g: 'c', h: [11, 3], a: 0, k: 'place', why: '이산화 탄소는 혈액에서 허파꽈리로 가요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'o', n: [4, 13], a: 1, k: 'count', why: '많은 B쪽에서 적은 A쪽으로 가는 알갱이가 더 많아요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'c', n: [14, 5], a: 0, k: 'count', why: '많은 A쪽에서 적은 B쪽으로 가는 알갱이가 더 많아요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'o', n: [9, 9], a: 2, k: 'count', why: '양쪽이 같으면 오가는 수가 비슷해 치우치지 않아요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'c', n: [2, 10], a: 1, k: 'count', why: '많은 B쪽에서 적은 A쪽으로 퍼져요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'o', n: [15, 7], a: 0, k: 'count', why: '많은 A쪽에서 적은 B쪽으로 퍼져요.' },
    { area: [7, 1], a: 0, k: 'area', why: '작게 나뉜 A가 닿는 넓이가 더 넓어요.' },
    { area: [3, 19], a: 1, k: 'area', why: '더 잘게 나뉜 B가 닿는 넓이가 더 넓어요.' },
    { area: [19, 7], a: 0, k: 'area', why: '더 잘게 나뉜 A가 닿는 넓이가 더 넓어요.' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 40 + i * 345, y: 418, w: 330, h: 84 }; },
  bet(i) { return { x: 240 + i * 190, y: 520, w: 170, h: 62 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const M = window.AN7; if (M) [[90, 110, 'o'], [150, 500, 'c'], [1000, 130, 'c'], [970, 490, 'o'], [120, 300, 'o'], [990, 310, 'c']].forEach((a) => M.gas(cx, a[0], a[1], a[2], 26));
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('어느 쪽으로? 확신 걸기', 550, 298, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GASBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in GB_STAT) GB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GASBET._pracDone) return; GASBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 6 : 0]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  opts() { return this.Q.area ? ['A가 더 많이', 'B가 더 많이', '똑같이'] : ['→ 오른쪽으로', '← 왼쪽으로', '치우치지 않음']; },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else GB_STAT[Q.k]++; }
    this.res = { ok, i, t: 0 }; this.pause = ok ? 2.8 : 4.4;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 3; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene(t) {
    const M = window.AN7, Q = this.Q, r = this.res;
    if (Q.area) {
      [0, 1].forEach((i) => { const x = 300 + i * 500, n = Q.area[i]; this.box({ x: x - 240, y: 140, w: 480, h: 236 }, '#14263a', 0); M.shape(cx, x, 264, 100, n, 0);
        this.box({ x: x - 228, y: 150, w: 54, h: 48 }, '#ffd60a', 0); this.fit(i ? 'B' : 'A', x - 201, 186, 44, 34, '#000', 900); });
      this.fit('바깥 크기는 같아요', 550, 404, 240, 24, '#cfe0ff', 700); return;
    }
    const num = Q.n || Q.h, side = (i) => {
      const x = i ? 570 : 40, col = /모세혈관/.test(i ? Q.r : Q.l) ? '#5a1c24' : /조직/.test(i ? Q.r : Q.l) ? '#6a4a35' : /허파/.test(i ? Q.r : Q.l) ? '#2f567a' : '#22344c';
      this.box({ x, y: 150, w: 490, h: 250 }, col, 'rgba(255,255,255,.35)'); this.fit(i ? Q.r : Q.l, x + 245, 196, 460, 36, '#fff', 900);
      if (Q.n || r) for (let j = 0; j < num[i]; j++) M.gas(cx, x + 62 + (j % 5) * 90 + Math.sin(t * 2 + j + i) * 7, 242 + Math.floor(j / 5) * 52 + Math.cos(t * 1.7 + j) * 6, Q.g, 17);
      else this.fit('?', x + 245, 336, 100, 90, 'rgba(255,255,255,.5)', 900);
    };
    side(0); side(1);
    this.box({ x: 537, y: 150, w: 26, h: 250 }, '#f4a9ab', '#8e3d4e');
    if (r && Q.a < 2) { const u = (r.t * .7) % 1, x1 = Q.a ? 760 : 340, x2 = Q.a ? 340 : 760;
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(x1, 388); cx.lineTo(x2 - (Q.a ? -20 : 20), 388); cx.stroke(); cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(x2, 388); cx.lineTo(x2 + (Q.a ? 26 : -26), 375); cx.lineTo(x2 + (Q.a ? 26 : -26), 401); cx.fill();
      M.gas(cx, x1 + (x2 - x1) * u, 364, Q.g, 17); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !window.AN7) { cx.restore(); return; }
    this.box({ x: 40, y: 58, w: 1020, h: 68 }, '#22344c', '#ffd60a'); this.fit(Q.area ? '같은 시간에 산소를 더 많이 받아들이는 폐 모형은?' : (Q.g === 'o' ? '산소' : '이산화 탄소') + ' 알갱이는 주로 어느 쪽으로 건너갈까?', 550, 104, 990, 36, '#ffd60a', 900);
    this.scene(performance.now() / 1000);
    const o = this.opts();
    for (let i = 0; i < 3; i++) { const b = this.opt(i), right = r && i === Q.a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 54, b.w - 24, 34, '#fff', 900); }
    this.fit('확신 걸기', 130, 562, 190, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 42, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '이제 답을 골라요' : '먼저 확신을 걸어요', 930, 562, 240, 28, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit(Q.area ? '평면 그림으로 나타낸 모형이에요' : '알갱이 수는 견주기 위한 모형이에요', 550, 608, 700, 22, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gasbet = function () {
  const S = GB_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '많은 쪽과 적은 쪽을 정확하게 따졌어요.' };
  return { count: { weak: '많은 쪽과 적은 쪽', hint: '알갱이가 많은 쪽에서 적은 쪽으로 퍼져요.' }, place: { weak: '어디에 더 많은지', hint: '들이쉰 공기에는 산소가, 세포 곁에는 이산화 탄소가 많아요.' }, area: { weak: '닿는 넓이', hint: '잘게 나뉠수록 벽이 넓어요.' } }[top];
};
