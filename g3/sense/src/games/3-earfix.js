/* ---------- 자극과 반응 3차시 · 로봇 귀 수리 센터 (사건 추리: 검사를 적게 하고 고장 난 곳을 찾을수록 높은 점수) ----------
   핵심 관계: 진동과 자극은 바깥귀길 → 고막 → 귓속뼈 → 달팽이관의 청각세포 → 청각신경 → 뇌 순서로 전달된다.
   회전은 반고리관, 기울어짐은 안뜰, 둘의 자극은 평형감각 신경을 통해 뇌로 간다.
   고장은 한 곳. 검사 1번에 4점, 2번 3점, 3번 2점, 4번 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2건.
   검사 결과는 누른 뒤에만 보인다. 귀 그림은 se3-core.js(SE3.ear) */
const EF_STAT = { path: 0, bal: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="earfix"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="earfix"] .ghud,.gm[data-game="earfix"] .ghud *{font-size:30px!important}.gm[data-game="earfix"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="earfix"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="earfix"] .gnote{font-size:24px}.gm[data-game="earfix"] .gside .small{font-size:23px}' +
    '.gm[data-game="earfix"] .gb{min-height:68px;font-size:26px}.gm[data-game="earfix"].playing .ghow{display:none}' +
    '#sc-game[data-game="earfix"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="earfix"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const EARFIX = { gate: true, id: 'earfix', title: '로봇 귀 수리 센터', link: '3차시 귀가 하는 일',
  how: '① 소리나 자극이 어디까지 전달되는지 필요한 검사만 해요. ② 고장 난 곳 하나를 골라요. 적게 검사할수록 높은 점수, 틀리면 −1점.',
  note: '게임용으로 만든 로봇의 귀 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 길의 가운데인 귓속뼈부터 검사할래요.',
  /* 검사(어디서 무엇을 보나)와 후보. res(고장 번호) = 검사 결과 true/false */
  PATH: { title: '소리를 들려줘도 로봇이 못 들어요', tests: [['고막 앞', '진동이 왔나?', '왔어요', '안 왔어요'], ['고막', '떨리나?', '떨려요', '안 떨려요'], ['귓속뼈', '떨리나?', '떨려요', '안 떨려요'], ['청각세포', '자극을 만드나?', '만들어요', '안 만들어요']],
    cands: ['바깥귀길', '고막', '귓속뼈', '청각세포', '청각신경'], res: (x, k) => x > k },
  BT: [['의자 돌리기', '뇌가 아나?', '알아요', '몰라요'], ['몸 기울이기', '뇌가 아나?', '알아요', '몰라요'], ['종 울리기', '뇌가 듣나?', '들어요', '못 들어요']],
  BC: ['반고리관', '안뜰', '평형감각 신경', '청각신경'],
  /* 평형감각 사건의 검사 결과: 후보 x, 검사 k */
  bres(x, k) { return k === 0 ? (x === 1 || x === 3) : k === 1 ? (x === 0 || x === 3) : x !== 3; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  n() { return this.bal ? 3 : 4; },
  nc() { return this.bal ? 4 : 5; },
  test(i) { const n = this.n(), w = (600 - (n - 1) * 10) / n; return n === 3 ? { x: 470 + i * (w + 10), y: 148, w: w, h: 118 } : { x: 470 + (i % 2) * 305, y: 142 + Math.floor(i / 2) * 134, w: 295, h: 124 }; },
  cand(i) { const n = this.nc(), w = (1040 - (n - 1) * 12) / n; return { x: 30 + i * (w + 12), y: 486, w: w, h: 112 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.SE3) window.SE3.ear(cx, 30, 90, .72, {});
    this.box({ x: 430, y: 180, w: 630, h: 250 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('로봇 귀 수리 센터', 745, 292, 590, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 745, 374, 590, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !EARFIX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; EF_STAT.path = 0; EF_STAT.bal = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 검사 단추를 눌러요.' : '검사하고 고장 난 곳을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '고친 귀 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (EARFIX._pracDone) return; EARFIX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    this.bal = this.round % 3 === 2;
    let x; do { x = Math.floor(Math.random() * this.nc()); } while (x === this.lastX && !this.bal);
    this.X = x; this.lastX = x;
  },
  result(c, k) { return this.bal ? this.bres(c, k) : this.PATH.res(c, k); },
  /* 지금까지의 검사 결과와 맞는 후보 */
  fits() { const a = []; for (let c = 0; c < this.nc(); c++) if (this.open.every((k) => this.result(c, k) === this.result(this.X, k))) a.push(c); return a; },
  answer(i) {
    const n = this.open.length;
    if (!n) { msg('먼저 검사를 하나 이상 해요.', 'no'); return; }
    const ok = i === this.X, f = this.fits(), sure = f.length === 1;
    const add = ok ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else EF_STAT[this.bal ? 'bal' : 'path']++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const name = (this.bal ? this.BC : this.PATH.cands)[this.X];
    msg(ok ? (sure ? '수리 성공! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : '고장 난 곳은 ' + name + '이었어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < this.n(); i++) if (hit(this.test(i))) { if (this.open.indexOf(i) < 0) this.open.push(i); msg(this.prac ? '연습 · 결과를 읽고 고장 난 곳을 골라요.' : '', ''); return; }
    for (let i = 0; i < this.nc(); i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '수리 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.SE3; if (this.X == null || !S) { cx.restore(); return; }
    const title = this.bal ? '로봇의 귀 어딘가가 고장 났어요. 어디일까요?' : this.PATH.title;
    this.box({ x: 30, y: 62, w: 1040, h: 66 }, '#22344c', '#ffd60a'); this.fit(title, 550, 108, 1010, 36, '#ffd60a', 900);
    /* 귀 모형: 답한 뒤에 고장 난 곳을 밝게 */
    const hi = {};
    if (this.res) { const key = (this.bal ? ['semi', 'vest', 'bnerve', 'anerve'] : ['canal', 'drum', 'bones', 'cochlea', 'anerve'])[this.X]; hi[key] = 1; }
    S.ear(cx, 34, 148, .44, { hi: hi });
    if (this.res) this.fit('✗ 여기가 고장', 250, 466, 420, 30, '#ffd60a', 900);
    else this.fit(this.bal ? '평형감각 검사' : '소리 → 바깥귀길부터 차례로 전달', 250, 466, 430, 26, '#cfe0ff', 700);
    for (let i = 0; i < this.n(); i++) {
      const t = (this.bal ? this.BT : this.PATH.tests)[i], b = this.test(i), on = this.open.indexOf(i) >= 0, r = on && this.result(this.X, i);
      this.box(b, on ? (r ? '#174a2c' : '#5a2320') : '#0a66c2', on ? (r ? '#7cf29a' : '#ff9d8f') : '#fff');
      this.fit(t[0], b.x + b.w / 2, b.y + 40, b.w - 16, 30, '#fff', 900);
      this.fit(t[1], b.x + b.w / 2, b.y + 74, b.w - 16, 24, 'rgba(255,255,255,.8)', 700);
      this.fit(on ? (r ? '○ ' + t[2] : '✗ ' + t[3]) : '눌러 검사', b.x + b.w / 2, b.y + 108, b.w - 16, on ? 28 : 22, on ? '#fff' : '#cfe0ff', 900);
    }
    if (!this.bal) this.fit('뇌: 아무 자극도 안 왔어요', 770, 442, 590, 28, '#ff9d8f', 800);
    else this.fit('고장 난 곳은 한 곳이에요', 770, 330, 590, 28, '#cfe0ff', 800);
    for (let i = 0; i < this.nc(); i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok, name = (this.bal ? this.BC : this.PATH.cands)[i];
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + name, b.x + b.w / 2, b.y + 68, b.w - 14, 32, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.earfix = function () {
  const S = EF_STAT;
  if (!S.path && !S.bal) return { hint: '검사 결과를 순서대로 잘 읽었어요.' };
  return S.path >= S.bal ? { weak: '소리가 전달되는 순서', hint: '바깥귀길 → 고막 → 귓속뼈 → 청각세포 → 청각신경 순서를 떠올려요.' } : { weak: '평형감각', hint: '회전은 반고리관, 기울어짐은 안뜰이에요.' };
};
