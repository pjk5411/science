/* ---------- 동물과 에너지 6차시 · 적혈구 특급 배송 (손맛 조준: 꾹 누르는 동안 적혈구가 순환 길을 가고, 손을 떼면 멈춤) ----------
   핵심 관계: 혈액이 지나는 차례와 각 곳에서 하는 일·산소의 많고 적음. 첫 번에 맞히면 3점, 두 번째 1점.
   이름표와 산소의 양은 답한 뒤에만 보임. 60초, 연습 2건. 그림은 an6-core.js(AN6) */
const RG_STAT = { order: 0, job: 0, oxy: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="rbcgo"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="rbcgo"] .ghud,.gm[data-game="rbcgo"] .ghud *{font-size:30px!important}.gm[data-game="rbcgo"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="rbcgo"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="rbcgo"] .gnote{font-size:24px}.gm[data-game="rbcgo"] .gside .small{font-size:23px}' +
    '.gm[data-game="rbcgo"] .gb{min-height:68px;font-size:26px}.gm[data-game="rbcgo"].playing .ghow{display:none}' +
    '#sc-game[data-game="rbcgo"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="rbcgo"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RBCGO = { gate: true, id: 'rbcgo', title: '적혈구 특급 배송', link: '6차시 돌아오는 두 갈래 길',
  how: '① 주문을 읽어요. ② 화면을 꾹 누르면 적혈구가 길을 따라가요. ③ 알맞은 곳에서 손을 떼요. 첫 번에 맞히면 3점, 두 번째는 1점.',
  note: '길은 한쪽으로만 가요. 지나쳤으면 한 바퀴 더 돌면 돼요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 폐동맥에 가야 하는데 폐정맥에서 뗐어요. 동맥은 심장에서 나가는 쪽이라는 것을 먼저 생각할게요.',
  /* [도착할 곳, 주문, 유형] */
  POOL: [
    ['pv', '산소를 받은 혈액이 심장으로 가는 혈관', 'oxy'], ['pa', '산소가 적은 혈액이 흐르는 동맥', 'oxy'], ['pv', '산소가 많은 혈액이 흐르는 정맥', 'oxy'],
    ['body', '세포에 산소와 영양소를 건네는 곳', 'job'], ['lung', '이산화 탄소를 내보내고 산소를 받는 곳', 'job'],
    ['ra', '온몸순환이 끝나는 방', 'order'], ['la', '허파순환이 끝나는 방', 'order'], ['lv', '온몸순환이 시작되는 방', 'order'], ['rv', '허파순환이 시작되는 방', 'order'],
    ['ao', '좌심실 바로 다음에 지나는 혈관', 'order'], ['pa', '우심실 바로 다음에 지나는 혈관', 'order'], ['vc', '온몸의 모세혈관 바로 다음에 지나는 혈관', 'order']
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  /* 주문 글을 두세 줄로 */
  wrapText(s, x, y, mw, px) { cx.font = '900 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const words = s.split(' '), L = ['']; words.forEach((w) => { const t = (L[L.length - 1] + ' ' + w).trim(); if (cx.measureText(t).width > mw && L[L.length - 1]) L.push(w); else L[L.length - 1] = t; }); L.forEach((t, i) => this.fit(t, x, y + i * px * 1.4, mw, px, '#fff', 900)); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const M = window.AN5; if (M) { M.rbc(cx, 110, 120, 60, .4, .8); M.rbc(cx, 990, 130, 52, -.5, .7); M.rbc(cx, 130, 500, 40, 1, .9); M.rbc(cx, 980, 500, 64, -.3, .55); }
    this.box({ x: 210, y: 170, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('적혈구 특급 배송', 550, 278, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 358, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RBCGO._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; RG_STAT.order = RG_STAT.job = RG_STAT.oxy = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.last = null;
    this.p = window.AN6.BY.lv.s0 + 40; this.next(); msg(this.prac ? '연습이에요(기록 없음). 꾹 눌렀다 떼요.' : '꾹 누르면 가고, 떼면 도착이에요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t = now / 1000;
      if (this.hold) { const s = window.AN6.segAt(this.p); const v = (s.s1 - s.s0) / s.dur, d = v * dt; this.p = window.AN6.wrap(this.p + d); this.moved += d; }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { const again = !this.res.ok && this.tries < 2; if (again) this.res = null; else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } msg(again ? '한 번 더! 지금 자리에서 다시 눌러요.' : ''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 배송 ' + this.hit + '건'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RBCGO._pracDone) return; RBCGO._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.tries = 0; this.hold = false; this.moved = 0;
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    const here = window.AN6.segAt(this.p).k; let i = this.bag.length - 1; while (i > 0 && this.bag[i][0] === here) i--;
    this.Q = this.bag.splice(i, 1)[0];
  },
  down() { if (this.done || !this.Q || this.res) return; this.hold = true; this.moved = 0; },
  up() {
    if (!this.hold) return; this.hold = false; if (this.done || this.moved < 8) return;
    const D = window.AN6, got = D.segAt(this.p), want = D.BY[this.Q[0]], ok = got.k === want.k; this.tries++;
    const add = ok ? (this.tries === 1 ? 3 : 1) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else RG_STAT[this.Q[2]]++; }
    this.res = { ok, got, want }; this.pause = ok ? 2 : this.tries < 2 ? 1.6 : 3;
    msg(ok ? '배송 완료! +' + add + '점 · ' + want.n : this.tries < 2 ? '여기는 ' + got.n + '이에요. 다시 생각해요.' : '정답은 ' + want.n + '이에요. 노란 곳을 봐요.', ok ? 'ok' : 'no');
  },
  draw() {
    const D = window.AN6, k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '배송 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !D) { cx.restore(); return; }
    cx.save(); cx.translate(20, 58); cx.scale(.735, .735); D.diagram(cx, { t: this.t || 0 });
    const show = r && (r.ok || this.tries >= 2);
    if (show) { D.trail(cx, r.want.s0, r.want.s1, 18, .95); cx.save(); cx.globalAlpha = .9; const a = D.at((r.want.s0 + r.want.s1) / 2); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 7; cx.beginPath(); cx.arc(a[0], a[1], 36 + 4 * Math.sin((this.t || 0) * 5), 0, 6.2832); cx.stroke(); cx.restore(); }
    const q = D.at(this.p); window.AN5.rbc(cx, q[0], q[1], 23, 0, .85);
    cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(q[0], q[1], 28, 0, 6.2832); cx.stroke();
    if (r) { window.AN4.name(cx, r.got.n, r.got.at[0], r.got.at[1], 34, '#fff', r.ok ? '#7cf29a' : '#ff9d8f'); if (show && !r.ok) window.AN4.name(cx, r.want.n, r.want.at[0], r.want.at[1], 34, '#ffd60a', '#ffd60a'); }
    cx.restore();
    this.box({ x: 600, y: 66, w: 480, h: 280 }, '#22344c', '#ffd60a');
    this.fit('📦 이곳에 배달해요', 840, 118, 440, 30, '#ffd60a', 900);
    this.wrapText(Q[1], 840, 184, 430, 40);
    this.box({ x: 600, y: 368, w: 480, h: 130 }, this.hold ? '#0a66c2' : '#1c2d45', this.hold ? '#fff' : '#9fb6d6');
    this.fit(this.hold ? '가는 중… 떼면 멈춰요' : '화면을 꾹 누르면 출발', 840, 446, 450, 34, '#fff', 900);
    if (r) this.fit(r.ok ? '✓ 배송 완료' : this.tries < 2 ? '✗ 여기가 아니에요' : '노란 동그라미가 정답', 840, 552, 440, 34, r.ok ? '#7cf29a' : '#ffb4a8', 900);
    this.fit('그림은 모형이에요', 840, 604, 440, 22, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rbcgo = function () {
  const S = RG_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '두 갈래 길의 차례를 정확하게 따라갔어요.' };
  return { order: { weak: '길의 차례', hint: '심실에서 나가 동맥·모세혈관·정맥을 지나 심방으로 와요.' }, job: { weak: '하는 일', hint: '주고받는 일은 모세혈관에서 일어나요.' }, oxy: { weak: '산소의 양', hint: '폐를 지난 직후부터 온몸에 닿기 전까지 산소가 많아요.' } }[top];
};
