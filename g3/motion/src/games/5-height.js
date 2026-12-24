/* ---------- 운동과 에너지 5차시 · 딱 그 높이까지 (손맛 조준: 꾹 눌러 짐을 올리고 알맞은 높이에서 손을 뗌) ----------
   핵심 관계: 위치 에너지 = 9.8 × 질량 × 기준면에서의 높이.
   첫 번에 0.15 m 안이면 3점, 0.35 m 안이면 2점, 두 번째에 0.35 m 안이면 1점. 60초, 연습 2문제. 1차시(손맛 조준) 뒤 2~4차시는 다른 방식.
   눈금은 바닥에서 잰 값이고, 기준면은 바닥·1 m 발판·2 m 발판. 높이 값은 손을 뗀 뒤에만 나옴. */
const HG_STAT = { e: 0, r: 0, s: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="height"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="height"] .ghud,.gm[data-game="height"] .ghud *{font-size:30px!important}.gm[data-game="height"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="height"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="height"] .gnote{font-size:24px}.gm[data-game="height"] .gside .small{font-size:23px}' +
    '.gm[data-game="height"] .gb{min-height:68px;font-size:26px}.gm[data-game="height"].playing .ghow{display:none}' +
    '#sc-game[data-game="height"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="height"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const HEIGHT = { gate: true, id: 'height', title: '딱 그 높이까지', link: '5차시 중력에 대해서 한 일과 위치 에너지',
  how: '짐의 질량, 기준면, 목표 위치 에너지를 읽고 기준면에서 몇 m인지 구해요. 「꾹 눌러 올리기」를 누르다가 알맞은 높이에서 손을 떼요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요. 눈금은 바닥에서 잰 값이에요.',
  note: '60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기준면이 1 m 발판인데 바닥에서 재서 낮게 올렸어요. 다음에는 기준면부터 확인할래요.',
  Q: {
    e: [{ t: 'e', m: 1, h: 2, p: 0 }, { t: 'e', m: 2, h: 1.5, p: 0 }, { t: 'e', m: 2, h: 3, p: 0 }, { t: 'e', m: 4, h: 2.5, p: 0 }, { t: 'e', m: 1, h: 3.5, p: 0 }, { t: 'e', m: 4, h: 1, p: 0 }],
    r: [{ t: 'r', m: 1, h: 2, p: 1 }, { t: 'r', m: 2, h: 1.5, p: 2 }, { t: 'r', m: 4, h: 2, p: 1 }, { t: 'r', m: 2, h: 3, p: 1 }, { t: 'r', m: 1, h: 2.5, p: 2 }, { t: 'r', m: 4, h: 1, p: 2 }],
    s: [{ t: 's', m: 2, h: 2, p: 0, m0: 1, h0: 4 }, { t: 's', m: 1, h: 4, p: 0, m0: 2, h0: 2 }, { t: 's', m: 4, h: 1.5, p: 0, m0: 2, h0: 3 }, { t: 's', m: 2, h: 3, p: 0, m0: 4, h0: 1.5 }]
  },
  PL: ['바닥', '1 m 발판', '2 m 발판'],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BTN: { x: 510, y: 330, w: 560, h: 130 },
  FY: 570, PM: 100,
  stage(planeI, hv, load) {
    const M = window.MV1; if (!M) return; const FY = this.FY, PM = this.PM, X = 290;
    cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619); cx.fillStyle = '#4a5466'; cx.fillRect(0, FY, 1100, 619 - FY); M.ln(cx, 0, FY, 1100, FY, '#aab4c4', 4);
    M.ln(cx, 110, FY - 5 * PM, 110, FY, '#fff', 3);
    for (let i = 0; i <= 10; i++) { const y = FY - i / 2 * PM; M.ln(cx, 110, y, i % 2 ? 122 : 136, y, '#fff', 3); if (i % 2 === 0) M.T(cx, (i / 2) + ' m', 98, y + 9, '#fff', 28, 'right', 900); }
    if (planeI) { const py = FY - planeI * PM; cx.fillStyle = '#c58c50'; cx.fillRect(360, py, 120, 16); M.ln(cx, 376, py + 14, 376, FY, '#7a4f27', 12); M.ln(cx, 464, py + 14, 464, FY, '#7a4f27', 12); }
    const zy = FY - planeI * PM; M.ln(cx, 140, zy, 486, zy, '#7cf29a', 6, [16, 10]); M.T(cx, '기준면', 488, zy - 14, '#7cf29a', 28, 'right', 900);
    const y = FY - hv * PM;
    M.ln(cx, X, 0, X, y - 72, '#e8f0ff', 4); M.box(cx, X - 46, y - 64, 92, 64, 8, M.lg(cx, 0, y - 64, 0, y, [[0, '#e3ad6a'], [1, '#a86c33']]), '#5d3a19', 4);
    M.ln(cx, X, y - 90, X - 40, y - 64, '#e8f0ff', 3); M.ln(cx, X, y - 90, X + 40, y - 64, '#e8f0ff', 3);
    M.T(cx, load, X, y - 22, '#1c1006', 28, 'center', 900);
    M.ln(cx, 140, y, X - 50, y, '#ffd60a', 3, [6, 6]);
  },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.stage(0, 0, '');
    this.box({ x: 520, y: 140, w: 540, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('딱 그 높이까지', 790, 240, 500, 60, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 790, 312, 500, 30, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !HEIGHT._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; HG_STAT.e = HG_STAT.r = HG_STAT.s = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '질량과 기준면부터 확인해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; msg('한 번 더! 처음부터 다시 올려요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else if (this.hold) { this.v = Math.min(5, this.v + dt * 1.1); if (this.v >= 5) this.release(); }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.v = 0; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HEIGHT._pracDone) return; HEIGHT._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.hold = false; this.try = 1;
    const want = this.prac ? ['e', 'r'][(this.round - 1) % 2] : ['e', 'r', 's', 'r', 'e'][(this.round - 1) % 5];
    let pool = this.Q[want].filter((q) => this.bag.indexOf(q) < 0 && q !== this.cur);
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q[want].filter((q) => q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  J(m, h) { return Math.round(9.8 * m * h * 10) / 10; },
  why() { const q = this.cur;
    if (q.t === 's') return q.m0 + ' kg × ' + q.h0 + ' m = ' + q.m + ' kg × ' + q.h + ' m';
    return '9.8 × ' + q.m + ' × ' + q.h + ' = ' + this.J(q.m, q.h) + ' J → 기준면에서 ' + q.h + ' m'; },
  above() { return this.v - this.cur.p; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.v < .2) { this.v = 0; return; }
    const err = Math.abs(this.above() - this.cur.h), ok = err <= .351, add = ok ? (this.try === 2 ? 1 : err <= .151 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else HG_STAT[this.cur.t]++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry, got: this.above() }; this.pause = ok ? 3 : retry ? 2.4 : 4.5;
    msg(ok ? (err <= .151 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.above() < this.cur.h ? '더 높아야 해요.' : '더 낮아야 해요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.hold) this.release(); },
  move() {},
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    const q = this.cur, R = this.res; if (!q) { cx.restore(); return; }
    this.stage(q.p, this.v, q.m + ' kg');
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.box({ x: 510, y: 70, w: 560, h: 236 }, 'rgba(6,10,16,.94)', '#64d2ff');
    this.fit('짐 ' + q.m + ' kg · 기준면: ' + this.PL[q.p], 790, 125, 530, 36, '#cfe0ff', 800);
    if (q.t === 's') { this.fit(q.m0 + ' kg을 ' + q.h0 + ' m 올린 것과', 790, 190, 530, 40); this.fit('위치 에너지가 같게!', 790, 250, 530, 44, '#ffd60a', 900); }
    else { this.fit('목표 위치 에너지', 790, 178, 530, 30, '#cfe0ff'); this.fit(this.J(q.m, q.h) + ' J', 790, 268, 530, 80, '#ffd60a', 900); }
    if (!R) { this.box(this.BTN, this.hold ? '#c2410c' : '#0A84FF', '#fff', 3); this.fit(this.hold ? '손을 떼면 멈춰요' : '꾹 눌러 올리기', 790, 410, 520, 44, '#fff', 900); }
    else {
      this.box({ x: 510, y: 330, w: 560, h: 220 }, R.ok ? '#143524' : '#3a1b1d', R.ok ? '#30d158' : '#ff6b6b', 3);
      this.fit(R.got < -.005 ? '올린 곳: 기준면보다 ' + (-R.got).toFixed(2) + ' m 아래' : '올린 곳: 기준면에서 ' + Math.abs(R.got).toFixed(2) + ' m', 790, 395, 530, 36, '#fff', 800);
      this.fit(R.got < -.005 ? '기준면까지 더 올려야 해요' : '그때의 위치 에너지 ' + this.J(q.m, Math.max(0, R.got)).toFixed(1) + ' J', 790, 450, 530, 34, '#cfe0ff', 800);
      this.fit(R.retry ? '다시 계산해 볼까요?' : this.why(), 790, 515, 530, 32, '#ffd60a', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.height = function () {
  const S = HG_STAT;
  if (!S.e && !S.r && !S.s) return { hint: '질량과 기준면을 보고 높이를 잘 구했어요.' };
  if (S.r >= S.e && S.r >= S.s) return { weak: '기준면에서의 높이', hint: '눈금은 바닥에서 잰 값이에요. 기준면의 높이를 더해서 올려요.' };
  if (S.s >= S.e) return { weak: '질량·높이와의 비례 관계', hint: '질량이 2배이면 높이는 절반이어야 위치 에너지가 같아요.' };
  return { weak: '위치 에너지로 높이 구하기', hint: '높이 = 위치 에너지 ÷ (9.8 × 질량)이에요.' };
};
