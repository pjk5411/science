/* ---------- 빛과 파동 7차시 · 파도 관측소 (확신 걸기: 확신 1·2·3을 걸고 답. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   문제: 물 위의 점은 어떻게 움직일까 · 진폭 비교 · 파장 비교 · 진동수 비교(실제로 흔들림) · 파장/진폭을 나타낸 화살표 고르기
   점의 움직임은 답한 뒤에만 보임. 60초, 연습 2문제 */
const SURF_STAT = { move: 0, amp: 0, len: 0, freq: 0, mark: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="surf"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="surf"] .ghud,.gm[data-game="surf"] .ghud *{font-size:30px!important}.gm[data-game="surf"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="surf"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="surf"] .gnote{font-size:24px}.gm[data-game="surf"] .gside .small{font-size:23px}' +
    '.gm[data-game="surf"] .gb{min-height:68px;font-size:26px}.gm[data-game="surf"].playing .ghow{display:none}' +
    '#sc-game[data-game="surf"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="surf"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SURF = { gate: true, id: 'surf', title: '파도 관측소', link: '7차시 파동의 발생',
  how: '① 확신 1·2·3 가운데 하나를 걸어요. ② 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 모눈 한 칸은 모두 같아요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 마루에서 골까지를 진폭으로 골라서 틀렸어요. 다음에는 진동 중심에서부터 재 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  bet(i) { return { x: 300 + i * 190, y: 440, w: 170, h: 66 }; },
  ans(i) { const n = this.Q.opts.length, w = (1060 - (n - 1) * 14) / n; return { x: 20 + i * (w + 14), y: 522, w, h: 82 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('파도 관측소', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SURF._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in SURF_STAT) SURF_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SURF._pracDone) return; SURF._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  make(kind) {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = (a) => a.sort(() => Math.random() - .5);
    if (kind === 'move') {
      const opts = mix(['제자리에서 위아래로', '오른쪽으로 떠내려가요', '왼쪽으로 떠내려가요']);
      return { kind, A: R(2, 3), L: R(8, 10), px: R(10, 16), text: '물결이 오른쪽으로 퍼져요. 물에 뜬 공은?', opts, a: opts.indexOf('제자리에서 위아래로') };
    }
    if (kind === 'amp' || kind === 'len') {
      /* 진폭과 파장을 따로 정해, 하나가 크다고 다른 것도 크지 않게 */
      const same = Math.random() < .2, A = mix([1, 2, 3]).slice(0, 2), L = mix([4, 6, 10]).slice(0, 2);
      if (same) { if (kind === 'amp') A[1] = A[0]; else L[1] = L[0]; }
      const v = kind === 'amp' ? A : L;
      return { kind, A, L, text: kind === 'amp' ? '진폭이 더 큰 파동은?' : '파장이 더 긴 파동은?', opts: ['가', '나', '같아요'], a: v[0] > v[1] ? 0 : v[0] < v[1] ? 1 : 2 };
    }
    if (kind === 'freq') {
      const same = Math.random() < .2, f = mix([.5, 1, 1.5]).slice(0, 2); if (same) f[1] = f[0];
      const A = mix([40, 80]);
      return { kind, f, A, text: '두 공이 흔들려요. 진동수가 더 큰 쪽은?', opts: ['가', '나', '같아요'], a: f[0] > f[1] ? 0 : f[0] < f[1] ? 1 : 2 };
    }
    const want = Math.random() < .5 ? 'len' : 'amp', order = mix(['len', 'amp', 'half', 'double']);
    return { kind: 'mark', want, order, text: (want === 'len' ? '파장' : '진폭') + '을 나타낸 화살표는?', opts: ['㉠', '㉡', '㉢', '㉣'], a: order.indexOf(want) };
  },
  next() {
    this.round++; this.res = null; this.stake = 0; this.t = 0;
    if (!this.bag.length) this.bag = ['move', 'amp', 'len', 'freq', 'mark'].sort(() => Math.random() - .5);
    this.Q = this.make(this.prac ? (this.round === 1 ? 'amp' : 'mark') : this.bag.pop());
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else SURF_STAT[Q.kind]++; }
    this.res = { ok, i }; this.pause = ok ? 2.4 : 4.2; this.t = 0;
    const why = Q.kind === 'move' ? '매질은 제자리에서 진동해요.' : Q.kind === 'amp' ? '진폭은 중심에서 마루까지의 높이예요.' : Q.kind === 'len' ? '파장은 마루에서 다음 마루까지예요.' : Q.kind === 'freq' ? '같은 시간에 더 여러 번 흔들리는 쪽이에요.' : (Q.want === 'len' ? '마루에서 이웃한 마루까지예요.' : '진동 중심에서 마루까지예요.');
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < this.Q.opts.length; i++) if (hit(this.ans(i))) { this.answer(i); return; }
  },
  grid(x0, y0, nx, ny, g) { cx.strokeStyle = 'rgba(255,255,255,.1)'; cx.lineWidth = 1.5; for (let i = 0; i <= nx; i++) { cx.beginPath(); cx.moveTo(x0 + i * g, y0); cx.lineTo(x0 + i * g, y0 + ny * g); cx.stroke(); } for (let j = 0; j <= ny; j++) { cx.beginPath(); cx.moveTo(x0, y0 + j * g); cx.lineTo(x0 + nx * g, y0 + j * g); cx.stroke(); } },
  mid(x0, x1, y) { cx.save(); cx.setLineDash([12, 9]); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(x0, y); cx.lineTo(x1, y); cx.stroke(); cx.restore(); },
  wave(x0, x1, y, A, L, ph) { cx.strokeStyle = '#59c8ff'; cx.lineWidth = 6; cx.beginPath(); for (let x = x0; x <= x1; x += 3) { const v = y - A * Math.sin(6.2831853 * ((x - x0) / L - ph)); if (x > x0) cx.lineTo(x, v); else cx.moveTo(x, v); } cx.stroke(); },
  ball(x, y, col) { cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, 19, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke(); },
  arr(x, y, x2, y2, col) { const a = Math.atan2(y2 - y, x2 - x); cx.strokeStyle = col; cx.fillStyle = col; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x2, y2); cx.stroke(); for (const [px, py, d] of [[x2, y2, a], [x, y, a + Math.PI]]) { cx.beginPath(); cx.moveTo(px, py); cx.lineTo(px - 15 * Math.cos(d - .45), py - 15 * Math.sin(d - .45)); cx.lineTo(px - 15 * Math.cos(d + .45), py - 15 * Math.sin(d + .45)); cx.closePath(); cx.fill(); } },
  scene() {
    const Q = this.Q, r = this.res;
    if (Q.kind === 'move') {
      const g = 40, x0 = 70, y = 260, ph = r ? this.t * .45 : 0, bx = x0 + Q.px * g, L = Q.L * g, by = y - Q.A * g * Math.sin(6.2831853 * ((bx - x0) / L - ph));
      this.grid(x0, 100, 24, 8, g); this.mid(x0, x0 + 24 * g, y); this.wave(x0, x0 + 24 * g, y, Q.A * g, L, ph);
      if (r) { cx.save(); cx.setLineDash([8, 8]); cx.strokeStyle = '#7cf29a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx, y - Q.A * g); cx.lineTo(bx, y + Q.A * g); cx.stroke(); cx.restore(); }
      this.ball(bx, by - 8, '#ff8a3d'); this.arr2(440, 404, 660, 404);
    } else if (Q.kind === 'amp' || Q.kind === 'len') {
      [0, 1].forEach((i) => { const g = 26, y = 180 + i * 172, x0 = 100; this.grid(x0, y - 78, 36, 6, g); this.mid(x0, x0 + 36 * g, y); this.wave(x0, x0 + 36 * g, y, Q.A[i] * g, Q.L[i] * g, 0); this.fit(['가', '나'][i], 56, y + 14, 60, 40, '#fff', 900); });
    } else if (Q.kind === 'freq') {
      [0, 1].forEach((i) => { const x = 370 + i * 360, y = 262, v = y - Q.A[i] * Math.sin(6.2831853 * Q.f[i] * this.t); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x, y - 100); cx.lineTo(x, y + 100); cx.stroke(); this.mid(x - 110, x + 110, y); this.ball(x, v, '#59c8ff'); this.fit(['가', '나'][i], x, 400, 80, 42, '#fff', 900); });
    } else {
      const g = 40, x0 = 150, y = 272, A = 3 * g, L = 8 * g, c1 = x0 + L / 4, c2 = c1 + L, tr = x0 + L * 3 / 4, c3 = c2 + L;
      this.grid(x0, 112, 20, 8, g); this.mid(x0, x0 + 20 * g, y); this.wave(x0, x0 + 20 * g, y, A, L, 0);
      const pos = { len: [c1, y - A - 24, c2, y - A - 24, (c1 + c2) / 2, y - A - 40], amp: [c3, y - A, c3, y, c3 + 34, y - A / 2 + 12], half: [c1, y + A + 24, tr, y + A + 24, (c1 + tr) / 2, y + A + 14], double: [tr + L, y - A, tr + L, y + A, tr + L - 34, y + A / 2 + 12] };
      Q.order.forEach((k, i) => { const p = pos[k], col = r && i === Q.a ? '#7cf29a' : '#ffd60a'; this.arr(p[0], p[1], p[2], p[3], col); this.fit(Q.opts[i], p[4], p[5], 50, 34, col, 900); });
    }
  },
  arr2(x, y, x2) { cx.strokeStyle = '#9fd3ff'; cx.fillStyle = '#9fd3ff'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x2 - 14, y); cx.stroke(); cx.beginPath(); cx.moveTo(x2 + 8, y); cx.lineTo(x2 - 16, y - 13); cx.lineTo(x2 - 16, y + 13); cx.closePath(); cx.fill(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.Q) { cx.restore(); return; }
    this.scene();
    this.fit(this.Q.text, 550, 72, 1040, 32, '#fff', 900);
    this.fit('확신 걸기', 190, 484, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.Q.opts.forEach((o, i) => { const b = this.ans(i), r = this.res, right = r && i === this.Q.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#0a84ff', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#fff'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o, b.x + b.w / 2, b.y + 53, b.w - 16, 34, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.surf = function () {
  const S = SURF_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '파동의 모습을 잘 읽었어요.' };
  return { move: { weak: '매질의 움직임', hint: '파동은 나아가도 물은 제자리에서 오르내려요.' }, amp: { weak: '진폭 비교', hint: '진동 중심에서 마루까지의 높이를 비교해요.' }, len: { weak: '파장 비교', hint: '마루에서 다음 마루까지 몇 칸인지 세어요.' }, freq: { weak: '진동수', hint: '흔들리는 폭이 아니라 같은 시간에 몇 번 흔들리는지 봐요.' }, mark: { weak: '파장과 진폭 찾기', hint: '파장은 옆으로 마루에서 마루, 진폭은 중심에서 마루까지예요.' } }[top];
};
