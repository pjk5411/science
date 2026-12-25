/* ---------- 별과 우주 2차시 · 별빛 확신 걸기 (확신 1·2·3을 걸고 밝기를 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 같은 넓이가 받는 빛 = 내는 빛 ÷ (거리 × 거리). 60초, 연습 2문제.
   계산과 눈에 보이는 밝기는 답한 뒤에만 나옴. 그림은 sr1-core.js(SR1) · sr2-core.js(SR2) */
const GW_STAT = { dist: 0, both: 0, emit: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="glow"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="glow"] .ghud,.gm[data-game="glow"] .ghud *{font-size:30px!important}.gm[data-game="glow"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="glow"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="glow"] .gnote{font-size:24px}.gm[data-game="glow"] .gside .small{font-size:23px}' +
    '.gm[data-game="glow"] .gb{min-height:68px;font-size:26px}.gm[data-game="glow"].playing .ghow{display:none}' +
    '#sc-game[data-game="glow"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="glow"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GLOW = { gate: true, id: 'glow', title: '별빛 확신 걸기', link: '2차시 별의 밝기와 거리',
  how: '① 별의 거리와 내는 빛을 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 문제는 연습이에요.',
  note: '별과 거리는 가상의 모형이에요. 중간에 빛을 막는 것은 없어요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 거리가 3배일 때 3분의 1이라고 골랐어요. 다음에는 가로와 세로가 함께 늘어 9분의 1인 것을 떠올릴래요.',
  /* t: 'c' 두 별 [빛, 거리] 가운데 밝게 보이는 쪽, 'd' 같은 전등의 거리, 'e' 똑같이 보일 때 내는 빛. k: 약한 유형 */
  POOL: [
    { t: 'c', s: [[1, 1], [1, 3]], k: 'dist' },
    { t: 'c', s: [[1, 2], [4, 2]], k: 'emit' },
    { t: 'c', s: [[1, 1], [4, 2]], k: 'both' },
    { t: 'c', s: [[9, 3], [1, 1]], k: 'both' },
    { t: 'c', s: [[1, 1], [9, 2]], k: 'both' },
    { t: 'c', s: [[4, 4], [1, 1]], k: 'both' },
    { t: 'c', s: [[4, 3], [1, 2]], k: 'both' },
    { t: 'c', s: [[16, 2], [9, 3]], k: 'both' },
    { t: 'd', q: ['같은 전등, 거리가 2배가 되면', '같은 넓이가 받는 빛은?'], o: ['½', '¼', '2배'], a: 1, why: '2×2 = 4칸에 퍼져 ¼이에요.', k: 'dist' },
    { t: 'd', q: ['같은 전등, 거리가 3배가 되면', '같은 넓이가 받는 빛은?'], o: ['1/9', '⅓', '9배'], a: 0, why: '3×3 = 9칸에 퍼져 1/9이에요.', k: 'dist' },
    { t: 'd', q: ['같은 전등, 거리를 절반으로 줄이면', '같은 넓이가 받는 빛은?'], o: ['2배', '¼', '4배'], a: 2, why: '¼ 넓이에 모여 4배가 돼요.', k: 'dist' },
    { t: 'd', q: ['같은 전등에서 4배 먼 곳,', '전등이 내는 빛의 양은?'], o: ['¼이 된다', '그대로다', '1/16이 된다'], a: 1, why: '내는 빛은 그대로, 퍼질 뿐이에요.', k: 'emit' },
    { t: 'e', q: ['눈에 똑같이 보이는 두 별.', '나가 가보다 3배 멀다면, 나가 내는 빛은?'], o: ['3배', '똑같다', '9배'], a: 2, why: '1/9로 약해지니 9배를 내야 해요.', k: 'emit' },
    { t: 'e', q: ['내는 빛이 똑같은 두 별. 나가 가의 1/4 밝기로 보이면', '나까지의 거리는 가의?'], o: ['2배', '4배', '16배'], a: 0, why: '2×2 = 4 이므로 2배 거리예요.', k: 'dist' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 40 + i * 346, y: 398, w: 328, h: 96 }; },
  bet(i) { return { x: 315 + i * 188, y: 514, w: 170, h: 66 }; },
  orb(x, y, name) { const g2 = cx.createRadialGradient(x - 7, y - 7, 2, x, y, 30); g2.addColorStop(0, '#fff'); g2.addColorStop(.6, '#ffe9a8'); g2.addColorStop(1, '#f0b64a'); cx.fillStyle = g2; cx.beginPath(); cx.arc(x, y, 27, 0, 7); cx.fill(); this.fit(name, x, y + 12, 44, 32, '#14203a', 900); },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 37, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const P = window.SR1; if (P) { P.star(cx, 130, 130, 13, '#fff2d8'); P.star(cx, 960, 470, 7, '#dbe6ff'); P.star(cx, 940, 110, 4, '#dbe6ff'); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('별빛 확신 걸기', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GLOW._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in GW_STAT) GW_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GLOW._pracDone) return; GLOW._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 8]; }
    else {
      if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
      this.Q = this.bag.pop();
    }
    this.swap = this.Q.t === 'c' && !this.prac && Math.random() < .5;
  },
  stars() { const s = this.Q.s; return this.swap ? [s[1], s[0]] : s; },
  bright(s) { return s[0] / (s[1] * s[1]); },
  right() { if (this.Q.t !== 'c') return this.Q.a; const s = this.stars(), a = this.bright(s[0]), b = this.bright(s[1]); return Math.abs(a - b) < 1e-9 ? 2 : a > b ? 0 : 1; },
  opts() { return this.Q.t === 'c' ? ['가가 더 밝다', '나가 더 밝다', '똑같이 보인다'] : this.Q.o; },
  frac(s) { let n = s[0], m = s[1] * s[1], a = n, b = m; while (b) { const c = a % b; a = b; b = c; } n /= a; m /= a; return m === 1 ? String(n) : n + '/' + m; },
  why() { if (this.Q.t !== 'c') return this.Q.why; const s = this.stars(); return '빛÷(거리×거리): 가 ' + this.frac(s[0]) + ', 나 ' + this.frac(s[1]); },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const ok = i === this.right(), add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else GW_STAT[this.Q.k]++; }
    this.res = { ok, i }; this.pause = ok ? 2.6 : 4.4;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + this.why(), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 3; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene() {
    const Q = this.Q, r = this.res, P = window.SR1, S2 = window.SR2, t = performance.now() / 1000;
    if (Q.t !== 'c') {
      this.box({ x: 40, y: 64, w: 1020, h: 316 }, 'rgba(10,20,38,.95)', '#ffd60a');
      this.fit(Q.q[0], 550, 170, 980, 44, '#fff', 900); this.fit(Q.q[1], 550, 240, 980, 44, '#fff', 900);
      if (S2 && Q.t === 'd') { S2.lamp(cx, 170, 320); }
      if (r) { this.box({ x: 260, y: 290, w: 690, h: 68 }, 'rgba(5,10,18,.96)', '#7cf29a'); this.fit(Q.why, 605, 336, 660, 34, '#7cf29a', 900); }
      return;
    }
    const s = this.stars(), U = 140, OX = 120, names = ['가', '나'];
    this.box({ x: 40, y: 64, w: 1020, h: 316 }, 'rgba(10,20,38,.85)', '#4d6488');
    this.fit('눈에 더 밝게 보이는 별은?', 550, 112, 700, 38, '#ffd60a', 900);
    for (let d = 1; d <= 4; d++) { cx.strokeStyle = 'rgba(190,210,255,.25)'; cx.lineWidth = 2; cx.setLineDash([5, 8]); cx.beginPath(); cx.moveTo(OX + d * U, 160); cx.lineTo(OX + d * U, 330); cx.stroke(); cx.setLineDash([]); this.fit(d + '칸', OX + d * U, 364, 90, 28, '#cfe0ff', 800); }
    if (P) P.camera(cx, OX, 250, 1, null, '#7cf29a'); this.fit('보는 곳', OX, 332, 130, 26, '#cfe0ff', 800);
    for (let i = 0; i < 2; i++) { const x = OX + s[i][1] * U, y = 182 + i * 112; cx.strokeStyle = i ? 'rgba(159,211,255,.55)' : 'rgba(255,214,10,.55)'; cx.lineWidth = 2.5; cx.setLineDash([8, 8]); cx.beginPath(); cx.moveTo(OX + 34, 250); cx.lineTo(x - 30, y); cx.stroke(); cx.setLineDash([]); this.orb(x, y, names[i]); this.box({ x: x + 36, y: y - 26, w: 132, h: 52 }, 'rgba(5,10,18,.9)', 0); this.fit('빛 ' + s[i][0], x + 102, y + 11, 124, 32, i ? '#9fd3ff' : '#ffd60a', 900); }
    if (r && S2) { this.box({ x: 850, y: 130, w: 200, h: 236 }, 'rgba(2,5,12,.96)', '#8aa4c8'); this.fit('눈에는', 950, 162, 180, 24, '#cfe0ff', 800);
      for (let i = 0; i < 2; i++) { S2.glow(cx, 912, 218 + i * 98, Math.min(4, this.bright(s[i])), t, 46); this.fit(names[i] + ' ' + this.frac(s[i]), 1000, 228 + i * 98, 90, 28, '#fff', 900); } }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    this.scene();
    const o = this.opts(), a = this.right();
    for (let i = 0; i < 3; i++) { const b = this.opt(i), right = r && i === a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 61, b.w - 24, 36, '#fff', 900); }
    this.box({ x: 90, y: 514, w: 920, h: 66 }, 'rgba(5,10,18,.8)', 0);
    this.fit('확신 걸기', 200, 558, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '답 고르기' : '확신 먼저!', 955, 556, 136, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    if (Q.t === 'c') this.fit('「빛」은 별이 내는 빛의 양', 550, 608, 700, 23, 'rgba(255,255,255,.6)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.glow = function () {
  const S = GW_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '거리와 내는 빛을 함께 잘 생각했어요.' };
  return { dist: { weak: '거리에 따른 빛의 세기', hint: '거리가 2배면 ¼, 3배면 1/9이에요.' }, both: { weak: '거리와 내는 빛 함께 비교하기', hint: '내는 빛을 (거리 × 거리)로 나눠 비교해요.' }, emit: { weak: '내는 빛과 보이는 밝기 구별', hint: '멀어져도 별이 내는 빛의 양은 그대로예요.' } }[top];
};
