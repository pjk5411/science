/* ---------- 빛과 파동 6차시 · 색 조율사 (손맛 조준: 빨강·초록·파랑 단추를 꾹 눌러 빛의 세기를 올려 목표 색 만들기) ----------
   누르는 동안 세기가 0→100 으로 오르고 다시 0 으로 내려옴. 손을 떼면 멈춤. 다시 누르면 처음부터.
   세 빛 가운데 가장 많이 어긋난 값이 12 이하 5점 · 25 이하 3점 · 40 이하 1점. 5점이 아니면 한 번 더(−1점). 60초, 첫 판은 연습.
   목표의 세기 값은 비교한 뒤에만 보임 */
const RGB_STAT = { one: 0, two: 0, ratio: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="rgb"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="rgb"] .ghud,.gm[data-game="rgb"] .ghud *{font-size:30px!important}.gm[data-game="rgb"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="rgb"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="rgb"] .gnote{font-size:24px}.gm[data-game="rgb"] .gside .small{font-size:23px}' +
    '.gm[data-game="rgb"] .gb{min-height:68px;font-size:26px}.gm[data-game="rgb"].playing .ghow{display:none}' +
    '#sc-game[data-game="rgb"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="rgb"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RGB_GOAL = [['노란색', [100, 100, 0], 'two'], ['청록색', [0, 100, 100], 'two'], ['자홍색', [100, 0, 100], 'two'], ['흰색', [100, 100, 100], 'two'], ['주황색', [100, 50, 0], 'ratio'], ['보라색', [50, 0, 100], 'ratio'], ['연두색', [50, 100, 0], 'ratio'], ['하늘색', [50, 75, 100], 'ratio'], ['어두운 노란색', [50, 50, 0], 'ratio'], ['분홍색', [100, 50, 75], 'ratio']];
