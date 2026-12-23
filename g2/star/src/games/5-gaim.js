/* ---------- 별과 우주 5차시 · 우리은하 길 찾기 (손맛 조준: 꾹 눌러 탐사선을 보내거나 화살표를 돌리고 알맞은 곳에서 손을 뗌) ----------
   핵심 관계: 태양계의 자리(중심에서 약 8,500 pc), 지름 약 30,000 pc, 보는 방향에 따라 달라지는 은하수.
   첫 번에 딱 맞으면 3점, 가까우면 2점, 빗나가면 한 번 더 해서 1점. 60초, 연습 2문제.
   맞는 자리는 손을 뗀 뒤에만 나옴. 그림은 sr5-core.js(SR5) */
const GA_STAT = { dist: 0, dir: 0, side: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gaim"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gaim"] .ghud,.gm[data-game="gaim"] .ghud *{font-size:30px!important}.gm[data-game="gaim"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gaim"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gaim"] .gnote{font-size:24px}.gm[data-game="gaim"] .gside .small{font-size:23px}' +
    '.gm[data-game="gaim"] .gb{min-height:68px;font-size:26px}.gm[data-game="gaim"].playing .ghow{display:none}' +
    '#sc-game[data-game="gaim"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gaim"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GAIM = { gate: true, id: 'gaim', title: '우리은하 길 찾기', link: '5차시 태양계가 있는 우리은하',
  how: '문제를 읽고 아래의 큰 단추를 꾹 눌러요. 탐사선이 나아가거나 화살표가 돌아가요. 알맞은 곳에서 손을 떼요. 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요.',
  note: '우리은하 그림은 모형이에요. 밖에서 찍은 사진은 없어요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 지름 30,000 pc를 중심에서의 거리로 착각했어요. 다음에는 가장자리까지는 그 절반이라고 먼저 생각할래요.',
  /* m: 'r' 중심에서 거리(kpc) · 'a' 위에서 본 방향(0 = 중심 쪽) · 's' 옆에서 본 방향(90 = 위·아래) */
  Q: [
    { m: 'r', t: 8.5, k: 'dist', a: '태양계가 있는 거리까지', why: '중심에서 약 8,500 pc예요.' },
    { m: 'r', t: 15, k: 'dist', a: '원반의 가장자리까지', why: '지름 30,000 pc의 절반, 약 15,000 pc예요.' },
    { m: 'r', t: 4.25, k: 'dist', a: '중심과 태양계의 한가운데까지', why: '8,500 pc의 절반, 약 4,250 pc예요.' },
    { m: 'a', t: [0], k: 'dir', a: '은하수가 가장 넓고 밝은 쪽', why: '은하 중심 쪽이에요.' },
    { m: 'a', t: [180], k: 'dir', a: '은하수가 가장 흐린 쪽', why: '중심의 반대쪽이에요.' },
    { m: 'a', t: [0], k: 'dir', a: '여름 밤 궁수자리 쪽', why: '궁수자리는 은하 중심 쪽에 있어요.' },
    { m: 'a', t: [180], k: 'dir', a: '겨울 밤 은하수 쪽', why: '겨울 밤에는 중심의 반대쪽을 봐요.' },
    { m: 's', t: [90, 270], k: 'side', a: '별이 가장 적게 보이는 쪽', why: '원반의 위나 아래 쪽이에요.' },
    { m: 's', t: [0, 180], k: 'side', a: '별이 겹쳐 띠로 보이는 쪽', why: '원반을 따라 보는 쪽이에요.' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  line(x1, y1, x2, y2, col, w, dash) { cx.strokeStyle = col; cx.lineWidth = w || 3; cx.setLineDash(dash || []); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); cx.setLineDash([]); },
  dot(x, y, r, col) { cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); },
  CX: 330, CY: 312, U: 18, BTN: { x: 690, y: 400, w: 380, h: 150 },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 89, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); if (window.SR5) window.SR5.galaxy(cx, 550, 310, 30, 1.15, .4);
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.93)', '#ffd60a'); this.fit('우리은하 길 찾기', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GAIM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in GA_STAT) GA_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 큰 단추를 꾹 눌렀다 떼요.' : '꾹 눌렀다가 알맞은 곳에서 떼요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.hold) { const h = Math.min(.05, dt); if (this.Q.m === 'r') { this.v += h * 4.2 * this.dirR; if (this.v >= 17) { this.v = 17; this.dirR = -1; } if (this.v <= 0) { this.v = 0; this.dirR = 1; } } else this.v = (this.v + h * 80) % 360; }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = this.start0; this.dirR = 1; msg('한 번 더! (맞히면 1점)'); } else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); msg(''); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GAIM._pracDone) return; GAIM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.tries = 0;
    if (this.prac) { this.Qi = this.round === 1 ? 0 : 3; }
    else {
      if (!this.bag.length) { this.bag = this.Q_.map((_, i) => i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
      this.Qi = this.bag.pop();
    }
    this.Q = this.Q_[this.Qi];
    /* 방향 문제: 처음 화살표는 정답에서 45° 넘게 떨어진 곳에서 */
    this.v = this.Q.m === 'r' ? 0 : (this.Q.t[0] + 100 + Math.random() * 60) % 360; this.start0 = this.v; this.dirR = 1;
  },
  err() { const Q = this.Q; if (Q.m === 'r') return Math.abs(this.v - Q.t); return Math.min(...Q.t.map((t) => { const d = Math.abs(this.v - t) % 360; return Math.min(d, 360 - d); })); },
  release() {
    if (!this.hold) return; this.hold = false; this.tries++;
    const e = this.err(), r = this.Q.m === 'r', exact = e <= (r ? 1 : 12), near = e <= (r ? 2.2 : 30);
    const add = this.tries === 1 ? (exact ? 3 : near ? 2 : 0) : (near ? 1 : 0);
    if (!add && this.tries === 1) { this.res = { retry: true }; this.pause = 1.4; msg(r ? (this.v < this.Q.t ? '아직 모자라요.' : '지나쳤어요.') : '방향이 달라요. 우리가 어디서 보는지 생각해요.', 'no'); if (!this.prac) GA_STAT[this.Q.k]++; return; }
    if (!this.prac) { this.score += add; if (add) this.hit++; else GA_STAT[this.Q.k]++; }
    this.res = { add }; this.pause = add === 3 ? 2 : 3.4;
    msg((add ? '좋아요! +' + add + '점. ' : '아쉬워요. ') + this.Q.why, add ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), b = this.BTN;
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) this.hold = true;
  },
  up() { this.release(); },
  polar(cxx, cyy, r, deg) { /* 0 = 위(중심 쪽, 위에서 본 지도) */ const a = deg * Math.PI / 180; return [cxx + Math.sin(a) * r, cyy - Math.cos(a) * r]; },
  scene() {
    const Q = this.Q, r = this.res && !this.res.retry, P5 = window.SR5, U = this.U, X = this.CX, Y = this.CY;
    if (Q.m === 's') {
      if (P5) P5.galaxy(cx, X, Y, U, Math.PI / 2, 0);
      const sx = X + 8.5 * U; /* 0° = 중심 쪽(왼쪽), 90° = 위 */
      const vec = (deg, L) => [sx - Math.cos(deg * Math.PI / 180) * L, Y - Math.sin(deg * Math.PI / 180) * L];
      if (r) Q.t.forEach((t) => { const q = vec(t, 150); this.line(sx, Y, q[0], q[1], '#7cf29a', 12); });
      const q = vec(this.v, 160); arrow(sx, Y, q[0], q[1], '#ffd60a', 7); this.dot(sx, Y, 11, '#ffd60a');
      this.box({ x: sx - 62, y: Y + 62, w: 124, h: 42 }, 'rgba(5,10,18,.9)', 0); this.fit('태양계', sx, Y + 92, 116, 28, '#ffd60a', 900);
      this.fit('옆에서 본 모형', 140, 92, 250, 26, '#cfe0ff', 800);
    } else {
      if (P5) P5.top(cx, X, Y, U);
      this.dot(X, Y, 8, '#ff9f1c'); this.box({ x: X - 44, y: Y - 56, w: 88, h: 40 }, 'rgba(5,10,18,.85)', 0); this.fit('중심', X, Y - 27, 80, 27, '#fff', 900);
      if (Q.m === 'r') {
        this.line(X, Y, X, Y + 17 * U, 'rgba(255,255,255,.4)', 2, [6, 7]);
        if (r) { cx.strokeStyle = '#7cf29a'; cx.lineWidth = 6; cx.setLineDash([12, 9]); cx.beginPath(); cx.arc(X, Y, Q.t * U, 0, 7); cx.stroke(); cx.setLineDash([]); }
        const y = Y + this.v * U; this.line(X, Y, X, y, '#ffd60a', 5); this.dot(X, y, 13, '#ffd60a'); this.dot(X, y, 5, '#14203a');
      } else {
        const sy = Y + 8.5 * U;
        if (r) { const q = this.polar(X, sy, 130, Q.t[0]); this.line(X, sy, q[0], q[1], '#7cf29a', 14); }
        const q = this.polar(X, sy, 130, this.v); arrow(X, sy, q[0], q[1], '#ffd60a', 7); this.dot(X, sy, 11, '#ffd60a');
        this.box({ x: X + 22, y: sy - 4, w: 114, h: 40 }, 'rgba(5,10,18,.9)', 0); this.fit('태양계', X + 79, sy + 25, 106, 27, '#ffd60a', 900);
      }
      this.fit('위에서 본 모형', 130, 92, 220, 26, '#cfe0ff', 800);
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q; if (!Q) { cx.restore(); return; }
    this.scene();
    this.box({ x: 660, y: 70, w: 420, h: 300 }, 'rgba(8,16,32,.96)', '#ffd60a');
    this.fit(Q.m === 'r' ? '탐사선을 보내요' : '화살표를 돌려요', 870, 120, 390, 28, '#cfe0ff', 800);
    this.fit(Q.a, 870, 196, 392, 38, '#fff', 900);
    this.fit(Q.m === 'r' ? '지름: 약 30,000 pc' : '태양계에서 보는 방향', 870, 262, 390, 28, '#9fd3ff', 800);
    if (this.res && !this.res.retry) this.fit(Q.why, 870, 332, 396, 28, '#7cf29a', 900);
    else this.fit(this.tries ? '두 번째 도전 (1점)' : '딱 맞으면 3점', 870, 332, 390, 26, '#ffd60a', 800);
    const b = this.BTN; this.box(b, this.res ? '#2a3340' : this.hold ? '#ffd60a' : '#0a66c2', '#cfe0ff');
    this.fit(Q.m === 'r' ? '꾹 눌러 보내기' : '꾹 눌러 돌리기', b.x + b.w / 2, b.y + 70, b.w - 30, 40, this.hold ? '#000' : '#fff', 900);
    this.fit('손을 떼면 멈춰요', b.x + b.w / 2, b.y + 118, b.w - 30, 26, this.hold ? '#000' : '#cfe0ff', 800);
    cx.restore();
  }
};
GAIM.Q_ = GAIM.Q; GAIM.Q = null;
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gaim = function () {
  const S = GA_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '거리와 방향을 정확히 조준했어요.' };
  return { dist: { weak: '우리은하의 크기와 태양계의 거리', hint: '지름은 약 30,000 pc, 태양계는 중심에서 약 8,500 pc예요.' }, dir: { weak: '태양계에서 본 은하수의 방향', hint: '중심 쪽이 넓고 밝고, 반대쪽이 흐려요.' }, side: { weak: '원반을 옆에서 본 모습', hint: '원반을 따라 보면 띠, 위·아래를 보면 별이 적어요.' } }[top];
};
