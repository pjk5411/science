/* ---------- 생물의 구성과 다양성 2차시 · 이 세포 누구 것? (확신 걸기) ----------
   세포 그림·설명을 보고, 먼저 확신 카드(1 · 2 · 3)를 고른 뒤 세 보기 중 하나를 답함. 확신 1: +1/0 · 2: +2/−1 · 3: +3/−2 (0점 아래로는 안 내려감).
   핵심 관계: 공통 구조 / 식물 세포의 구조 / 구조와 하는 일 / 모양과 하는 일. 답하기 전에는 그림에 이름표가 없고, 답한 뒤에 한 줄 설명.
   60초, 맨 처음 두 장면은 연습(기록 없음). 1차시(사건 추리)와 다른 방식. */
const WH_STAT = { part: 0, partx: 0, job: 0, jobx: 0, shape: 0, shapex: 0, plant: 0, plantx: 0, b3: 0 };
const WH_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const WH_WHO = ['동물 세포', '식물 세포', '둘 다'];
/* pic: a 동물 · p 잎 · o 양파 · r 적혈구 · n 신경 · e 상피 / mark: 표시할 구조 */
const WH_SC = [
  { k: 'part', pic: 'p', mark: 'mi', q: '화살표가 가리키는 구조가 하는 일은?', o: ['광합성', '에너지를 얻음', '생명활동 조절'], a: 1, why: '마이토콘드리아예요. 양분을 분해해 생명활동에 필요한 에너지를 얻어요.' },
  { k: 'part', pic: 'a', mark: 'nu', q: '화살표가 가리키는 구조가 하는 일은?', o: ['생명활동 조절', '광합성', '모양을 단단히 유지'], a: 0, why: '핵이에요. 유전정보가 들어 있어 생명활동을 조절해요.' },
  { k: 'part', pic: 'p', mark: 'chl', q: '화살표가 가리키는 구조가 하는 일은?', o: ['에너지를 얻음', '광합성', '물질 출입 조절'], a: 1, why: '엽록체예요. 빛에너지를 흡수해 양분을 만드는 광합성을 해요.' },
  { k: 'part', pic: 'p', mark: 'wall', q: '화살표가 가리키는 가장 바깥 구조는?', o: ['세포막', '세포벽', '핵막'], a: 1, why: '세포벽이에요. 세포막 바깥에 있고 세포를 보호해요.' },
  { k: 'part', pic: 'a', mark: 'mem', q: '화살표가 가리키는 구조가 하는 일은?', o: ['물질의 출입 조절', '광합성', '유전정보 저장'], a: 0, why: '세포막이에요. 세포를 둘러싸고 물질의 출입을 조절해요.' },
  { k: 'plant', pic: null, q: '세포벽이 있는 세포는?', o: WH_WHO, a: 1, why: '세포벽은 식물 세포에 있어요. 동물 세포에는 없어요.' },
  { k: 'plant', pic: null, q: '마이토콘드리아가 있는 세포는?', o: WH_WHO, a: 2, why: '식물 세포에도 마이토콘드리아가 있어요. (사람의 적혈구처럼 없는 특별한 세포도 있어요.)' },
  { k: 'plant', pic: null, q: '세포막이 있는 세포는?', o: WH_WHO, a: 2, why: '동물 세포와 식물 세포 모두 세포막이 있어요. 식물 세포는 그 바깥에 세포벽이 더 있어요.' },
  { k: 'plant', pic: 'o', q: '엽록체가 없는 이 세포는?', o: ['동물 세포', '식물 세포', '세포가 아님'], a: 1, why: '세포벽이 있는 식물 세포예요. 양파 표피처럼 엽록체가 없는 식물 세포도 있어요.' },
  { k: 'shape', pic: 'r', q: '이 모양의 세포가 하는 일은?', o: ['산소 운반', '신호 전달', '표면 보호'], a: 0, why: '적혈구예요. 가운데가 오목한 원반 모양이고 산소를 운반해요.' },
  { k: 'shape', pic: 'n', q: '이 모양의 세포가 하는 일은?', o: ['산소 운반', '신호 전달', '표면 보호'], a: 1, why: '신경세포예요. 길게 뻗은 돌기로 신호를 전달해요.' },
  { k: 'shape', pic: 'e', q: '이 모양의 세포가 하는 일은?', o: ['산소 운반', '신호 전달', '표면 보호'], a: 2, why: '상피세포예요. 촘촘히 붙어 표면을 덮고 보호해요.' },
  { k: 'job', pic: null, q: '몸의 끝에서 먼 곳까지 신호를 보내기에 알맞은 모양은?', o: ['오목한 원반', '길게 뻗은 가지', '촘촘한 네모'], a: 1, why: '신경세포처럼 길게 뻗은 모양이 알맞아요.' },
  { k: 'job', pic: null, q: '좁은 혈관을 휘어 지나가기에 알맞은 모양은?', o: ['오목한 원반', '길게 뻗은 가지', '단단한 벽이 있는 상자'], a: 0, why: '적혈구처럼 잘 휘는 오목한 원반 모양이 알맞아요.' }
];
const WHG = { gate: true, id: 'whose', n: 2, title: '이 세포 누구 것?', link: '2차시 세포의 구조와 기능',
  how: '질문과 그림을 보고, 먼저 확신 카드를 고른 뒤 답을 눌러요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 두 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 식물 세포에는 마이토콘드리아가 없다고 생각해 확신 3을 걸었다가 깎였어요. 다음엔 둘 다 있는 구조를 먼저 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 660 + i * 142, y: 110, w: 130, h: 100, c: i + 1 })); },
  btns() { return [0, 1, 2].map((i) => ({ x: 660, y: 270 + i * 100, w: 424, h: 88, i })); },
  init() {
    this.prac = !WHG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(WH_STAT).forEach((k) => { WH_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = -1; this.st = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '확신을 크게 걸수록 얻는 것도 잃는 것도 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHG._pracDone) return; WHG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = WH_SC.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 9 : 6;
    this.cur = WH_SC[k]; this.last = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(i) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const S = this.cur, good = i === S.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, pick: i };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; WH_STAT[S.k]++; if (!good) WH_STAT[S.k + 'x']++; if (c === 3) WH_STAT.b3++; }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점'), good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4.2;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.i); });
  },
  move() {}, up() {},
  pic(S) {
    const L = window.LF2, x = 16, y = 146, w = 620, h = 300, mx = x + w / 2, my = y + h / 2; if (!L) return;
    cx.save(); WH_RR(x, y, w, h, 14); cx.fillStyle = '#111a28'; cx.fill(); cx.clip();
    const arr = (tx, ty, fx, fy) => { cx.strokeStyle = cx.fillStyle = '#ffd60a'; cx.lineWidth = 7; const an = Math.atan2(ty - fy, tx - fx); cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(tx - Math.cos(an) * 14, ty - Math.sin(an) * 14); cx.stroke(); cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(tx - Math.cos(an - .45) * 24, ty - Math.sin(an - .45) * 24); cx.lineTo(tx - Math.cos(an + .45) * 24, ty - Math.sin(an + .45) * 24); cx.fill(); };
    if (S.pic === 'a') { L.animal(cx, mx, my, 136, {}); if (S.mark === 'nu') arr(mx + L.AN[0] * 136 - 22, my + L.AN[1] * 136, x + 60, y + 40); if (S.mark === 'mem') arr(mx - .97 * 136, my + .2 * 136, x + 40, y + 255); }
    else if (S.pic === 'p' || S.pic === 'o') { const px = mx - 135, py = y + 15; L.plant(cx, px, py, 270, 270, { noChl: S.pic === 'o', t: 22 });
      if (S.mark === 'mi') arr(px + L.PM[0][0] * 270 + 12, py + L.PM[0][1] * 270, x + w - 50, y + 130);
      if (S.mark === 'chl') arr(px + L.PC[4][0] * 270 + 14, py + L.PC[4][1] * 270, x + w - 50, y + 90);
      if (S.mark === 'wall') arr(px + 270 - 6, py + 205, x + w - 50, y + 265); }
    else if (S.pic === 'r') L.rbc(cx, mx, my, 120);
    else if (S.pic === 'n') L.neuron(cx, x + 160, my, 40, 340);
    else if (S.pic === 'e') { for (let i = 0; i < 4; i++) L.epi(cx, mx - 220 + i * 110, my - 60, 110, 130); }
    else text('?', mx, my + 50, '#ffd60a', 150, 'center');
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur;
    cx.fillStyle = '#1c1c1f'; WH_RR(16, 68, 620, 68, 14); cx.fill(); this.fitText(S.q, 326, 114, 596, 36, '#ffd60a');
    this.pic(S);
    cx.fillStyle = !this.res ? '#1c1c1f' : this.res.good ? '#173a26' : '#3d2023'; WH_RR(16, 456, 620, 150, 14); cx.fill();
    if (!this.res) this.wrap('구조와 모양, 하는 일을 떠올려 봐요. 설명은 답한 뒤에 보여요.', 34, 504, 584, 29, '#c7c7cc', 42);
    else this.wrap((this.res.good ? '○ ' : '✕ ') + S.why, 34, 500, 584, 28, '#fff', 42);
    text('① 얼마나 확신해요?', 660, 96, '#c7c7cc', 27, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; WH_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 44, on ? '#000' : '#fff', 34, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 27, 'center'); });
    text('② 답을 골라요', 660, 254, '#c7c7cc', 27, 'left');
    this.btns().forEach((b) => { const r = this.res, win = r && b.i === S.a, bad = r && r.pick === b.i && !r.good; cx.fillStyle = win ? '#1f8a45' : bad ? '#a63a34' : (!this.conf || r) ? '#3a3a3c' : '#0A84FF'; WH_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      this.fitText((win ? '○ ' : bad ? '✕ ' : '') + S.o[b.i], b.x + b.w / 2, b.y + b.h / 2 + 11, b.w - 24, 36, !this.conf && !r ? '#c7c7cc' : '#fff'); });
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 16) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const word of s.split(' ')) { const t = line ? line + ' ' + word : word; if (line && cx.measureText(t).width > w) { text(line, x, yy, col, size, 'left'); line = word; yy += lh; } else line = t; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.whose = function () {
  if (!WH_STAT.partx && !WH_STAT.jobx && !WH_STAT.shapex && !WH_STAT.plantx) return { hint: WH_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const R = (k) => (WH_STAT[k] ? WH_STAT[k + 'x'] / WH_STAT[k] : 0);
  const list = [['part', '구조가 하는 일', '핵은 조절, 마이토콘드리아는 에너지, 엽록체는 광합성, 세포막은 출입 조절이에요.'], ['plant', '두 세포의 구조 비교', '세포벽과 엽록체만 식물 세포 쪽이고, 나머지는 둘 다 있어요.'], ['shape', '모양 보고 일 찾기', '원반은 산소 운반, 길게 뻗은 것은 신호, 촘촘한 네모는 표면 보호예요.'], ['job', '일에 알맞은 모양', '먼 곳, 좁은 곳, 넓은 면에 각각 어떤 모양이 유리한지 떠올려 봐요.']];
  let best = list[0]; list.forEach((l) => { if (R(l[0]) > R(best[0])) best = l; });
  return { weak: best[1], hint: best[2] };
};