const RGB_N = ['빨간색', '초록색', '파란색'], RGB_P = ['#ff0000', '#00ff00', '#0000ff'];
const RGBG = { gate: true, id: 'rgb', title: '색 조율사', link: '6차시 빛의 합성',
  how: '① 빨강·초록·파랑 단추를 꾹 눌러 빛의 세기를 올리고, 원하는 곳에서 손을 떼요. ② 세 빛을 맞춰 목표 색과 같게 만들어요. ③ [비교하기]를 눌러요. 첫 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 목표 색에 가까울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 주황색을 만들 때 초록색을 너무 많이 켰어요. 다음에는 빨간색은 다 켜고 초록색은 절반쯤 켤래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 3; cx.stroke(); },
  btn(i) { return { x: 24 + i * 268, y: 470, w: 252, h: 110 }; },
  goBtn() { return { x: 838, y: 470, w: 238, h: 110 }; },
  nextBtns() { return [{ x: 290, y: 536, w: 250, h: 62 }, { x: 560, y: 536, w: 250, h: 62 }]; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('색 조율사', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RGBG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in RGB_STAT) RGB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단추를 꾹 눌러 봐요.' : '어떤 빛을 얼마나 켤까요?', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.hold >= 0) { this.ph2 = (this.ph2 + dt * 55) % 200; this.v[this.hold] = Math.round(this.ph2 <= 100 ? this.ph2 : 200 - this.ph2); }
      if (this.res && this.res.wait > 0) { this.res.wait -= dt; if (this.res.wait <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac && !this.res) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 색 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RGBG._pracDone) return; RGBG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = -1; this.v = [0, 0, 0]; this.tries = 0; this.got = 0;
    if (!this.bag.length) { this.bag = RGB_GOAL.slice().sort(() => Math.random() - .5); }
    this.G = this.prac ? RGB_GOAL[0] : this.bag.pop();
  },
  judge() {
    const d = Math.max(...this.v.map((x, i) => Math.abs(x - this.G[1][i]))), pts = d <= 12 ? 5 : d <= 25 ? 3 : d <= 40 ? 1 : 0;
    this.tries++; const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got); this.got += add;
    const retry = !this.prac && this.tries < 2 && pts < 5;
    if (!this.prac) { this.score += add; if (!retry) { if (this.got) this.hit++; if (pts < 3) RGB_STAT[this.G[2]]++; } }
    this.res = { pts, add, retry, wait: retry ? 0 : pts === 5 ? 2.2 : 3.6 };
    msg(pts === 5 ? '거의 똑같아요! +' + add + '점' : (pts ? '가까워요 +' + add + '점. ' : '') + '아래 눈금을 비교해 봐요.', pts ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.G) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) { if (this.res.retry) { const [a, b] = this.nextBtns(); if (hit(a)) { this.res = null; msg('세기를 다시 맞춰요.', ''); } else if (hit(b)) { if (this.got) this.hit++; if (this.res.pts < 3) RGB_STAT[this.G[2]]++; this.next(); msg(''); } } return; }
    for (let i = 0; i < 3; i++) if (hit(this.btn(i))) { this.hold = i; this.ph2 = 0; this.v[i] = 0; return; }
    if (hit(this.goBtn())) this.judge();
  },
  up() { this.hold = -1; },
  draw() {
    const k = this.k(), L = window.LT6; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '색 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const G0 = this.G; if (!G0 || !L) { cx.restore(); return; }
    this.fit('목표 : ' + G0[0], 250, 92, 420, 40, '#fff', 900); this.fit('내가 만든 색', 640, 92, 300, 34, '#cfe0ff', 800);
    cx.fillStyle = L.rgb(...G0[1]); cx.beginPath(); cx.roundRect(90, 112, 320, 210, 22); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke();
    cx.fillStyle = L.rgb(...this.v); cx.beginPath(); cx.roundRect(480, 112, 320, 210, 22); cx.fill(); cx.stroke();
    L.pixel(cx, 860, 112, 180, 210, ...this.v); this.fit('화소', 950, 352, 160, 28, '#cfe0ff');
    for (let i = 0; i < 3; i++) {
      const b = this.btn(i), x = b.x, w = b.w, y = 390;
      cx.fillStyle = '#1b2433'; cx.beginPath(); cx.roundRect(x, y, w, 34, 10); cx.fill(); cx.fillStyle = RGB_P[i]; if (this.v[i] > 0) { cx.beginPath(); cx.roundRect(x, y, w * this.v[i] / 100, 34, 10); cx.fill(); }
      if (this.res) { const tx = x + 6 + (w - 12) * G0[1][i] / 100; cx.strokeStyle = '#fff'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(tx, y - 8); cx.lineTo(tx, y + 42); cx.stroke(); }
      this.fit(RGB_N[i] + ' ' + this.v[i] + (this.res ? ' / 목표 ' + G0[1][i] : ''), x + w / 2, 462, w, 26, '#fff', 800);
      if (!this.res) { this.box(b, this.hold === i ? '#3a4d70' : '#1d2a40', i === 2 ? '#6c8cff' : RGB_P[i]); this.fit(RGB_N[i], x + w / 2, b.y + 48, w - 16, 36, '#fff', 900); this.fit('꾹 누르기', x + w / 2, b.y + 88, w - 16, 26, '#cfe0ff', 700); }
    }
    if (!this.res) { this.box(this.goBtn(), '#0a84ff'); this.fit('비교하기', 957, 537, 220, 36, '#fff', 900); }
    else {
      this.fit(this.res.pts === 5 ? '거의 똑같아요! +' + this.res.add + '점' : this.res.pts ? '가까워요! +' + this.res.add + '점' : '조금 달라요', 550, 516, 700, 32, this.res.pts ? '#7cf29a' : '#ffb4a8', 900);
      if (this.res.retry) this.nextBtns().forEach((b, i) => { this.box(b, i ? '#2c2c2e' : '#0a84ff'); this.fit(i ? '다음 색' : '한 번 더 (−1점)', b.x + b.w / 2, b.y + 42, b.w - 16, 30, '#fff', 900); });
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rgb = function () {
  const S = RGB_STAT;
  if (S.ratio && S.ratio >= S.two) return { weak: '밝기 비율이 다른 색', hint: '가장 센 빛을 먼저 정하고, 나머지는 그보다 얼마나 약해야 할지 정해요.' };
  if (S.two) return { weak: '두세 빛의 합성', hint: '노란색은 빨강+초록, 청록색은 초록+파랑, 자홍색은 파랑+빨강이에요.' };
  return { hint: '빛의 합성을 잘 맞췄어요.' };
};
