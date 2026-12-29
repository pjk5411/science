/* ---------- 운동과 에너지 8차시 · 폭죽 높이 맞추기 (손맛 조준: 꾹 눌러 처음 속력을 올리고 손을 떼면 쏘아 올림) ----------
   핵심 관계: 공기 저항이 없을 때 처음 운동 에너지 = 가장 높은 곳의 위치 에너지 → 높이는 속력의 제곱에 비례하고 질량과 관계없다.
   첫 번에 0.6 m/s 안이면 3점, 1.5 m/s 안이면 2점, 두 번째에 1.5 m/s 안이면 1점. 60초, 연습 2문제. 7차시(보스전)와 다른 방식.
   올라간 높이와 터지는 모습은 손을 뗀 뒤에만 나옴. */
const FW_STAT = { x: 0, d: 0, m: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="fwork"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="fwork"] .ghud,.gm[data-game="fwork"] .ghud *{font-size:30px!important}.gm[data-game="fwork"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="fwork"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="fwork"] .gnote{font-size:24px}.gm[data-game="fwork"] .gside .small{font-size:23px}' +
    '.gm[data-game="fwork"] .gb{min-height:68px;font-size:26px}.gm[data-game="fwork"].playing .ghow{display:none}' +
    '#sc-game[data-game="fwork"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="fwork"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FWORK = { gate: true, id: 'fwork', title: '폭죽 높이 맞추기', link: '8차시 운동 예측하기',
  how: '기준 폭죽의 처음 속력과 높이를 보고, 목표 높이에서 터지려면 처음 속력이 얼마여야 하는지 구해요. 「꾹 눌러 속력 올리기」를 누르다가 알맞은 속력에서 손을 떼요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요. 공기 저항은 없다고 봐요.',
  note: '60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 높이가 4배라서 속력도 4배로 했더니 너무 높이 갔어요. 속력은 2배면 돼요.',
  Q: {
    x: [{ t: 'x', r: [9.8, 4.9], H: 19.6, v: 19.6, k: '4배' }, { t: 'x', r: [4.9, 1.2], H: 4.9, v: 9.8, k: '4배' }, { t: 'x', r: [4.9, 1.2], H: 11.0, v: 14.7, k: '9배' }, { t: 'x', r: [4.9, 1.2], H: 19.6, v: 19.6, k: '16배' }],
    d: [{ t: 'd', r: [19.6, 19.6], H: 4.9, v: 9.8, k: '4분의 1' }, { t: 'd', r: [9.8, 4.9], H: 1.2, v: 4.9, k: '4분의 1' }, { t: 'd', r: [14.7, 11.0], H: 1.2, v: 4.9, k: '9분의 1' }, { t: 'd', r: [19.6, 19.6], H: 1.2, v: 4.9, k: '16분의 1' }],
    m: [{ t: 'm', r: [9.8, 4.9], H: 4.9, v: 9.8, k: '2배' }, { t: 'm', r: [14.7, 11.0], H: 11.0, v: 14.7, k: '절반' }, { t: 'm', r: [19.6, 19.6], H: 19.6, v: 19.6, k: '3배' }]
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BTN: { x: 510, y: 372, w: 560, h: 130 },
  FY: 570, PM: 21,
  stage(v, target, shot) {
    const M = window.MV1; if (!M) return; const FY = this.FY, PM = this.PM, X = 250;
    cx.fillStyle = M.lg(cx, 0, 0, 0, FY, [[0, '#070f22'], [1, '#2b4a74']]); cx.fillRect(0, 0, 1100, 619);
    for (let i = 0; i < 36; i++) M.disc(cx, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*460) + 20, ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*450) + 70, 1.5, 'rgba(255,255,255,.4)');
    cx.fillStyle = '#3b4a33'; cx.fillRect(0, FY, 1100, 619 - FY); M.ln(cx, 0, FY, 1100, FY, '#c9d79a', 4);
    M.ln(cx, 92, FY - 20 * PM, 92, FY, '#e8f0ff', 3);
    for (let i = 0; i <= 20; i += 1) { const y = FY - i * PM; M.ln(cx, 92, y, i % 5 ? 102 : 114, y, '#e8f0ff', 3); if (i % 5 === 0) M.T(cx, i + ' m', 84, y + (i ? 9 : -2), '#cfe0ff', 26, 'right', 800); }
    M.box(cx, X - 22, FY - 36, 44, 36, 6, '#7a4a2a', '#d9a06a', 3);
    if (target != null) { const ty = FY - target * PM; M.ln(cx, 120, ty, 410, ty, '#ffd60a', 4, [12, 9]); M.T(cx, '목표 ' + target.toFixed(1) + ' m', 488, ty - 10, '#ffd60a', 28, 'right', 900); }
    if (shot) {
      const hh = shot.v * shot.v / 19.6, p = Math.min(1, shot.t / .9), h = hh * (1 - (1 - p) * (1 - p)), y = FY - h * PM;
      if (p < 1) { M.ln(cx, X, y, X, Math.min(FY - 36, y + 50), 'rgba(255,220,150,.6)', 6); M.disc(cx, X, y, 11, '#fff3c4'); }
      else { const R = 24 + 46 * Math.min(1, (shot.t - .9) * 2.5), col = shot.ok ? '#7cf29a' : '#ff9ac2';
        for (let i = 0; i < 16; i++) { const g = i * .3927; M.ln(cx, X + Math.cos(g) * R * .4, y + Math.sin(g) * R * .4, X + Math.cos(g) * R, y + Math.sin(g) * R, col, 4); }
        M.disc(cx, X, y, 9, '#fff'); M.T(cx, hh.toFixed(1) + ' m', X + 90, y + 34, '#9fdcff', 30, 'left', 900); }
    } else M.disc(cx, X, FY - 46, 11, '#fff3c4');
    M.box(cx, 120, 578, 330, 36, 10, '#0d1b2e', '#8ea6c4', 2); M.T(cx, '처음 속력 ' + v.toFixed(1) + ' m/s', 285, 606, '#fff', 28, 'center', 900);
  },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.stage(0, null, null);
    this.box({ x: 520, y: 140, w: 540, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('폭죽 높이 맞추기', 790, 240, 500, 60, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 790, 312, 500, 30, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !FWORK._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; FW_STAT.x = FW_STAT.d = FW_STAT.m = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '기준 폭죽과 몇 배인지 비교해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; msg('한 번 더! 처음부터 다시 올려요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else if (this.hold) { this.v = Math.min(22, this.v + dt * 4.5); if (this.v >= 22) this.release(); }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FWORK._pracDone) return; FWORK._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.hold = false; this.try = 1;
    const want = this.prac ? ['x', 'm'][(this.round - 1) % 2] : ['x', 'd', 'm', 'x', 'd'][(this.round - 1) % 5];
    let pool = this.Q[want].filter((q) => this.bag.indexOf(q) < 0 && q !== this.cur);
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q[want].filter((q) => q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  why() { const q = this.cur;
    if (q.t === 'm') return '질량이 달라도 높이가 같으면 속력도 같아요';
    return q.t === 'x' ? '높이 ' + q.k + ' → 속력 ' + Math.round(q.v / q.r[0]) + '배' : '높이 ' + q.k + ' → 속력 ' + Math.round(q.r[0] / q.v) + '분의 1'; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.v < .5) { this.v = 0; return; }
    const err = Math.abs(this.v - this.cur.v), ok = err <= 1.501, add = ok ? (this.try === 2 ? 1 : err <= .601 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else FW_STAT[this.cur.t]++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry, v: this.v, t: 0 }; this.pause = ok ? 3 : retry ? 2.6 : 4.5;
    msg(ok ? (err <= .601 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.v < this.cur.v ? '더 빨라야 해요.' : '더 느려야 해요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.hold) this.release(); },
  move() {},
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    const q = this.cur, R = this.res; if (!q) { cx.restore(); return; }
    this.stage(this.v, q.H, R);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.box({ x: 510, y: 70, w: 560, h: 282 }, 'rgba(6,10,16,.94)', '#64d2ff');
    this.fit('기준 폭죽' + (q.t === 'm' ? ' (1 kg)' : ''), 790, 112, 530, 28, '#cfe0ff', 800);
    this.fit(q.r[0].toFixed(1) + ' m/s → ' + q.r[1].toFixed(1) + ' m', 790, 164, 530, 42, '#fff', 900);
    this.fit(q.t === 'm' ? '질량이 ' + q.k + '인 폭죽을' : '질량이 같은 폭죽을', 790, 220, 530, 34, q.t === 'm' ? '#ff9ac2' : '#cfe0ff', 800);
    this.fit(q.H.toFixed(1) + ' m까지!', 790, 280, 530, 56, '#ffd60a', 900);
    this.fit('처음 속력은?', 790, 330, 530, 32, '#cfe0ff', 800);
    if (!R) { this.box(this.BTN, this.hold ? '#c2410c' : '#0A84FF', '#fff', 3); this.fit(this.hold ? '손을 떼면 쏘아요' : '꾹 눌러 속력 올리기', 790, 452, 520, 42, '#fff', 900); }
    else {
      this.box({ x: 510, y: 372, w: 560, h: 180 }, R.ok ? '#143524' : '#3a1b1d', R.ok ? '#30d158' : '#ff6b6b', 3);
      this.fit('처음 속력 ' + R.v.toFixed(1) + ' m/s', 790, 424, 530, 36, '#fff', 800);
      this.fit('올라간 높이 ' + (R.v * R.v / 19.6).toFixed(1) + ' m', 790, 474, 530, 34, '#cfe0ff', 800);
      this.fit(R.retry ? '몇 배인지 다시 볼까요?' : this.why(), 790, 528, 530, 30, '#ffd60a', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fwork = function () {
  const S = FW_STAT;
  if (!S.x && !S.d && !S.m) return { hint: '높이와 속력의 관계를 잘 이용했어요.' };
  if (S.m >= S.x && S.m >= S.d) return { weak: '질량과 최고 높이', hint: '공기 저항이 없으면 올라가는 높이는 질량과 관계없어요.' };
  if (S.x >= S.d) return { weak: '높이가 몇 배일 때의 속력', hint: '높이는 속력의 제곱에 비례해요. 높이 4배는 속력 2배예요.' };
  return { weak: '낮은 목표의 속력', hint: '높이가 4분의 1이면 속력은 절반이에요.' };
};
