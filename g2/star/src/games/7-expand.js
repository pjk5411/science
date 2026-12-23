/* ---------- 별과 우주 7차시 · 은하 거리 예보관 (확신 1·2·3을 걸고 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 팽창하면 모든 먼 은하 사이가 멀어지고 멀던 것일수록 많이, 특별한 중심 없음, 모형에서 우주는 표면. 60초, 연습 2문제.
   그림은 sr1-core.js(SR1) · sr7-core.js(SR7). 그림에는 답 단서를 그리지 않음 */
const EX_STAT = { model: 0, dist: 0, center: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="expand"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="expand"] .ghud,.gm[data-game="expand"] .ghud *{font-size:30px!important}.gm[data-game="expand"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="expand"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="expand"] .gnote{font-size:24px}.gm[data-game="expand"] .gside .small{font-size:23px}' +
    '.gm[data-game="expand"] .gb{min-height:68px;font-size:26px}.gm[data-game="expand"].playing .ghow{display:none}' +
    '#sc-game[data-game="expand"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="expand"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const EXPAND = { gate: true, id: 'expand', title: '은하 거리 예보관', link: '7차시 팽창하는 우주',
  how: '① 상황을 읽어요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 문제는 연습이에요.',
  note: '풍선과 은하는 크게 줄인 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 다른 딱지에서 보면 가까워진다고 골랐어요. 다음에는 어느 딱지를 기준으로 재도 거리가 늘어난 기록을 떠올릴래요.',
  /* p: 'b' 풍선 그림, 'g' 은하 그림. k: 약한 유형 */
  POOL: [
    { p: 'b', q: ['풍선을 더 크게 불면', '딱지 A와 B 사이의 거리는?'], o: ['멀어진다', '그대로다', '가까워진다'], a: 0, why: '표면이 늘어나 딱지 사이가 멀어져요.', k: 'dist' },
    { p: 'b', q: ['A–B는 2 cm, A–C는 6 cm.', 'A–B가 4 cm가 되게 불면, 더 많이 늘어난 것은?'], o: ['A–B', 'A–C', '똑같다'], a: 1, why: '모두 2배: A–B +2 cm, A–C +6 cm예요.', k: 'dist' },
    { p: 'b', q: ['풍선을 부는 동안', 'B 딱지에서 본 A 딱지는?'], o: ['다가온다', '그대로다', '멀어진다'], a: 2, why: '어느 딱지에서 보아도 멀어져요.', k: 'center' },
    { p: 'b', q: ['풍선 모형에서', '우주에 해당하는 것은?'], o: ['속 공기', '풍선의 표면', '풍선 바깥'], a: 1, why: '우주는 풍선의 표면이에요.', k: 'model' },
    { p: 'b', q: ['이 모형에서 풍선을 불 때', '은하인 붙임딱지의 크기는?'], o: ['커진다', '작아진다', '그대로다'], a: 2, why: '은하 자체는 커지지 않아요.', k: 'model' },
    { p: 'g', q: ['팽창해 온 우주의 옛날,', '먼 은하 사이의 거리는 지금보다?'], o: ['가까웠다', '멀었다', '같았다'], a: 0, why: '시간을 거꾸로 돌리면 가까워져요.', k: 'dist' },
    { p: 'g', q: ['같은 시간 동안 거리가', '대체로 더 많이 늘어나는 은하는?'], o: ['가까운 은하', '먼 은하', '모두 같다'], a: 1, why: '먼 은하일수록 더 빨리 멀어져요.', k: 'dist' },
    { p: 'g', q: ['팽창하는 우주의', '특별한 중심은?'], o: ['우리은하', '태양', '없다'], a: 2, why: '어디서 보아도 비슷해요. 중심이 없어요.', k: 'center' },
    { p: 'g', q: ['아주 먼 은하에서 관측하면', '우리은하는 어떻게 보일까?'], o: ['멀어진다', '다가온다', '제자리다'], a: 0, why: '그곳에서 보아도 서로 멀어져요.', k: 'center' },
    { p: 'g', q: ['중력으로 묶여 있는', '우리은하와 안드로메다은하 사이는?'], o: ['멀어지고 있다', '가까워지고 있다', '늘 그대로다'], a: 1, why: '가까이 묶인 은하는 예외예요. 다가오고 있어요.', k: 'model' },
    { p: 'g', q: ['우주가 팽창할 때', '지구와 태양 사이의 거리는?'], o: ['팽창 때문에 빠르게 는다', '팽창 때문에 준다', '팽창으로 늘지 않는다'], a: 2, why: '중력으로 묶인 태양계는 팽창으로 커지지 않아요.', k: 'model' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 40 + i * 346, y: 398, w: 328, h: 96 }; },
  bet(i) { return { x: 315 + i * 188, y: 514, w: 170, h: 66 }; },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 47, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const Q = window.SR7; if (Q) { Q.galaxy(cx, 130, 130, 80, 0); Q.galaxy(cx, 970, 480, 70, 1); Q.galaxy(cx, 950, 110, 40, 3); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('은하 거리 예보관', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !EXPAND._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in EX_STAT) EX_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (EXPAND._pracDone) return; EXPAND._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 3]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const ok = i === this.Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else EX_STAT[this.Q.k]++; }
    this.res = { ok, i }; this.pause = ok ? 2 : 3.2;
    msg(ok ? '맞았어요! +' + this.stake + '점' : '아쉬워요. ' + (this.stake > 1 ? '−' + (this.stake - 1) + '점' : '점수는 그대로'), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), inside = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) { if (inside(this.bet(i))) { this.stake = i + 1; msg(''); return; } if (inside(this.opt(i))) { this.answer(i); return; } }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const S = window.SR7; if (!this.Q || !S) { cx.restore(); return; }
    const r = this.res, q = this.Q;
    if (q.p === 'b') S.balloon(cx, 550, 160, 92, 17, -1); else { S.galaxy(cx, 340, 150, 74, 0); S.galaxy(cx, 540, 185, 56, 2); S.galaxy(cx, 760, 130, 84, 1); }
    this.box({ x: 60, y: 272, w: 980, h: 112 }, 'rgba(10,18,32,.96)', '#ffd60a');
    this.fit(q.q[0], 550, 318, 950, 36, '#fff', 900); this.fit(q.q[1], 550, 365, 950, 36, '#fff', 900);
    for (let i = 0; i < 3; i++) {
      const b = this.opt(i); let fill = '#1f3149', line = '#8ea6c4';
      if (r && i === q.a) { fill = '#1f7a3a'; line = '#7cf29a'; } else if (r && i === r.i) { fill = '#8a2b2b'; line = '#ffb4a8'; }
      this.box(b, fill, line); this.fit((r && i === q.a ? '○ ' : r && i === r.i ? '✕ ' : '') + q.o[i], b.x + b.w / 2, b.y + 60, b.w - 20, 36, '#fff', 900);
    }
    if (r) { this.box({ x: 60, y: 508, w: 980, h: 80 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8'); this.fit(q.why, 550, 560, 950, 34, '#fff', 800); }
    else { this.fit('확신', 250, 558, 100, 32, '#cfe0ff', 900); for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#c2410c' : '#1a2940', on ? '#ffd60a' : '#8ea6c4'); this.fit((on ? '✓ ' : '') + (i + 1), b.x + b.w / 2, b.y + 46, b.w - 20, 36, '#fff', 900); } }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.expand = function () {
  const S = EX_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '모형과 실제 우주를 잘 연결했어요.' };
  return { model: { weak: '모형이 뜻하는 것과 예외', hint: '우주는 풍선의 표면, 은하는 커지지 않아요.' }, dist: { weak: '거리 변화 비교', hint: '멀던 사이일수록 더 많이 늘어나요.' }, center: { weak: '팽창의 중심', hint: '어느 은하에서 보아도 먼 은하들은 멀어져요.' } }[top];
};
