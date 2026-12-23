/* ---------- 빛과 파동 5차시 · 숨은 색 탐정 (사건 추리: 조명 카드를 적게 열고 물체의 진짜 색 알아맞히기) ----------
   빨간·초록·파란 조명 아래 모습만 보여 줌. 까닭이 하나로 정해질 만큼 열고 맞히면 5 − 연 장수, 근거가 모자란데 맞히면 1점, 틀리면 −1.
   60초, 첫 사건은 연습. 색에는 늘 이름을 함께 씀. 그림 도구는 lt5-core.js(LT5) */
const HUE_STAT = { R: 0, G: 0, B: 0, W: 0, K: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="hue"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="hue"] .ghud,.gm[data-game="hue"] .ghud *{font-size:30px!important}.gm[data-game="hue"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="hue"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="hue"] .gnote{font-size:24px}.gm[data-game="hue"] .gside .small{font-size:23px}' +
    '.gm[data-game="hue"] .gb{min-height:68px;font-size:26px}.gm[data-game="hue"].playing .ghow{display:none}' +
    '#sc-game[data-game="hue"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hue"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const HUE_C = ['R', 'G', 'B', 'W', 'K'];
const HUE_L = ['R', 'G', 'B'];
const HUE = { gate: true, id: 'hue', title: '숨은 색 탐정', link: '5차시 물체의 색',
  how: '① 흰색 빛 아래에서 이 물체는 무슨 색일까요? ② 조명 카드를 눌러 그 조명 아래 모습을 봐요(적게 열수록 점수가 커요). ③ 진짜 색을 골라요. 첫 사건은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 두 장만 열어도 알 수 있는 경우가 많아요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 검게 보인 한 장만 보고 검은색이라고 골랐어요. 다른 조명도 켜 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  cardB(i) { return { x: 20 + i * 357, y: 320, w: 346, h: 122 }; },
  ansB(i) { return { x: 20 + i * 214, y: 484, w: 204, h: 96 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('숨은 색 탐정', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !HUE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in HUE_STAT) HUE_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 조명을 켜 보고 진짜 색을 골라요.' : '조명을 적게 켜고 알아내요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '알아낸 물체 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HUE._pracDone) return; HUE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = {};
    if (!this.bag.length) this.bag = HUE_C.slice().sort(() => Math.random() - .5);
    let c = this.prac ? 'R' : this.bag.pop(); if (!this.prac && c === this.last) c = HUE_C[(HUE_C.indexOf(c) + 1) % 5];
    this.last = c; this.C = c; this.obj = ['berry', 'cactus', 'pot', 'cup'][Math.floor(Math.random() * 4)];
  },
  enough() { const L = window.LT5; return HUE_C.filter((c) => HUE_L.every((l) => !this.open[l] || L.look(c, l) === L.look(this.C, l))).length === 1; },
  answer(i) {
    const ok = HUE_C[i] === this.C, n = Object.keys(this.open).length, en = this.enough(), add = ok ? (en ? 5 - n : 1) : -1, N = window.LT5.NAME;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else HUE_STAT[this.C]++; }
    this.res = { ok, i }; this.pause = ok ? 2.6 : 4;
    const why = this.C === 'W' ? '흰 물체는 모든 조명의 색으로 보여요.' : this.C === 'K' ? '검은 물체는 어느 조명에서도 검게 보여요.' : N[this.C] + ' 물체는 ' + N[this.C] + ' 빛에서만 색이 보여요.';
    msg(ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') + why : why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.C || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.cardB(i))) { this.open[HUE_L[i]] = true; return; }
    for (let i = 0; i < 5; i++) if (hit(this.ansB(i))) { this.answer(i); return; }
  },
  /* 물체를 겉보기 색 하나로 그림 */
  thing(x, y, col, hidden) {
    const L = window.LT5;
    cx.save(); cx.translate(x, y);
    const g = col ? L.fill(cx, col, 0, 0, 60) : '#3a4358';
    cx.fillStyle = g; cx.strokeStyle = 'rgba(180,200,235,.6)'; cx.lineWidth = 2.5; cx.beginPath();
    if (this.obj === 'berry') cx.arc(0, 0, 60, 0, 6.2832);
    else if (this.obj === 'cactus') { cx.roundRect(-24, -62, 48, 124, 24); cx.roundRect(-58, -26, 26, 58, 13); cx.roundRect(32, -44, 26, 58, 13); }
    else if (this.obj === 'pot') { cx.moveTo(-58, -44); cx.lineTo(58, -44); cx.lineTo(40, 58); cx.lineTo(-40, 58); cx.closePath(); }
    else { cx.roundRect(-44, -50, 88, 108, 16); cx.moveTo(44, -22); cx.arc(46, 2, 24, -1.45, 1.45); }
    cx.fill(); cx.stroke(); cx.restore();
    if (hidden) this.fit('?', x, y + 20, 80, 56, '#ffd60a', 900);
  },
  draw() {
    const k = this.k(), L = window.LT5; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#06080d'; cx.fillRect(0, 0, 1100, 619);
    if (!this.C || !L) { cx.restore(); return; }
    this.thing(550, 160, this.res ? this.C : null, !this.res);
    this.fit(this.res ? '흰색 빛 아래 : ' + L.NAME[this.C] : '흰색 빛 아래에서는 무슨 색?', 550, 280, 700, 32, '#fff', 900);
    const LN = { R: '빨간 조명', G: '초록 조명', B: '파란 조명' };
    for (let i = 0; i < 3; i++) {
      const b = this.cardB(i), l = HUE_L[i], on = this.res || this.open[l], a = L.look(this.C, l);
      this.box(b.x, b.y, b.w, b.h, on ? '#1b2537' : '#22406e', L.HEX[l]);
      this.fit(LN[l], b.x + b.w / 2, b.y + 44, b.w - 24, 30, L.HEX[l], 900);
      if (on) { cx.fillStyle = L.fill(cx, a, b.x + 70, b.y + 84, 24); cx.beginPath(); cx.arc(b.x + 70, b.y + 84, 24, 0, 7); cx.fill(); cx.strokeStyle = '#8fa4c2'; cx.lineWidth = 2; cx.stroke(); this.fit(a === 'K' ? '검게 보임' : L.NAME[a] + '으로 보임', b.x + 208, b.y + 94, 220, 28, '#fff', 800); }
      else this.fit('눌러서 켜기', b.x + b.w / 2, b.y + 92, b.w - 24, 28, '#e4f0ff', 800);
    }
    for (let i = 0; i < 5; i++) {
      const b = this.ansB(i), c = HUE_C[i], r = this.res, right = r && c === this.C, wrong = r && r.i === i && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      cx.fillStyle = L.HEX[c]; cx.fillRect(b.x + 62, b.y + 14, 80, 22); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.strokeRect(b.x + 62, b.y + 14, 80, 22);
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + L.NAME[c], b.x + b.w / 2, b.y + 76, b.w - 16, 32, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hue = function () {
  const S = HUE_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '반사하는 빛으로 색을 잘 찾았어요.' };
  return top === 'W' ? { weak: '흰 물체', hint: '흰 물체는 켠 조명의 색으로 보여요.' } : top === 'K' ? { weak: '검은 물체', hint: '한 조명에서 검게 보인 것만으로는 몰라요. 세 조명에서 모두 검어야 검은 물체예요.' } : { weak: '색이 있는 물체', hint: '자기 색과 같은 빛이 있을 때만 색이 보여요.' };
};
