/* ---------- 동물과 에너지 5차시 · 몸속 정체 수사대 (사건 추리: 단서를 적게 열고 정체를 밝힐수록 높은 점수) ----------
   핵심 관계: 생김새와 하는 일을 견주어 후보를 가른다. 어떤 단서를 열어야 후보가 갈리는지 고른다.
   단서 1개로 밝히면 3점, 2개 2점, 3개 이상 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2사건.
   혈관 사건과 혈액 성분 사건이 번갈아 나온다. 답과 그림은 고른 뒤에만 보인다. 그림은 an5-core.js(AN5) */
const SU_STAT = { vessel: 0, blood: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="vblood"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="vblood"] .ghud,.gm[data-game="vblood"] .ghud *{font-size:30px!important}.gm[data-game="vblood"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="vblood"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="vblood"] .gnote{font-size:24px}.gm[data-game="vblood"] .gside .small{font-size:23px}' +
    '.gm[data-game="vblood"] .gb{min-height:68px;font-size:26px}.gm[data-game="vblood"].playing .ghow{display:none}' +
    '#sc-game[data-game="vblood"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="vblood"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const VBLOOD = { gate: true, id: 'vblood', title: '몸속 정체 수사대', link: '5차시 온몸에 뻗은 길',
  how: '① 필요한 단서만 열어요. ② X의 정체를 골라요. 단서 1개 3점 · 2개 2점 · 3개 이상 1점, 틀리면 −1점.',
  note: '혈관 사건과 혈액 성분 사건이 번갈아 나와요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「알갱이인가」만 열고 골랐더니 후보가 셋이었어요. 다음에는 핵이나 상처 단서를 이어서 열래요.',
  GROUP: {
    vessel: { head: '혈관 X는 무엇일까?', names: ['동맥', '모세혈관', '정맥'],
      clues: [['판막이 있다', [0, 0, 1]], ['벽이 한 겹이다', [0, 1, 0]], ['벽이 두껍고 탄력이 크다', [1, 0, 0]], ['심장에 바로 이어진 것이 있다', [1, 0, 1]]] },
    blood: { head: '혈액 성분 X는 무엇일까?', names: ['혈장', '적혈구', '백혈구', '혈소판'],
      clues: [['알갱이(혈구)이다', [0, 1, 1, 1]], ['주로 물질을 실어 나른다', [1, 1, 0, 0]], ['핵이 있다', [0, 0, 1, 0]], ['상처의 피를 굳게 한다', [0, 0, 0, 1]]] }
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  clue(i) { return { x: 40 + (i % 2) * 340, y: 142 + Math.floor(i / 2) * 150, w: 326, h: 138 }; },
  cand(i) { const n = this.G.names.length, w = (1020 - (n - 1) * 12) / n; return { x: 40 + i * (w + 12), y: 462, w, h: 130 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const M = window.AN5; if (M) { M.rbc(cx, 110, 120, 60, .4, .8); M.wbc(cx, 990, 130, 62, 0); M.plt(cx, 130, 500, 34, 5); M.rbc(cx, 980, 500, 50, -.3, .55); }
    this.box({ x: 210, y: 170, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('몸속 정체 수사대', 550, 278, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 358, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !VBLOOD._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; SU_STAT.vessel = SU_STAT.blood = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = { vessel: [], blood: [] }; this.first = this.prac ? 0 : Math.floor(Math.random() * 2);
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 눌러 열어요.' : '단서를 열고 X의 정체를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t = now / 1000;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝혀낸 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (VBLOOD._pracDone) return; VBLOOD._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    this.kind = (this.round + this.first) % 2 ? 'vessel' : 'blood'; this.G = this.GROUP[this.kind];
    const bag = this.bag[this.kind];
    if (!bag.length) { this.G.names.forEach((n, i) => bag.push(i)); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } }
    this.X = bag.pop();
  },
  /* 연 단서와 맞는 후보 */
  fits() { return this.G.names.map((n, i) => i).filter((i) => this.open.every((c) => this.G.clues[c][1][i] === this.G.clues[c][1][this.X])); },
  answer(i) {
    if (!this.open.length) { msg('먼저 단서를 하나 이상 열어요.', 'no'); return; }
    const ok = i === this.X, sure = this.fits().length === 1, n = this.open.length;
    const add = ok ? (sure ? Math.max(1, 4 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else SU_STAT[this.kind]++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 3.6;
    msg(ok ? (sure ? '정답! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : 'X는 ' + this.G.names[this.X] + '이었어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.G || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { if (this.open.indexOf(i) < 0) this.open.push(i); msg(this.prac ? '연습 · 후보를 좁혀 골라요.' : '', ''); return; }
    for (let i = 0; i < this.G.names.length; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  pic(x, y) {
    const M = window.AN5, t = this.t || 0, i = this.X;
    if (this.kind === 'vessel') M.cross(cx, x, y, i === 1 ? 62 : 92, ['art', 'cap', 'vein'][i], t);
    else if (i === 0) M.view(cx, 'up', x, y, 92, t); else if (i === 1) M.rbc(cx, x, y, 88, .2, .9); else if (i === 2) M.wbc(cx, x, y, 90, t); else { M.plt(cx, x - 34, y - 20, 40, 4); M.plt(cx, x + 40, y + 24, 34, 8); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.G || !window.AN5) { cx.restore(); return; }
    this.box({ x: 40, y: 62, w: 1020, h: 66 }, '#22344c', '#ffd60a'); this.fit(this.G.head + ' 필요한 단서만 열어요', 550, 108, 990, 36, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const b = this.clue(i), on = this.open.indexOf(i) >= 0, c = this.G.clues[i], yes = c[1][this.X];
      this.box(b, on ? '#2c2c2e' : '#0a66c2', on ? '#8e8e93' : '#fff');
      this.fit(c[0] + '?', b.x + b.w / 2, b.y + (on ? 46 : 80), b.w - 20, 31, '#fff', 900);
      if (on) this.fit(yes ? '○ 그렇다' : '× 아니다', b.x + b.w / 2, b.y + 108, b.w - 20, 42, yes ? '#7cf29a' : '#ffb4a8', 900);
    }
    this.box({ x: 728, y: 142, w: 332, h: 288 }, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
    if (this.res) { this.pic(894, 268); this.fit(this.G.names[this.X], 894, 412, 300, 38, '#ffd60a', 900); }
    else { this.fit('X', 894, 328, 200, 140, 'rgba(255,255,255,.4)', 900); this.fit('정체는 고른 뒤에', 894, 400, 300, 28, 'rgba(255,255,255,.6)', 700); }
    for (let i = 0; i < this.G.names.length; i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.G.names[i], b.x + b.w / 2, b.y + 80, b.w - 20, 42, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.vblood = function () {
  const S = SU_STAT;
  if (!S.vessel && !S.blood) return { hint: '단서를 잘 골라 정체를 밝혔어요.' };
  return S.vessel >= S.blood ? { weak: '혈관의 생김새', hint: '벽의 두께와 판막이 있는지를 비교해요.' } : { weak: '혈액 성분의 일', hint: '나르기, 지키기, 굳히기 중 누구의 일인지 비교해요.' };
};
