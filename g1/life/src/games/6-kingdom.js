/* ---------- 생물의 구성과 다양성 6차시 · 어느 계일까? (확신 걸기) ----------
   생물 그림과 관찰 기록 세 줄을 보고, 확신 카드(1·2·3)를 먼저 고른 뒤 다섯 계 가운데 하나를 누름.
   맞히면 건 수만큼 +, 틀리면 (건 수 − 1)만큼 −. 60초. 맨 처음 두 문제는 연습(기록 없음).
   과학 약속: 5계는 나란한 무리. 스트렙토미세스는 쓰지 않음. 정답과 까닭은 고른 뒤에만. */
const KG_STAT = { miss: {}, hit: 0, big: 0 };
const KG_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const KG_WHY = ['핵이 없으면 원핵생물계예요.', '핵은 있지만 균사·발달한 기관이 없고 식물·동물·균에 들지 않아요.', '몸이 균사로 되어 있고 광합성을 안 하면 균계예요.', '기관이 발달했고 광합성을 하면 식물계예요.', '세포벽이 없고 먹이를 먹으면 동물계예요.'];
const KGG = { gate: true, id: 'kingdom', n: 1, title: '어느 계일까?', link: '6차시 생물의 5계',
  how: '생물과 관찰 기록을 봐요. 먼저 얼마나 자신 있는지 1·2·3 가운데 하나를 걸고, 계 이름을 눌러요. 맞히면 건 만큼 점수를 얻고, 틀리면 1을 걸었을 때 0점, 2는 1점, 3은 2점을 잃어요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 광합성을 해서 미역을 식물계로 골랐어요. 다음에는 기관이 발달했는지 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  chip(i) { return { x: 500 + i * 196, y: 340, w: 180, h: 74 }; },
  btn(i) { return { x: 14 + i * 216, y: 462, w: 208, h: 140 }; },
  init() {
    this.prac = !KGG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; KG_STAT.miss = {}; KG_STAT.hit = 0; KG_STAT.big = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.res = null; this.bet = 0; this.bag = []; this.last = null; this.pracN = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 걸고 계를 골라요.' : '확신을 먼저 걸고 계를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.pracN >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 생물 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (KGG._pracDone) return; KGG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) this.bag = Object.keys(window.LF6.SP).sort(() => Math.random() - .5);
    let k = this.bag.pop(); if (k === this.last && this.bag.length) { this.bag.unshift(k); k = this.bag.pop(); }
    if (this.prac) k = this.pracN ? 'shiitake' : 'kelp';
    this.last = k; this.cur = k; this.res = null; this.bet = 0; this.round++;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e), hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.chip(i))) { this.bet = i + 1; msg(this.bet + '을 걸었어요. 이제 계를 골라요.', ''); return; }
    for (let i = 0; i < 5; i++) if (hit(this.btn(i))) { if (!this.bet) { msg('먼저 1·2·3 가운데 하나를 걸어요.', 'no'); return; } this.answer(i); return; }
  },
  answer(i) {
    const sp = window.LF6.SP[this.cur], good = i === sp.k, gain = good ? this.bet : -(this.bet - 1);
    this.res = { say: i, good, gain };
    if (this.prac) this.pracN++; else { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; KG_STAT.hit++; } else { KG_STAT.miss[sp.k] = (KG_STAT.miss[sp.k] || 0) + 1; if (this.bet === 3) KG_STAT.big++; } }
    msg((good ? '정답! ' : '아쉬워요. ') + (this.prac ? '' : (gain > 0 ? '+' : '') + gain + '점 · ') + KG_WHY[sp.k], good ? 'ok' : 'no');
    this.pause = good ? 1.8 : 3.8;
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(), L = window.LF6, sp = L.SP[this.cur]; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#eeede2'; KG_RR(20, 70, 440, 360, 18); cx.fill(); L.org(cx, this.cur, 240, 220, 1.7); text(sp.nm, 240, 404, '#2a241b', 36, 'center');
    cx.fillStyle = '#1a2536'; KG_RR(484, 70, 596, 210, 16); cx.fill(); text('관찰 기록', 508, 108, '#8cc2ff', 24, 'left');
    sp.obs.forEach((o, i) => text('· ' + o, 508, 158 + i * 46, '#fff', 30, 'left'));
    text('얼마나 자신 있나요?', 782, 320, '#ffd60a', 26, 'center');
    for (let i = 0; i < 3; i++) { const b = this.chip(i), on = this.bet === i + 1; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; KG_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 2; cx.stroke(); text((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 48, on ? '#1a1400' : '#fff', 30, 'center'); }
    L.KD.forEach((d, i) => { const b = this.btn(i), r = this.res, right = r && i === sp.k, wrong = r && r.say === i && !right; cx.fillStyle = r && !right && !wrong ? '#2c2c2e' : wrong ? '#6a2626' : d.col; KG_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); if (right) { cx.strokeStyle = '#fff'; cx.lineWidth = 6; cx.stroke(); } text(d.nm, b.x + b.w / 2, b.y + 82, '#fff', 30, 'center'); if (right) text('정답', b.x + b.w / 2, b.y + 122, '#fff', 22, 'center'); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kingdom = function () {
  const N = ['원핵생물계', '원생생물계', '균계', '식물계', '동물계'], m = KG_STAT.miss;
  let w = null; Object.keys(m).forEach((i) => { if (w === null || m[i] > m[w]) w = i; });
  if (w === null) return { hint: KG_STAT.hit ? '모두 맞혔어요. 어떤 기록이 결정적이었는지 말해 봐요.' : '관찰 기록을 먼저 읽고 골라 봐요.' };
  return { weak: N[w] + ' 생물', hint: KG_WHY[w] };
};
