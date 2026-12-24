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
