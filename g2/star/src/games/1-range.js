/* ---------- 별과 우주 1차시 · 별 거리 조준 (손맛 조준: 꾹 눌러 별을 멀리 보내고 알맞은 거리에서 손을 뗌) ----------
   핵심 관계: 6개월 간격 사진의 자리 차이의 절반 = 연주 시차, 거리(pc) = 1 ÷ 연주 시차(″).
   첫 번에 0.3 pc 안이면 3점, 0.8 pc 안이면 2점, 두 번째에 0.8 pc 안이면 1점. 60초, 연습 2문제.
   맞는 자리와 계산은 손을 뗀 뒤에만 나옴. 그림은 sr1-core.js(SR1) */
const RA_STAT = { half: 0, dist: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="range"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="range"] .ghud,.gm[data-game="range"] .ghud *{font-size:30px!important}.gm[data-game="range"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="range"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="range"] .gnote{font-size:24px}.gm[data-game="range"] .gside .small{font-size:23px}' +
    '.gm[data-game="range"] .gb{min-height:68px;font-size:26px}.gm[data-game="range"].playing .ghow{display:none}' +
    '#sc-game[data-game="range"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="range"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RANGE = { gate: true, id: 'range', title: '별 거리 조준', link: '1차시 연주 시차와 별까지의 거리',
  how: '문제를 읽고 별까지의 거리를 정해요. 「꾹 눌러 멀리 보내기」를 누르다가 알맞은 거리에서 손을 떼요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요.',
  note: '별까지의 거리와 그림은 크게 줄인 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 사진에서 0.5″ 차이 난 것을 그대로 연주 시차로 썼어요. 다음에는 먼저 절반을 구해 볼래요.',
  /* t: 'h' 사진의 자리 차이 → 절반 → 거리, 'p' 연주 시차 → 거리, 'r' 기준 별과 견주기 */
  Q: [
    { t: 'h', d: 2, a: ['6개월 간격 두 사진에서', '자리가 1″ 차이 난 별'] },
    { t: 'h', d: 4, a: ['6개월 간격 두 사진에서', '자리가 0.5″ 차이 난 별'] },
    { t: 'h', d: 5, a: ['6개월 간격 두 사진에서', '자리가 0.4″ 차이 난 별'] },
    { t: 'h', d: 10, a: ['6개월 간격 두 사진에서', '자리가 0.2″ 차이 난 별'] },
    { t: 'p', d: 2, a: ['연주 시차가', '0.5″인 별'] },
    { t: 'p', d: 4, a: ['연주 시차가', '0.25″인 별'] },
    { t: 'p', d: 5, a: ['연주 시차가', '0.2″인 별'] },
    { t: 'p', d: 10, a: ['연주 시차가', '0.1″인 별'] },
    { t: 'p', d: 8, a: ['연주 시차가', '0.125″인 별'] },
    { t: 'r', d: 6, a: ['3 pc인 별보다', '연주 시차가 절반인 별'] },
    { t: 'r', d: 3, a: ['6 pc인 별보다', '연주 시차가 2배인 별'] },
    { t: 'r', d: 9, a: ['3 pc인 별보다', '연주 시차가 ⅓인 별'] }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  X0: 120, U: 84, TY: 372, BTN: { x: 300, y: 478, w: 500, h: 122 },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 13, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const P = window.SR1; if (P) { P.sun(cx, 180, 470, 40, 0); P.earth(cx, 300, 470, 24, 180, 470); P.star(cx, 900, 130, 14, '#ffe9a8'); }
    this.box({ x: 250, y: 190, w: 600, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('별 거리 조준', 550, 290, 560, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 362, 560, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RANGE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; RA_STAT.half = 0; RA_STAT.dist = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '문제를 읽고 시작해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; msg('한 번 더! 다시 보내요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else {
        if (this.hold) { this.v += dt * 2; if (this.v >= 11) { this.v = 11; this.release(); } }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 별 ' + this.hit + '개'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (RANGE._pracDone) return; RANGE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.hold = false; this.try = 1;
    if (this.prac) { this.cur = this.round === 1 ? this.Q[4] : this.Q[1]; return; }
    const want = ['h', 'p', 'h', 'r'][(this.round - 1) % 4];
    let pool = this.Q.filter((q) => q.t === want && this.bag.indexOf(q) < 0 && (!this.cur || q.d !== this.cur.d));
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q.filter((q) => q.t === want && q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  why() { const d = this.cur.d, p = String(Math.round(1000 / d) / 1000), P = String(Math.round(2000 / d) / 1000);
    if (this.cur.t === 'h') return '차이 ' + P + '″의 절반 → 연주 시차 ' + p + '″ → ' + d + ' pc';
    if (this.cur.t === 'p') return '1 ÷ ' + p + ' = ' + d + ' → ' + d + ' pc';
    return '거리와 연주 시차는 반비례 → ' + d + ' pc'; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.v < .25) { this.v = 0; return; }
    const err = Math.abs(this.v - this.cur.d), ok = err <= .8, add = ok ? (this.try === 2 ? 1 : err <= .3 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else RA_STAT[this.cur.t === 'h' ? 'half' : 'dist']++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry }; this.pause = ok ? 2.2 : retry ? 1.9 : 3.6;
    msg(ok ? (err <= .3 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.v < this.cur.d ? '더 멀리 있어요.' : '더 가까이 있어요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.cur && !this.done) this.release(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const P = window.SR1; if (!this.cur || !P) { cx.restore(); return; }
    const r = this.res, X0 = this.X0, U = this.U, y = this.TY, sx = X0 + this.v * U;
    this.box({ x: 180, y: 62, w: 740, h: 196 }, '#172a44', '#ffd60a', 3);
    this.fit(this.cur.a[0], 550, 120, 700, 46, '#fff', 900); this.fit(this.cur.a[1], 550, 184, 700, 46, '#fff', 900);
    this.fit('이 별은 몇 pc?', 550, 242, 700, 28, '#ffd60a', 800);
    if (this.v > .25) { cx.strokeStyle = 'rgba(159,211,255,.6)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(X0, y - 44); cx.lineTo(sx, y); cx.lineTo(X0, y + 44); cx.stroke(); }
    cx.strokeStyle = '#8aa4c8'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(X0, y); cx.lineTo(X0 + 11 * U, y); cx.stroke();
    for (let i = 1; i <= 11; i++) { cx.beginPath(); cx.moveTo(X0 + i * U, y - 10); cx.lineTo(X0 + i * U, y + 10); cx.stroke(); this.fit(String(i), X0 + i * U, y + 52, 60, 30, '#fff', 800); }
    this.fit('pc', X0 + 11 * U + 38, y + 52, 50, 30, '#cfe0ff', 800);
    P.sun(cx, X0, y, 15, this.t); P.earth(cx, X0, y - 44, 11, X0, y); P.earth(cx, X0, y + 44, 11, X0, y);
    this.fit('6개월 간격', X0 - 10, y + 92, 190, 26, '#cfe0ff', 800);
    if (r && !r.retry) { const tx = X0 + this.cur.d * U; cx.strokeStyle = '#7cf29a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(tx, y, 24 + 3 * Math.sin(this.t * 7), 0, 6.3); cx.stroke(); }
    P.star(cx, this.v > .01 ? sx : X0 + 34, y, 11, '#ffe9a8');
    const b = this.BTN;
    if (r && !r.retry) { this.box({ x: 150, y: 490, w: 800, h: 100 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8', 3); this.fit(this.why(), 550, 554, 760, 40, '#fff', 900); }
    else { this.box(b, this.hold ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(this.hold ? '떼면 멈춰요' : '꾹 눌러 멀리 보내기', b.x + b.w / 2, b.y + 76, b.w - 30, 44, '#fff', 900);
      if (this.try === 2) this.fit('두 번째 · 맞히면 1점', 950, 550, 270, 26, '#cfe0ff', 800); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.range = function () {
  const S = RA_STAT;
  if (!S.half && !S.dist) return { hint: '절반을 구하고 거리로 바꾸는 것을 잘했어요.' };
  return S.half >= S.dist ? { weak: '사진의 자리 차이에서 연주 시차 구하기', hint: '두 사진의 자리 차이를 먼저 절반으로 나눠요.' } : { weak: '연주 시차와 거리의 관계', hint: '거리(pc) = 1 ÷ 연주 시차(″). 각이 작을수록 먼 별이에요.' };
};
