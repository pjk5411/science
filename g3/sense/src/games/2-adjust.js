/* ---------- 자극과 반응 2차시 · 눈 조절 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 1차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 밝기 → 홍채·동공, 물체와의 거리 → 수정체의 두께. 눈 그림은 답한 뒤에만(눈 그림을 보고 고르는 문제는 처음부터).
   과학 약속: 가까이 볼 때도 동공이 조금 작아지므로, 거리만 바뀌는 상황에서는 동공을 묻지 않는다. 그림은 se1·se2-core.js */
const AJ_STAT = { p: 0, px: 0, i: 0, ix: 0, l: 0, lx: 0, c: 0, cx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="adjust"] .ghud,.gm[data-game="adjust"] .ghud *{font-size:28px!important}.gm[data-game="adjust"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="adjust"] .gside{font-size:28px;gap:16px}.gm[data-game="adjust"] .gnote{font-size:24px}.gm[data-game="adjust"] .gb{min-height:68px;font-size:26px}.gm[data-game="adjust"].playing .ghow{display:none}' +
    '#sc-game[data-game="adjust"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="adjust"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const ADJUST = { gate: true, id: 'adjust', title: '눈 조절 확신 걸기', link: '2차시 밝기·거리에 따른 눈의 변화',
  how: '상황이나 눈 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 동공이 커지면 홍채도 커진다고 생각해 틀렸어요. 동공은 홍채 가운데 구멍이라 반대로 생각할래요.',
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
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('눈 조절 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !ADJUST._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(AJ_STAT).forEach((k) => { AJ_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '밝기와 거리를 살펴요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (ADJUST._pracDone) return; ADJUST._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(k) {
    const LIGHT = [['dark', 'sun', '어두운 극장 안', '햇빛이 비치는 밖'], ['sun', 'dark', '햇빛이 비치는 밖', '어두운 극장 안'], ['room', 'torch', '불 켠 방', '손전등을 눈 옆에 가까이'], ['torch', 'room', '손전등을 눈 옆에 가까이', '손전등을 끔'], ['room', 'dark', '불 켠 방', '불을 끈 방']];
    const br = (s) => ({ dark: 0, room: 1, sun: 2, torch: 2 }[s]);
    let q;
    if (k === 'p' || k === 'i') {
      const c = this.rnd(LIGHT), up = br(c[1]) > br(c[0]);
      q = k === 'p' ? { k, c, up, o: ['커져요', '작아져요', '그대로예요'], a: up ? 1 : 0, ask: '눈의 동공은 어떻게 될까요?', why: up ? '밝아지면 홍채가 확장되면서 동공이 작아져요.' : '어두워지면 홍채가 축소되면서 동공이 커져요.' }
        : { k, c, up, o: ['확장돼요', '축소돼요', '그대로예요'], a: up ? 0 : 1, ask: '눈의 홍채는 어떻게 될까요?', why: up ? '밝아지면 홍채가 확장돼서 가운데 동공이 작아져요.' : '어두워지면 홍채가 축소돼서 가운데 동공이 커져요.' };
    } else if (k === 'e') {
      const c = this.rnd([[40, 100, 1], [100, 40, 0], [46, 90, 1], [96, 52, 0], [68, 68, 2]]);
      q = { k, A: c[0], B: c[1], o: ['(가)', '(나)', '두 곳의 밝기가 같아요'], a: c[2], ask: '더 어두운 곳에 있는 눈은?', why: c[2] === 2 ? '동공의 크기가 같아요.' : '어두운 곳의 눈은 동공이 더 커요.' };
    } else if (k === 'l') {
      const c = this.rnd([[1, 0], [0, 1]]), far = Math.random() < .5, a = (far ? c.indexOf(0) : c.indexOf(1));
      q = { k, A: c[0], B: c[1], o: ['(가)', '(나)', '두 눈 모두'], a, ask: (far ? '멀리 있는 산' : '가까이 있는 책') + '을 보고 있는 눈은?', why: far ? '멀리 볼 때는 수정체가 얇아요.' : '가까이 볼 때는 수정체가 두꺼워요.' };
    } else if (k === 'd') {
      const near = Math.random() < .5, c = this.rnd([[['창밖의 산', '을'], ['손에 든 책', '을']], [['운동장 끝의 깃발', '을'], ['손바닥의 글씨', '를']], [['하늘의 먼 새', '를'], ['책상 위의 지우개', '를']]]);
      q = { k, near, c: near ? [c[0], c[1]] : [c[1], c[0]], o: ['두꺼워져요', '얇아져요', '그대로예요'], a: near ? 0 : 1, ask: '수정체는 어떻게 될까요?', why: near ? '가까이 있는 물체를 보면 수정체가 두꺼워져요.' : '멀리 있는 물체를 보면 수정체가 얇아져요.' };
    } else {
      const up = Math.random() < .5, near = Math.random() < .5;
      const all = [[0, 0, '동공 작아짐 · 수정체 얇아짐'], [0, 1, '동공 작아짐 · 수정체 두꺼워짐'], [1, 1, '동공 커짐 · 수정체 두꺼워짐'], [1, 0, '동공 커짐 · 수정체 얇아짐']];
      const me = all.filter((x) => x[0] === (up ? 0 : 1) && x[1] === (near ? 1 : 0))[0];
      const opts = all.filter((x) => x !== me).sort(() => Math.random() - .5).slice(0, 2).concat([me]).sort(() => Math.random() - .5);
      q = { k: 'c', up, near, o: opts.map((x) => x[2]), a: opts.indexOf(me), ask: '눈은 어떻게 달라질까요?', why: (up ? '밝아지면 동공이 작아지고, ' : '어두워지면 동공이 커지고, ') + (near ? '가까이 보면 수정체가 두꺼워져요.' : '멀리 보면 수정체가 얇아져요.') };
    }
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['p', 'd'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['p', 'i', 'e', 'l', 'd', 'c'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = JSON.stringify([q.k, q.c, q.A, q.B, q.up, q.near, q.ask]); } while (this.used.indexOf(q.sig) >= 0 && ++n < 12);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    const sk = { p: 'p', i: 'i', e: 'p', l: 'l', d: 'l', c: 'c' }[q.k];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; AJ_STAT[sk]++; if (!good) AJ_STAT[sk + 'x']++; if (c === 3) { AJ_STAT.b3++; if (!good) AJ_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  eyeFront(x, y, k, p, light) { cx.save(); cx.beginPath(); cx.roundRect(x - 140, y - 100, 280, 190, 12); cx.clip(); window.SE2.skin(cx, x - 140, y - 100, 280, 190, light); window.SE2.front(cx, x, y + 12, k, { p }); cx.restore(); },
  place(kind, x, y, w, h) {
    const bg = { dark: ['#05070d', '#0d1220'], room: ['#6b5a62', '#4a3c40'], sun: ['#63b4f0', '#d9f0ff'], torch: ['#3a3540', '#242028'] }[kind];
    const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); this.rbox(x, y, w, h, g);
    const mx = x + w / 2, my = y + h / 2;
    cx.save(); cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.clip();
    if (kind === 'sun') { window.SE1.dot(cx, x + w * .72, y + h * .3, 30, '#fff3a0'); cx.fillStyle = '#5c9a5a'; cx.beginPath(); cx.ellipse(mx, y + h + 20, w * .7, h * .35, 0, 0, 7); cx.fill(); }
    if (kind === 'dark') { cx.fillStyle = '#1b2233'; cx.fillRect(x + 24, y + 20, w - 48, h * .42); for (let i = 0; i < 6; i++) { cx.beginPath(); cx.roundRect(x + 10 + i * (w - 20) / 6, y + h - 42, (w - 20) / 6 - 8, 60, 14); cx.fillStyle = '#111624'; cx.fill(); } }
    if (kind === 'room') { window.SE1.dot(cx, mx, y + 34, 18, '#fff2b8'); cx.fillStyle = '#8a5a30'; cx.fillRect(x + 30, y + h - 52, w - 60, 14); }
    if (kind === 'torch') { cx.fillStyle = 'rgba(255,240,180,.55)'; cx.beginPath(); cx.moveTo(x + w - 80, my); cx.lineTo(x + 10, my - 66); cx.lineTo(x + 10, my + 66); cx.fill(); cx.fillStyle = '#c3ccd8'; cx.beginPath(); cx.roundRect(x + w - 82, my - 26, 26, 52, 6); cx.fill(); cx.beginPath(); cx.roundRect(x + w - 60, my - 15, 52, 30, 8); cx.fill(); }
    cx.restore();
  },
  picture(q) {
    const R = this.res, E = window.SE1, V = window.SE2;
    const tagAt = (s, x, y, mw) => { this.fit(s, x, y, mw, 26, '#fff'); };
    if (q.k === 'p' || q.k === 'i' || q.k === 'c') {
      const L = q.k === 'c' ? (q.up ? ['dark', 'sun', '어두운 곳 · ' + (q.near ? '먼 곳' : '가까운 곳'), '밝은 곳 · ' + (q.near ? '가까운 곳' : '먼 곳')] : ['sun', 'dark', '밝은 곳 · ' + (q.near ? '먼 곳' : '가까운 곳'), '어두운 곳 · ' + (q.near ? '가까운 곳' : '먼 곳')]) : q.c;
      this.place(L[0], 30, 74, 276, 140); this.place(L[1], 334, 74, 276, 140); this.fit('▶', 320, 154, 30, 28, '#ffd60a');
      tagAt(L[2], 168, 248, 280); tagAt(L[3], 472, 248, 280);
      if (R) { const pv = { dark: V.PMAX, room: 70, sun: 40, torch: 40 }, lv = { dark: .15, room: .7, sun: 1, torch: .9 };
        this.eyeFront(168, 362, .3, pv[L[0]], lv[L[0]]); this.eyeFront(472, 362, .3, pv[L[1]], lv[L[1]]); }
      else this.fit('눈은 답한 뒤에 보여요', 320, 368, 560, 28, '#8e9bb0');
    } else if (q.k === 'e') {
      this.eyeFront(168, 250, .34, q.A, .7); this.eyeFront(472, 250, .34, q.B, .7); this.fit('(가)', 168, 132, 100, 34, '#64d2ff'); this.fit('(나)', 472, 132, 100, 34, '#ff9ac2');
      if (R) this.fit(q.A === q.B ? '동공의 크기가 같아요' : '동공이 큰 쪽이 더 어두운 곳', 320, 420, 560, 30, '#ffd60a');
    } else if (q.k === 'l') {
      [[175, q.A, '(가)', '#64d2ff'], [465, q.B, '(나)', '#ff9ac2']].forEach((v) => { E.eyeSide(cx, v[0], 270, 108, { nerve: .2, lz: v[1], hi: { lens: !!R } }); this.fit(v[2], v[0], 126, 100, 34, v[3]); if (R) this.fit(v[1] ? '가까이 볼 때' : '멀리 볼 때', v[0], 428, 270, 30, '#ffd60a'); });
    } else {
      this.fit(q.c[0][0] + q.c[0][1] + ' 보다가', 320, 120, 580, 34, '#cfe0ff'); this.fit('▼', 320, 162, 40, 30, '#ffd60a'); this.fit(q.c[1][0] + q.c[1][1] + ' 본다', 320, 204, 580, 34, '#fff');
      if (R) { E.eyeSide(cx, 320, 326, 92, { nerve: .2, lz: q.near ? 1 : 0, hi: { lens: true } }); this.fit(q.near ? '두꺼워진 수정체' : '얇아진 수정체', 320, 444, 400, 28, '#ffd60a'); }
      else this.fit('눈은 답한 뒤에 보여요', 320, 340, 560, 28, '#8e9bb0');
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.SE2) { cx.restore(); return; }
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
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 56, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.adjust = function () {
  const S = AJ_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.px && !S.ix && !S.lx && !S.cx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('p'), r('i'), r('l'), r('c'));
  if (mx === r('i')) return { weak: '홍채의 확장과 축소', hint: '동공은 홍채 가운데 구멍이에요. 홍채가 확장되면 동공이 작아져요.' };
  if (mx === r('l')) return { weak: '거리와 수정체의 두께', hint: '가까이 볼 때 수정체가 두꺼워지고, 멀리 볼 때 얇아져요.' };
  if (mx === r('p')) return { weak: '밝기와 동공의 크기', hint: '밝으면 빛을 덜 들이려고 동공이 작아져요.' };
  return { weak: '밝기와 거리를 함께 보기', hint: '밝기는 동공, 거리는 수정체로 나누어 생각해요.' };
};
