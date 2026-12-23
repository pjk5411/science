/* ---------- 식물과 에너지 2차시 · 스마트팜 조절실 (손맛 조준: 꾹 눌러 값을 올리고 알맞은 때에 뗀다) ----------
   핵심 관계: 빛·이산화 탄소는 어느 정도 이상이면 더 늘지 않음(그만 올려야 아낌), 온도는 너무 높으면 급격히 감소.
   판마다 작물의 꺾이는 값이 달라 숫자를 외울 수 없음. 그래프는 손을 뗀 뒤에만 보임. 60초, 연습 2판 */
const FARM_STAT = { light: 0, co2: 0, temp: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="farm"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="farm"] .ghud,.gm[data-game="farm"] .ghud *{font-size:30px!important}.gm[data-game="farm"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="farm"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="farm"] .gnote{font-size:24px}.gm[data-game="farm"] .gside .small{font-size:23px}' +
    '.gm[data-game="farm"] .gb{min-height:68px;font-size:26px}.gm[data-game="farm"].playing .ghow{display:none}' +
    '#sc-game[data-game="farm"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="farm"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FARM = { gate: true, id: 'farm', title: '스마트팜 조절실', link: '2차시 광합성에 영향을 주는 조건',
  how: '① 단추를 꾹 누르면 값이 올라가요. ② 산소 계기를 살펴요. ③ 빛·이산화 탄소는 더 늘지 않기 시작할 때, 온도는 가장 많을 때 손을 떼요. 낭비 없이 맞히면 3점이에요. 첫 두 판은 연습이에요.',
  note: '판마다 작물이 달라 알맞은 값도 달라요. 기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 빛을 끝까지 올려 전기를 낭비했어요. 계기가 멈추면 바로 손을 뗄게요. 온도는 계기가 줄기 전에 멈춰야 해요.',
  NAME: { light: '빛의 세기', co2: '이산화 탄소 농도', temp: '온도' },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  B: { x: 672, y: 420, w: 388, h: 150 },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.PL1; if (P) for (let i = 0; i < 5; i++) { P.leaf(cx, 80 + i * 16, 590, 140, 96, -2.1 + i * .3, { shadow: true }); P.leaf(cx, 960 + i * 16, 590, 140, 96, -2.1 + i * .3, { shadow: true }); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('스마트팜 조절실', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !FARM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in FARM_STAT) FARM_STAT[k] = 0; }
    this.score = 0; this.best = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단추를 꾹 눌러요.' : '단추를 꾹 눌러 올리고 알맞은 때에 떼요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.25, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else {
        if (this.hold) { this.x = Math.min(1, this.x + dt * this.speed); if (this.x >= 1) this.release(); }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '3점 ' + this.best + '번'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (FARM._pracDone) return; FARM._pracDone = true; this.done = true; this.hold = false; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.x = 0; this.hold = false;
    let kind;
    if (this.prac) kind = this.round === 1 ? 'light' : 'temp';
    else { if (!this.bag.length) { this.bag = ['light', 'co2', 'temp']; for (let i = 2; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } } kind = this.bag.pop(); }
    this.kind = kind;
    this.peak = kind === 'temp' ? .44 + Math.random() * .3 : .36 + Math.random() * .4;   // 온도: 22~34 ℃
    this.speed = kind === 'temp' ? .15 : .2;
  },
  /* 0~1 조절값 → 산소 발생 (0~1) */
  f(x) { const k = this.peak; if (this.kind !== 'temp') return Math.min(1, x / k); return x <= k ? .15 + .85 * Math.pow(x / k, 1.2) : Math.max(0, 1 - Math.pow((x - k) / .22, 1.4)); },
  deg(x) { return Math.round(5 + 40 * x); },
  release() {
    if (!this.hold) return; this.hold = false; if (this.x < .04) { this.x = 0; return; }
    const d = this.x - this.peak; let s, why;
    if (this.kind === 'temp') {
      const a = Math.abs(d * 40); s = a <= 2.5 ? 3 : a <= 5 ? 2 : a <= 8 ? 1 : 0;
      why = s === 3 ? '가장 활발한 온도에 맞췄어요.' : d > 0 ? '너무 뜨거우면 광합성량이 급격히 줄어요.' : '아직 낮아서 더 늘 수 있었어요.';
    } else {
      s = d >= -.04 && d <= .12 ? 3 : d >= -.1 && d <= .22 ? 2 : d > .22 ? 1 : 0;
      why = s === 3 ? '더 늘지 않기 시작할 때 멈췄어요.' : d > 0 ? '더 올려도 늘지 않아 낭비예요.' : '아직 더 늘 수 있었어요.';
    }
    if (!this.prac) { this.score += s; if (s === 3) this.best++; if (s < 3) FARM_STAT[this.kind]++; }
    this.res = { s, why }; this.pause = 3.2; msg((s ? '+' + s + '점 ' : '0점 ') + why, s >= 2 ? 'ok' : 'no');
  },
  down(e) { if (this.done || this.res) return; const p = this.p(e), b = this.B; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) this.hold = true; },
  up() { if (!this.done && !this.res) this.release(); },
  farm(t) {
    const P = window.PL1, x = this.x, kind = this.kind;
    this.box({ x: 40, y: 150, w: 470, h: 420 }, '#142338', '#6b7f9c');
    cx.save(); cx.beginPath(); cx.roundRect(40, 150, 470, 420, 14); cx.clip();
    const lamp = kind === 'light' ? .1 + .9 * x : .6;
    const g = cx.createLinearGradient(0, 200, 0, 540); g.addColorStop(0, 'rgba(255,238,150,' + (lamp * .6) + ')'); g.addColorStop(1, 'rgba(255,238,150,0)'); cx.fillStyle = g; cx.fillRect(60, 190, 430, 350);
    cx.fillStyle = '#cdd6e2'; cx.fillRect(90, 172, 370, 20); cx.fillStyle = '#fff6b0'; for (let i = 0; i < 10; i++) { cx.beginPath(); cx.arc(112 + i * 36, 193, 9, 0, Math.PI); cx.fill(); }
    const hot = kind === 'temp' && x > this.peak + .12, col = hot ? { a: '#c4a766', b: '#96753a', c: '#6d5022', v: 'rgba(235,210,160,.5)' } : undefined;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) P.leaf(cx, 140 + i * 135, 520, 100, 68, -Math.PI / 2 + (j - 2.5) * .42, { shadow: true, col });
    cx.fillStyle = '#8c98a8'; cx.fillRect(70, 518, 410, 34);
    if (kind === 'co2') { const n = Math.round(x * 30); for (let i = 0; i < n; i++) { const px = 85 + (i * 97) % 380 + Math.sin(t + i) * 6, py = 240 + (i * 53) % 190 + Math.cos(t * 1.2 + i) * 5; [[-10, '#e5675a'], [10, '#e5675a'], [0, '#a9b2c0']].forEach((a) => { cx.fillStyle = a[1]; cx.beginPath(); cx.arc(px + a[0], py, 7, 0, 7); cx.fill(); }); } }
    cx.restore();
    /* 산소 계기 */
    this.box({ x: 530, y: 150, w: 120, h: 420 }, '#10202e', '#6b7f9c');
    this.fit('산소', 590, 186, 108, 28, '#8effb4', 900); this.fit('발생', 590, 216, 108, 28, '#8effb4', 900);
    const v = x > 0 ? this.f(x) : 0; cx.fillStyle = '#27364d'; cx.fillRect(566, 232, 48, 320); cx.fillStyle = '#8effb4'; cx.fillRect(566, 552 - 320 * v, 48, 320 * v);
    cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 2; for (let i = 1; i < 8; i++) { cx.beginPath(); cx.moveTo(566, 552 - i * 40); cx.lineTo(614, 552 - i * 40); cx.stroke(); }
  },
  graph() {
    const g = { x: 696, y: 190, w: 340, h: 160 };
    this.box({ x: 672, y: 150, w: 388, h: 250 }, '#10202e', '#6b7f9c');
    if (!this.res) { this.fit('지금 ' + this.NAME[this.kind], 866, 214, 360, 32, '#cfe0ff', 800); this.fit(this.kind === 'temp' ? this.deg(this.x) + ' ℃' : '눈금 ' + Math.round(this.x * 100), 866, 296, 360, 72, '#ffd60a', 900); this.fit('손을 떼면 그래프가 나와요', 866, 370, 360, 24, 'rgba(255,255,255,.6)', 700); return; }
    this.fit('이 작물의 그래프', 866, 182, 360, 26, '#cfe0ff', 800);
    const X = (u) => g.x + u * g.w, Y = (v) => g.y + g.h - v * g.h * .92;
    cx.strokeStyle = '#cfe0ff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(g.x, g.y); cx.lineTo(g.x, g.y + g.h); cx.lineTo(g.x + g.w, g.y + g.h); cx.stroke();
    cx.strokeStyle = '#8effb4'; cx.lineWidth = 6; cx.beginPath(); for (let i = 0; i <= 80; i++) cx[i ? 'lineTo' : 'moveTo'](X(i / 80), Y(this.f(i / 80))); cx.stroke();
    cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(X(this.x), g.y + g.h); cx.lineTo(X(this.x), Y(this.f(this.x))); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(X(this.x), Y(this.f(this.x)), 11, 0, 7); cx.fill();
    this.fit('내가 멈춘 곳 ●  ·  ' + this.NAME[this.kind] + ' →', 866, 384, 360, 24, '#ffd60a', 800);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '작물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.kind || !window.PL1) { cx.restore(); return; }
    this.box({ x: 40, y: 62, w: 1020, h: 74 }, '#22344c', '#ffd60a');
    this.fit(this.kind === 'temp' ? '온도 조절: 광합성이 가장 활발할 때 손을 떼요' : this.NAME[this.kind] + ' 조절: 낭비 없이, 더 늘지 않기 시작할 때 떼요', 550, 111, 990, 36, '#ffd60a', 900);
    this.farm(performance.now() / 1000); this.graph();
    const b = this.B; this.box(b, this.res ? '#2c2c2e' : this.hold ? '#ffd60a' : '#0a84ff', this.res ? '#8e8e93' : '#fff');
    this.fit(this.res ? (this.res.s ? '+' + this.res.s + '점' : '0점') : this.hold ? '올리는 중… 떼면 멈춤' : '꾹 눌러 올려요', b.x + b.w / 2, b.y + 92, b.w - 30, 42, this.hold ? '#000' : '#fff', 900);
    this.fit('산소 계기를 보며 알맞은 때를 찾아요', 550, 604, 760, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.farm = function () {
  const S = FARM_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '세 조건의 관계를 정확히 썼어요.' };
  return { light: { weak: '빛의 세기 맞추기', hint: '어느 정도 이상이면 더 늘지 않아요. 계기가 멈추면 떼요.' }, co2: { weak: '이산화 탄소 맞추기', hint: '농도도 어느 정도 이상이면 더 늘지 않아요.' }, temp: { weak: '온도 맞추기', hint: '너무 높으면 급격히 줄어요. 줄기 시작하면 늦어요.' } }[top];
};
