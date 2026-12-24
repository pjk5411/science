/* ---------- 자극과 반응 9차시 · 호르몬 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 8차시 손맛 조준, 7차시 보스전과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 내분비샘 → 혈액 → 표적세포, 호르몬의 종류와 기능, 신경과의 비교.
   과학 약속: 호르몬은 혈액을 따라 온몸에 퍼지고 표적세포만 반응한다. 그림은 se9·se7-core.js */
const HB_STAT = { w: 0, wx: 0, c: 0, cx: 0, k: 0, kx: 0, d: 0, dx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="hbet"] .ghud,.gm[data-game="hbet"] .ghud *{font-size:28px!important}.gm[data-game="hbet"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="hbet"] .gside{font-size:28px;gap:16px}.gm[data-game="hbet"] .gnote{font-size:24px}.gm[data-game="hbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="hbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="hbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const HBET = { gate: true, id: 'hbet', title: '호르몬 확신 걸기', link: '9차시 호르몬',
  how: '상황이나 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 호르몬은 표적세포로만 간다고 생각해 틀렸어요. 온몸에 퍼지고 표적세포만 반응한다고 생각할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { if (!this.q) return []; const four = this.q.o.length > 3; return this.q.o.map((t, i) => ({ x: 650, y: (four ? 258 : 262) + i * (four ? 80 : 98), w: 426, h: four ? 72 : 86, v: i, t })); },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('호르몬 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !HBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(HB_STAT).forEach((k) => { HB_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '상황을 잘 읽어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HBET._pracDone) return; HBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  mix(q) { const right = q.o[q.a]; q.o = q.o.slice().sort(() => Math.random() - .5); q.a = q.o.indexOf(right); return q; },
  make(k) {
    if (k === 'w') {
      const c = this.rnd([['날아오는 공을 보고 재빨리 피한다.', 0], ['여러 해에 걸쳐 키가 자란다.', 1], ['뜨거운 것에 닿아 곧바로 손을 뗀다.', 0], ['밥을 먹은 뒤 혈당량이 조절된다.', 1], ['출발 신호를 듣고 달려 나간다.', 0], ['사춘기에 몸이 천천히 달라진다.', 1]]);
      return { k, s: c[0], o: ['신경', '호르몬'], a: c[1], ask: '주로 무엇이 조절할까요?', why: c[1] ? '천천히, 넓은 범위에서, 오래 이어지는 변화는 호르몬이 조절해요.' : '빠르게 일어나는 반응은 신경이 신호를 전달해요.' };
    }
    if (k === 'c') {
      const hb = Math.random() < .5 ? 'a' : 'b', pat = this.rnd([['a', 'b', 'a'], ['b', 'a', 'a'], ['a', 'a', 'b'], ['b', 'b', 'a'], ['a', 'b', 'b'], ['b', 'a', 'b']]);
      const N = ['(가)', '(나)', '(다)'], lab = (f) => N.filter((_, i) => f(i)).join('·') || '없음';
      const right = lab((i) => pat[i] === hb), set = [right];
      ['세 세포 모두', lab((i) => pat[i] !== hb), '(가)', '(나)', '(다)'].forEach((x) => { if (set.length < 3 && set.indexOf(x) < 0 && x !== '없음') set.push(x); });
      return this.mix({ k, hb, pat, o: set, a: 0, ask: (hb === 'a' ? '●' : '▲') + ' 호르몬에 반응하는 세포는?', why: '호르몬과 결합할 수 있는 표적세포만 반응해요.' });
    }
    if (k === 'n') {
      const c = this.rnd([['손', '분비하는 곳에서 먼 손의 혈관'], ['발', '분비하는 곳에서 먼 발의 혈관'], ['머리', '머리 쪽 혈관']]), n = this.rnd([5, 6, 8]);
      return this.mix({ k, n, place: c[0], o: ['약 ' + n + '개', '0개', '1개쯤'], a: 0, ask: c[1] + '에서 같은 크기만큼 보면?', why: '호르몬은 혈액을 따라 온몸에 퍼져서, 충분히 섞이면 거의 같은 농도예요.' });
    }
    if (k === 'g') {
      const c = this.rnd([['밥을 먹은 뒤 혈당량이 높아졌어요.', '인슐린', '인슐린이 혈당량을 낮춰요.'], ['오래 굶어 혈당량이 낮아졌어요.', '글루카곤', '글루카곤이 혈당량을 높여요.'], ['뼈와 근육의 성장을 촉진해야 해요.', '성장호르몬', '뇌하수체에서 분비되는 성장호르몬이에요.'], ['세포호흡을 촉진해야 해요.', '타이록신', '갑상샘에서 분비되는 타이록신이에요.']]);
      return { k, s: c[0], o: ['성장호르몬', '타이록신', '인슐린', '글루카곤'], a: ['성장호르몬', '타이록신', '인슐린', '글루카곤'].indexOf(c[1]), ask: '어느 호르몬이 작용할까요?', why: c[2] };
    }
    if (k === 'e') {
      const c = this.rnd([['pit', '성장호르몬', '뇌하수체'], ['thy', '타이록신', '갑상샘'], ['pan', '인슐린·글루카곤', '이자']]);
      return this.mix({ k, g: c[0], o: ['성장호르몬', '타이록신', '인슐린·글루카곤'], a: ['성장호르몬', '타이록신', '인슐린·글루카곤'].indexOf(c[1]), ask: '표시한 곳에서 분비되는 호르몬은?', why: '표시한 곳은 ' + c[2] + '예요.' });
    }
    const c = this.rnd([['타이록신이 너무 적게 분비될 때', '추위를 잘 타고 쉽게 피곤해요', ['맥박이 빨라지고 체중이 줄어요', '키가 매우 크게 자라요'], '타이록신이 적으면 세포호흡이 덜 촉진돼요.'],
      ['타이록신이 너무 많이 분비될 때', '맥박이 빨라지고 체중이 줄어요', ['추위를 잘 타고 체중이 늘어요', '손과 발이 커져요'], '타이록신이 많으면 세포호흡이 지나치게 촉진돼요.'],
      ['성장기에 성장호르몬이 너무 많을 때', '거인증', ['소인증', '당뇨병'], '성장이 지나치게 일어나요.'],
      ['인슐린이 제대로 작용하지 못할 때', '당뇨병', ['거인증', '갑상샘기능항진증'], '혈당량이 높게 유지되고 오줌에 당이 섞여 나와요.']]);
    return this.mix({ k: 'd', s: c[0], o: [c[1]].concat(c[2]), a: 0, ask: '나타날 수 있는 것은?', why: c[3] });
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['e', 'w'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['w', 'c', 'n', 'g', 'e', 'd'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = [q.k, q.s, q.g, q.place, q.n, q.hb, q.pat].join('|'); } while (this.used.indexOf(q.sig) >= 0 && ++n < 12);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    const sk = { w: 'w', c: 'c', n: 'c', g: 'k', e: 'k', d: 'd' }[q.k];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; HB_STAT[sk]++; if (!good) HB_STAT[sk + 'x']++; if (c === 3) { HB_STAT.b3++; if (!good) HB_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  picture(q) {
    const R = this.res, H = window.SE9;
    if (q.k === 'w' || q.k === 'g' || q.k === 'd') { this.rbox(40, 130, 560, 250, '#0d1a2e', '#3c5a85'); this.wrap(q.s, 68, q.s.length > 24 ? 230 : 262, 504, 40, '#fff', 58); }
    else if (q.k === 'c') {
      H.horm(cx, 190, 128, q.hb, 22); this.fit('호르몬이 혈액에 퍼졌어요', 350, 140, 270, 30, '#fff');
      q.pat.forEach((s, i) => { const x = 130 + i * 190, on = !!R && s === q.hb; H.cell(cx, x, 290, .9, s, on ? 1 : 0, on); this.fit(['(가)', '(나)', '(다)'][i], x, 398, 100, 34, '#64d2ff'); });
    } else if (q.k === 'n') {
      const win = (x, label, filled) => { this.rbox(x, 150, 250, 200, '#6d1f25', '#c4544c', 6); if (filled) for (let i = 0; i < q.n; i++) H.horm(cx, x + 45 + (i % 3) * 80 + (i > 5 ? 30 : 0), 190 + Math.floor(i / 3) * 62, 'a', 16); else this.fit('?', x + 125, 280, 100, 90, '#ffd60a'); this.fit(label, x + 125, 388, 280, 28, '#fff'); };
      win(52, '분비하는 곳 옆 혈관', true); win(338, q.place + '의 혈관', !!R); this.fit('충분히 퍼진 뒤 같은 크기만큼 본 모습', 320, 112, 580, 28, '#cfe0ff');
    } else {
      cx.save(); cx.beginPath(); cx.rect(16, 58, 608, 400); cx.clip(); H.organs(cx, 320, 76, 1, q.g); cx.restore();
      const at = H.ORG[q.g], px = 320 + at[0], py = 76 + at[1]; cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(px, py, q.g === 'pan' ? 52 : 30, 0, 7); cx.stroke();
      if (R) this.fit({ pit: '뇌하수체', thy: '갑상샘', pan: '이자' }[q.g], 500, py + 10, 200, 36, '#ffd60a');
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.SE9) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    this.picture(q);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.wrap(q.ask, 36, 548, 570, 34, '#fff', 42);
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 508, 570, 28, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 548, 572, 26, '#e5e5ea', 36); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + b.h / 2 + 12, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, q.o.length > 3 ? 604 : 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hbet = function () {
  const S = HB_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.wx && !S.cx && !S.kx && !S.dx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('w'), r('c'), r('k'), r('d'));
  if (mx === r('c')) return { weak: '혈액과 표적세포', hint: '호르몬은 온몸에 퍼지지만 표적세포만 반응해요.' };
  if (mx === r('k')) return { weak: '호르몬의 종류와 기능', hint: '성장은 성장호르몬, 세포호흡은 타이록신, 혈당량은 인슐린과 글루카곤이에요.' };
  if (mx === r('w')) return { weak: '신경과 호르몬 구별', hint: '빠르고 곧 끝나면 신경, 느리고 오래 가면 호르몬이에요.' };
  return { weak: '분비량과 건강', hint: '호르몬이 너무 많거나 적으면 병이 생길 수 있어요.' };
};
