/* ---------- 동물과 에너지 10차시 · 몸속 택배 추적 (사건 추리) ----------
   몸속을 지나는 것 하나의 정체를 단서로 밝힘. 단서 카드 4장을 적게 열고 맞힐수록 4~1점, 틀리면 −1. 60초, 연습 1개.
   핵심 관계: 어디에서 들어오거나 생겨서, 순환계를 타고, 어디에서 쓰이거나 나가는가. 그림은 an10-core.js(AN10). */
const PC_STAT = { in: 0, made: 0, out: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="parcel"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="parcel"] .ghud,.gm[data-game="parcel"] .ghud *{font-size:30px!important}.gm[data-game="parcel"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="parcel"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="parcel"] .gnote{font-size:24px}.gm[data-game="parcel"] .gside .small{font-size:23px}' +
    '.gm[data-game="parcel"] .gb{min-height:68px;font-size:26px}.gm[data-game="parcel"].playing .ghow{display:none}' +
    '#sc-game[data-game="parcel"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="parcel"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PARCEL = { gate: true, id: 'parcel', title: '몸속 택배 추적', link: '10차시 온몸이 함께 일하는 까닭',
  how: '① 단서 카드를 눌러 열어요. ② 정체를 알겠으면 아래 보기를 골라요. 단서를 적게 열고 맞힐수록 4 → 3 → 2 → 1점, 틀리면 −1점이에요. 첫 문제는 연습이에요.',
  note: '어디에서 왔는지, 무엇을 타는지, 어디로 가는지를 이어서 생각해요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 요소와 이산화 탄소를 헷갈렸어요. 도착하는 곳이 콩팥인지 폐인지 먼저 볼게요.',
  TITLES: ['출발한 곳', '가는 길', '도착하는 곳', '한 마디'],
  /* [정답, [출발, 길, 도착, 한 마디], 보기 4, 까닭, 종류, 그림] */
  POOL: [
    ['산소', ['몸 밖의 공기', '혈액을 타고 가요', '온몸의 세포', '영양소와 반응해요'], ['산소', '이산화 탄소', '포도당', '요소'], '호흡계로 들어와 세포에서 영양소와 반응해요.', 'in', 'o2'],
    ['포도당', ['작은창자에서 흡수돼요', '혈액을 타고 가요', '온몸의 세포', '분해되며 에너지를 내요'], ['포도당', '녹말', '산소', '요소'], '녹말이 분해되어 흡수된 영양소예요.', 'in', 'nut'],
    ['이산화 탄소', ['온몸의 세포에서 생겨요', '혈액을 타고 가요', '폐를 거쳐 몸 밖', '기체예요'], ['이산화 탄소', '산소', '요소', '대변'], '세포에서 생겨 날숨으로 나가요.', 'out', 'co2'],
    ['요소', ['간에서 만들어져요', '혈액을 타고 가요', '콩팥을 거쳐 몸 밖', '암모니아보다 덜 독해요'], ['요소', '암모니아', '이산화 탄소', '포도당'], '간에서 만들고 콩팥이 내보내요.', 'out', 'urea'],
    ['암모니아', ['단백질이 분해될 때 생겨요', '혈액을 타고 가요', '간', '독성이 강해요'], ['암모니아', '요소', '아미노산', '산소'], '간에서 요소로 바뀌어요.', 'made', 'nh3'],
    ['대변', ['소화하고 남은 것', '혈액에 들어간 적이 없어요', '큰창자를 거쳐 몸 밖', '콩팥은 거치지 않아요'], ['대변', '오줌', '요소', '이산화 탄소'], '흡수되지 않은 찌꺼기는 배설이 아니라 배출해요.', 'out', 'rest'],
    ['아미노산', ['단백질이 분해되어 흡수돼요', '혈액을 타고 가요', '온몸의 세포', '몸을 만드는 데도 써요'], ['아미노산', '암모니아', '지방', '녹말'], '단백질의 최종 산물이에요.', 'in', 'nut'],
    ['세포호흡에서 나온 열', ['세포 속에서 영양소가 분해될 때', '혈액이 온몸에 퍼뜨려요', '온몸, 그리고 몸 밖', '알갱이가 아니에요'], ['세포호흡에서 나온 열', '산소', '물', '이산화 탄소'], '에너지의 일부는 열이 되어 체온을 지켜요.', 'made', '']
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  clue(i) { return { x: 40 + i * 258, y: 122, w: 246, h: 250 }; },
  opt(i) { return { x: 40 + (i % 2) * 515, y: 430 + Math.floor(i / 2) * 86, w: 505, h: 76 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 210, y: 180, w: 680, h: 250 }, 'rgba(20,36,56,.95)', '#ffd60a'); this.fit('몸속 택배 추적', 550, 292, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800);
    [['?', 100, 140], ['?', 1000, 140], ['?', 110, 520], ['?', 990, 520]].forEach((a) => this.fit(a[0], a[1], a[2], 90, 80, 'rgba(255,214,10,.5)', 900)); cx.restore();
  },
  init() {
    this.prac = !PARCEL._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in PC_STAT) PC_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서 카드를 눌러 열어요.' : '단서를 열고 정체를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝힌 정체 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PARCEL._pracDone) return; PARCEL._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
  next() {
    this.round++; this.res = null; this.open = [0, 0, 0, 0];
    if (this.prac) this.Q = this.POOL[0];
    else { if (!this.bag.length) this.bag = this.shuffle(this.POOL.slice()); this.Q = this.bag.pop(); }
    this.opts = this.shuffle(this.Q[2].slice());
  },
  nOpen() { return this.open.reduce((a, b) => a + b, 0); },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { this.open[i] = 1; return; }
    for (let i = 0; i < 4; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  answer(i) {
    const n = this.nOpen(); if (!n) { msg('먼저 단서 카드를 하나 열어요.', 'no'); return; }
    const Q = this.Q, ok = this.opts[i] === Q[0], add = ok ? 5 - n : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else PC_STAT[Q[4]]++; }
    this.res = { ok, i, t: 0 }; this.open = [1, 1, 1, 1]; this.pause = ok ? 2.6 : 4.2;
    msg((ok ? '정답! +' + add + '점 ' : '아쉬워요 −1점. ') + Q[3], ok ? 'ok' : 'no');
  },
  wrap(s, x, y, mw, px) {
    cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif';
    const L = []; let cur = ''; s.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > mw && cur) { L.push(cur); cur = w; } else cur = t; }); L.push(cur);
    L.forEach((t, i) => this.fit(t, x, y + (i - (L.length - 1) / 2) * px * 1.35, mw, px, '#fff', 800));
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    this.fit(r ? '정체: ' + Q[0] : '나는 누구일까?', 550, 100, 900, 42, r ? '#7cf29a' : '#ffd60a', 900);
    if (r && Q[5] && window.AN10) { window.AN10.token(cx, Q[5], 230, 80); window.AN10.token(cx, Q[5], 870, 80); }
    for (let i = 0; i < 4; i++) { const b = this.clue(i), on = this.open[i]; this.box(b, on ? '#22344c' : '#2b4a70', on ? '#9fb6d6' : '#ffd60a');
      this.fit(this.TITLES[i], b.x + b.w / 2, b.y + 50, b.w - 20, 30, on ? '#9fd3ff' : '#ffd60a', 900);
      if (on) this.wrap(Q[1][i], b.x + b.w / 2, b.y + 156, b.w - 30, 31); else { this.fit('?', b.x + b.w / 2, b.y + 170, 100, 92, 'rgba(255,255,255,.55)', 900); this.fit('눌러서 열기', b.x + b.w / 2, b.y + 222, b.w - 20, 26, '#fff', 700); } }
    const n = this.nOpen();
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '✗ 초록 칸이 정답') : n ? '지금 맞히면 +' + (5 - n) + '점' : '단서를 하나 이상 열어요', 550, 412, 800, 30, r && r.ok ? '#7cf29a' : '#fff', 800);
    for (let i = 0; i < 4; i++) { const b = this.opt(i), right = r && this.opts[i] === Q[0], wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.opts[i], b.x + b.w / 2, b.y + 50, b.w - 24, 34, '#fff', 900); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.parcel = function () {
  const S = PC_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '어디에서 와서 어디로 가는지 정확히 이었어요.' };
  return { in: { weak: '몸에 들어오는 것', hint: '산소는 호흡계, 영양소는 소화계로 들어와 혈액을 타요.' }, made: { weak: '몸에서 생기는 것', hint: '세포에서 무엇이 생기고 어디에서 바뀌는지 떠올려요.' }, out: { weak: '몸 밖으로 나가는 것', hint: '폐, 콩팥, 큰창자 가운데 어디로 나가는지 견줘요.' } }[top];
};
