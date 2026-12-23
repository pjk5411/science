/* ---------- 생물의 구성과 다양성 7차시 · 몇 종류가 흔들릴까 (손맛 조준) ----------
   그물에서 빠진 생물(빨간 ×)을 보고, [누르고 있기] 단추를 꾹 눌러 바늘을 올려
   「함께 사라질 수 있는 생물의 수」(0~4)에서 손을 뗌. 뗀 뒤에 그물이 차례로 바뀜.
   딱 맞히면 3점, 하나 차이 1점. 60초. 맨 처음 두 문제는 연습(기록 없음).
   과학 약속: 먹이가 모두 사라진 생물만 센다(예시 모형). 결과는 손을 뗀 뒤에만. */
const WA_STAT = { hit: 0, over: 0, under: 0 };
const WA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
/* [그물 번호, 빼는 생물] */
const WA_CASES = [[0, 'grass'], [0, 'hopper'], [0, 'frog'], [0, 'snake'], [0, 'hawk'], [1, 'grass'], [1, 'oak'], [1, 'frog'], [1, 'hopper'], [1, 'snake'], [1, 'flower']];
const WAG = { gate: true, id: 'webaim', n: 1, title: '몇 종류가 흔들릴까?', link: '7차시 생물다양성보전의 필요성',
  how: '그물에서 한 생물(빨간 ×)이 사라졌어요. 먹이가 모두 없어져 함께 사라질 수 있는 생물은 몇 종류일까요? [누르고 있기]를 꾹 눌러 바늘을 올리고, 알맞은 수에서 손을 떼요. 딱 맞으면 3점, 하나 차이면 1점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 그물이 복잡한데도 많이 사라진다고 골랐어요. 다음에는 다른 먹이가 남아 있는지 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  btn() { return { x: 776, y: 488, w: 304, h: 116 }; },
  init() {
    this.prac = !WAG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; WA_STAT.hit = 0; WA_STAT.over = 0; WA_STAT.under = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bag = []; this.last = null; this.pracN = 0; this.hold = false; this.val = 0; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 꾹 눌러 수를 정하고 떼요.' : '남아 있는 다른 먹이를 잘 살펴요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw;
      if (this.hold) this.val = Math.min(4, this.val + raw * 1.7);
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.pracN >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '딱 맞힌 그물 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WAG._pracDone) return; WAG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) this.bag = WA_CASES.slice().sort(() => Math.random() - .5);
    let q = this.bag.pop(); if (q === this.last && this.bag.length) { this.bag.unshift(q); q = this.bag.pop(); }
    if (this.prac) q = this.pracN ? WA_CASES[7] : WA_CASES[2];
    this.last = q; this.q = q; this.res = null; this.val = 0; this.round++; this.r = window.LF7.spread(window.LF7.WEBS[q[0]], q[1]);
  },
  down(e) { if (this.done || this.res || this.pause > 0) return; const p = this.p(e), b = this.btn(); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.hold = true; this.val = 0; } },
  move() {},
  up() {
    if (!this.hold || this.done || this.res) return; this.hold = false;
    const say = Math.min(4, Math.floor(this.val + .25)), a = this.r.gone.length, d = Math.abs(say - a), gain = d === 0 ? 3 : d === 1 ? 1 : 0;
    this.val = say; this.res = { say, gain }; this.t = 0;
    if (this.prac) this.pracN++; else { this.score += gain; if (!d) { this.hit++; WA_STAT.hit++; } else if (say > a) WA_STAT.over++; else WA_STAT.under++; }
    const names = this.r.gone.map((k) => window.LF7.NM[k]).join(', ');
    msg((d === 0 ? '딱 맞았어요! ' : d === 1 ? '하나 차이예요. ' : '아쉬워요. ') + (this.prac ? '' : '+' + gain + '점 · ') + (a ? names + '까지 ' + a + '종류가 사라질 수 있어요.' : '다른 먹이가 남아 함께 사라지는 생물이 없어요.'), d === 0 ? 'ok' : 'no');
    this.pause = 3.6;
  },
  draw() {
    const k = this.sc(), L = window.LF7, web = L.WEBS[this.q[0]]; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '그물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.save(); cx.translate(8, 58); cx.scale(.78, .82); L.drawWeb(cx, web, this.q[1], this.res ? this.r : { gone: [], less: [], more: [] }, this.res ? Math.floor(this.t / .5) : 0); cx.restore();
    text('함께 사라질 수 있는 생물', 928, 100, '#ffd60a', 24, 'center');
    for (let i = 0; i <= 4; i++) { const y = 440 - i * 68, on = Math.floor(this.val + .25) === i && (this.hold || this.res), ans = this.res && i === this.r.gone.length; cx.fillStyle = ans ? '#1f8a45' : on ? '#ffd60a' : '#2c2c2e'; WA_RR(840, y - 30, 176, 58, 12); cx.fill(); text(i + '종류', 928, y + 10, on && !ans ? '#1a1400' : '#fff', 30, 'center'); if (ans) text('정답', 1052, y + 8, '#7cf29a', 22, 'center'); }
    if (!this.res) { const y = 440 - this.val * 68; cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(830, y); cx.lineTo(806, y - 15); cx.lineTo(806, y + 15); cx.closePath(); cx.fill(); }
    const b = this.btn(); cx.fillStyle = this.res ? '#2c2c2e' : this.hold ? '#0060c0' : '#0A84FF'; WA_RR(b.x, b.y, b.w, b.h, 20); cx.fill(); text(this.hold ? '떼면 결정!' : '누르고 있기', b.x + b.w / 2, b.y + 70, '#fff', 36, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.webaim = function () {
  const s = WA_STAT;
  if (s.over > s.under) return { weak: '남은 먹이를 지나치기', hint: '먹이가 하나라도 남아 있으면 바로 사라지지는 않아요. 화살표를 모두 따라가 봐요.' };
  if (s.under) return { weak: '줄줄이 번지는 영향', hint: '먹이가 사라진 생물을 먹던 생물도 살펴봐요. 영향은 한 단계에서 끝나지 않아요.' };
  return { hint: s.hit ? '잘 맞혔어요. 어떤 그물이 더 잘 버텼는지 말해 봐요.' : '바늘이 알맞은 수에 왔을 때 손을 떼요.' };
};
