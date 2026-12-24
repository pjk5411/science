/* ---------- 생식과 유전 5차시 · 생식세포 확신 걸기 (확신 걸기: 답하기 전에 확신 카드를 건다) ----------
   핵심 관계: DNA 복제 1번, 분열 2번. 감수 1분열에서 상동염색체, 감수 2분열에서 염색분체 분리. 생식세포의 염색체 수는 절반.
   확신 1·2·3 = +1/0 · +2/−1 · +3/−2. 60초, 연습 2문제. 그림은 rp5-core.js(RP5) */
const GM_STAT = { sep: 0, num: 0, proc: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gam"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gam"] .ghud,.gm[data-game="gam"] .ghud *{font-size:30px!important}.gm[data-game="gam"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gam"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gam"] .gnote{font-size:24px}.gm[data-game="gam"] .gside .small{font-size:23px}' +
    '.gm[data-game="gam"] .gb{min-height:68px;font-size:26px}.gm[data-game="gam"].playing .ghow{display:none}' +
    '#sc-game[data-game="gam"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gam"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
/* q 질문, o 보기, a 정답, e 까닭, p 분열 그림 위치, n 체세포 염색체 수, s 정자·난자 그림 */
const GM_Q = [
  { k: 'num', q: '이 생물의 생식세포 1개에 든 염색체는?', n: 8, o: ['4개', '8개', '16개'], a: 0, e: '생식세포의 염색체 수는 체세포의 절반이에요.' },
  { k: 'proc', q: '생식세포가 만들어질 때 DNA 복제와 분열은?', n: 4, o: ['복제 1번 · 분열 2번', '복제 2번 · 분열 2번'], a: 0, e: 'DNA는 첫 번째 분열 전에 한 번만 복제돼요.' },
  { k: 'sep', q: '지금 양쪽으로 나뉘고 있는 것은?', p: 3.62, o: ['상동염색체', '염색분체'], a: 0, e: '짝을 이루었던 상동염색체가 분리돼요. 감수 1분열이에요.' },
  { k: 'sep', q: '지금 양쪽으로 나뉘고 있는 것은?', p: 6.55, o: ['상동염색체', '염색분체'], a: 1, e: '각 염색체의 염색분체가 분리돼요. 감수 2분열이에요.' },
  { k: 'proc', q: '짝지은 염색체가 가운데에 배열된 이 모습은?', p: 3, o: ['감수 1분열', '감수 2분열'], a: 0, e: '상동염색체가 짝을 이룬 2가 염색체는 감수 1분열에서 보여요.' },
  { k: 'proc', q: '짝을 짓지 않은 염색체가 배열된 이 모습은?', p: 5.99, o: ['감수 1분열', '감수 2분열'], a: 1, e: '두 세포에서 염색체가 한 줄로 배열돼요. 감수 2분열이에요.' },
  { k: 'num', q: '염색체 수가 절반으로 줄어드는 때는?', p: 1.999, o: ['DNA 복제', '감수 1분열', '감수 2분열'], a: 1, e: '상동염색체가 서로 다른 딸세포로 들어가기 때문이에요.' },
  { k: 'num', q: '감수 2분열을 하는 동안 염색체 수는?', p: 5.99, o: ['절반이 된다', '변하지 않는다'], a: 1, e: '염색분체가 분리될 뿐, 딸세포의 염색체 수는 그대로예요.' },
  { k: 'proc', q: '모세포 1개가 감수분열을 마치면 딸세포는?', n: 4, o: ['2개', '4개', '8개'], a: 1, e: '연속해서 두 번 분열하여 4개가 돼요.' },
  { k: 'num', q: '염색체 23개인 정자와 난자가 합쳐지면?', s: 1, o: ['23개', '46개', '92개'], a: 1, e: '23 + 23 = 46. 부모와 같은 수가 돼요.' },
  { k: 'proc', q: '여자의 모세포 1개에서 생기는 난자는?', s: 2, o: ['1개', '2개', '4개'], a: 0, e: '4개 가운데 1개만 난자가 되고, 세포질을 많이 가져요.' },
  { k: 'num', q: '첫 번째 분열을 마친 딸세포 1개의 염색체는?', n: 12, o: ['6개', '12개', '24개'], a: 0, e: '감수 1분열에서 이미 절반이 돼요.' }
];
const GAM = { gate: true, id: 'gam', title: '생식세포 확신 걸기', link: '5차시 생식세포 형성 과정',
  how: '① 확신 카드를 먼저 걸어요(1·2·3). ② 답을 골라요. 맞으면 건 만큼 얻고, 틀리면 (건 수 − 1)만큼 잃어요.',
  note: '세포 그림은 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 두 번째 분열에서도 염색체 수가 줄어든다고 생각했는데, 염색분체가 나뉠 뿐이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  BET: [0, 1, 2].map((i) => ({ x: 214 + i * 232, y: 428, w: 208, h: 70 })),
  ans() { const n = this.cur.o.length, w = n === 3 ? 340 : 440, gap = 20, x0 = (1100 - n * w - (n - 1) * gap) / 2; return this.cur.o.map((t, i) => ({ x: x0 + i * (w + gap), y: 518, w, h: 92 })); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP5; if (S) { S.egg(cx, 870, 310, 130); S.sperm(cx, 250, 310, 1.3, 0, 0); }
    this.fit('생식세포 확신 걸기', 550, 110, 700, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 540, 800, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GAM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; GM_STAT.sep = 0; GM_STAT.num = 0; GM_STAT.proc = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0; this.at = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신부터 걸어요.' : '확신부터 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.at += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판은 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GAM._pracDone) return; GAM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.bet = 0; this.at = 0;
    if (this.prac) this.cur = GM_Q[this.round === 1 ? 0 : 2];
    else { if (!this.bag.length) this.bag = GM_Q.slice().sort(() => Math.random() - .5); this.cur = this.bag.pop(); }
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.BET[i])) { this.bet = i + 1; msg('이제 답을 골라요.'); this.draw(); return; }
    const B = this.ans();
    for (let i = 0; i < B.length; i++) if (inb(B[i])) {
      if (!this.bet) { msg('확신 카드를 먼저 걸어요!', 'no'); return; }
      const ok = i === this.cur.a, add = ok ? this.bet : -(this.bet - 1);
      if (!this.prac) { this.score += add; if (ok) this.hit++; else GM_STAT[this.cur.k]++; }
      this.res = { ok, pick: i }; this.pause = 3.4; this.at = 0;
      msg((ok ? '맞았어요 ' : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  picture(q) {
    const S = window.RP5;
    this.box(30, 104, 1040, 312, '#14263a', '#3b5572', 2);
    /* 그림은 y 352 위에 그려 정답 설명 상자(358~)와 겹치지 않게 */
    if (q.p != null) { cx.save(); cx.translate(550, 230); cx.scale(.45, .45); S.draw(cx, q.p, { t: this.t }); cx.restore(); }
    else if (q.n) {
      const base = [0, 1, 2, 3], L = []; for (let i = 0; i < q.n; i++) L.push(base[i % 4]);
      S.cell(cx, 580, 228, q.n > 4 ? 180 : 140, 112, L);
      this.fit('체세포의 염색체 ' + q.n + '개', 210, 240, 290, 32, '#fff', 900);
    } else if (q.s === 1) {
      S.sperm(cx, 480, 228, 1.2, 0, this.t); S.egg(cx, 670, 228, 100);
      this.fit('정자 23개', 160, 240, 220, 34, '#9fd3ff', 900); this.fit('난자 23개', 900, 240, 220, 34, '#ffb3d6', 900);
    } else {
      [[490, 170], [610, 170], [490, 290], [610, 290]].forEach((v) => { cx.fillStyle = 'rgba(232,172,108,.55)'; cx.strokeStyle = '#fff0d8'; cx.lineWidth = 4; cx.beginPath(); cx.arc(v[0], v[1], 55, 0, 6.29); cx.fill(); cx.stroke(); });
      this.fit('만들어진 세포 4개', 220, 240, 300, 32, '#fff', 900);
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!window.RP5 || !q) { cx.restore(); return; }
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
window.GAME_REVIEW.gam = function () {
  const S = GM_STAT;
  if (!S.sep && !S.num && !S.proc) return { hint: '두 번의 분열을 잘 구별했어요.' };
  if (S.sep >= S.num && S.sep >= S.proc) return { weak: '무엇이 분리되는지', hint: '감수 1분열에서는 상동염색체, 감수 2분열에서는 염색분체가 분리돼요.' };
  if (S.num >= S.proc) return { weak: '염색체 수', hint: '감수 1분열에서 절반이 되고, 감수 2분열에서는 그대로예요.' };
  return { weak: '복제와 분열의 횟수', hint: 'DNA 복제는 한 번, 분열은 연속해서 두 번이에요.' };
};
