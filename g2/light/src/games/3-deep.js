/* ---------- 빛과 파동 3차시 · 거울 속 좌표 (확신 걸기: 확신 1·2·3을 걸고 답. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   문제: 상의 자리 고르기 · 물체와 상 사이의 칸 수 · 다가가거나 멀어질 때 · 작은 거울로 보일까(반사 법칙으로 계산)
   상의 자리와 빛의 길은 답한 뒤에만 보임. 60초, 연습 2문제. 그림 도구는 lt2-core.js·lt3-core.js */
const DEEP_STAT = { place: 0, dist: 0, size: 0, see: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="deep"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="deep"] .ghud,.gm[data-game="deep"] .ghud *{font-size:30px!important}.gm[data-game="deep"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="deep"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="deep"] .gnote{font-size:24px}.gm[data-game="deep"] .gside .small{font-size:23px}' +
    '.gm[data-game="deep"] .gb{min-height:68px;font-size:26px}.gm[data-game="deep"].playing .ghow{display:none}' +
    '#sc-game[data-game="deep"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="deep"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const DEEP = { gate: true, id: 'deep', title: '거울 속 좌표', link: '3차시 거울 속 모습',
  how: '① 확신 1·2·3 가운데 하나를 걸어요. ② 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 모눈 한 칸은 모두 같아요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 상의 자리를 거울 면에 골라서 틀렸어요. 다음에는 거울 뒤로 같은 칸 수를 세어 볼래요.',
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
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('거울 속 좌표', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !DEEP._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in DEEP_STAT) DEEP_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (DEEP._pracDone) return; DEEP._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  make(kind) {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = (a) => a.sort(() => Math.random() - .5);
    if (kind === 'place') {
      const d = R(2, 5), row = R(2, 4), good = { d: d, row }, cand = mix([good, { d: 0, row }, { d: d + 3, row }, { d: d, row: row > 2 ? row - 2 : row + 2 }]);
      return { kind, d, row, cand, text: '이 물체의 상은 어디에 있는 것처럼 보일까?', opts: ['㉠', '㉡', '㉢', '㉣'], a: cand.indexOf(good) };
    }
    if (kind === 'dist') {
      const d = R(2, 7), type = R(0, 2), m = R(1, d - 1);
      const val = type === 0 ? 2 * d : type === 1 ? 2 * (d - m) : 2 * (d + m);
      const text = type === 0 ? '거울에서 ' + d + '칸 앞의 물체. 물체와 상 사이는?' : '거울 ' + d + '칸 앞에서 ' + m + '칸 ' + (type === 1 ? '다가갔어요' : '멀어졌어요') + '. 물체와 상 사이는?';
      const base = type === 0 ? d : type === 1 ? d - m : d + m, set = new Set([val, base, type === 0 ? 4 * d : 2 * d, val + 1]); let x = val + 2; while (set.size < 4) set.add(x++);
      const nums = [...set].sort((a, b) => a - b);
      return { kind, d: base, row: 3, text, opts: nums.map((v) => v + '칸'), a: nums.indexOf(val) };
    }
    if (kind === 'size') {
      const far = Math.random() < .5;
      return { kind, d: R(2, 5), row: 3, far, text: '물체를 거울에' + (far ? '서 더 멀리' : ' 더 가까이') + ' 옮기면, 상의 실제 크기는?', opts: ['작아져요', '그대로예요', '커져요'], a: 1 };
    }
    /* 작은 거울: 눈(왼쪽 아래)에 상이 보이려면, 상과 눈을 잇는 선이 거울을 지나야 함 */
    const yes = Math.random() < .5; let q, g = 0;
    do { const d = R(2, 5), row = R(0, 2), eye = { d: R(2, 5), row: R(4, 5) }, top = R(0, 4) + .0, len = 2;
      const hy = row + (eye.row - row) * d / (d + eye.d); q = { kind, d, row, eye, top, len, hy, see: hy > top + .25 && hy < top + len - .25, miss: hy < top - .35 || hy > top + len + .35 }; g++;
    } while (g < 300 && !(yes ? q.see : q.miss));
    q.text = '작은 거울이에요. 눈은 이 물체의 상을 볼 수 있을까?'; q.opts = ['볼 수 있어요', '볼 수 없어요']; q.a = q.see ? 0 : 1; return q;
  },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (!this.bag.length) this.bag = ['place', 'dist', 'size', 'see'].sort(() => Math.random() - .5);
    this.Q = this.make(this.prac ? (this.round === 1 ? 'place' : 'see') : this.bag.pop());
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else DEEP_STAT[Q.kind]++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const why = Q.kind === 'place' ? '거울 뒤로 같은 칸 수인 곳이에요.' : Q.kind === 'dist' ? '물체에서 거울까지의 두 배예요.' : Q.kind === 'size' ? '상의 크기는 늘 물체와 같아요.' : (Q.see ? '반사하는 곳에 거울이 있어요.' : '반사해야 할 곳에 거울이 없어요.');
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < this.Q.opts.length; i++) if (hit(this.ans(i))) { this.answer(i); return; }
  },
  scene() {
    const Q = this.Q, L3 = window.LT3, L = window.LT2, MX = 550, S = 56, Y = (r) => 130 + r * S, X = (d) => MX - d * S, show = !!this.res;
    L3.grid(cx, 110, 102, 990, 438, S, MX);
    const see = Q.kind === 'see', y0 = see ? Y(Q.top) : 108, y1 = see ? Y(Q.top + Q.len) : 432;
    cx.fillStyle = '#bfe0ef'; cx.fillRect(MX - 6, y0, 12, y1 - y0); this.fit('거울', MX, 98, 100, 26, '#bfe6ff');
    const ox = X(Q.d), oy = Y(Q.row);
    if (see) {
      const ex = X(Q.eye.d), ey = Y(Q.eye.row), hy = Y(Q.hy);
      if (show) {
        cx.save(); cx.setLineDash([11, 9]); cx.strokeStyle = '#9fd3ff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(MX, hy); cx.lineTo(MX + Q.d * S, oy); cx.stroke(); cx.restore();
        if (Q.see) { L.beam(cx, ox, oy, MX, hy, 1); L.beam(cx, MX, hy, ex, ey, 1); } else { L.beam(cx, ox, oy, MX, hy, .5); cx.fillStyle = '#ff5a46'; cx.beginPath(); cx.arc(MX, hy, 11, 0, 7); cx.fill(); }
        L3.candle(cx, MX + Q.d * S, oy + 26, 56, true, .5);
      }
      L3.topEye(cx, ex, ey, Math.atan2(hy - ey, MX - ex), 22); this.fit('눈', ex - 56, ey + 9, 60, 28, '#fff');
    }
    L3.candle(cx, ox, oy + 26, 56, true); this.fit('물체', ox - 62, oy + 8, 80, 26, '#ffd60a');
    if (Q.kind === 'place') Q.cand.forEach((v, i) => {
      const x = MX + v.d * S, y = Y(v.row), good = show && i === Q.a;
      cx.fillStyle = good ? '#1f7a44' : '#2c3a4d'; cx.beginPath(); cx.arc(x, y, 25, 0, 7); cx.fill(); cx.strokeStyle = good ? '#7cf29a' : '#fff'; cx.lineWidth = 3; cx.stroke();
      this.fit(Q.opts[i], x, y + 11, 46, 32, '#fff', 900);
    });
    else if (show && !see) L3.candle(cx, MX + Q.d * S, oy + 26, 56, true, .5);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.Q) { cx.restore(); return; }
    this.scene();
    this.fit(this.Q.text, 550, 68, 1040, 32, '#fff', 900);
    this.fit('확신 걸기', 190, 484, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.Q.opts.forEach((o, i) => { const b = this.ans(i), r = this.res, right = r && i === this.Q.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#0a84ff', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#fff'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o, b.x + b.w / 2, b.y + 53, b.w - 16, 34, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.deep = function () {
  const S = DEEP_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '거울 뒤의 자리를 잘 읽었어요.' };
  return { place: { weak: '상의 자리', hint: '거울 뒤로, 물체와 마주 보는 곳에 같은 칸 수를 세어요.' }, dist: { weak: '물체와 상 사이의 거리', hint: '거울까지의 거리를 구한 뒤 두 배로 해요.' }, size: { weak: '상의 크기', hint: '눈에 작게 보여도 상의 크기는 물체와 같아요.' }, see: { weak: '거울로 보이는 범위', hint: '입사각과 반사각이 같은 곳에 거울이 있어야 보여요.' } }[top];
};
