/* ---------- 동물과 에너지 8차시 · 숨 조종실 (손맛 조준: 고무막, 또는 가로막과 갈비뼈를 끌어 맞춰 놓고 [확인]) ----------
   3점: 방향과 크기가 모두 맞음, 1점: 방향만 맞음. 3점이 아니면 한 번 더(−1점). 60초, 연습 2문제.
   그림은 an8-core.js(AN8). 풍선·가슴의 변화는 [확인]을 누른 뒤에만 보임 */
const BR_STAT = { dir: 0, amt: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="breath"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="breath"] .ghud,.gm[data-game="breath"] .ghud *{font-size:30px!important}.gm[data-game="breath"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="breath"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="breath"] .gnote{font-size:24px}.gm[data-game="breath"] .gside .small{font-size:23px}' +
    '.gm[data-game="breath"] .gb{min-height:68px;font-size:26px}.gm[data-game="breath"].playing .ghow{display:none}' +
    '#sc-game[data-game="breath"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="breath"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const BREATH = { gate: true, id: 'breath', title: '숨 조종실', link: '8차시 숨이 드나드는 까닭',
  how: '① 주문을 읽어요. ② 모형의 고리, 또는 가로막과 갈비뼈 손잡이를 끌어 맞춰요. ③ [확인]을 눌러요. 방향과 크기가 맞으면 3점, 방향만 맞으면 1점. 3점이 아니면 한 번 더 할 수 있어요. 첫 두 문제는 연습이에요.',
  note: '먼저 어느 쪽으로 움직일지, 그다음 얼마나 움직일지 생각해요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 내쉴 때 가로막을 아래로 내려서 틀렸어요. 내쉴 때는 흉강이 작아져야 하니까 가로막이 올라간다는 것을 먼저 떠올릴게요.',
  /* v: 목표. + 는 들숨 쪽, - 는 날숨 쪽. 크기 .85 = 크게, .4 = 조금 */
  POOL: [
    { m: 1, v: .85, s: '풍선에 공기가 많이 들어오게!' }, { m: 1, v: .4, s: '풍선에 공기가 조금 들어오게!' },
    { m: 1, v: -.85, s: '풍선에서 공기가 많이 나가게!' }, { m: 1, v: -.4, s: '풍선에서 공기가 조금 나가게!' },
    { m: 0, v: .85, s: '숨을 크게 들이쉬게!' }, { m: 0, v: .4, s: '숨을 살짝 들이쉬게!' },
    { m: 0, v: -.85, s: '숨을 크게 내쉬게!' }, { m: 0, v: -.4, s: '숨을 살짝 내쉬게!' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  OK: { x: 700, y: 500, w: 330, h: 86 },
  SL: [{ x: 775, col: '#ffd60a', name: '가로막', up: 1 }, { x: 955, col: '#7cf29a', name: '갈비뼈', up: -1 }],
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    for (let i = 0; i < 26; i++) { const x = 70 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*960), y = i % 2 ? 60 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*100) : 460 + (i * 53) % 120; cx.fillStyle = 'rgba(200,232,255,.45)'; cx.beginPath(); cx.arc(x, y, 5 + (i % 4) * 2, 0, 7); cx.fill(); }
    this.box({ x: 250, y: 190, w: 600, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('숨 조종실', 550, 298, 560, 70, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 540, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !BREATH._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; BR_STAT.dir = BR_STAT.amt = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 노란 고리를 끌고 [확인]!' : '주문대로 맞추고 [확인]을 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt;
        if (this.pause <= 0) { if (this.res.again) { this.res = null; this.a = [0, 0]; msg('한 번 더 맞춰 봐요. (−1점)', ''); } else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '3점을 받은 주문 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (BREATH._pracDone) return; BREATH._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.a = [0, 0]; this.tries = 0; this.best = 0; this.drag = null;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 6]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  answer() {
    const Q = this.Q, vals = Q.m ? [this.a[0]] : this.a;
    if (vals.some((v) => Math.abs(v) < .1)) { msg(Q.m ? '먼저 고리를 끌어 움직여요.' : '가로막과 갈비뼈를 둘 다 움직여요.', 'no'); return; }
    const dirOk = vals.every((v) => v * Q.v > 0), amtOk = dirOk && vals.every((v) => Math.abs(v - Q.v) <= .22);
    const pts = amtOk ? 3 : dirOk ? 1 : 0, got = Math.max(0, pts - (this.tries ? 1 : 0)), add = Math.max(0, got - this.best);
    this.best = Math.max(this.best, got); this.tries++;
    if (!this.prac) { this.score += add; if (amtOk) this.hit++; else BR_STAT[dirOk ? 'amt' : 'dir']++; }
    const again = !amtOk && this.tries < 2;
    this.res = { t: 0, pts, again }; this.pause = amtOk ? 2.4 : 3.2;
    const why = Q.v > 0 ? '들숨: 가로막은 아래로, 갈비뼈는 위로.' : '날숨: 가로막은 위로, 갈비뼈는 아래로.';
    const whyM = Q.v > 0 ? '고무막을 당기면 병 속 공간이 커져요.' : '고무막을 밀면 병 속 공간이 작아져요.';
    msg(amtOk ? '딱 맞아요! +' + add + '점' : dirOk ? '방향은 맞아요. 크기를 ' + (Math.abs(vals.reduce((s, v) => s + Math.abs(v), 0) / vals.length) > Math.abs(Q.v) ? '줄여' : '키워') + ' 봐요.' + (add ? ' +' + add + '점' : '') : (Q.m ? whyM : why), amtOk ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), b = this.OK;
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.answer(); return; }
    if (this.Q.m) { if (p.x > 60 && p.x < 640 && p.y > 140) this.drag = { i: 0, y: p.y, v: this.a[0] }; }
    else for (let i = 0; i < 2; i++) if (Math.abs(p.x - this.SL[i].x) < 75 && p.y > 160 && p.y < 490) { this.drag = { i }; this.move(e); }
  },
  move(e) {
    const g = this.drag; if (!g || this.res || this.done) return; const p = this.p(e), cl = (v) => Math.max(-1, Math.min(1, v));
    if (this.Q.m) this.a[0] = cl(g.v + (p.y - g.y) / 140);
    else this.a[g.i] = cl(this.SL[g.i].up * (p.y - 335) / 130);
  },
  up() { this.drag = null; },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res, D = window.AN8; if (!Q || !D) { cx.restore(); return; }
    this.box({ x: 40, y: 58, w: 1020, h: 68 }, '#22344c', '#ffd60a'); this.fit((Q.m ? '모형 · ' : '우리 몸 · ') + Q.s, 550, 105, 990, 40, '#ffd60a', 900);
    const t = performance.now() / 1000, u = r ? Math.min(1, r.t / 1.1) : 0, ease = u * u * (3 - 2 * u), moving = r && u < 1;
    this.box({ x: 40, y: 140, w: 600, h: 466 }, '#101f30', 0);
    if (Q.m) {
      const m = this.a[0];
      /* 확인 전에는 고무막만 움직이고 풍선은 가려 둠 */
      cx.save(); cx.translate(184, 142); cx.scale(.68, .68); D.bottle(cx, r ? m * ease : m, { hide: !r, flow: moving ? (m > 0 ? 1 : -1) : 0, t }); cx.restore();
      this.box({ x: 700, y: 180, w: 330, h: 260 }, '#14263a', 0);
      this.fit('노란 고리를', 865, 260, 300, 38, '#fff', 900); this.fit('위아래로 끌어요', 865, 316, 300, 38, '#fff', 900); this.fit('↕', 865, 400, 80, 60, '#ffd60a', 900);
    } else {
      const d = r ? this.a[0] * ease : 0, rb = r ? this.a[1] * ease : 0;
      cx.save(); cx.translate(340 - 320 * .9, 150 - 234 * .9); cx.scale(.9, .9); cx.beginPath(); cx.rect(100, 234, 440, 500); cx.clip();
      D.chest(cx, { d: .5 + .5 * d, r: .5 + .5 * rb }); cx.restore();
      if (moving) { const dir = Q.v > 0 ? 1 : -1, f = (this.a[0] + this.a[1]) / 2; for (let i = 0; i < 5; i++) { const v = (i / 5 + t * .6) % 1; cx.fillStyle = 'rgba(200,232,255,.95)'; cx.beginPath(); cx.arc(100, 180 + (f > 0 ? v : 1 - v) * 130, 8, 0, 7); cx.fill(); } this.fit('공기', 95, 340, 90, 28, '#cfe0ff', 900); this.fit(f > 0 ? '들어옴' : '나감', 95, 376, 90, 28, '#cfe0ff', 900); }
      else if (r) { this.fit('공기', 95, 340, 90, 28, '#cfe0ff', 900); this.fit((this.a[0] + this.a[1]) > 0 ? '들어옴' : '나감', 95, 376, 90, 28, '#cfe0ff', 900); }
      for (let i = 0; i < 2; i++) {
        const s = this.SL[i], x = s.x, y = 335 + s.up * this.a[i] * 130;
        this.fit(s.name, x, 172, 160, 32, s.col, 900);
        cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 12; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x, 205); cx.lineTo(x, 465); cx.stroke();
        cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x - 24, 335); cx.lineTo(x + 24, 335); cx.stroke();
        cx.fillStyle = s.col; cx.beginPath(); cx.arc(x, y, 30, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.stroke();
        this.fit('위', x + 58, 214, 50, 24, '#cfe0ff', 800); this.fit('아래', x + 62, 464, 60, 24, '#cfe0ff', 800);
      }
    }
    const b = this.OK; this.box(b, r ? (r.pts === 3 ? '#1f7a44' : '#5a3a20') : '#0A84FF', '#fff'); this.fit(r ? (r.pts === 3 ? '✓ 3점' : r.pts === 1 ? '방향만 맞음' : '✗ 다시 생각') : '확인', b.x + b.w / 2, b.y + 56, b.w - 20, 40, '#fff', 900);
    this.fit('과장', 90, 590, 90, 22, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.breath = function () {
  if (!BR_STAT.dir && !BR_STAT.amt) return { hint: '방향과 크기를 모두 잘 맞췄어요.' };
  return BR_STAT.dir >= BR_STAT.amt ? { weak: '움직이는 방향', hint: '들숨은 흉강이 커지는 쪽이에요. 가로막은 아래로, 갈비뼈는 위로.' } : { weak: '움직이는 크기', hint: '흉강의 부피가 많이 변할수록 공기가 많이 드나들어요.' };
};
