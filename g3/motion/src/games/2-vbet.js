/* ---------- 운동과 에너지 2차시 · 속력 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 1차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 시간–속력 그래프의 모양·기울기, 알짜힘의 방향과 속력 변화.
   과학 약속: 힘(실선)과 운동 방향(점선)을 다르게 그림. 빗면 문제는 마찰이 없다고 봄. 정답 그림은 답한 뒤에만. */
const VB_STAT = { m: 0, mx: 0, r: 0, rx: 0, w: 0, wx: 0, f: 0, fx: 0, h: 0, hx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="vbet"] .ghud,.gm[data-game="vbet"] .ghud *{font-size:28px!important}.gm[data-game="vbet"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="vbet"] .gside{font-size:28px;gap:16px}.gm[data-game="vbet"] .gnote{font-size:24px}.gm[data-game="vbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="vbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="vbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="vbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const VBET = { gate: true, id: 'vbet', title: '속력 확신 걸기', link: '2차시 속력이 변하는 물체의 운동',
  how: '그래프나 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 선이 높이 있으면 빨리 변한다고 생각해 틀렸어요. 다음에는 기울기를 먼저 보고 확신을 걸래요.',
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
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('속력 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !VBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(VB_STAT).forEach((k) => { VB_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.t = 0; this.rt = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '기울기와 힘의 방향을 살펴요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.rt += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (VBET._pracDone) return; VBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(k) {
    const MO = ['점점 빨라져요', '점점 느려져요', '속력이 일정해요'];
    let q;
    if (k === 'm') { const c = this.rnd([[2, 8, 0], [0, 6, 0], [8, 2, 1], [6, 0, 1], [5, 5, 2], [3, 3, 2]]); q = { k, v0: c[0], v1: c[1], o: MO, a: c[2], ask: '이 시간–속력 그래프의 운동은?' };
      q.why = ['선이 올라가요. 세로축이 속력이니 점점 빨라져요.', '선이 내려가요. 세로축이 속력이니 점점 느려져요.', '선이 시간축에 나란해요. 속력이 0보다 크니 일정한 속력으로 가요.'][c[2]]; }
    else if (k === 'r') { const c = this.rnd([[0, 8], [8, 0], [2, 10], [10, 4], [1, 7], [9, 3], [0, 6], [12, 0]].filter((x) => Math.max(x[0], x[1]) <= 12)); const d = Math.abs(c[1] - c[0]) / 4, up = c[1] > c[0];
      const set = [d, Math.abs(c[1] - c[0]), Math.max(c[0], c[1])]; let i = 0; while (new Set(set).size < 3) { set[2] = d + 1 + (i++); }
      const vals = set.slice().sort((a, b) => a - b); q = { k, v0: c[0], v1: c[1], o: vals.map((v) => v + ' m/s씩'), a: vals.indexOf(d), ask: '속력이 1초마다 얼마씩 ' + (up ? '커질까?' : '작아질까?'), why: '4초 동안 ' + Math.abs(c[1] - c[0]) + ' m/s 변했으니 1초마다 ' + d + ' m/s씩이에요.' }; }
    else if (k === 'w') { const c = this.rnd([[[9, 11], [0, 8], 1], [[10, 8], [1, 9], 1], [[0, 10], [8, 11], 0], [[12, 4], [2, 5], 0], [[6, 10], [0, 4], 2], [[11, 5], [7, 1], 2]]);
      q = { k, A: c[0], B: c[1], o: ['(가)', '(나)', '두 그래프가 같아요'], a: c[2], ask: '속력이 더 빨리 변하는 것은?', why: '1초마다 (가)는 ' + Math.abs(c[0][1] - c[0][0]) / 4 + ' m/s, (나)는 ' + Math.abs(c[1][1] - c[1][0]) / 4 + ' m/s씩 변해요. 높이가 아니라 기울기를 봐요.' }; }
    else if (k === 'f') { const dir = this.rnd([1, -1]), f = this.rnd([1, -1, 0]); q = { k, dir, f, o: MO, a: f === 0 ? 2 : f === 1 ? 0 : 1, ask: '지금 이 수레의 속력은 어떻게 될까?' };
      q.why = f === 0 ? '알짜힘이 0이면 속력이 그대로예요.' : f === 1 ? '알짜힘이 운동 방향과 같으니 빨라져요.' : '알짜힘이 운동 방향과 반대라서 느려져요.'; }
    else { const dir = this.rnd([1, -1]); q = { k, dir, o: ['빗면 위쪽', '빗면 아래쪽', '알짜힘은 0'], a: 1, ask: (dir > 0 ? '빗면을 내려가는' : '밀어 올린 뒤 올라가는') + ' 수레의 알짜힘 방향은?', why: '올라갈 때도 내려갈 때도 알짜힘은 빗면 아래쪽이에요.' }; }
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0; this.rt = 0;
    let k;
    if (this.prac) k = ['m', 'f'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['m', 'r', 'w', 'f', 'h'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = JSON.stringify([q.k, q.v0, q.v1, q.A, q.B, q.dir, q.f]); } while (this.used.indexOf(q.sig) >= 0 && ++n < 12);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; VB_STAT[q.k]++; if (!good) VB_STAT[q.k + 'x']++; if (c === 3) { VB_STAT.b3++; if (!good) VB_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  lines(q) { const M = window.MV1; const g = M.graph(cx, { x: 110, y: 122, w: 440, h: 264 }, { xm: 4, ym: 12, xs: 1, ys: 2, yn: 4, xl: '시간 (s)', yl: '속력 (m/s)', px: 24 });
    const near = q.k === 'w' && Math.abs(q.A[1] - q.B[1]) < 2.5;
    const seg = (a, col, dash, lab, other) => { M.ln(cx, g.X(0), g.Y(a[0]), g.X(4), g.Y(a[1]), col, 8, dash); if (lab) this.fit(lab, g.X(4) + 32, g.Y(a[1]) + 10 + (near ? (a[1] >= other ? -16 : 16) : 0), 60, 28, col); };
    if (q.k === 'w') { seg(q.A, '#64d2ff', null, '(가)', q.B[1]); seg(q.B, '#ff9ac2', [18, 10], '(나)', q.A[1]); } else seg([q.v0, q.v1], '#64d2ff');
  },
  cart(q) {
    const M = window.MV1, N = window.MV2, u = this.res ? Math.min(1, this.rt / 1.8) : 0;
    if (q.k === 'f') {
      cx.fillStyle = '#4a5466'; cx.fillRect(40, 340, 560, 16);
      const acc = q.f, s = u * 120 + acc * u * u * 40, x = 320 + q.dir * s;
      cx.save(); cx.translate(x, 340); if (q.dir < 0) cx.scale(-1, 1); M.car(cx, 92, 0, 1.3, s, ['#ffc078', '#f08c1a', '#a85708']); cx.restore();
      if (q.f) { const d = q.f * q.dir; N.arr(cx, x, 288, x + d * 130, 288, '#ff9f0a', 13); }
      M.disc(cx, x, 288, 8, '#fff');
      N.arr(cx, 320 - q.dir * 80, 160, 320 + q.dir * 80, 160, '#64d2ff', 7, [18, 12]); this.fit('운동 방향', 320, 132, 300, 30, '#64d2ff');
      this.fit(q.f ? '주황 화살표: 알짜힘' : '알짜힘 0', 320, 410, 400, 30, '#ff9f0a');
    } else {
      const th = 20 * Math.PI / 180, R = N.ramp(590, 400, th * 1), k = .56;
      cx.save(); cx.translate(320, 300); cx.scale(k, k); cx.translate(-600, -340);
      const R2 = N.ramp(1060, 516, th); N.board(cx, R2, 560, false);
      const s = q.dir > 0 ? 40 + 70 * u * u : 80 - 60 * u * (2 - u);
      N.cartAt(cx, R2, s, .9);
      const c = R2.at(s, 34), cs = Math.cos(th), sn = Math.sin(th), cxp = c[0] - cs * 42, cyp = c[1] - sn * 42;
      const m = R2.at(s - 6, 140), ux = q.dir * cs * 90, uy = q.dir * sn * 90; N.arr(cx, m[0] - ux, m[1] - uy, m[0] + ux, m[1] + uy, '#64d2ff', 11, [24, 16]);
      if (this.res) { N.arr(cx, cxp, cyp, cxp + cs * 150, cyp + sn * 150, '#ff9f0a', 20); M.disc(cx, cxp, cyp, 13, '#fff'); }
      cx.restore();
      this.fit('파란 점선: 운동 방향' + (this.res ? ' · 주황: 알짜힘' : ''), 320, 440, 580, 28, '#cfe0ff');
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.MV1) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    if (q.k === 'm' || q.k === 'r' || q.k === 'w') this.lines(q); else this.cart(q);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.wrap(q.ask, 36, 528, 570, 30, '#fff', 40);
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 505, 570, 26, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 545, 572, 23, '#e5e5ea', 34); }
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
window.GAME_REVIEW.vbet = function () {
  const S = VB_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.mx && !S.rx && !S.wx && !S.fx && !S.hx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('m'), r('r'), r('w'), r('f'), r('h'));
  if (mx === r('h')) return { weak: '빗면의 알짜힘 방향', hint: '빗면에서는 올라갈 때도 내려갈 때도 알짜힘이 빗면 아래쪽이에요.' };
  if (mx === r('f')) return { weak: '힘의 방향과 운동 방향', hint: '알짜힘이 운동 방향과 같으면 빨라지고, 반대면 느려져요.' };
  if (mx === r('w')) return { weak: '기울기 비교하기', hint: '선의 높이가 아니라 1초 동안 얼마나 변하는지를 봐요.' };
  if (mx === r('r')) return { weak: '1초 동안의 속력 변화', hint: '속력이 변한 양을 걸린 시간으로 나눠요.' };
  return { weak: '속력 그래프 읽기', hint: '세로축이 속력이에요. 올라가면 빨라지고, 내려가면 느려져요.' };
};
