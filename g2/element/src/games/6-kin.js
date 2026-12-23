/* ---------- 물질의 구성 6차시 · 원소 X의 가족 찾기 (사건 추리: 증거를 적게 열고 1족 / 18족 / 둘 다 아님 고르기) ----------
   증거 4장: 겉모습 · 물에 넣으면 · 다른 물질과 만나면 (값 1) · 주기율표 자리 (값 2). 근거가 충분하면 5 − 연 값, 모자란데 맞히면 1점, 틀리면 −1. 60초, 첫 사건은 연습.
   수소는 1족 칸이지만 성질이 달라 후보에서 뺌. 표는 el5-core.js(EL5) */
const KN_STAT = { a: 0, b: 0, c: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="kin"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="kin"] .ghud,.gm[data-game="kin"] .ghud *{font-size:30px!important}.gm[data-game="kin"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="kin"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="kin"] .gnote{font-size:24px}.gm[data-game="kin"] .gside .small{font-size:23px}' +
    '.gm[data-game="kin"] .gb{min-height:68px;font-size:26px}.gm[data-game="kin"].playing .ghow{display:none}' +
    '#sc-game[data-game="kin"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="kin"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const KN_A = ['은백색 광택의 무른 고체', '기체(수소)가 생겨요', '산소·물과 활발히 반응'], KN_B = ['색이 없는 기체', '새 기체가 생기지 않아요', '거의 반응하지 않아요'];
