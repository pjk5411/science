/* ---------- 생식과 유전 11차시 · 유전 연구 확신 걸기 (확신 걸기: 답하기 전에 확신 카드를 건다) ----------
   핵심 관계: 사람의 유전 연구가 어려운 까닭 · 가계도 기호 · 쌍둥이 일치율 해석 · 알맞은 연구 방법 고르기.
   확신 1·2·3 = +1/0 · +2/−1 · +3/−2. 60초, 연습 2문제. 자료는 모두 가상. 그림은 rp11-core.js(RP11) */
const HG_STAT = { hard: 0, ped: 0, twin: 0, how: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="hgen"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="hgen"] .ghud,.gm[data-game="hgen"] .ghud *{font-size:30px!important}.gm[data-game="hgen"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="hgen"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="hgen"] .gnote{font-size:24px}.gm[data-game="hgen"] .gside .small{font-size:23px}' +
    '.gm[data-game="hgen"] .gb{min-height:68px;font-size:26px}.gm[data-game="hgen"].playing .ghow{display:none}' +
    '#sc-game[data-game="hgen"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hgen"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
/* q 질문, o 보기, a 정답, e 까닭, 그림: sym [남, 형질] · twin [일란성, 이란성] · fam 가계도 · icon 글 */
const HG_Q = [
  { k: 'ped', q: '가계도에서 이 기호는?', sym: [true, false], o: ['남자', '여자'], a: 0, e: '남자는 사각형, 여자는 원으로 나타내요.' },
  { k: 'ped', q: '색칠한 이 기호는?', sym: [false, true], o: ['특정 형질 남자', '특정 형질 여자'], a: 1, e: '원은 여자, 다른 색은 특정 형질을 나타내요.' },
  { k: 'ped', q: '노란 선으로 이은 두 사람의 관계는?', fam: 'pair', o: ['부부', '부모와 자손'], a: 0, e: '부부는 가로선으로 이어요.' },
  { k: 'ped', q: '노란 선이 나타내는 관계는?', fam: 'child', o: ['부부', '부모와 자손'], a: 1, e: '자손은 부부를 이은 선에서 세로선으로 연결해요.' },
  { k: 'twin', q: '유전의 영향을 많이 받는 형질은 어느 결과?', icon: '일치율 비교 (가상)', o: ['일란성 0.9 · 이란성 0.4', '일란성 0.3 · 이란성 0.3'], a: 0, e: '일란성의 일치율이 훨씬 높아요.' },
  { k: 'twin', q: '이 형질의 결과를 바르게 해석하면?', twin: [.32, .29], o: ['환경의 영향이 상대적으로 크다', '유전의 영향이 상대적으로 크다'], a: 0, e: '두 무리가 비슷하게 낮아요.' },
  { k: 'twin', q: '이 형질의 결과를 바르게 해석하면?', twin: [.86, .42], o: ['환경의 영향이 상대적으로 크다', '유전의 영향이 상대적으로 크다'], a: 1, e: '일란성의 일치율이 훨씬 높아요.' },
  { k: 'twin', q: '일란성의 일치율이 1.0보다 낮다는 것은?', twin: [.7, .3], o: ['환경의 영향도 있다', '유전의 영향이 없다'], a: 0, e: '유전자 구성이 거의 같아도 형질이 다를 수 있어요.' },
  { k: 'how', q: '여러 세대에 걸쳐 형질이 전달된 모습을 보려면?', icon: '어떤 연구 방법?', o: ['가계도 조사', '쌍둥이 연구'], a: 0, e: '가계도에는 여러 세대의 관계와 형질이 나타나요.' },
  { k: 'how', q: '형질에 미치는 유전과 환경의 영향을 비교하려면?', icon: '어떤 연구 방법?', o: ['가계도 그리기만', '쌍둥이 연구'], a: 1, e: '일란성과 이란성쌍둥이의 일치율을 비교해요.' },
  { k: 'how', q: '많은 사람의 자료에서 유전의 특징을 알아보려면?', icon: '어떤 연구 방법?', o: ['교배 실험', '통계 조사'], a: 1, e: '사람은 교배 실험을 할 수 없어요.' },
  { k: 'hard', q: '사람의 유전 연구가 어려운 까닭으로 옳은 것은?', icon: '완두 ↔ 사람', o: ['한 세대가 길다', '자손 수가 아주 많다'], a: 0, e: '여러 세대를 관찰하는 데 오랜 시간이 걸려요.' },
  { k: 'hard', q: '키가 연속적으로 나타나는 까닭은?', icon: '사람의 키', o: ['유전자가 없어서', '여러 유전자와 환경의 영향'], a: 1, e: '여러 쌍의 유전자와 환경이 함께 영향을 미쳐요.' }
];
const HGEN = { gate: true, id: 'hgen', title: '유전 연구 확신 걸기', link: '11차시 사람의 유전 연구 방법',
  how: '① 확신 카드를 먼저 걸어요(1·2·3). ② 답을 골라요. 맞으면 건 만큼 얻고, 틀리면 (건 수 − 1)만큼 잃어요.',
  note: '자료는 모두 가상이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 두 무리의 일치율이 둘 다 높으면 유전 때문이라고 생각했는데, 먼저 차이를 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  BET: [0, 1, 2].map((i) => ({ x: 214 + i * 232, y: 428, w: 208, h: 70 })),
  ans() { return this.cur.o.map((t, i) => ({ x: 40 + i * 520, y: 518, w: 500, h: 92 })); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP11; if (S) [[true, false], [false, true], [true, true], [false, false]].forEach((v, i) => S.sym(cx, 310 + i * 160, 310, 56, v[0], v[1]));
    this.fit('유전 연구 확신 걸기', 550, 130, 800, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 500, 800, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !HGEN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in HG_STAT) HG_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신부터 걸어요.' : '확신부터 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HGEN._pracDone) return; HGEN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.bet = 0;
    if (this.prac) this.cur = HG_Q[this.round === 1 ? 0 : 6];
    else { if (!this.bag.length) this.bag = HG_Q.slice().sort(() => Math.random() - .5); this.cur = this.bag.pop(); }
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.BET[i])) { this.bet = i + 1; msg('이제 답을 골라요.'); this.draw(); return; }
    const B = this.ans();
    for (let i = 0; i < B.length; i++) if (inb(B[i])) {
      if (!this.bet) { msg('확신 카드를 먼저 걸어요!', 'no'); return; }
      const ok = i === this.cur.a, add = ok ? this.bet : -(this.bet - 1);
      if (!this.prac) { this.score += add; if (ok) this.hit++; else HG_STAT[this.cur.k]++; }
      this.res = { ok, pick: i }; this.pause = 3.4;
      msg((ok ? '맞았어요 ' : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  picture(q) {
    const S = window.RP11;
    this.box(30, 104, 1040, 312, '#14263a', '#3b5572', 2);
    /* 그림은 y 352 위에 그려 정답 설명 상자(358~)와 겹치지 않게 */
    if (q.sym) S.sym(cx, 550, 228, 90, q.sym[0], q.sym[1]);
    else if (q.fam) S.tree(cx, 411, 92, .42, { hi: q.fam });
    else if (q.twin) {
      [['일란성', q.twin[0], '#ffd60a', 160], ['이란성', q.twin[1], '#8fd3ff', 232]].forEach((v) => { this.fit(v[0], 190, v[3] + 14, 170, 36, '#fff', 900); this.box(300, v[3] - 24, 600, 52, 'rgba(255,255,255,.08)'); this.box(300, v[3] - 24, 600 * v[1], 52, v[2]); this.fit(v[1].toFixed(2), 970, v[3] + 14, 120, 36, '#fff', 900); });
      this.fit('일치율 (가상의 자료)', 550, 330, 600, 28, '#cfd8ea', 800);
    } else this.fit(q.icon, 550, 248, 900, 54, '#cfe0ff', 900);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!window.RP11 || !q) { cx.restore(); return; }
    this.fit(q.q, 550, 84, 1060, 36, '#ffd60a', 900);
    this.picture(q);
    if (r) { this.box(60, 358, 980, 52, 'rgba(3,10,18,.95)', '#7cf29a', 2); this.fit(q.e, 550, 395, 950, 30, '#7cf29a', 800); }
    this.fit('확신', 140, 475, 130, 34, '#cfe0ff', 900);
    this.BET.forEach((b, i) => { const on = this.bet === i + 1; this.box(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#243449', '#ffd60a', on ? 5 : 2); this.fit(['1 · 글쎄', '2 · 아마', '3 · 확실'][i], b.x + b.w / 2, b.y + 47, b.w - 16, 32, on ? '#111' : '#fff', 900); });
    this.ans().forEach((b, i) => { const col = r ? (i === q.a ? '#1f8a3f' : i === r.pick ? '#a3352c' : '#2c3a4e') : '#0a66c2'; this.box(b.x, b.y, b.w, b.h, col, '#fff', 3); this.fit(q.o[i] + (r && i === q.a ? ' ✓' : ''), b.x + b.w / 2, b.y + 60, b.w - 24, 40, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hgen = function () {
  const S = HG_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '연구 방법과 자료를 잘 읽었어요.' };
  return { twin: { weak: '일치율 해석', hint: '일란성과 이란성의 일치율 차이를 먼저 비교해요.' },
    ped: { weak: '가계도 기호', hint: '남자는 사각형, 여자는 원, 부부는 가로선이에요.' },
    how: { weak: '연구 방법 고르기', hint: '무엇을 알고 싶은지에 따라 방법이 달라요.' },
    hard: { weak: '연구가 어려운 까닭', hint: '세대 길이, 자손 수, 교배 실험, 환경의 영향을 떠올려요.' } }[top];
};
