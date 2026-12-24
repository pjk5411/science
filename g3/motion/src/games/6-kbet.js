/* ---------- 운동과 에너지 6차시 · 에너지 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 5차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 중력이 한 일 = 9.8 × 질량 × 낙하 거리 = 운동 에너지 = ½ × 질량 × 속력². 정답과 풀이는 답한 뒤에만. */
const KB_STAT = { w: 0, wx: 0, k: 0, kx: 0, r: 0, rx: 0, c: 0, cx: 0, e: 0, ex: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="kbet"] .ghud,.gm[data-game="kbet"] .ghud *{font-size:28px!important}.gm[data-game="kbet"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="kbet"] .gside{font-size:28px;gap:16px}.gm[data-game="kbet"] .gnote{font-size:24px}.gm[data-game="kbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="kbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="kbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="kbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const KBET = { gate: true, id: 'kbet', title: '에너지 확신 걸기', link: '6차시 중력이 한 일과 운동 에너지',
  how: '문제를 읽고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 속력이 2배면 운동 에너지도 2배라고 골랐어요. 다음에는 속력의 제곱부터 계산할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { return this.q ? this.q.o.map((t, i) => ({ x: 650, y: 262 + i * 98, w: 426, h: 86, v: i, t })) : []; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('에너지 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !KBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(KB_STAT).forEach((k) => { KB_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '식을 떠올리고 확신을 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (KBET._pracDone) return; KBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  num(v) { return String(Math.round(v * 100) / 100); },
  opts(q, right, wrong, unit) {
    const set = [right]; wrong.concat([right * 3, right * 5]).forEach((v) => { if (set.length < 3 && set.indexOf(v) < 0) set.push(v); });
    set.sort((a, b) => a - b); q.o = set.map((v) => this.num(v) + unit); q.a = set.indexOf(right); return q;
  },
  make(k) {
    let q = { k };
    if (k === 'w') { const c = this.rnd([[1, 2], [2, 5], [3, 1], [1, 10], [2, 3], [5, 2], [4, 1]]), v = Math.round(9.8 * c[0] * c[1] * 100) / 100;
      q.ask = '질량 ' + c[0] + ' kg인 물체가 ' + c[1] + ' m 자유 낙하 할 때 중력이 한 일은?'; q.why = '9.8 × ' + c[0] + ' × ' + c[1] + ' = ' + this.num(v) + ' J이에요.';
      this.opts(q, v, [c[0] * c[1], Math.round(v / 2 * 100) / 100], ' J'); }
    else if (k === 'k') { const c = this.rnd([[2, 3], [1, 4], [4, 2], [2, 5], [1, 10], [6, 2], [4, 3]]), v = .5 * c[0] * c[1] * c[1];
      q.ask = '질량 ' + c[0] + ' kg, 속력 ' + c[1] + ' m/s인 수레의 운동 에너지는?'; q.why = '½ × ' + c[0] + ' × ' + c[1] + '² = ' + this.num(v) + ' J이에요.';
      this.opts(q, v, [c[0] * c[1] * c[1], .5 * c[0] * c[1]], ' J'); }
    else if (k === 'r') { const c = this.rnd([
        ['속력은 같고 질량이 2배가 되면 운동 에너지는?', 2, '운동 에너지는 질량에 비례해요.'], ['속력은 같고 질량이 3배가 되면 운동 에너지는?', 3, '운동 에너지는 질량에 비례해요.'],
        ['질량은 같고 속력이 2배가 되면 운동 에너지는?', 4, '속력의 제곱에 비례해서 2 × 2 = 4배예요.'], ['질량은 같고 속력이 3배가 되면 운동 에너지는?', 9, '속력의 제곱에 비례해서 3 × 3 = 9배예요.'],
        ['자유 낙하 하는 공의 낙하 거리가 3배가 되면 운동 에너지는?', 3, '중력이 한 일이 3배라서 운동 에너지도 3배예요.'], ['자유 낙하 하는 공의 낙하 거리가 2배가 되면 운동 에너지는?', 2, '중력이 한 일이 2배라서 운동 에너지도 2배예요.']]);
      q.ask = c[0]; q.why = c[2]; const set = c[1] === 2 ? [1, 2, 4] : c[1] === 3 ? [3, 6, 9] : c[1] === 4 ? [2, 4, 8] : [3, 6, 9]; q.o = set.map((v) => v + '배'); q.a = set.indexOf(c[1]); }
    else if (k === 'c') { const c = this.rnd([[[2, 2], [1, 4]], [[4, 1], [1, 2]], [[1, 6], [4, 3]], [[2, 4], [8, 2]], [[3, 2], [1, 3]], [[1, 4], [2, 3]], [[9, 1], [1, 3]], [[5, 2], [2, 3]]]);
      const sw = Math.random() < .5, A = sw ? c[1] : c[0], B = sw ? c[0] : c[1], ea = .5 * A[0] * A[1] * A[1], eb = .5 * B[0] * B[1] * B[1];
      q.ask = 'A: ' + A[0] + ' kg, ' + A[1] + ' m/s · B: ' + B[0] + ' kg, ' + B[1] + ' m/s. 운동 에너지가 더 큰 것은?'; q.o = ['A', 'B', '같아요']; q.a = ea === eb ? 2 : ea > eb ? 0 : 1; q.why = 'A는 ' + this.num(ea) + ' J, B는 ' + this.num(eb) + ' J이에요.'; }
    else { const c = this.rnd([[1, 49], [2, 98], [1, 19.6], [3, 147], [2, 39.2], [1, 196]]);
      q.ask = '자유 낙하 하는 ' + c[0] + ' kg인 공에 중력이 ' + c[1] + ' J의 일을 했다. 이때 공의 운동 에너지는?'; q.why = '중력이 한 일만큼 운동 에너지가 증가해요. ' + c[1] + ' J이에요.';
      this.opts(q, c[1], [Math.round(c[1] / 2 * 100) / 100, Math.round(c[1] * 9.8 * 100) / 100], ' J'); }
    q.ask = q.ask.replace(/(\d) (kg|m\/s|m|J)(?![a-z])/g, '$1\u00a0$2'); /* 숫자와 단위가 줄에서 갈리지 않게 */
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['w', 'r'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['w', 'k', 'r', 'c', 'e'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); } while (this.used.indexOf(q.ask) >= 0 && ++n < 12);
    this.used.push(q.ask); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; KB_STAT[q.k]++; if (!good) KB_STAT[q.k + 'x']++; }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4.2;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    this.wrap(q.ask, 46, 160, 548, 44, '#fff', 66);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.fit('중력이 한 일 · 운동 에너지', 320, 548, 580, 30, '#8ea6c4');
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 508, 570, 30, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 550, 572, 26, '#e5e5ea', 36); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 56, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kbet = function () {
  const S = KB_STAT, K = ['w', 'k', 'r', 'c', 'e'], r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (K.every((k) => !S[k + 'x'])) return { hint: '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const worst = K.reduce((a, b) => (r(b) > r(a) ? b : a), 'w');
  return { w: { weak: '중력이 한 일 구하기', hint: '9.8 × 질량 × 낙하 거리예요.' }, k: { weak: '운동 에너지 구하기', hint: '½ × 질량 × 속력²이에요. 속력을 두 번 곱해요.' }, r: { weak: '비례 관계', hint: '질량에 비례하고, 속력의 제곱에 비례해요.' }, c: { weak: '운동 에너지 비교', hint: '두 물체의 값을 각각 구해서 비교해요.' }, e: { weak: '중력이 한 일과 운동 에너지', hint: '자유 낙하에서는 중력이 한 일만큼 운동 에너지가 증가해요.' } }[worst];
};
