/* ---------- 생물의 구성과 다양성 5차시 · 같은 종일까? (사건 추리) ----------
   두 생물이 이름과 함께 나옴. 단서 4장(① 먹이 ② 사는 곳 ③ 태어나는 자손 ④ 자손의 번식)은 모두 닫혀 있고,
   필요한 것만 열어 「같은 종 / 다른 종」을 판정함.
   맞히면 5 − 연 단서 수, 판정에 꼭 필요한 단서를 안 열고 맞히면 1점(어림짐작 방지), 틀리면 −1점.
   판정에 필요한 단서: 자손이 태어나지 않음 → ③ 하나 / 태어나면 ③·④ (④를 열면 ③도 알 수 있으므로 ④만으로 인정)
   과학 약속: 생물학적 종. 노새처럼 번식 능력이 (대부분) 없으면 다른 종. 먹이·사는 곳만으로는 판정할 수 없음.
   말×당나귀는 지도서에 없는 예시. 60초. 맨 처음 한 판은 연습(기록 없음). */
const SK_STAT = { miss: 0, lucky: 0, look: 0, mule: 0, hit: 0, open: 0 };
const SK_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
/* same 같은 종 / kid 자손이 태어남 / fa·fb 먹이 / pa·pb 사는 곳 */
const SK_CASES = [
  { a: 'jindo', b: 'pungsan', same: 1, kid: 'puppy', fa: '사료', fb: '사료', pa: '사람과 함께 마을', pb: '사람과 함께 마을' },
  { a: 'horse', b: 'donkey', same: 0, kid: 'mule', fa: '풀', fb: '풀', pa: '목장', pb: '목장' },
  { a: 'horse', b: 'whorse', same: 1, kid: 'horse', fa: '풀', fb: '풀', pa: '목장', pb: '목장' },
  { a: 'cat', b: 'cat2', same: 1, kid: 'cat', fa: '사료', fb: '생선·쥐', pa: '집 안', pb: '골목' },
  { a: 'jindo', b: 'cat2', same: 0, kid: null, fa: '사료', fb: '사료', pa: '사람과 함께 집', pb: '사람과 함께 집' },
  { a: 'shark', b: 'orca', same: 0, kid: null, fa: '물고기', fb: '물고기', pa: '바다', pb: '바다' }
];
const SKG = { gate: true, id: 'samekind', n: 1, title: '같은 종일까?', link: '5차시 생물 분류와 종',
  how: '두 동물이 같은 종인지 밝혀요. 단서는 모두 닫혀 있어요. 꼭 필요한 것만 눌러 열고 [같은 종] 또는 [다른 종]을 눌러요. 적게 열수록 점수가 커요(1장이면 4점, 2장이면 3점). 결정적인 단서 없이 짐작으로 맞히면 1점, 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 닮은 모습만 보고 같은 종이라고 했는데 틀렸어요. 다음에는 자손이 새끼를 낳을 수 있는지 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  card(i) { return { x: 14 + (i % 4) * 269, y: 236, w: 263, h: 250 }; },
  btn(i) { return { x: 160 + i * 400, y: 506, w: 380, h: 100 }; },
  init() {
    this.prac = !SKG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(SK_STAT).forEach((k) => { SK_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.res = null; this.st = 0; this.last = null; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 단서를 골라 열고 판정해요.' : '적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝힌 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 단서 ' + (SK_STAT.open / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (SKG._pracDone) return; SKG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    if (!this.bag.length) this.bag = SK_CASES.concat([SK_CASES[1]]).sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    if (this.prac) cs = SK_CASES[1];   /* 연습: 닮았고 자손도 태어나지만 다른 종 */
    this.last = cs; this.cs = cs; this.open = [false, false, false, false]; this.res = null; this.st = 0; this.round++;
  },
  confirm(say) {
    if (this.res || this.pause > 0) return;
    const c = this.cs, n = this.open.filter(Boolean).length, good = (say === 0) === !!c.same, sure = c.kid ? this.open[3] : (this.open[2] || this.open[3]), gain = good ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    this.res = { good, gain, say };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; SK_STAT.hit++; SK_STAT.open += n; if (!sure) SK_STAT.lucky++; } else { SK_STAT.miss++; if (c.a === 'horse' && c.b === 'donkey') SK_STAT.mule++; else SK_STAT.look++; } }
    const why = c.same ? '자손이 다시 새끼를 낳을 수 있으니 같은 종이에요.' : c.kid ? '노새는 태어나지만 대부분 새끼를 낳지 못해요. 그래서 말과 당나귀는 다른 종이에요.' : '둘 사이에서는 자손이 태어나지 않아요. 다른 종이에요.';
    msg(good ? (sure ? '정답! ' : '맞았지만 결정적인 단서가 없었어요. ') + (this.prac ? '' : '+' + gain + '점 ') + why : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return; const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.card(i))) this.open[i] = true;
    for (let i = 0; i < 2; i++) if (hit(this.btn(i))) this.confirm(i);
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(), L = window.LF5, c = this.cs; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    [[c.a, 390, false], [c.b, 710, true]].forEach((q) => { cx.fillStyle = '#eeede2'; SK_RR(q[1] - 135, 64, 270, 162, 14); cx.fill(); L.animal(cx, q[0], q[1], 136, .76, q[2]); cx.fillStyle = 'rgba(11,19,32,.85)'; SK_RR(q[1] - 70, 190, 140, 32, 8); cx.fill(); text(L.NM[q[0]], q[1], 214, '#fff', 22, 'center'); });
    text('×', 550, 150, '#ffd60a', 50, 'center');
    const nm = ['먹이', '사는 곳', '자손', '자손의 번식'];
    for (let i = 0; i < 4; i++) { const b = this.card(i), on = this.open[i] || !!this.res, m = b.x + b.w / 2; cx.fillStyle = on ? '#1a2536' : '#2c2c2e'; SK_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = this.open[i] ? '#64aaff' : '#58585c'; cx.lineWidth = 2; cx.stroke();
      text((i + 1) + ' · ' + nm[i], m, b.y + 36, on ? '#8cc2ff' : '#ffd60a', 24, 'center');
      if (!on) { text('?', m, b.y + 160, '#6c6c70', 80, 'center'); text('눌러서 열기', m, b.y + 224, '#c7c7cc', 21, 'center'); continue; }
      if (i === 0) { text(c.fa === c.fb ? '같아요' : '달라요', m, b.y + 130, '#fff', 40, 'center'); text(c.fa === c.fb ? c.fa : c.fa + ' / ' + c.fb, m, b.y + 190, '#c7d2e0', 20, 'center'); }
      if (i === 1) { text(c.pa === c.pb ? '같은 곳' : '다른 곳', m, b.y + 130, '#fff', 40, 'center'); text(c.pa === c.pb ? c.pa : c.pa + ' / ' + c.pb, m, b.y + 190, '#c7d2e0', 20, 'center'); }
      if (i === 2) { if (c.kid) { cx.fillStyle = '#eeede2'; SK_RR(b.x + 30, b.y + 54, b.w - 60, 132, 10); cx.fill(); L.animal(cx, c.kid, m, b.y + 124, .55); text('자손이 태어나요', m, b.y + 224, '#fff', 23, 'center'); } else { text('×', m, b.y + 140, '#ff8a80', 76, 'center'); text('태어나지 않아요', m, b.y + 224, '#fff', 23, 'center'); } }
      if (i === 3) { if (!c.kid) { text('—', m, b.y + 140, '#aeb8c6', 60, 'center'); text('자손이 없어요', m, b.y + 224, '#fff', 23, 'center'); } else { text(c.same ? '낳아요' : '못 낳아요', m, b.y + 130, c.same ? '#7cf29a' : '#ffb4a8', 40, 'center'); text(c.same ? '자손도 새끼를 낳아요' : '대부분 새끼를 못 낳아요', m, b.y + 190, '#fff', 21, 'center'); } }
    }
    ['같은 종', '다른 종'].forEach((s, i) => { const b = this.btn(i), r = this.res, right = r && (i === 0) === !!c.same, wrong = r && r.say === i && !right;
      cx.fillStyle = right ? '#1f6a3a' : wrong ? '#6a2626' : r ? '#2c2c2e' : '#0A84FF'; SK_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); if (right) { cx.strokeStyle = '#7cf29a'; cx.lineWidth = 4; cx.stroke(); }
      text(s + (r && r.say === i ? (this.prac ? '' : '  ' + (r.gain > 0 ? '+' : '') + r.gain + '점') : ''), b.x + b.w / 2, b.y + 63, '#fff', 36, 'center'); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.samekind = function () {
  const s = SK_STAT;
  if (s.mule) return { weak: '노새가 태어나는 말과 당나귀', hint: '자손이 태어나는 것만으로는 부족해요. 그 자손이 새끼를 낳을 수 있어야 같은 종이에요.' };
  if (s.look) return { weak: '닮은 모습·먹이·사는 곳으로 판단하기', hint: '닮았거나 같은 곳에 살거나 같은 것을 먹어도 다른 종일 수 있어요. 자손과 자손의 번식을 확인해요.' };
  if (s.lucky) return { weak: '결정적인 단서 없이 짐작하기', hint: '같은 종인지는 자손이 새끼를 낳는지로 확인해요.' };
  return { hint: s.hit && s.open / s.hit > 1.5 ? '모두 맞혔어요. 「자손의 번식」 하나로도 알 수 있었어요.' : '모두 맞혔어요. 단서도 아껴 썼어요.' };
};
