/* ---------- 별과 우주 3차시 · 수배 중인 별 X (사건 추리: 단서를 적게 열고 맞힐수록 높은 점수) ----------
   핵심 관계: 겉보기 등급 = 눈에 보이는 밝기, 절대 등급 = 10 pc에 놓았을 때의 밝기. 숫자가 작을수록 밝고,
   겉보기 < 절대이면 10 pc보다 가깝고 겉보기 > 절대이면 더 멀다. 1·2·5등급 차 = 약 2.5·6.3·100배.
   단서 하나만으로는 늘 두 별 이상이 남고, 네 단서를 모두 열면 한 별만 남게 문제를 만든다. 별은 가상의 값.
   만든 사람: jaeverse 과학 박재국 */
const WT_STAT = { dist: 0, eye: 0, real: 0, ratio: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="wanted"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="wanted"] .ghud,.gm[data-game="wanted"] .ghud *{font-size:30px!important}.gm[data-game="wanted"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="wanted"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="wanted"] .gnote{font-size:24px}.gm[data-game="wanted"] .gside .small{font-size:23px}' +
    '.gm[data-game="wanted"] .gb{min-height:68px;font-size:26px}.gm[data-game="wanted"].playing .ghow{display:none}' +
    '#sc-game[data-game="wanted"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="wanted"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const WANTED = { gate: true, id: 'wanted', title: '수배 중인 별 X', link: '3차시 겉보기 등급과 절대 등급',
  how: '① 용의 별 네 개의 두 등급을 살펴요. ② 단서 카드를 눌러 열어요. ③ 별 X라고 생각하는 별 카드를 눌러요. 단서를 적게 열고 맞힐수록 점수가 높아요(5 − 연 수). 틀리면 −1점. 첫 두 사건은 연습이에요.',
  note: '별은 가상의 별이에요. 연 단서만으로 한 별을 정할 수 없는데 맞히면 1점이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 10 pc보다 멀다는 단서를 반대로 읽었어요. 다음에는 겉보기 숫자가 절대보다 큰 별을 먼저 찾을래요.',
  KEYS: ['dist', 'eye', 'real', 'ratio'],
  LAB: { dist: '거리', eye: '눈에 보이는 밝기', real: '10 pc에 세우면', ratio: '몇 배일까' },
  TIMES: { 1: '2.5', 2: '6.3', 5: '100' },
  NM: ['가', '나', '다', '라'],
  mt(v) { return (v < 0 ? '−' : '') + Math.abs(v); },
  zone(s) { return s.m < s.M ? 0 : s.m === s.M ? 1 : 2; },
  make() {
    const R = (n) => Math.floor(Math.random() * n);
    for (let tries = 0; tries < 4000; tries++) {
      const S = [], seen = {};
      while (S.length < 4) { const s = { m: R(9) - 2, M: R(10) - 4 }, key = s.m + ',' + s.M; if (!seen[key]) { seen[key] = 1; S.push(s); } }
      const x = R(4), X = S[x], others = [0, 1, 2, 3].filter((i) => i !== x), C = {};
      const set = (f) => [0, 1, 2, 3].filter(f);
      const z = this.zone(X);
      C.dist = { t: [['10 pc보다 가까이 있다', '거리가 10 pc이다', '10 pc보다 멀리 있다'][z]], c: set((i) => this.zone(S[i]) === z) };
      for (const k of ['eye', 'real']) {
        const p = k === 'eye' ? 'm' : 'M', ref = others.filter((i) => S[i][p] !== X[p]); if (!ref.length) break;
        const r = ref[R(ref.length)], br = X[p] < S[r][p];
        C[k] = { t: k === 'eye' ? ['눈에는 별 ' + this.NM[r] + '보다', (br ? '밝게' : '어둡게') + ' 보인다'] : ['10 pc에 세우면', '별 ' + this.NM[r] + '보다 ' + (br ? '밝다' : '어둡다')],
          c: set((i) => i !== r && (br ? S[i][p] < S[r][p] : S[i][p] > S[r][p])) };
      }
      const pairs = [];
      for (const p of ['m', 'M']) for (const r of others) { const d = S[r][p] - X[p]; if (this.TIMES[Math.abs(d)]) pairs.push([p, r, d]); }
      if (!pairs.length || !C.eye || !C.real) continue;
      const [p, r, d] = pairs[R(pairs.length)], n = this.TIMES[Math.abs(d)];
      C.ratio = { t: [(p === 'm' ? '눈에는 별 ' : '10 pc에서 별 ') + this.NM[r] + (d > 0 ? '보다' : ' 밝기의'), d > 0 ? '약 ' + n + '배 밝다' : '약 ' + n + '분의 1이다'], c: set((i) => S[r][p] - S[i][p] === d) };
      if (this.KEYS.some((k) => C[k].c.length < 2)) continue;
      if (this.meet(C, this.KEYS).length !== 1) continue;
      return { S, x, C };
    }
    /* 만약을 위한 고정 문제 */
    const S = [{ m: 1, M: 4 }, { m: 1, M: -3 }, { m: 3, M: 3 }, { m: 3, M: -3 }];
    return { S, x: 1, C: { dist: { t: ['10 pc보다 멀리 있다'], c: [1, 3] }, eye: { t: ['눈에는 별 다보다', '밝게 보인다'], c: [0, 1] }, real: { t: ['10 pc에 세우면', '별 다보다 밝다'], c: [1, 3] }, ratio: { t: ['눈에는 별 다보다', '약 6.3배 밝다'], c: [0, 1] } } };
  },
  meet(C, keys) { return [0, 1, 2, 3].filter((i) => keys.every((k) => C[k].c.indexOf(i) >= 0)); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, dash) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; if (dash) cx.setLineDash(dash); cx.stroke(); cx.setLineDash([]); } },
  sus(i) { return { x: 30 + i * 264, y: 108, w: 248, h: 162 }; },
  clue(i) { return { x: 30 + (i % 2) * 528, y: 316 + Math.floor(i / 2) * 116, w: 512, h: 106 }; },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 41, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const P = window.SR1; if (P) { P.star(cx, 130, 130, 13, '#fff2d8'); P.star(cx, 960, 470, 8, '#dbe6ff'); P.star(cx, 930, 110, 5, '#dbe6ff'); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('수배 중인 별 X', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !WANTED._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in WT_STAT) WT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 먼저 열어요.' : '단서를 열고 별 X를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WANTED._pracDone) return; WANTED._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.open = []; this.Q = this.make(); },
  answer(i) {
    if (!this.open.length) { msg('단서를 하나 이상 열어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.x, sure = this.meet(Q.C, this.open).length === 1, add = ok ? (sure ? 5 - this.open.length : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; }
    let bad = null;
    if (!ok) { bad = this.open.find((k) => Q.C[k].c.indexOf(i) < 0) || this.KEYS.find((k) => Q.C[k].c.indexOf(i) < 0) || null; if (bad && !this.prac) WT_STAT[bad]++; }
    this.res = { ok, i, sure, add, bad }; this.pause = ok ? 2.8 : 5;
    msg(ok ? (sure ? '해결! +' + add + '점' : '맞았지만 근거가 모자랐어요. +1점') : '별 X는 ' + this.NM[Q.x] + '였어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { const k = this.KEYS[i]; if (this.open.indexOf(k) < 0) { this.open.push(k); msg(''); } return; }
    for (let i = 0; i < 4; i++) if (hit(this.sus(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    this.fit('용의 별 가운데 별 X는 누구? (별 카드를 눌러요)', 550, 92, 900, 30, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const b = this.sus(i), s = Q.S[i], right = r && i === Q.x, wrong = r && i === r.i && !r.ok, mid = b.x + b.w / 2;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + '별 ' + this.NM[i], mid, b.y + 44, b.w - 20, 36, '#fff', 900);
      this.fit('겉보기 ' + this.mt(s.m), mid, b.y + 92, b.w - 20, 34, '#ffd60a', 900);
      this.fit('절대 ' + this.mt(s.M), mid, b.y + 138, b.w - 20, 34, '#9fd3ff', 900);
    }
    this.fit('별 X의 단서', 100, 304, 160, 26, '#cfe0ff', 900);
    this.fit(r ? '' : '지금 맞히면 ' + (this.open.length ? 5 - this.open.length + '점' : '? 점 (단서를 열어요)'), 860, 304, 440, 26, '#cfe0ff', 800);
    for (let i = 0; i < 4; i++) {
      const b = this.clue(i), key = this.KEYS[i], on = this.open.indexOf(key) >= 0 || !!r, mid = b.x + b.w / 2;
      if (!on) { this.box(b, 'rgba(44,44,46,.95)', '#ffd60a', [9, 7]); this.fit(this.LAB[key], mid, b.y + 48, b.w - 30, 36, '#fff', 900); this.fit('눌러서 열기', mid, b.y + 86, b.w - 30, 26, '#ffd60a', 800); continue; }
      const bad = r && r.bad === key, seen = this.open.indexOf(key) >= 0, t = Q.C[key].t;
      this.box(b, bad ? '#5a241f' : 'rgba(10,20,38,.96)', bad ? '#ffb4a8' : seen ? '#ffd60a' : '#4d6488');
      if (t.length === 1) this.fit(t[0], mid, b.y + 66, b.w - 26, 36, seen ? '#fff' : '#a9b4c6', 900);
      else { this.fit(t[0], mid, b.y + 45, b.w - 26, 33, seen ? '#fff' : '#a9b4c6', 900); this.fit(t[1], mid, b.y + 87, b.w - 26, 33, seen ? '#fff' : '#a9b4c6', 900); }
    }
    this.box({ x: 30, y: 552, w: 1040, h: 56 }, 'rgba(5,10,18,.88)', 0);
    let line = '겉보기와 절대 숫자를 비교하면 거리를 알 수 있어요';
    if (r) line = r.ok ? (r.sure ? '✓ 단서 ' + this.open.length + '장으로 별 ' + this.NM[Q.x] + '를 찾았어요' : '연 단서만으로는 ' + this.meet(Q.C, this.open).map((i) => this.NM[i]).join(', ') + ' 모두 가능했어요') : (r.bad ? '별 ' + this.NM[r.i] + '는 빨간 단서에 맞지 않아요' : '✓ 초록 카드가 별 X예요');
    this.fit(line, 550, 590, 1000, 28, r ? (r.ok ? '#7cf29a' : '#ffb4a8') : 'rgba(255,255,255,.7)', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.wanted = function () {
  const S = WT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '두 등급을 잘 구별해서 읽었어요.' };
  return { dist: { weak: '두 등급으로 거리 비교하기', hint: '겉보기 숫자가 더 작으면 10 pc보다 가까워요.' }, eye: { weak: '겉보기 등급 읽기', hint: '눈에 보이는 밝기는 겉보기 등급, 숫자가 작을수록 밝아요.' }, real: { weak: '절대 등급 읽기', hint: '10 pc에 세웠을 때는 절대 등급을 비교해요.' }, ratio: { weak: '등급 차와 밝기의 배수', hint: '1등급 차 약 2.5배, 2등급 차 약 6.3배, 5등급 차 약 100배예요.' } }[top];
};
