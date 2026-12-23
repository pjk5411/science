/* ---------- 빛과 파동 10차시 · 울음소리 수사대 (사건 추리) ----------
   기준 소리(리코더)와 견준 말 증거(세기 · 높낮이 · 악기)를 하나씩 열고, 후보 네 모양 가운데 알맞은 것을 고름.
   점수 4 − 연 증거 수. 연 증거만으로 하나로 좁혀지지 않는데 맞히면 1점, 틀리면 −1. 60초, 연습 1문제. 모양은 lt9-core.js(LT9) */
const CRY_STAT = { amp: 0, freq: 0, ins: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="cry"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="cry"] .ghud,.gm[data-game="cry"] .ghud *{font-size:30px!important}.gm[data-game="cry"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="cry"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="cry"] .gnote{font-size:24px}' +
    '.gm[data-game="cry"] .gb{min-height:68px;font-size:26px}.gm[data-game="cry"].playing .ghow{display:none}' +
    '#sc-game[data-game="cry"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="cry"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const CRY = { gate: true, id: 'cry', title: '울음소리 수사대', link: '10차시 소리의 표현',
  how: '수수께끼 소리는 어떤 모양일까요? 증거를 눌러 열고, 기준 소리와 비교해 후보 ㉠~㉣ 가운데 하나를 골라요. 증거를 적게 열고 맞힐수록 점수가 높아요(4 − 연 수). 증거가 모자란데 맞히면 1점, 틀리면 −1점. 첫 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 높은 소리를 위아래 폭이 큰 것으로 골라서 틀렸어요. 높낮이는 되풀이 횟수를 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  clue(i) { return { x: 390, y: 62 + i * 58, w: 690, h: 50 }; },
  cand(i) { return { x: 20 + (i % 2) * 535, y: 242 + Math.floor(i / 2) * 186, w: 525, h: 176 }; },
  wave(x0, x1, mid, A, cyc, ins, col, lw) { const L = window.LT9; cx.strokeStyle = col; cx.lineWidth = lw || 4; cx.lineJoin = 'round'; cx.beginPath(); for (let x = x0; x <= x1; x += 2) { const y = mid - A * L.shape(ins, cyc * (x - x0) / (x1 - x0)); if (x > x0) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); },
  draws(v, x0, x1, mid, col) { this.wave(x0, x1, mid, v.amp ? 62 : 24, v.freq ? 6 : 2.5, v.ins ? 'vio' : 'rec', col); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('울음소리 수사대', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !CRY._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in CRY_STAT) CRY_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 눌러 열어요.' : '증거를 열고 후보를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CRY._pracDone) return; CRY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [false, false, false];
    const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const all = mix([0, 1, 2, 3, 4, 5, 6, 7].map((n) => ({ amp: n & 1, freq: (n >> 1) & 1, ins: (n >> 2) & 1 })));
    this.C = all.slice(0, 4); this.a = Math.floor(Math.random() * 4);
    const t = this.C[this.a];
    this.text = [t.amp ? '기준보다 큰 소리였다' : '기준보다 작은 소리였다', t.freq ? '기준보다 높은 소리였다' : '기준보다 낮은 소리였다', t.ins ? '기준과 다른 악기였다' : '기준과 같은 악기였다'];
  },
  keys: ['amp', 'freq', 'ins'],
  names: ['증거 1 · 세기', '증거 2 · 높낮이', '증거 3 · 악기'],
  left2() { const t = this.C[this.a]; return this.C.filter((c) => this.keys.every((k, i) => !this.open[i] || c[k] === t[k])).length; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.clue(i))) { this.open[i] = true; return; }
    for (let i = 0; i < 4; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  answer(i) {
    const ok = i === this.a, n = this.open.filter(Boolean).length, sure = this.left2() === 1;
    const s = ok ? (sure ? 4 - n : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + s); if (ok) this.hit++; else this.keys.forEach((k) => { if (this.C[i][k] !== this.C[this.a][k]) CRY_STAT[k]++; }); }
    this.res = { ok, i }; this.open = [true, true, true]; this.pause = ok ? 2.4 : 4;
    msg(ok ? '해결! +' + s + '점' + (sure ? '' : ' (증거가 모자랐어요)') : '아쉬워요. 폭은 세기, 횟수는 높낮이, 모양은 악기를 봐요.', ok ? 'ok' : 'no');
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.C || !window.LT9) { cx.restore(); return; }
    this.box({ x: 20, y: 62, w: 355, h: 166 }, '#05100c', '#59c8ff'); this.wave(34, 361, 160, 42, 4, 'rec', '#59c8ff'); this.fit('기준 소리', 198, 96, 300, 28, '#59c8ff', 900);
    for (let i = 0; i < 3; i++) { const b = this.clue(i), on = this.open[i]; this.box(b, on ? '#3a2f10' : '#2c2c2e', on ? '#ffd60a' : '#8e8e93'); this.fit(on ? this.names[i] + ' : ' + this.text[i] : this.names[i] + ' (눌러서 열기)', b.x + b.w / 2, b.y + 35, b.w - 20, 28, on ? '#ffd60a' : '#fff', 900); }
    for (let i = 0; i < 4; i++) { const b = this.cand(i), r = this.res, right = r && i === this.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#10331f' : wrong ? '#3a1614' : '#05100c', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8fb4ff'); this.draws(this.C[i], b.x + 70, b.x + b.w - 16, b.y + b.h / 2, '#7cf29a'); this.fit(['㉠', '㉡', '㉢', '㉣'][i], b.x + 36, b.y + b.h / 2 + 14, 50, 40, '#fff', 900); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.cry = function () {
  const S = CRY_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '증거를 파동의 모습과 잘 연결했어요.' };
  return { amp: { weak: '세기와 진폭', hint: '큰 소리는 위아래 폭이 커요.' }, freq: { weak: '높낮이와 진동수', hint: '높은 소리는 같은 시간에 더 여러 번 되풀이돼요.' }, ins: { weak: '음색과 파형', hint: '악기가 다르면 곡선의 생긴 모양이 달라요.' } }[top];
};
