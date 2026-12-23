/* ---------- 물질의 구성 5차시 · 빈칸 주소 확신 걸기 (확신 1·2·3을 걸고 빈 표의 칸을 누름. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   단서: 원자 번호 / ○주기 ○족 / 어떤 원소와 같은 족. 핵심 관계: 원자 번호 차례로 놓기, 가로줄 = 주기, 세로줄 = 족. 60초, 연습 2문제. 표는 el5-core.js(EL5) */
const PT_STAT = { n: 0, a: 0, g: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="ptable"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="ptable"] .ghud,.gm[data-game="ptable"] .ghud *{font-size:30px!important}.gm[data-game="ptable"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="ptable"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="ptable"] .gnote{font-size:24px}.gm[data-game="ptable"] .gside .small{font-size:23px}' +
    '.gm[data-game="ptable"] .gb{min-height:68px;font-size:26px}.gm[data-game="ptable"].playing .ghow{display:none}' +
    '#sc-game[data-game="ptable"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="ptable"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PTABLE = { gate: true, id: 'ptable', title: '빈칸 주소 확신 걸기', link: '5차시 원소를 배치한 표',
  how: '① 단서를 읽어요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 빈 표에서 그 원소의 칸을 눌러요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 3~12번째 세로줄의 빈 곳을 세지 않아서 틀렸어요. 다음에는 2·3주기는 2족 다음이 13족인 것을 먼저 볼래요.',
  POOL: [
    { k: 'n', z: 4 }, { k: 'n', z: 7 }, { k: 'n', z: 9 }, { k: 'n', z: 12 }, { k: 'n', z: 14 }, { k: 'n', z: 16 }, { k: 'n', z: 18 }, { k: 'n', z: 20 },
    { k: 'a', z: 2 }, { k: 'a', z: 6 }, { k: 'a', z: 8 }, { k: 'a', z: 11 }, { k: 'a', z: 15 }, { k: 'a', z: 17 }, { k: 'a', z: 26 }, { k: 'a', z: 35 },
    { k: 'g', z: 11, f: 3 }, { k: 'g', z: 19, f: 3 }, { k: 'g', z: 17, f: 9 }, { k: 'g', z: 18, f: 10 }, { k: 'g', z: 12, f: 4 }, { k: 'g', z: 16, f: 8 }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  tb() { return { x: 64, y: 190, cw: 56.5, ch: 76, max: 36 }; },
  bet(i) { return { x: 330 + i * 190, y: 508, w: 170, h: 66 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 150, y: 190, w: 800, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('빈칸 주소 확신 걸기', 550, 298, 740, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PTABLE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in PT_STAT) PT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 칸을 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PTABLE._pracDone) return; PTABLE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 1 : 11]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  clue() {
    const P = window.EL5, Q = this.Q, q = P.pos(Q.z);
    return Q.k === 'n' ? '원자 번호 ' + Q.z + '번 원소의 칸은?' : Q.k === 'a' ? q.p + '주기 ' + q.g + '족 원소의 칸은?' : '원자 번호 ' + Q.f + '번과 같은 족, ' + q.p + '주기 원소의 칸은?';
  },
  answer(z) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const P = window.EL5, Q = this.Q, ok = z === Q.z, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else PT_STAT[Q.k]++; }
    this.res = { ok, z }; this.pause = ok ? 2.2 : 4;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.z + '번 ' + P.KO[Q.z - 1] + ' · ' + P.addr(Q.z), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), P = window.EL5, hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    const z = P.hitCell(p.x, p.y, this.tb(), 36); if (z) this.answer(z);
  },
  draw() {
    const k = this.k(), P = window.EL5; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res, tb = this.tb(); if (!Q || !P) { cx.restore(); return; }
    this.box({ x: 120, y: 62, w: 860, h: 76 }, '#22344c', '#ffd60a'); this.fit(this.clue(), 550, 113, 830, 40, '#ffd60a', 900);
    P.table(cx, { x: tb.x, y: tb.y, cw: tb.cw, ch: tb.ch, max: 36, sym: false, col: (z) => r && z === Q.z ? ['#1f7a44', '#7cf29a', '#fff'] : r && z === r.z && !r.ok ? ['#8a2f2a', '#ffb4a8', '#fff'] : ['#1c2d45', 'rgba(255,255,255,.55)', '#fff'] });
    for (let g = 1; g <= 18; g++) this.fit(String(g), tb.x + (g - .5) * tb.cw, 176, tb.cw - 4, 24, 'rgba(255,255,255,.8)', 800);
    for (let p = 1; p <= 4; p++) this.fit(p + '주기', 32, tb.y + (p - .5) * tb.ch + 8, 60, 23, 'rgba(255,255,255,.8)', 800);
    this.fit('족 →', 32, 176, 60, 23, '#9fd3ff', 800);
    if (r) { const c = P.cellXY(Q.z, tb); this.fit(P.SYM[Q.z - 1], c.x + tb.cw / 2, c.y + tb.ch / 2 + 10, tb.cw - 8, 30, '#fff', 900); }
    this.fit('확신 걸기', 200, 552, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '✓ 초록 칸이 정답') : this.stake ? '이제 칸을 눌러요' : '먼저 확신을 걸어요', 990, 552, 200, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit('1·2·3주기의 빈 곳에는 원소가 없어요', 550, 606, 700, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.ptable = function () {
  const S = PT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '원소의 자리를 정확하게 찾았어요.' };
  return { n: { weak: '원자 번호로 자리 세기', hint: '1번부터 차례로 세고, 2·3주기는 2족 다음이 13족이에요.' }, a: { weak: '주기와 족 읽기', hint: '주기는 가로줄, 족은 세로줄이에요.' }, g: { weak: '같은 족 찾기', hint: '먼저 주어진 원소의 세로줄을 찾고, 그 줄에서 주기를 따라 가요.' } }[top];
};
