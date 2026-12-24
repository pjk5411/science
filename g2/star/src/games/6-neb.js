/* ---------- 별과 우주 6차시 · 구름·별 무리 정체 수사대 (사건 추리: 단서를 적게 열고 맞힐수록 높은 점수) ----------
   핵심 관계: 빛이 보이는 까닭(스스로·튕김·가림)과 모여 있는 모습으로 성운 3가지·성단 2가지를 가른다.
   단서 하나로는 늘 두 가지 이상이 남고, 네 단서를 모두 열면 하나만 남게 문제를 만든다.
   만든 사람: jaeverse 과학 박재국 */
const NB_STAT = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="neb"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="neb"] .ghud,.gm[data-game="neb"] .ghud *{font-size:30px!important}.gm[data-game="neb"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="neb"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="neb"] .gnote{font-size:24px}.gm[data-game="neb"] .gside .small{font-size:23px}' +
    '.gm[data-game="neb"] .gb{min-height:68px;font-size:26px}.gm[data-game="neb"].playing .ghow{display:none}' +
    '#sc-game[data-game="neb"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="neb"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const NEB = { gate: true, id: 'neb', title: '구름·별 무리 정체 수사대', link: '6차시 성운과 성단',
  how: '① 단서 카드를 눌러 열어요. ② 정체라고 생각하는 카드를 눌러요. 단서를 적게 열고 맞힐수록 점수가 높아요(5 − 연 수). 틀리면 −1점. 첫 두 사건은 연습이에요.',
  note: '연 단서만으로 하나를 정할 수 없는데 맞히면 1점이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 밝게 보인다는 단서만 보고 방출 성운을 골랐어요. 다음에는 스스로 빛나는지까지 확인할래요.',
  NM: [['방출', '성운'], ['반사', '성운'], ['암흑', '성운'], ['산개', '성단'], ['구상', '성단']],
  /* [첫 줄, 둘째 줄, 해당하는 것(0 방출 1 반사 2 암흑 3 산개 4 구상)] */
  CLUES: [
    ['뿌연 구름처럼', '밝게 보여요', [0, 1]],
    ['구름 모양으로', '퍼져 보여요', [0, 1, 2]],
    ['곁의 별 덕분에', '밝게 보여요', [0, 1]],
    ['기체와 티끌 같은', '성간 물질이에요', [0, 1, 2]],
    ['스스로 빛을', '내지는 않아요', [1, 2]],
    ['티끌이 별빛의', '길을 바꾸거나 막아요', [1, 2]],
    ['붉은빛이', '눈에 띄기도 해요', [0, 4]],
    ['자외선을 많이 내는', '별이 있기도 해요', [0, 3]],
    ['푸른빛이', '눈에 띄어요', [1, 3]],
    ['주로 우리은하의', '나선팔에 있어요', [0, 1, 2, 3]],
    ['곁에서 비춰 주는 빛이', '없어도 알아볼 수 있어요', [2, 3, 4]],
    ['별 하나하나가', '모여 있어요', [3, 4]],
    ['별이 수만 개', '모인 것도 있어요', [3, 4]]
  ],
  meet(C, open) { return [0, 1, 2, 3, 4].filter((i) => open.every((k) => C[k][2].indexOf(i) >= 0)); },
  make(prev) {
    let x; do { x = Math.floor(Math.random() * 5); } while (x === prev);
    const pool = this.CLUES.filter((c) => c[2].indexOf(x) >= 0);
    for (let n = 0; n < 4000; n++) {
      const C = pool.slice().sort(() => Math.random() - .5).slice(0, 4);
      if (C.length === 4 && this.meet(C, [0, 1, 2, 3]).length === 1) return { x, C };
    }
    return { x: 0, C: [this.CLUES[0], this.CLUES[6], this.CLUES[7], this.CLUES[3]] };
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, dash) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; if (dash) cx.setLineDash(dash); cx.stroke(); cx.setLineDash([]); } },
  clue(i) { return { x: 30 + (i % 2) * 528, y: 76 + Math.floor(i / 2) * 134, w: 512, h: 122 }; },
  sus(i) { return { x: 30 + i * 211, y: 382, w: 196, h: 158 }; },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 47, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky();
    this.box({ x: 170, y: 190, w: 760, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('정체 수사대', 550, 298, 700, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 700, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !NEB._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in NB_STAT) NB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.Q = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 먼저 열어요.' : '단서를 열고 정체를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (NEB._pracDone) return; NEB._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.open = []; this.Q = this.make(this.Q ? this.Q.x : -1); },
  name(i) { return this.NM[i][0] + ' ' + this.NM[i][1]; },
  answer(i) {
    if (!this.open.length) { msg('단서를 하나 이상 열어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.x, sure = this.meet(Q.C, this.open).length === 1, add = ok ? (sure ? 5 - this.open.length : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else NB_STAT[Q.x]++; }
    const bad = ok ? -1 : [...this.open, 0, 1, 2, 3].find((k) => Q.C[k][2].indexOf(i) < 0);
    this.res = { ok, i, sure, add, bad }; this.pause = ok ? 2.8 : 5;
    msg(ok ? (sure ? '해결! +' + add + '점' : '맞았지만 근거가 모자랐어요. +1점') : '정체는 ' + this.name(Q.x) + '. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { if (this.open.indexOf(i) < 0) { this.open.push(i); msg(''); } return; }
    for (let i = 0; i < 5; i++) if (hit(this.sus(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    for (let i = 0; i < 4; i++) {
      const b = this.clue(i), on = this.open.indexOf(i) >= 0 || !!r, mid = b.x + b.w / 2;
      if (!on) { this.box(b, 'rgba(44,44,46,.95)', '#ffd60a', [9, 7]); this.fit('단서 ' + (i + 1), mid, b.y + 56, b.w - 30, 38, '#fff', 900); this.fit('눌러서 열기', mid, b.y + 100, b.w - 30, 28, '#ffd60a', 800); continue; }
      const bad = r && r.bad === i, seen = this.open.indexOf(i) >= 0, t = Q.C[i];
      this.box(b, bad ? '#5a241f' : 'rgba(10,20,38,.96)', bad ? '#ffb4a8' : seen ? '#ffd60a' : '#4d6488');
      this.fit(t[0], mid, b.y + 52, b.w - 26, 36, seen ? '#fff' : '#a9b4c6', 900); this.fit(t[1], mid, b.y + 98, b.w - 26, 36, seen ? '#fff' : '#a9b4c6', 900);
    }
    this.fit(r ? '정체는?' : '정체를 골라요 · 지금 맞히면 ' + (this.open.length ? 5 - this.open.length + '점' : '? 점 (단서를 열어요)'), 550, 364, 1000, 28, '#ffd60a', 900);
    for (let i = 0; i < 5; i++) {
      const b = this.sus(i), right = r && i === Q.x, wrong = r && i === r.i && !r.ok, mid = b.x + b.w / 2;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.NM[i][0], mid, b.y + 72, b.w - 20, 46, '#fff', 900);
      this.fit(this.NM[i][1], mid, b.y + 124, b.w - 20, 40, i < 3 ? '#ffb4c0' : '#ffd60a', 900);
    }
    this.box({ x: 30, y: 552, w: 1040, h: 56 }, 'rgba(5,10,18,.88)', 0);
    let line = '빛이 보이는 까닭과 모여 있는 모습을 떠올려요';
    if (r) line = r.ok ? (r.sure ? '✓ 단서 ' + this.open.length + '장으로 ' + this.name(Q.x) + '을 찾았어요' : '연 단서만으로는 ' + this.meet(Q.C, this.open).map((i) => this.NM[i][0]).join(', ') + ' 모두 가능했어요') : this.name(r.i) + '은 빨간 단서에 맞지 않아요';
    this.fit(line, 550, 590, 1000, 28, r ? (r.ok ? '#7cf29a' : '#ffb4a8') : 'rgba(255,255,255,.7)', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.neb = function () {
  const S = NB_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '성운과 성단을 잘 구별했어요.' };
  return { 0: { weak: '방출 성운', hint: '뜨거운 별의 빛을 받아 기체가 스스로 빛을 내요.' }, 1: { weak: '반사 성운', hint: '스스로 빛나지 않고 곁의 별빛을 튕겨 내요.' }, 2: { weak: '암흑 성운', hint: '뒤에서 오는 별빛을 가로막아 어둡게 보여요.' }, 3: { weak: '산개 성단', hint: '수십~수만 개의 별이 엉성하게 모여 있고 나선팔에 많아요.' }, 4: { weak: '구상 성단', hint: '수만~수십만 개의 별이 공 모양으로 빽빽해요.' } }[top];
};
