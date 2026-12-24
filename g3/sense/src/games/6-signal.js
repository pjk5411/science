/* ---------- 자극과 반응 6차시 · 끊긴 신호 탐정 (사건 추리: 검사를 적게 하고 끊긴 곳을 찾을수록 높은 점수) ----------
   5차시 확신 걸기, 4차시 보스전과 다른 방식.
   핵심 관계: 감각기관 → 감각뉴런 → 연합뉴런 → 운동뉴런 → 근육. 끊긴 곳의 앞뒤에 따라 「느낌」과 「움직임」이 다르게 나타난다.
   끊긴 곳은 한 곳. 검사 1번에 4점, 2번 3점, 3번 2점, 4번 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2건.
   검사 결과는 누른 뒤에만 보인다. 뉴런 그림은 se6-core.js */
const SG_STAT = { s: 0, i: 0, m: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="signal"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="signal"] .ghud,.gm[data-game="signal"] .ghud *{font-size:30px!important}.gm[data-game="signal"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="signal"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="signal"] .gnote{font-size:24px}.gm[data-game="signal"] .gside .small{font-size:23px}' +
    '.gm[data-game="signal"] .gb{min-height:68px;font-size:26px}.gm[data-game="signal"].playing .ghow{display:none}' +
    '#sc-game[data-game="signal"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="signal"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SIGNAL = { gate: true, id: 'signal', title: '끊긴 신호 탐정', link: '6차시 뉴런',
  how: '① 로봇의 신호가 어느 한 곳에서 끊겼어요. 필요한 검사만 해요. ② 끊긴 곳을 골라요. 적게 검사할수록 높은 점수, 틀리면 −1점.',
  note: '게임용으로 단순하게 만든 로봇의 신경 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 먼저 근육에 직접 자극을 줘서 근육이 괜찮은지 볼래요.',
  TESTS: [['손끝 건드리기', '뇌가 느끼나?', '느껴요', '못 느껴요'], ['종소리 듣고 손 쥐기', '손이 움직이나?', '움직여요', '안 움직여요'], ['근육에 직접 자극', '오므라드나?', '오므라들어요', '그대로예요'], ['감각뉴런에 직접 신호', '뇌가 느끼나?', '느껴요', '못 느껴요']],
  CANDS: ['피부', '감각뉴런', '연합뉴런', '운동뉴런', '근육'],
  /* 검사 결과: 끊긴 곳 x, 검사 k */
  result(x, k) { return [x > 2, x < 2, x !== 4, x !== 1 && x !== 2][k]; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  test(i) { return { x: 30 + i * 262, y: 330, w: 250, h: 132 }; },
  cand(i) { return { x: 30 + i * 210, y: 488, w: 198, h: 110 }; },
  /* 신호의 길 그림. bad = 끊긴 곳(답한 뒤) */
  map(bad) {
    const S = window.SE6, E = window.SE1; if (!S || !E) return;
    /* 손끝 */
    cx.save(); cx.lineCap = 'round'; cx.strokeStyle = '#8c5640'; cx.lineWidth = 58; cx.beginPath(); cx.moveTo(40, 232); cx.lineTo(92, 232); cx.stroke(); cx.strokeStyle = '#f0bd98'; cx.lineWidth = 50; cx.stroke();
    cx.fillStyle = '#f8d5c8'; cx.beginPath(); cx.ellipse(92, 221, 15, 9, 0, 0, 7); cx.fill(); cx.restore();
    S.neuron(cx, 's', 138, 232, 240, .72, {});
    S.neuron(cx, 'i', 396, 232, 240, .72, {});
    S.neuron(cx, 'm', 654, 232, 260, .72, {});
    S.muscle(cx, 992, 218, .6, 0);
    E.brain(cx, 516, 164, .34, false);
    this.fit('뇌', 580, 172, 60, 26, '#ffc9c0');
    this.fit('◀ 종소리(귀→청각신경)', 350, 143, 250, 24, '#cfe0ff');
    cx.strokeStyle = 'rgba(159,211,255,.8)'; cx.lineWidth = 4; cx.setLineDash([9, 7]); cx.beginPath(); cx.moveTo(408, 156); cx.lineTo(458, 220); cx.stroke(); cx.setLineDash([]);
    const X = [72, 258, 516, 784, 992];
    if (bad != null) { const x = X[bad]; cx.strokeStyle = '#ff5e52'; cx.lineWidth = 12; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x - 24, 208); cx.lineTo(x + 24, 256); cx.moveTo(x + 24, 208); cx.lineTo(x - 24, 256); cx.stroke(); }
    this.CANDS.forEach((n, i) => { this.box({ x: X[i] - 60, y: 290, w: 120, h: 34 }, '#0c1824', 0); this.fit(n, X[i], 316, 116, 25, i === bad ? '#ff9d8f' : '#fff'); });
  },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619); this.map(null);
    this.box({ x: 220, y: 370, w: 660, h: 200 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('끊긴 신호 탐정', 550, 460, 620, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 530, 620, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SIGNAL._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; SG_STAT.s = 0; SG_STAT.i = 0; SG_STAT.m = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 검사 단추를 눌러요.' : '검사하고 끊긴 곳을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '찾은 곳 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SIGNAL._pracDone) return; SIGNAL._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    if (!this.bag.length) this.bag = [0, 1, 2, 3, 4].sort(() => Math.random() - .5);
    this.X = this.bag.pop();
  },
  fits() { const a = []; for (let c = 0; c < 5; c++) if (this.open.every((k) => this.result(c, k) === this.result(this.X, k))) a.push(c); return a; },
  answer(i) {
    const n = this.open.length;
    if (!n) { msg('먼저 검사를 하나 이상 해요.', 'no'); return; }
    const ok = i === this.X, sure = this.fits().length === 1;
    const add = ok ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else SG_STAT[this.X < 2 ? 's' : this.X === 2 ? 'i' : 'm']++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    msg(ok ? (sure ? '찾았어요! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : '끊긴 곳은 「' + this.CANDS[this.X] + (this.X ? '」이었어요. −1점' : '」였어요. −1점'), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.test(i))) { if (this.open.indexOf(i) < 0) this.open.push(i); msg(this.prac ? '연습 · 결과를 읽고 끊긴 곳을 골라요.' : '', ''); return; }
    for (let i = 0; i < 5; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (this.X == null) { cx.restore(); return; }
    this.box({ x: 30, y: 58, w: 1040, h: 58 }, '#22344c', '#ffd60a'); this.fit('신호가 한 곳에서 끊겼어요. 어디일까요?', 550, 99, 1010, 34, '#ffd60a', 900);
    this.map(this.res ? this.X : null);
    for (let i = 0; i < 4; i++) {
      const t = this.TESTS[i], b = this.test(i), on = this.open.indexOf(i) >= 0, r = on && this.result(this.X, i);
      this.box(b, on ? (r ? '#174a2c' : '#5a2320') : '#0a66c2', on ? (r ? '#7cf29a' : '#ff9d8f') : '#fff');
      this.fit(t[0], b.x + b.w / 2, b.y + 40, b.w - 14, 27, '#fff', 900);
      this.fit(t[1], b.x + b.w / 2, b.y + 72, b.w - 14, 23, 'rgba(255,255,255,.8)', 700);
      this.fit(on ? (r ? '○ ' + t[2] : '✗ ' + t[3]) : '눌러 검사', b.x + b.w / 2, b.y + 114, b.w - 14, on ? 29 : 22, on ? '#fff' : '#cfe0ff', 900);
    }
    for (let i = 0; i < 5; i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.CANDS[i], b.x + b.w / 2, b.y + 66, b.w - 14, 32, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.signal = function () {
  const S = SG_STAT, m = Math.max(S.s, S.i, S.m);
  if (!m) return { hint: '검사 결과를 순서대로 잘 읽었어요.' };
  if (m === S.s) return { weak: '자극을 받아들여 전달하는 쪽', hint: '자극 → 감각뉴런 → 연합뉴런의 순서를 떠올려요.' };
  if (m === S.i) return { weak: '연합뉴런의 일', hint: '연합뉴런은 감각뉴런과 운동뉴런 사이에서 느끼고 판단해요.' };
  return { weak: '신호를 보내는 쪽', hint: '연합뉴런 → 운동뉴런 → 근육의 순서를 떠올려요.' };
};
