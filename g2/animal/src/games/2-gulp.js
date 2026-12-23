/* ---------- 동물과 에너지 2차시 · 꿀꺽! 여기서 멈춰 (손맛 조준: 꾹 눌러 음식을 보내고 알맞은 곳에서 손을 뗌) ----------
   핵심 관계: 음식은 소화관을 정해진 순서로 지나며 곳마다 하는 일이 다르다. 소화샘은 지나가지 않고 액만 보낸다.
   길 문제: 첫 번에 멈추면 3점, 한 번 더 해서 멈추면 1점. 샘 문제(몸에서 눌러 찾기): 맞으면 2점, 틀리면 −1점.
   60초, 연습 2문제(길 1 · 샘 1). 몸에는 이름표가 없고 답한 뒤에만 나옴. 그림은 an2-core.js(AN2) */
const GU_STAT = { tube: 0, gland: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gulp"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gulp"] .ghud,.gm[data-game="gulp"] .ghud *{font-size:30px!important}.gm[data-game="gulp"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gulp"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gulp"] .gnote{font-size:24px}.gm[data-game="gulp"] .gside .small{font-size:23px}' +
    '.gm[data-game="gulp"] .gb{min-height:68px;font-size:26px}.gm[data-game="gulp"].playing .ghow{display:none}' +
    '#sc-game[data-game="gulp"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gulp"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GULP = { gate: true, id: 'gulp', title: '꿀꺽! 여기서 멈춰', link: '2차시 음식이 가는 길과 침',
  how: '① 설명에 맞는 곳까지: 「꾹 눌러 보내기」를 누르다가 손을 떼요(첫 번 3점, 두 번째 1점). ② 액을 만드는 곳 문제는 몸을 눌러요(맞으면 2점, 틀리면 −1점).',
  note: '몸은 마주 본 모습이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 작은창자에서 멈춰야 하는데 큰창자까지 보냈어요. 다음에는 위를 지나자마자 손을 떼 볼래요.',
  Q: [
    { a: 'eso', t: ['입과 위를 곧게', '잇는 관'] },
    { a: 'sto', t: ['음식을 잠시 저장하고', '자신의 액도 내는 곳'] },
    { a: 'small', t: ['쓸개즙과 이자액이', '흘러드는 곳'] },
    { a: 'small', t: ['영양소를', '흡수하는 곳'] },
    { a: 'large', t: ['흡수되고 남은 것에서', '물을 흡수하는 곳'] },
    { g: 'liver', t: ['쓸개즙을', '만드는 곳'] },
    { g: 'gall', t: ['쓸개즙을 저장했다가', '내보내는 곳'] },
    { g: 'panc', t: ['이자액을', '만드는 곳'] },
    { g: 'sal', t: ['녹말을 분해하는 침을', '만드는 곳'] }
  ],
  /* 진행 0~6 을 길의 길이로: 곳마다 누르는 시간이 너무 짧지 않게 */
  sAt(u) { const Q = window.AN2, R = Q.RANGE, L = [R.mouth, R.eso, R.sto, R.small, R.large, R.anus]; const i = Math.min(5, Math.floor(u)), f = Math.min(1, u - i); return L[i][0] + (L[i][1] - L[i][0]) * f; },
  DUR: [.7, 1.1, 1.1, 2.6, 2.0, .5],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BODY: { x: 40, y: 50, k: .632 }, BTN: { x: 530, y: 390, w: 530, h: 170 },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.AN2) window.AN2.body(cx, this.BODY.x, this.BODY.y, this.BODY.k);
    this.box({ x: 470, y: 180, w: 590, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('꿀꺽! 여기서 멈춰', 765, 288, 550, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 765, 364, 540, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GULP._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; GU_STAT.tube = 0; GU_STAT.gland = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '설명을 읽고 시작해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.u = 0; msg('한 번 더! 다시 보내요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else {
        if (this.hold) { const i = Math.min(5, Math.floor(this.u)); this.u += dt / this.DUR[i]; if (this.u >= 5.99) { this.u = 5.99; this.release(); } }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (GULP._pracDone) return; GULP._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.u = 0; this.hold = false; this.try = 1;
    if (this.prac) { this.cur = this.round === 1 ? this.Q[1] : this.Q[6]; return; }
    const wantG = this.round % 3 === 0;
    let pool = this.Q.filter((q) => !!q.g === wantG && this.bag.indexOf(q) < 0);
    if (!pool.length) { this.bag = this.bag.filter((q) => !!q.g !== wantG); pool = this.Q.filter((q) => !!q.g === wantG && q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  release() {
    if (!this.hold) return; this.hold = false; const Q = window.AN2;
    if (this.u < .03) return;
    const at = Q.ORDER[Math.floor(this.u)], ok = at === this.cur.a, add = ok ? (this.try === 1 ? 3 : 1) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else GU_STAT.tube++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, at, retry }; this.pause = ok ? 1.8 : retry ? 1.9 : 3;
    msg(ok ? '정답! ' + Q.NAME[at] + ' +' + add + '점' : '여기는 ' + Q.NAME[at] + '이에요.' + (retry ? ' 한 번 더 해요.' : ' 정답은 ' + Q.NAME[this.cur.a] + '.'), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.cur || this.res) return; const p = this.p(e), Q = window.AN2;
    if (this.cur.g) {
      const g = Q.glandAt((p.x - this.BODY.x) / this.BODY.k, (p.y - this.BODY.y) / this.BODY.k); if (!g) { msg('액을 만드는 기관을 눌러요.', ''); return; }
      const ok = g === this.cur.g, add = ok ? 2 : -1;
      if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else GU_STAT.gland++; }
      this.res = { ok, g }; this.pause = ok ? 1.8 : 3;
      msg(ok ? '정답! ' + Q.NAME[g] + ' +2점' : '거기는 ' + Q.NAME[g] + '. 정답은 ' + Q.NAME[this.cur.g] + '. −1점', ok ? 'ok' : 'no'); return;
    }
    const b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.u = 0; msg(''); }
  },
  up() { if (this.cur && !this.cur.g && !this.done) this.release(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = window.AN2, P = window.AN1; if (!this.cur || !Q) { cx.restore(); return; }
    const B = this.BODY, r = this.res, gq = !!this.cur.g;
    cx.save(); cx.translate(B.x, B.y); cx.scale(B.k, B.k); Q.body(cx, 0, 0, 1);
    if (r && !r.retry) Q.glow(cx, gq ? this.cur.g : this.cur.a, .7 + .3 * Math.sin(this.t * 7));
    if (r && gq) Q.juice(cx, this.cur.g, (this.t % 1.2) / 1.2);
    if (!gq) {
      const f = Q.at(this.sAt(this.u));
      cx.beginPath(); cx.arc(f[0], f[1], 28, 0, 6.3); cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.stroke();
      P.riceBall(cx, f[0], f[1] + 17, .2);
    }
    cx.restore();
    if (r) { const nk = gq ? r.g : r.at, pos = { mouth: [262, 190], eso: [312, 340], sto: [405, 505], small: [320, 740], large: [440, 720], anus: [304, 870] }[nk] || Q.GLANDPOS[nk];
      const lx = B.x + pos[0] * B.k, ly = B.y + pos[1] * B.k; cx.font = '900 27px "Pretendard Variable",Pretendard,sans-serif'; const tw = cx.measureText(Q.NAME[nk]).width + 26;
      this.box({ x: Math.min(440 - tw, lx + 14), y: ly - 24, w: tw, h: 46 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8'); this.fit(Q.NAME[nk], Math.min(440 - tw, lx + 14) + tw / 2, ly + 9, tw, 27, '#fff', 900); }
    this.box({ x: 470, y: 66, w: 600, h: 270 }, '#1c2d45', gq ? '#9fd3ff' : '#ffd60a', 3);
    this.fit(gq ? '액을 만드는(보내는) 곳을 눌러요' : '여기까지 보내고 손을 떼요', 770, 118, 560, 31, gq ? '#9fd3ff' : '#ffd60a', 900);
    this.fit(this.cur.t[0], 770, 210, 560, 48, '#fff', 900); this.fit(this.cur.t[1], 770, 280, 560, 48, '#fff', 900);
    if (!gq) { const b = this.BTN; this.box(b, this.hold ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(this.hold ? '보내는 중… 떼면 멈춤' : '꾹 눌러 보내기', b.x + b.w / 2, b.y + 100, b.w - 30, 46, '#fff', 900); if (this.try === 2) this.fit('두 번째 · 맞히면 1점', 795, 598, 500, 27, '#cfe0ff', 800); }
    else this.fit('← 몸에서 골라 눌러요', 770, 480, 540, 46, '#9fd3ff', 900);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gulp = function () {
  const S = GU_STAT;
  if (!S.tube && !S.gland) return { hint: '지나는 순서와 하는 일을 잘 연결했어요.' };
  return S.tube >= S.gland ? { weak: '소화관의 순서와 하는 일', hint: '입 → 식도 → 위 → 작은창자 → 큰창자 → 항문 순서를 떠올려요.' } : { weak: '액을 만드는 곳', hint: '간은 쓸개즙을 만들고, 쓸개는 저장해요.' };
};
