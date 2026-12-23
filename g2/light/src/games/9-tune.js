/* ---------- 빛과 파동 9차시 · 파형 맞춤 조준 (손맛 조준) ----------
   ① 「진폭」 단추를 꾹 눌러 위아래 폭을 정하고 → ② 「진동수」 단추를 꾹 눌러 되풀이 횟수를 정함. 점선 목표에 가까울수록 높은 점수.
   각 5·3점, 3점 미만이면 한 번 더(−1점). 연습 1문제 + 60초. 그림은 lt9-core.js(LT9) */
const TUNE_STAT = { amp: 0, freq: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="tune"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="tune"] .ghud,.gm[data-game="tune"] .ghud *{font-size:30px!important}.gm[data-game="tune"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="tune"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="tune"] .gnote{font-size:24px}' +
    '.gm[data-game="tune"] .gb{min-height:68px;font-size:26px}.gm[data-game="tune"].playing .ghow{display:none}' +
    '#sc-game[data-game="tune"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="tune"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const TUNE = { gate: true, id: 'tune', title: '소리 모양 맞춤', link: '9차시 소리의 관찰',
  how: '노란 점선이 목표예요. ① 「진폭」 단추를 꾹 눌러 위아래 폭을 맞추고 떼요. ② 「진동수」 단추를 꾹 눌러 되풀이 횟수를 맞추고 떼요. 아주 가까우면 5점, 가까우면 3점. 첫 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 진동수를 올려야 하는데 진폭만 키웠어요. 다음에는 폭과 되풀이 횟수를 따로 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  BA: { x: 30, y: 512, w: 510, h: 90 }, BF: { x: 560, y: 512, w: 510, h: 90 },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#05100c'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('소리 모양 맞춤', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !TUNE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; TUNE_STAT.amp = 0; TUNE_STAT.freq = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.last2 = '';
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 진폭부터 꾹 눌러요.' : '진폭부터 꾹 눌러 맞춰요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.hold === 'a') { this.a += dt * .42 * this.dir; if (this.a >= 1) { this.a = 1; this.dir = -1; } if (this.a <= .06) { this.a = .06; this.dir = 1; } }
      if (this.hold === 'f') { this.f += dt * 2.6 * this.dir; if (this.f >= 9) { this.f = 9; this.dir = -1; } if (this.f <= 1) { this.f = 1; this.dir = 1; } }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } if (this.res.retry) this.again(); else this.next(); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 모양 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (TUNE._pracDone) return; TUNE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.try = 0;
    let A, F, g = 0; do { A = [.25, .45, .65, .9][Math.floor(Math.random() * 4)]; F = 2 + Math.floor(Math.random() * 6); g++; } while (A + ':' + F === this.last2 && g < 20);
    this.last2 = A + ':' + F; this.T = { a: A, f: F }; this.again(true);
  },
  again(fresh) { if (!fresh) this.try = 1; this.res = null; this.a = .06; this.f = 1; this.stage = 'a'; this.hold = null; this.dir = 1; },
  down(e) {
    if (this.done || this.res || this.hold) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.stage === 'a' && hit(this.BA)) { this.hold = 'a'; this.dir = 1; } else if (this.stage === 'f' && hit(this.BF)) { this.hold = 'f'; this.dir = 1; }
  },
  up() {
    if (!this.hold) return; const h = this.hold; this.hold = null;
    if (h === 'a') { this.stage = 'f'; msg('이제 「진동수」를 꾹 눌러요.', ''); return; }
    this.judge();
  },
  judge() {
    const da = Math.abs(this.a - this.T.a), df = Math.abs(this.f - this.T.f);
    const sa = da <= .05 ? 5 : da <= .12 ? 3 : 0, sf = df <= .25 ? 5 : df <= .6 ? 3 : 0;
    let s = Math.min(sa, sf); if (this.try && s) s -= 1;
    const retry = !s && !this.try && !this.prac;
    if (!this.prac) { this.score += s; if (s) this.hit++; else { if (!sa) TUNE_STAT.amp++; if (!sf) TUNE_STAT.freq++; } }
    this.res = { s, retry }; this.pause = s ? 1.8 : 3.2;
    const why = (sa ? '' : (this.a < this.T.a ? '진폭이 작았어요. ' : '진폭이 컸어요. ')) + (sf ? '' : (this.f < this.T.f ? '진동수가 작았어요.' : '진동수가 컸어요.'));
    msg(s ? '좋아요! +' + s + '점' : why + (retry ? ' 한 번 더!' : ''), s ? 'ok' : 'no');
  },
  draw() {
    const k = this.k(), L = window.LT9; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#05100c'; cx.fillRect(0, 0, 1100, 619);
    if (!this.T || !L) { cx.restore(); return; }
    const M = 282, AM = 180, line = (a, f, col, lw, dash) => { cx.save(); cx.setLineDash(dash || []); cx.strokeStyle = col; cx.lineWidth = lw; cx.beginPath(); for (let x = 30; x <= 1070; x += 2) { const y = M - AM * a * Math.sin(6.2831853 * f * (x - 30) / 1040); if (x > 30) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); cx.restore(); };
    cx.strokeStyle = 'rgba(124,242,154,.15)'; cx.lineWidth = 1.5; for (let i = 0; i <= 8; i++) { cx.beginPath(); cx.moveTo(30 + i * 130, 90); cx.lineTo(30 + i * 130, 474); cx.stroke(); }
    cx.strokeStyle = 'rgba(255,255,255,.25)'; cx.beginPath(); cx.moveTo(30, M); cx.lineTo(1070, M); cx.stroke();
    line(this.T.a, this.T.f, '#ffd60a', 6, [14, 10]); line(this.a, this.f, '#7cf29a', 6);
    this.fit('점선(목표)에 내 선(초록)을 맞춰요', 550, 78, 900, 30, '#fff', 900);
    const b = (r, label, on, lit) => { this.box(r, on ? '#ff9f0a' : lit ? '#0a84ff' : '#2c2c2e', lit ? '#fff' : '#8e8e93'); this.fit(label, r.x + r.w / 2, r.y + 57, r.w - 20, 34, '#fff', 900); };
    b(this.BA, '① 진폭: 꾹 눌러요', this.hold === 'a', this.stage === 'a' && !this.res); b(this.BF, '② 진동수: 꾹 눌러요', this.hold === 'f', this.stage === 'f' && !this.res);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.tune = function () {
  const S = TUNE_STAT;
  if (!S.amp && !S.freq) return { hint: '폭과 되풀이 횟수를 잘 맞췄어요.' };
  return S.amp > S.freq ? { weak: '진폭', hint: '가운데 선에서 꼭대기까지의 높이를 비교해요.' } : { weak: '진동수', hint: '같은 시간 동안 산이 몇 개인지 세어요.' };
};
