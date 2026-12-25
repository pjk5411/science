/* ---------- 운동과 에너지 3차시 · 낙하 장소 수사대 (사건 추리) ----------
   떨어뜨린 곳(지구의 진공 관 · 지구의 공기 중 · 달)을 단서 4장으로 알아냄 — 2차시 확신 걸기와 다른 방식.
   점수: 단서만으로 한 곳이 남을 때 맞히면 5 − 연 단서 수(최소 1), 단서가 모자란데 맞히면 1점, 틀리면 −1 (0점 아래로 안 내려감).
   60초, 처음 두 사건은 연습(기록 없음).
   핵심 관계: 진공에서는 물체와 관계없이 1초마다 속력이 같은 만큼 커짐(지구 9.8, 달 약 1.6), 공기 중에서는 일정하지 않음.
   과학 약속: 공기 중 값은 공기 저항을 받는 물체의 예시 값. 달에는 공기가 없어 깃털과 쇠구슬이 함께 닿음. */
const FL_STAT = { n: 0, early: 0, wm: 0, wa: 0, we: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="fall"] .ghud,.gm[data-game="fall"] .ghud *{font-size:28px!important}.gm[data-game="fall"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="fall"] .gside{font-size:28px;gap:16px}.gm[data-game="fall"] .gnote{font-size:24px}.gm[data-game="fall"] .gb{min-height:68px;font-size:26px}.gm[data-game="fall"].playing .ghow{display:none}' +
    '#sc-game[data-game="fall"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="fall"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FALL = { gate: true, id: 'fall', title: '낙하 장소 수사대', link: '3차시 자유 낙하 하는 물체의 운동',
  how: '어떤 물체를 지구의 진공 관, 지구의 공기 중, 달 가운데 한 곳에서 떨어뜨렸어요. 단서 카드를 열어 어디인지 골라요. 적게 열고 맞힐수록 점수가 높고, 단서만으로 알 수 없을 때 맞히면 1점, 틀리면 1점이 깎여요. 처음 두 사건은 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 1초 때 1.6 m/s만 보고 달이라고 했는데 틀렸어요. 다음에는 2초 때 속력도 열어 속력 변화량을 비교할래요.',
  OBJ: [{ n: '커피 거름종이', m: '1 g', air: [1.6, 1.6] }, { n: '배드민턴 셔틀콕', m: '5 g', air: [6.0, 6.7] }, { n: '탁구공', m: '2.7 g', air: [7.2, 8.8] }],
  PL: ['지구의 진공 관', '지구의 공기 중', '달'],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 24 + (i % 2) * 336, y: 130 + Math.floor(i / 2) * 154, w: 324, h: 142, i })); },
  btns() { return this.PL.map((t, i) => ({ x: 724, y: 136 + i * 104, w: 352, h: 90, v: i, t })); },
  combos() { const a = []; this.OBJ.forEach((o, oi) => { [0, 1, 2].forEach((p) => { const v = p === 0 ? [9.8, 19.6] : p === 2 ? [1.6, 3.2] : o.air; a.push({ p, oi, ev: [o.n + ' ' + o.m, v[0].toFixed(1) + ' m/s', v[1].toFixed(1) + ' m/s', p === 1 ? '깃털이 늦게 도달' : '동시에 도달'] }); }); }); return a; },
  left_() { const q = this.q, set = []; this.combos().forEach((c) => { if (q.open.every((i) => c.ev[i] === q.ev[i]) && set.indexOf(c.p) < 0) set.push(c.p); }); return set; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('낙하 장소 수사대', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !FALL._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(FL_STAT).forEach((k) => { FL_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.q = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 열고 장소를 골라요.' : '단서를 적게 열고 맞혀 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FALL._pracDone) return; FALL._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null;
    if (!this.bag.length) this.bag = this.combos().sort(() => Math.random() - .5);
    const c = this.bag.pop(); this.q = { p: c.p, oi: c.oi, ev: c.ev, open: [] };
  },
  answer(v) {
    const q = this.q, good = v === q.p, set = this.left_(), sure = set.length === 1, n = q.open.length;
    const gain = good ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    this.res = { good, gain, v, sure };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; else FL_STAT[['we', 'wa', 'wm'][q.p]]++; FL_STAT.n++; if (!sure) FL_STAT.early++; }
    msg((good ? (sure ? '정답!' : '맞았지만 단서가 모자랐어요.') : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good && sure ? 3 : 4.2;
  },
  why() {
    const q = this.q, o = this.OBJ[q.oi];
    if (q.p === 0) return '속력이 1초에 9.8 m/s씩 증가하고 깃털도 동시에 도달하니 지구의 진공 관이에요.';
    if (q.p === 2) return '속력이 1초에 약 1.6 m/s씩 증가하고 깃털도 동시에 도달해요. 중력이 작은 달이에요.';
    return o.n + '은(는) 속력이 일정하게 증가하지 않고 깃털이 늦게 도달해요. 공기 저항이 있는 곳이에요.';
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b) && this.q.open.indexOf(b.i) < 0) { this.q.open.push(b.i); msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q) { cx.restore(); return; }
    this.fit('① 단서 열기 (적게 열수록 높은 점수)', 26, 106, 640, 28, '#c7c7cc', 'left');
    const NAME = ['떨어뜨린 것', '1초 때의 속력', '2초 때의 속력', '함께 놓은 깃털과 쇠구슬'];
    this.cards().forEach((b) => { const on = q.open.indexOf(b.i) >= 0, show = on || !!R;
      this.rbox(b.x, b.y, b.w, b.h, on ? '#17324f' : R ? '#141d2b' : '#2c2c2e', on ? '#ffd60a' : '#55555a', on ? 3 : 2);
      this.fit(NAME[b.i], b.x + b.w / 2, b.y + 45, b.w - 20, 30, '#cfe0ff');
      if (show) this.fit(q.ev[b.i], b.x + b.w / 2, b.y + 108, b.w - 20, 44, on ? '#fff' : '#8e8e93');
      else this.fit('눌러서 열기', b.x + b.w / 2, b.y + 106, b.w - 20, 32, '#64aaff'); });
    this.fit('② 떨어뜨린 곳', 724, 106, 352, 28, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.p, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : R ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 57, b.w - 24, 34, '#fff'); });
    this.rbox(24, 452, 1052, 150, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) { this.fit('어디에서 떨어뜨렸을까?', 550, 515, 1000, 44, '#fff'); const n = q.open.length; this.fit('지금 맞히면: 단서가 충분할 때 ' + Math.max(1, 5 - n) + '점', 550, 572, 1000, 30, '#ffd60a'); }
    else { this.fit((R.good ? '○ 맞았어요' : '✕ 정답은 ' + this.PL[q.p]) + (this.prac ? '' : ' · ' + (R.gain > 0 ? '+' : '') + R.gain + '점') + (R.sure ? '' : ' · 연 단서만으로는 한 곳을 정할 수 없었어요'), 550, 500, 1010, 30, R.good ? '#7cf29a' : '#ffb4a8'); this.fit(this.why(), 550, 560, 1010, 32, '#fff'); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fall = function () {
  const S = FL_STAT;
  if (S.early > S.n / 2) return { weak: '근거 모으기', hint: '맞히기 전에, 남은 곳이 하나뿐인지 확인해 봐요.' };
  if (!S.wm && !S.wa && !S.we) return { hint: '1초 동안의 속력 변화와 깃털 단서를 잘 읽었어요.' };
  if (S.wa >= S.wm && S.wa >= S.we) return { weak: '공기 중의 낙하', hint: '공기 중에서는 속력이 일정하게 증가하지 않고, 깃털이 늦게 도달해요.' };
  return { weak: '지구와 달의 속력 변화', hint: '진공에서 1초마다 지구는 9.8 m/s, 달은 약 1.6 m/s씩 증가해요.' };
};