const KN_X = [
  ['리튬', 'a', 3].concat(KN_A), ['나트륨', 'a', 11].concat(KN_A), ['칼륨', 'a', 19].concat(KN_A), ['루비듐', 'a', 37].concat(KN_A),
  ['헬륨', 'b', 2].concat(KN_B), ['네온', 'b', 10].concat(KN_B), ['아르곤', 'b', 18].concat(KN_B), ['크립톤', 'b', 36].concat(KN_B),
  ['철', 'c', 26, '은회색의 단단한 고체', '새 기체가 바로 생기지 않아요', '산소와 반응해 녹슬어요'],
  ['구리', 'c', 29, '붉은색 광택의 고체', '새 기체가 생기지 않아요', '가열하면 산소와 반응해요'],
  ['알루미늄', 'c', 13, '은백색 광택의 단단한 고체', '새 기체가 바로 생기지 않아요', '산소와 반응해 겉에 막이 생겨요'],
  ['산소', 'c', 8, '색이 없는 기체', '새 기체가 생기지 않아요', '물질이 타는 것을 도와요'],
  ['탄소(숯)', 'c', 6, '검은색 고체', '새 기체가 생기지 않아요', '태우면 산소와 반응해요'],
  ['황', 'c', 16, '노란색 고체', '새 기체가 생기지 않아요', '태우면 산소와 반응해요']
];
const KN_TITLE = ['겉모습', '물에 넣으면', '다른 물질과', '표의 자리'], KN_ANS = ['a', 'b', 'c'], KN_NAME = { a: '1족 (리튬과 한 가족)', b: '18족 (헬륨과 한 가족)', c: '둘 다 아니에요' };
const KIN = { gate: true, id: 'kin', title: '원소 X의 가족 찾기', link: '6차시 닮은 원소 찾기',
  how: '① 원소 X의 증거 카드를 눌러 열어요(적게 열수록 점수가 커요. 표의 자리는 두 장 값). ② 1족, 18족, 둘 다 아님 가운데 골라요. 첫 사건은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 갈라 주는 증거를 골라 열어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 색 없는 기체만 보고 18족이라 했는데 산소였어요. 반응하는지도 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  /* 문장을 두 줄로 */
  two(s, x, y, mw, px, col) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; if (cx.measureText(s).width <= mw) return this.fit(s, x, y + px * .6, mw, px, col); const w = s.split(' '); let i = 1; while (i < w.length - 1 && cx.measureText(w.slice(0, i + 1).join(' ')).width <= cx.measureText(s).width / 2 + px) i++; this.fit(w.slice(0, i).join(' '), x, y, mw, px, col); this.fit(w.slice(i).join(' '), x, y + px * 1.3, mw, px, col); },
  cardB(i) { return { x: 20 + i * 268, y: 142, w: 256, h: 250 }; },
  ansB(i) { return { x: 20 + i * 357, y: 440, w: 346, h: 140 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box(190, 190, 720, 240, '#08101a', '#ffd60a');
    this.fit('원소 X의 가족 찾기', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !KIN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in KN_STAT) KN_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.last = null; this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 가족을 골라요.' : '갈라 주는 증거부터 열어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (KIN._pracDone) return; KIN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = {};
    let x; do { const c = KN_ANS[Math.floor(Math.random() * 3)], l = KN_X.filter((v) => v[1] === c); x = l[Math.floor(Math.random() * l.length)]; } while (x === this.last);
    this.X = this.prac ? KN_X[5] : x; this.last = this.X;
  },
  enough() { if (this.open[3]) return true; const l = KN_X.filter((v) => [0, 1, 2].every((i) => !this.open[i] || v[3 + i] === this.X[3 + i])); return Object.keys(this.open).length > 0 && l.every((v) => v[1] === this.X[1]); },
  answer(c) {
    const ok = c === this.X[1], cost = Object.keys(this.open).reduce((a, i) => a + (+i === 3 ? 2 : 1), 0), en = this.enough();
    const add = ok ? (en ? Math.max(1, 5 - cost) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else KN_STAT[this.X[1]]++; }
    this.res = { ok, c }; this.pause = ok ? 2.6 : 4;
    msg((ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') : '아쉬워요. ') + this.X[0] + ' → ' + KN_NAME[this.X[1]], ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.X || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.cardB(i))) { this.open[i] = true; return; }
    for (let i = 0; i < 3; i++) if (hit(this.ansB(i))) { this.answer(KN_ANS[i]); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const X = this.X, r = this.res, P = window.EL5; if (!X || !P) { cx.restore(); return; }
    this.fit(r ? '원소 X는 ' + X[0] + ' (원자 번호 ' + X[2] + ')' : '원소 X는 어느 가족일까?', 550, 112, 1000, 46, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const b = this.cardB(i), on = r || this.open[i];
      this.box(b.x, b.y, b.w, b.h, on ? '#22344c' : '#0a84ff', on ? '#7fa2cc' : '#fff');
      this.fit(KN_TITLE[i] + (i === 3 ? ' (2장 값)' : ''), b.x + b.w / 2, b.y + 48, b.w - 20, 29, '#fff', 900);
      if (!on) this.fit('눌러서 열기', b.x + b.w / 2, b.y + 150, b.w - 24, 30, '#e4f0ff', 800);
      else if (i < 3) this.two(X[3 + i], b.x + b.w / 2, b.y + 126, b.w - 20, 27, '#ffd60a');
      else { const q = P.pos(X[2]); P.table(cx, { x: b.x + 11, y: b.y + 72, cw: 13, ch: 14, sym: false, gap: 3, col: (z) => z === X[2] ? ['#ffd60a', '#fff', '#000'] : ['#3a5478', 'rgba(255,255,255,.2)', '#fff'] }); this.fit(q.p + '주기 ' + q.g + '족', b.x + b.w / 2, b.y + 232, b.w - 24, 27, '#ffd60a', 800); }
    }
    this.fit('가족을 골라요', 550, 424, 500, 28, '#9fd3ff', 800);
    KN_ANS.forEach((c, i) => {
      const b = this.ansB(i), right = r && c === X[1], wrong = r && r.c === c && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + ['1족', '18족', '둘 다 아니에요'][i], b.x + b.w / 2, b.y + (i < 2 ? 68 : 86), b.w - 24, i < 2 ? 50 : 38, '#fff', 900);
      if (i < 2) this.fit(i ? '헬륨과 한 가족' : '리튬과 한 가족', b.x + b.w / 2, b.y + 114, b.w - 24, 27, 'rgba(255,255,255,.75)', 700);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kin = function () {
  const S = KN_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '증거로 원소의 가족을 잘 가려냈어요.' };
  return { a: { weak: '1족 알아보기', hint: '무른 은백색 금속이고 물에서 수소가 생기는지 확인해요.' }, b: { weak: '18족 알아보기', hint: '색 없는 기체라고 모두 18족은 아니에요. 거의 반응하지 않는지 확인해요.' }, c: { weak: '닮은 것과 다른 것 가르기', hint: '겉모습이 비슷해도 반응하는 모습이 다를 수 있어요.' } }[top];
};
