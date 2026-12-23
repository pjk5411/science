/* ---------- 물질의 구성 8차시 · 이온 택배 배달 (손맛 조준: 전극을 정하고 전원 단추를 꾹 눌러 이온을 옮기고, 손을 떼어 배달 칸에 세움) ----------
   핵심 관계: 양이온은 (−)극 쪽, 음이온은 (+)극 쪽. 전하가 없는 설탕 분자는 [안 움직여요].
   칸 가운데 3점 · 칸 안 2점. 빗나가면 한 번 더(많아야 2점). 60초, 처음 두 건은 연습. 알갱이 모형은 el8-core.js(EL8.ion). 빠르기·거리는 과장. */
const PORT_STAT = { pos: 0, neg: 0, zero: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="port"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="port"] .ghud,.gm[data-game="port"] .ghud *{font-size:30px!important}.gm[data-game="port"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="port"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="port"] .gnote{font-size:24px}.gm[data-game="port"] .gside .small{font-size:23px}' +
    '.gm[data-game="port"] .gb{min-height:68px;font-size:26px}.gm[data-game="port"].playing .ghow{display:none}' +
    '#sc-game[data-game="port"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="port"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PORTG = { gate: true, id: 'port', title: '이온 택배 배달', link: '8차시 이온의 이동',
  how: '① 알갱이의 전하를 봐요. ② 어느 쪽을 (+)극으로 할지 골라요. ③ [전원]을 꾹 누르면 움직이고, 손을 떼면 멈춰요. 배달 칸에 세워요. 움직이지 않는 알갱이는 [안 움직여요]를 눌러요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 배달 칸 가운데에 세울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) (−)전하를 띤 염화 이온인데 가는 쪽을 (−)극으로 골랐어요. 음이온은 (+)극 쪽이니 배달 칸 쪽을 (+)로 정할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 3; cx.stroke(); },
  polB(i) { return { x: 20 + i * 242, y: 430, w: 228, h: 108 }; },
  powerB() { return { x: 510, y: 430, w: 330, h: 108 }; },
  zeroB() { return { x: 854, y: 430, w: 226, h: 108 }; },
  nextBtns() { return [{ x: 510, y: 430, w: 330, h: 108 }, { x: 854, y: 430, w: 226, h: 108 }]; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, '#08101a', '#ffd60a'); this.fit('이온 택배 배달', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PORTG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in PORT_STAT) PORT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.bag = []; this.key = ''; this.next(); msg(this.prac ? '연습이에요(기록 없음). 전극을 먼저 골라요.' : '전극을 고르고 꾹 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.clock += dt;
      if (this.hold) { this.t += dt; const q = window.EL8.ION[this.key].q; if (q) { const toPlus = q < 0, dir = (toPlus ? 1 : -1) * (this.plus === 1 ? 1 : -1); this.x = Math.max(110, Math.min(990, this.x + dir * Math.min(250, 70 + this.t * 130) * dt)); } }
      if (this.res && this.res.wait > 0) { this.res.wait -= dt; if (this.res.wait <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac && !this.res) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '배달 성공 ' + this.hit + '건'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PORTG._pracDone) return; PORTG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.x = 550; this.plus = -1; this.tries = 0; this.clock = 0;
    if (!this.bag.length) { const a = ['Na', 'Cl', 'Cu', 'MnO4', 'K', 'NO3', 'SO4', 'Ca']; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } a.splice(1 + Math.floor(Math.random() * 3), 0, 'Sugar'); this.bag = a; }
    let k = this.bag.shift(); if (k === this.key) k = this.bag.shift(); if (this.prac) k = this.round === 1 ? 'Cu' : 'Cl'; this.key = k;
    this.side = Math.random() < .5 ? -1 : 1; this.tx = 550 + this.side * (210 + Math.floor(Math.random() * 130));
  },
  finishTry(pts) {
    this.tries++; const val = this.tries > 1 ? Math.min(2, pts) : pts, retry = !this.prac && this.tries < 2 && val === 0, q = window.EL8.ION[this.key].q;
    if (!this.prac) { this.score += val; if (val) this.hit++; if (!val) PORT_STAT[q > 0 ? 'pos' : q < 0 ? 'neg' : 'zero']++; }
    this.res = { pts: val, retry, wait: retry ? 0 : val ? 2 : 3.6 };
    const why = q > 0 ? '(+)전하를 띤 이온은 (−)극 쪽으로 가요.' : q < 0 ? '(−)전하를 띤 이온은 (+)극 쪽으로 가요.' : '설탕 분자는 전하가 없어 어느 극으로도 쏠리지 않아요.';
    msg((val === 3 ? '딱 가운데! +3점. ' : val ? '배달 성공 +' + val + '점. ' : '아쉬워요. ') + why, val ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.key) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) { if (this.res.retry) { const [a, b] = this.nextBtns(); if (hit(a)) { this.res = null; this.x = 550; this.plus = -1; msg('전극부터 다시 골라요.', ''); } else if (hit(b)) { this.next(); msg(''); } } return; }
    for (let i = 0; i < 2; i++) if (hit(this.polB(i))) { this.plus = i; msg(''); return; }
    if (hit(this.powerB())) { if (this.plus < 0) { msg('먼저 어느 쪽을 (+)극으로 할지 골라요.', 'no'); return; } this.hold = true; this.t = 0; return; }
    if (hit(this.zeroB())) this.finishTry(window.EL8.ION[this.key].q === 0 ? 3 : 0);
  },
  up() {
    if (!this.hold) return; this.hold = false;
    if (window.EL8.ION[this.key].q === 0) { msg('전원을 켜도 한쪽으로 가지 않네요.', ''); return; }
    if (Math.abs(this.x - 550) < 8) return;
    const d = Math.abs(this.x - this.tx); this.finishTry(d <= 28 ? 3 : d <= 72 ? 2 : 0);
  },
  draw() {
    const k = this.k(), M = window.EL8; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '배달 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.key || !M) { cx.restore(); return; }
    const d = M.ION[this.key];
    this.box({ x: 80, y: 60, w: 940, h: 76 }, '#22344c', '#ffd60a'); this.fit('주문 : ' + d.n + ' → ' + (this.side < 0 ? '왼쪽' : '오른쪽') + ' 배달 칸', 550, 111, 900, 40, '#ffd60a', 900);
    this.box({ x: 20, y: 156, w: 1060, h: 254 }, 'rgba(90,160,240,.14)', 'rgba(200,225,255,.6)');
    for (let i = 0; i < 14; i++) M.water(cx, 120 + (i * 191) % 860, 186 + (i * 67) % 200 + Math.sin(this.clock * 1.3 + i) * 6, 12);
    cx.fillStyle = 'rgba(255,214,10,.14)'; cx.fillRect(this.tx - 72, 166, 144, 234); cx.fillStyle = 'rgba(255,214,10,.3)'; cx.fillRect(this.tx - 28, 166, 56, 234);
    cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.setLineDash([10, 8]); cx.strokeRect(this.tx - 72, 166, 144, 234); cx.setLineDash([]);
    this.fit('배달 칸', this.tx, 196, 130, 28, '#ffd60a', 900);
    for (let i = 0; i < 2; i++) { const x = i ? 1038 : 38, on = this.plus >= 0, plus = this.plus === i; cx.fillStyle = '#aeb6c2'; cx.fillRect(x, 190, 24, 190); if (on) this.fit(plus ? '(+)' : '(−)', x + 12, 182, 70, 30, plus ? '#ff9d8f' : '#cfe0ff', 900); }
    const jit = d.q === 0 && this.hold ? Math.sin(this.clock * 7) * 6 : Math.sin(this.clock * 3) * 2;
    M.ion(cx, this.key, this.x + jit, 290 + Math.cos(this.clock * 2.3) * 3, 46);
    this.fit(this.hold ? '전원 켜짐' : '전원 꺼짐', 550, 396, 300, 24, this.hold ? '#ffd60a' : 'rgba(255,255,255,.6)', 800);
    if (!this.res) {
      for (let i = 0; i < 2; i++) { const b = this.polB(i); this.box(b, this.plus === i ? '#8a3b2e' : '#1d2a40', this.plus === i ? '#ffd60a' : '#8d97a5'); this.fit(i ? '오른쪽을' : '왼쪽을', b.x + b.w / 2, b.y + 46, b.w - 16, 32, '#fff', 900); this.fit('(+)극으로', b.x + b.w / 2, b.y + 88, b.w - 16, 32, '#ff9d8f', 900); }
      const pw = this.powerB(); this.box(pw, this.hold ? '#c2541b' : '#0a84ff'); this.fit('전원', pw.x + pw.w / 2, pw.y + 52, pw.w - 16, 40, '#fff', 900); this.fit('꾹 누르기', pw.x + pw.w / 2, pw.y + 90, pw.w - 16, 26, '#fff', 700);
      const z = this.zeroB(); this.box(z, '#2c2c2e'); this.fit('안 움직여요', z.x + z.w / 2, z.y + 66, z.w - 16, 32, '#fff', 900);
    } else if (this.res.retry) this.nextBtns().forEach((b, i) => { this.box(b, i ? '#2c2c2e' : '#0a84ff'); this.fit(i ? '다음 주문' : '한 번 더', b.x + b.w / 2, b.y + 66, b.w - 16, 34, '#fff', 900); });
    else { this.box(this.powerB(), this.res.pts ? '#1f7a44' : '#5a3030'); this.fit(this.res.pts ? '배달 완료 +' + this.res.pts : '배달 실패', 675, 496, 310, 36, '#fff', 900); }
    this.fit('칸 가운데 3점 · 칸 안 2점', 550, 578, 900, 28, 'rgba(255,255,255,.7)', 700);
    this.fit('움직이는 빠르기와 거리는 과장한 모형이에요', 550, 610, 900, 20, 'rgba(255,255,255,.45)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.port = function () {
  const S = PORT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '전하를 보고 전극을 잘 정했어요.' };
  return { pos: { weak: '양이온 보내기', hint: '(+)전하를 띤 이온은 (−)극 쪽으로 가요. 가야 할 쪽을 (−)극으로 정해요.' }, neg: { weak: '음이온 보내기', hint: '(−)전하를 띤 이온은 (+)극 쪽으로 가요. 가야 할 쪽을 (+)극으로 정해요.' }, zero: { weak: '전하가 없는 알갱이', hint: '전하가 없으면 어느 극으로도 쏠리지 않아요.' } }[top];
};
