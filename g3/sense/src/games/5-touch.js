/* ---------- 자극과 반응 5차시 · 피부감각 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 4차시 보스전, 3차시 사건 추리와 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 자극의 종류 → 감각점, 온도의 변화 → 온점·냉점, 감각점의 분포 → 민감한 정도, 감각점 → 피부감각 신경 → 뇌.
   결과 그림(피부 모형)은 답한 뒤에만. 그림은 se1·se5-core.js */
const TC_STAT = { r: 0, rx: 0, t: 0, tx: 0, d: 0, dx: 0, w: 0, wx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="touch"] .ghud,.gm[data-game="touch"] .ghud *{font-size:28px!important}.gm[data-game="touch"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="touch"] .gside{font-size:28px;gap:16px}.gm[data-game="touch"] .gnote{font-size:24px}.gm[data-game="touch"] .gb{min-height:68px;font-size:26px}.gm[data-game="touch"].playing .ghow{display:none}' +
    '#sc-game[data-game="touch"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="touch"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const TOUCH = { gate: true, id: 'touch', title: '피부감각 확신 걸기', link: '5차시 피부감각',
  how: '상황이나 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 40 ℃ 물에 있던 손은 30 ℃ 물이 따뜻할 줄 알았어요. 온도가 낮아졌는지 먼저 볼래요.',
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
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('피부감각 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !TOUCH._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(TC_STAT).forEach((k) => { TC_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '상황을 잘 읽어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (TOUCH._pracDone) return; TOUCH._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(k) {
    const NM = { pain: '통점', press: '압점', touch: '촉점', warm: '온점', cold: '냉점' };
    const mix = (a) => a.slice().sort(() => Math.random() - .5);
    let q;
    if (k === 'r' || k === 'r2') {
      const c = this.rnd([['touch', '깃털이 손바닥을 살짝 스친다', 'feather'], ['touch', '머리카락이 볼에 살짝 닿는다', 'feather'], ['press', '무거운 추가 손바닥을 누른다', 'weight'], ['press', '가방끈이 어깨를 꾹 누른다', 'weight'],
        ['pain', '선인장 가시에 손끝이 찔린다', 'thorn'], ['pain', '매운 양념이 입술 둘레에 묻는다', 'thorn'], ['cold', '얼음을 손에 올려놓는다', 'ice'], ['warm', '따뜻한 손난로를 손에 쥔다', 'warm']]);
      const opts = mix(mix(Object.keys(NM).filter((t) => t !== c[0])).slice(0, 2).concat([c[0]]));
      q = { k: 'r', type: c[0], sit: c[1], img: c[2], o: opts.map((t) => NM[t]), a: opts.indexOf(c[0]), ask: '주로 자극을 받는 감각점은?',
        why: { touch: '접촉은 촉점에서 받아들여요.', press: '누르는 자극은 압점에서 받아들여요.', pain: '아픔(통증)은 통점에서 받아들여요.', cold: '온도가 낮아지면 냉점에서 받아들여요.', warm: '온도가 높아지면 온점에서 받아들여요.' }[c[0]] };
    } else if (k === 't') {
      const c = this.rnd([[20, 30], [40, 30], [15, 25], [35, 25], [30, 20], [30, 40], [25, 15], [25, 35]]);
      const up = c[1] > c[0];
      q = { k, from: c[0], to: c[1], up, o: ['따뜻하게 느껴요', '차갑게 느껴요'], a: up ? 0 : 1, ask: c[0] + ' ℃ 물에 있던 손을 ' + c[1] + ' ℃ 물에 넣으면?', why: up ? '온도가 높아져서 온점이 자극을 받아들여요.' : '온도가 낮아져서 냉점이 자극을 받아들여요.' };
    } else if (k === 'd') {
      const left = Math.random() < .5, data = Math.random() < .5, same = !data && Math.random() < .3;
      q = { k, left, data, same, o: ['(가)', '(나)', '두 곳이 같아요'], a: same ? 2 : left ? 0 : 1, ask: data ? '감각점이 더 많이 분포하는 곳은?' : '자극에 더 민감한 곳은?', why: data ? '가까운 두 곳을 2개로 느끼는 곳에 감각점이 더 많이 분포해요.' : same ? '감각점의 분포가 같은 모형이에요.' : '감각점이 많이 분포하는 곳이 더 민감해요.' };
    } else {
      const c = this.rnd([
        ['감각점 → ( ? ) → 뇌', '( ? )에 알맞은 것은?', ['피부감각 신경', '시각신경', '후각신경'], '감각점의 자극은 피부감각 신경을 통해 뇌로 전달돼요.'],
        ['가시에 찔려 아픔을 느낀다', '아픔을 느끼는 곳은?', ['뇌', '통점', '피부감각 신경'], '통점은 자극을 받아들이고, 느끼는 곳은 뇌예요.'],
        ['피부 → 뇌', '피부에서 자극을 받아들이는 것은?', ['감각점', '맛봉오리', '시각세포'], '피부에서는 감각점이 자극을 받아들여요.'],
        ['피부의 감각점', '일반적으로 가장 많이 분포하는 것은?', ['통점', '온점', '냉점'], '일반적으로 통점이 가장 많아 위험을 잘 알아차려요.'],
        ['매운 음식을 먹었다', '입술 둘레가 얼얼한 것은?', ['피부감각', '미각', '후각'], '매운 성분이 통점을 자극해요. 매운맛은 피부감각이에요.']]);
      const opts = mix(c[2]);
      q = { k: 'w', top: c[0], ask: c[1], o: opts, a: opts.indexOf(c[2][0]), why: c[3] };
    }
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['r', 't'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['r', 'r2', 't', 't', 'd', 'w'].sort(() => Math.random() - .5); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = JSON.stringify([q.k, q.sit, q.from, q.to, q.left, q.data, q.same, q.top]); } while (this.used.indexOf(q.sig) >= 0 && ++n < 16);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; TC_STAT[q.k]++; if (!good) TC_STAT[q.k + 'x']++; if (c === 3) { TC_STAT.b3++; if (!good) TC_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  patch(x, y, r, gap) {
    cx.save(); cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = '#e9b896'; cx.fill(); cx.clip();
    for (let j = -8; j <= 8; j++) for (let i = -9; i <= 9; i++) window.SE1.dot(cx, x + (i + (Math.abs(j) % 2) * .5) * gap, y + j * gap * .866, 6, '#9a4a3a');
    cx.restore(); cx.strokeStyle = '#dfe6f0'; cx.lineWidth = 5; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.stroke();
  },
  picture(q) {
    const R = this.res, V = window.SE5;
    if (q.k === 'r') {
      this.fit(q.sit, 320, 108, 580, 36, '#fff');
      if (!R) V.ITEMS.filter((it) => it.id === q.img)[0].draw(cx, 320, 290, 2, 0);
      else { const lit = {}; lit[q.type] = true; V.skin(cx, 86, 124, .64, { lit: lit, t: performance.now() / 1000 }); this.fit(q.o[q.a] + '에서 받아들여요', 320, 446, 580, 28, '#ffd60a'); }
    } else if (q.k === 't') {
      [[175, q.from, '처음'], [465, q.to, '옮긴 곳']].forEach((v) => {
        const col = v[1] >= 35 ? '#c96a3a' : v[1] >= 30 ? '#7a8a96' : v[1] >= 25 ? '#5a8a9a' : '#3f7ab8';
        this.fit(v[2], v[0], 110, 250, 30, '#cfe0ff');
        cx.fillStyle = col; cx.beginPath(); cx.moveTo(v[0] - 110, 240); cx.bezierCurveTo(v[0] - 100, 370, v[0] + 100, 370, v[0] + 110, 240); cx.closePath(); cx.fill();
        cx.strokeStyle = '#dcecff'; cx.lineWidth = 5; cx.beginPath(); cx.ellipse(v[0], 240, 110, 18, 0, 0, 7); cx.stroke(); cx.beginPath(); cx.moveTo(v[0] - 110, 240); cx.bezierCurveTo(v[0] - 100, 370, v[0] + 100, 370, v[0] + 110, 240); cx.stroke();
        this.fit(v[1] + ' ℃', v[0], 390, 250, 40, '#fff');
      });
      this.fit('▶', 320, 290, 40, 34, '#ffd60a'); V.hand(cx, 175, 186, .33, Math.PI, { arm: 180 });
      if (R) this.fit(q.up ? '온도가 높아졌어요 → 온점' : '온도가 낮아졌어요 → 냉점', 320, 440, 580, 30, '#ffd60a');
    } else if (q.k === 'd') {
      this.fit('(가)', 175, 110, 100, 34, '#64d2ff'); this.fit('(나)', 465, 110, 100, 34, '#ff9ac2');
      if (q.data) {
        this.fit('같은 간격의 두 면봉을 댔더니', 320, 150, 580, 28, '#cfe0ff');
        [[175, q.left], [465, !q.left]].forEach((v) => { this.rbox(v[0] - 120, 190, 240, 150, 'rgba(255,255,255,.08)', 'rgba(255,255,255,.35)'); this.fit('「' + (v[1] ? 2 : 1) + '개로 느껴!」', v[0], 278, 220, 36, '#fff'); });
        if (R) { this.patch(175, 394, 52, q.left ? 15 : 34); this.patch(465, 394, 52, q.left ? 34 : 15); }
      } else {
        this.patch(175, 264, 126, q.same ? 40 : q.left ? 26 : 62); this.patch(465, 264, 126, q.same ? 40 : q.left ? 62 : 26);
        this.fit('점 = 감각점 (모형)', 320, 432, 580, 28, '#ffd2d6');
      }
    } else {
      this.fit(q.top, 320, 150, 580, 40, '#fff');
      V.hand(cx, 190, 300, .55, 0, { arm: 290 }); window.SE1.brain(cx, 450, 290, 1, !!R);
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.SE5) { cx.restore(); return; }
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
window.GAME_REVIEW.touch = function () {
  const S = TC_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.rx && !S.tx && !S.dx && !S.wx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('r'), r('t'), r('d'), r('w'));
  if (mx === r('t')) return { weak: '온점과 냉점', hint: '물의 온도만 보지 말고, 바로 전보다 높아졌는지 낮아졌는지 봐요.' };
  if (mx === r('r')) return { weak: '자극과 감각점', hint: '통증은 통점, 눌림은 압점, 접촉은 촉점에서 받아들여요.' };
  if (mx === r('d')) return { weak: '감각점의 분포', hint: '감각점이 많이 분포하는 곳이 더 민감해요.' };
  return { weak: '감각을 느끼는 과정', hint: '자극 → 감각점 → 피부감각 신경 → 뇌의 차례를 떠올려요.' };
};
