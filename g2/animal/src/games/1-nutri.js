/* ---------- 동물과 에너지 1차시 · 수상한 음료 감식반 (사건 추리: 검사를 적게 열고 정체를 밝힐수록 높은 점수) ----------
   핵심 관계: 색이 증류수와 달라졌으면 그 영양소가 있고, 그대로면 없다. 후보를 가르는 검사를 골라야 한다.
   검사 1개로 밝히면 3점, 2개 2점, 3개 이상 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2사건.
   색 이름을 외우는 게임이 아니라 증류수와 견주어 읽는 게임. 결과는 검사를 연 뒤에만 보임. 그림은 an1-core.js(AN1) */
const NU_STAT = { read: 0, pick: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="nutri"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="nutri"] .ghud,.gm[data-game="nutri"] .ghud *{font-size:30px!important}.gm[data-game="nutri"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="nutri"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="nutri"] .gnote{font-size:24px}.gm[data-game="nutri"] .gside .small{font-size:23px}' +
    '.gm[data-game="nutri"] .gb{min-height:68px;font-size:26px}.gm[data-game="nutri"].playing .ghow{display:none}' +
    '#sc-game[data-game="nutri"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="nutri"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const NUTRI = { gate: true, id: 'nutri', title: '수상한 음료 감식반', link: '1차시 음식물 속 영양소',
  how: '① 필요한 검사만 열고 증류수와 색을 비교해요. ② 음료 X를 골라요. 검사 1개 3점 · 2개 2점 · 3개 이상 1점, 틀리면 −1점.',
  note: '음료는 게임용 예시예요. 당 검사는 데운 뒤의 색이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 지방 검사를 먼저 열었는데 후보가 모두 지방이 있어 소용없었어요. 다음에는 후보가 갈리는 검사부터 열래요.',
  KEYS: ['starch', 'sugar', 'protein', 'fat'],
  KN: { starch: '녹말', sugar: '당', protein: '단백질', fat: '지방' },
  /* 후보로 쓸 성분 묶음 */
  MIX: [['starch'], ['sugar'], ['starch', 'sugar'], ['protein', 'fat'], ['fat'], ['protein'], ['starch', 'protein'], ['sugar', 'protein', 'fat']],
  COL: { starch: ['#d9b866', '#1f2668'], sugar: ['#69b4eb', '#d0521c'], protein: ['#a9d6f2', '#7a3a9c'], fat: ['#dbe9f4', '#e0343a'] },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  test(i) { return { x: 40 + i * 258, y: 142, w: 246, h: 70 }; },
  cand(i) { return { x: 40 + i * 258, y: 450, w: 246, h: 146 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.AN1; if (P) { P.glass(cx, 100, 590, 1.3, 'rgba(232,218,186,.96)', .7); P.bottle(cx, 1000, 590, '#3f9fd8', 1.3); }
    this.box({ x: 210, y: 170, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('수상한 음료 감식반', 550, 278, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 358, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !NUTRI._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in NU_STAT) NU_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 검사를 눌러 열어요.' : '검사를 열고 음료 X를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝혀낸 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (NUTRI._pracDone) return; NUTRI._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    const a = this.MIX.map((m, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    this.C = a.slice(0, 4).map((i) => this.MIX[i]); this.X = Math.floor(Math.random() * 4);
  },
  has(c, k) { return this.C[c].indexOf(k) >= 0; },
  /* 연 검사 결과와 맞는 후보 */
  left4() { return [0, 1, 2, 3].filter((i) => this.open.every((k) => this.has(i, k) === this.has(this.X, k))); },
  answer(i) {
    if (!this.open.length) { msg('먼저 검사를 하나 이상 열어요.', 'no'); return; }
    const ok = i === this.X, sure = this.left4().length === 1, n = this.open.length;
    const add = ok ? (sure ? Math.max(1, 4 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else NU_STAT[this.left4().indexOf(i) < 0 ? 'read' : 'pick']++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const has = this.C[this.X].map((k) => this.KN[k]).join(', ');
    msg(ok ? (sure ? '정답! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : (this.left4().indexOf(i) < 0 ? '연 검사 결과와 맞지 않아요. ' : '검사가 더 필요했어요. ') + 'X에는 ' + has + '이(가) 있었어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.C || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.test(i))) { const k = this.KEYS[i]; if (this.open.indexOf(k) < 0) this.open.push(k); msg(this.prac ? '연습 · 색을 비교하고 후보를 골라요.' : '', ''); return; }
    for (let i = 0; i < 4; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.AN1; if (!this.C || !P) { cx.restore(); return; }
    this.box({ x: 40, y: 62, w: 1020, h: 66 }, '#22344c', '#ffd60a'); this.fit('음료 X는 어느 것일까? 필요한 검사만 열어요', 550, 108, 990, 36, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const key = this.KEYS[i], b = this.test(i), on = this.open.indexOf(key) >= 0;
      this.box(b, on ? '#2c2c2e' : '#0a66c2', on ? '#8e8e93' : '#fff'); this.fit(this.KN[key] + ' 검사' + (on ? ' ✓' : ''), b.x + b.w / 2, b.y + 46, b.w - 20, 31, '#fff', 900);
      const x = b.x + b.w / 2; this.box({ x: b.x, y: 222, w: b.w, h: 218 }, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
      if (on) {
        const pos = this.has(this.X, key);
        [[x - 60, false, '증류수'], [x + 60, pos, 'X']].forEach((v) => {
          P.tube(cx, v[0], 244, 64, 148, [[this.COL[key][v[1] ? 1 : 0], .66]], key === 'sugar' && v[1] ? .9 : 0);
          this.fit(v[2], v[0], 426, 110, 27, '#fff', 900);
        });
      } else { this.fit('?', x, 352, 100, 70, 'rgba(255,255,255,.35)', 900); this.fit('열지 않음', x, 410, 200, 25, 'rgba(255,255,255,.5)', 700); }
    }
    for (let i = 0; i < 4; i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + '후보 ' + '가나다라'[i], b.x + b.w / 2, b.y + 40, b.w - 20, 30, '#ffd60a', 900);
      const names = this.C[i].map((q) => this.KN[q]);
      if (names.length < 3) this.fit(names.join(' · '), b.x + b.w / 2, b.y + 98, b.w - 20, 33, '#fff', 900);
      else { this.fit(names.slice(0, 2).join(' · '), b.x + b.w / 2, b.y + 86, b.w - 20, 31, '#fff', 900); this.fit(names[2], b.x + b.w / 2, b.y + 128, b.w - 20, 31, '#fff', 900); }
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.nutri = function () {
  const S = NU_STAT;
  if (!S.read && !S.pick) return { hint: '필요한 검사를 잘 골라 읽었어요.' };
  return S.read >= S.pick ? { weak: '색 비교해 읽기', hint: '증류수와 색이 다르면 그 영양소가 있어요.' } : { weak: '검사 고르기', hint: '후보가 둘로 갈리는 검사를 먼저 열어요.' };
};
