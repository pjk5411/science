/* ---------- 운동과 에너지 1차시 · 그래프대로 달려라 (손맛 조준: 꾹 눌러 속력을 올리고 알맞은 값에서 손을 뗌) ----------
   핵심 관계: 이동 거리 그래프의 기울기 = 속력, 속력 = 이동 거리 ÷ 걸린 시간.
   첫 번에 0.2 m/s 안이면 3점, 0.5 m/s 안이면 2점, 두 번째에 0.5 m/s 안이면 1점. 60초, 연습 2문제.
   맞는 값은 손을 뗀 뒤에만 나옴. 그림은 mv1-core.js(MV1) */
const PA_STAT = { d: 0, s: 0, w: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="pace"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="pace"] .ghud,.gm[data-game="pace"] .ghud *{font-size:30px!important}.gm[data-game="pace"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="pace"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="pace"] .gnote{font-size:24px}.gm[data-game="pace"] .gside .small{font-size:23px}' +
    '.gm[data-game="pace"] .gb{min-height:68px;font-size:26px}.gm[data-game="pace"].playing .ghow{display:none}' +
    '#sc-game[data-game="pace"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="pace"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PACE = { gate: true, id: 'pace', title: '그래프대로 달려라', link: '1차시 속력이 일정한 물체의 운동',
  how: '그래프나 문장을 읽고 필요한 속력을 정해요. 「꾹 눌러 속력 올리기」를 누르다가 알맞은 값에서 손을 떼면 자동차가 달려요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요.',
  note: '60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 이동 거리 그래프의 끝 값을 속력으로 읽었어요. 다음에는 거리를 시간으로 나눠 볼래요.',
  Q: {
    d: [1, 1.5, 2, 2.5, 3, 3.5, 4].map((v) => ({ t: 'd', v: v, s: 4 })),
    s: [0.5, 1, 1.5, 2.5, 3, 3.5, 4].map((v) => ({ t: 's', v: v, s: 4 })),
    w: [{ t: 'w', v: 3, s: 4, m: 12 }, { t: 'w', v: 2.5, s: 2, m: 5 }, { t: 'w', v: 4, s: 3, m: 12 }, { t: 'w', v: 1.5, s: 4, m: 6 }, { t: 'w', v: 2, s: 5, m: 10 }, { t: 'w', v: 3.5, s: 2, m: 7 }]
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BTN: { x: 630, y: 290, w: 440, h: 130 },
  bg() { cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.bg(); const M = window.MV1; if (M) { cx.fillStyle = '#4a5466'; cx.fillRect(0, 500, 1100, 30); M.ln(cx, 0, 515, 1100, 515, '#fff', 4, [40, 30]); M.car(cx, 620, 500, 1.6, 0); }
    this.box({ x: 250, y: 120, w: 600, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('그래프대로 달려라', 550, 220, 560, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 292, 560, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PACE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; PA_STAT.d = PA_STAT.s = PA_STAT.w = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.t = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '문제를 읽고 시작해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.run = Math.min(1, this.run + dt / 1.2); this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; this.run = 0; msg('한 번 더! 속력을 다시 정해요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else if (this.hold) { this.v = Math.min(5, this.v + dt * 1.1); if (this.v >= 5) this.release(); }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.v = 0; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PACE._pracDone) return; PACE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.run = 0; this.hold = false; this.try = 1;
    const want = this.prac ? ['s', 'd'][(this.round - 1) % 2] : ['d', 'w', 's', 'd', 'w'][(this.round - 1) % 5];
    let pool = this.Q[want].filter((q) => this.bag.indexOf(q) < 0 && (!this.cur || q.v !== this.cur.v));
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q[want].filter((q) => q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  why() { const q = this.cur, v = String(q.v);
    if (q.t === 'd') return q.s + '초에 ' + q.v * q.s + ' m → ' + q.v * q.s + ' ÷ ' + q.s + ' = ' + v + ' m/s';
    if (q.t === 's') return '속력 그래프의 세로 값 그대로 ' + v + ' m/s';
    return q.m + ' m ÷ ' + q.s + ' s = ' + v + ' m/s'; },
  val() { return Math.round(this.v * 10) / 10; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.val() < .2) { this.v = 0; return; }
    const err = Math.abs(this.val() - this.cur.v), ok = err <= .501, add = ok ? (this.try === 2 ? 1 : err <= .201 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else PA_STAT[this.cur.t]++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry }; this.run = 0; this.pause = ok ? 2.6 : retry ? 2.2 : 4;
    msg(ok ? (err <= .201 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.val() < this.cur.v ? '더 빨라야 해요.' : '더 느려야 해요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.cur && !this.done) this.release(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.bg();
    const M = window.MV1; if (!this.cur || !M) { cx.restore(); return; }
    const q = this.cur, r = this.res, v = this.val(), u = this.run * q.s;
    this.fit(q.t === 'w' ? '문장대로 달리게 해요' : '이 그래프처럼 달리게 해요', 330, 88, 560, 34, '#ffd60a', 900);
    if (q.t === 'w' && !r) {
      this.box({ x: 60, y: 130, w: 540, h: 290 }, '#172a44', '#ffd60a', 3);
      this.fit(q.s + '초 동안 ' + q.m + ' m를', 330, 250, 490, 54, '#fff', 900); this.fit('같은 속력으로 가요', 330, 330, 490, 54, '#fff', 900);
    } else {
      const sg = q.t === 's', R = { x: 110, y: 170, w: 400, h: 240 };
      const g = M.graph(cx, R, sg ? { xm: 4, ym: 5, xs: 1, ys: 1, xl: '시간 (s)', yl: '속력 (m/s)', px: 24 } : { xm: q.t === 'w' ? 5 : 4, ym: 20, xs: 1, ys: 2, yn: 4, xl: '시간 (s)', yl: '이동 거리 (m)', px: 24 });
      if (sg) M.ln(cx, g.X(0), g.Y(q.v), g.X(q.s), g.Y(q.v), '#64d2ff', 9); else if (q.t === 'd' || (r && !r.retry)) M.ln(cx, g.X(0), g.Y(0), g.X(q.s), g.Y(q.v * q.s), '#64d2ff', 9);
      if (r) { if (sg) M.ln(cx, g.X(0), g.Y(v), g.X(u), g.Y(v), '#ffd60a', 6, [14, 10]); else M.ln(cx, g.X(0), g.Y(0), g.X(u), g.Y(Math.min(20, v * u)), '#ffd60a', 6, [14, 10]); this.fit('노란 점선 = 내 자동차', 330, 512, 420, 24, '#ffd60a', 800); }
    }
    /* 속력계 */
    this.box({ x: 630, y: 92, w: 440, h: 170 }, '#101f36', '#8ea6c4');
    this.fit('정한 속력', 850, 134, 400, 28, '#cfe0ff', 800); this.fit(v.toFixed(1) + ' m/s', 850, 210, 400, 68, '#fff', 900);
    cx.fillStyle = '#2b3e5e'; cx.fillRect(660, 230, 380, 16); cx.fillStyle = '#64d2ff'; cx.fillRect(660, 230, 380 * this.v / 5, 16);
    const b = this.BTN;
    if (r && !r.retry) { this.box({ x: 610, y: 290, w: 480, h: 130 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8', 3); this.fit(this.why(), 850, 368, 450, 34, '#fff', 900); }
    else { this.box(b, this.hold ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(this.hold ? '떼면 달려요' : '꾹 눌러 속력 올리기', b.x + b.w / 2, b.y + 82, b.w - 30, 42, '#fff', 900);
      if (this.try === 2) this.fit('두 번째 · 맞히면 1점', 850, 460, 400, 26, '#cfe0ff', 800); }
    /* 길 */
    cx.fillStyle = '#4a5466'; cx.fillRect(0, 578, 1100, 14);
    const d = r ? v * u : 0, X = 150 + d * 45;
    for (let i = 0; i <= 20; i += 4) { M.ln(cx, 150 + i * 45, 578, 150 + i * 45, 594, '#fff', 3); this.fit(i + ' m', 150 + i * 45, 616, 90, 22, '#fff', 800); }
    M.car(cx, X, 578, .62, d * 45);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pace = function () {
  const S = PA_STAT;
  if (!S.d && !S.s && !S.w) return { hint: '그래프와 문장에서 속력을 잘 읽었어요.' };
  if (S.d >= S.s && S.d >= S.w) return { weak: '이동 거리 그래프에서 속력 구하기', hint: '끝 점의 이동 거리를 걸린 시간으로 나눠요.' };
  return S.w >= S.s ? { weak: '거리와 시간으로 속력 구하기', hint: '속력 = 이동 거리 ÷ 걸린 시간' } : { weak: '속력 그래프 읽기', hint: '속력 그래프는 세로 값이 바로 속력이에요.' };
};
