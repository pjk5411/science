/* ---------- 생식과 유전 6차시 · 어느 분열일까? 세포 탐정 (사건 추리: 증거를 적게 열수록 높은 점수) ----------
   핵심 관계: 체세포분열은 1번, 감수분열은 감수 1분열(상동염색체 분리, 염색체 수 절반)과 감수 2분열(DNA 복제 없이 염색분체 분리)로 이어진다.
   증거 1·2·3·4장 → 4·3·2·1점, 증거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. 그림은 rp6-core.js(RP6) */
const DV_STAT = { guess: 0, w: [0, 0, 0] };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="divx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="divx"] .ghud,.gm[data-game="divx"] .ghud *{font-size:30px!important}.gm[data-game="divx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="divx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="divx"] .gnote{font-size:24px}.gm[data-game="divx"] .gside .small{font-size:23px}' +
    '.gm[data-game="divx"] .gb{min-height:68px;font-size:26px}.gm[data-game="divx"].playing .ghow{display:none}' +
    '#sc-game[data-game="divx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="divx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const DV_EV = ['일어난 곳', 'DNA 복제', '나뉘는 것', '염색체 수'];
const DV_NAME = ['체세포분열', '감수 1분열', '감수 2분열'];
const DV_WHY = [
  '염색분체가 분리되고 염색체 수가 그대로예요. DNA를 복제한 뒤 1번만 일어나요.',
  '짝을 이루었던 상동염색체가 분리되어 염색체 수가 절반이 돼요.',
  'DNA를 다시 복제하지 않고 염색분체가 분리돼요. 염색체 수는 그대로예요.'];
/* 문제 = {a: 0 체 · 1 감1 · 2 감2, v: 증거 글, s: 증거마다 가능한 분열} */
function dvMake(prev) {
  let a; do { a = Math.random() * 3 | 0; } while (a === prev && Math.random() < .6);
  const place = a ? '생식기관' : ['양파의 뿌리 끝', '상처 난 피부', '생식기관'][Math.random() * 3 | 0];
  const gon = place === '생식기관';
  return { a: a,
    v: [place, a === 2 ? '직전에 하지 않음' : '직전에 함', a === 1 ? '상동염색체' : '염색분체', a === 1 ? '절반이 됨' : '변하지 않음'],
    s: [gon ? [0, 1, 2] : [0], a === 2 ? [2] : [0, 1], a === 1 ? [1] : [0, 2], a === 1 ? [1] : [0, 2]] };
}
function dvLeft(q, open) { return [0, 1, 2].filter((d) => q.s.every((set, i) => !open[i] || set.indexOf(d) >= 0)); }
const DIVX = { gate: true, id: 'divx', title: '어느 분열일까? 세포 탐정', link: '6차시 두 분열의 비교',
  how: '① 비밀 세포의 증거 카드를 필요한 만큼만 열어요. ② 어느 분열인지 골라요. 증거를 적게 열고 맞히면 4·3·2·1점, 틀리면 −1점이에요.',
  note: '간단한 세포 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 생식기관이라서 감수분열을 골랐는데, 생식기관에서도 체세포분열이 일어나요. 나뉘는 것을 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  EVB: [0, 1, 2, 3].map((i) => ({ x: 14 + i * 271, y: 100, w: 259, h: 150 })),
  ANS: [0, 1, 2].map((i) => ({ x: 14 + i * 362, y: 490, w: 348, h: 115 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.fit('어느 분열일까? 세포 탐정', 550, 270, 900, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 370, 900, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !DIVX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; DV_STAT.guess = 0; DV_STAT.w = [0, 0, 0]; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열어 봐요.' : '증거를 열고, 분열을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 세포 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (DIVX._pracDone) return; DIVX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = dvMake(this.cur ? this.cur.a : -1); this.open = [false, false, false, false]; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (inb(this.EVB[i])) { if (!this.open[i]) { this.open[i] = true; msg(DV_EV[i] + ' 증거를 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 3; i++) if (inb(this.ANS[i])) {
      const n = this.open.filter(Boolean).length;
      if (!n) { msg('증거를 한 장 이상 열어요!', 'no'); return; }
      const ok = i === this.cur.a, sure = dvLeft(this.cur, this.open).length === 1;
      const add = ok ? (sure ? 5 - n : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) DV_STAT.guess++; } else DV_STAT.w[this.cur.a]++; }
      this.res = { ok, sure, pick: i }; this.pause = 3.6;
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 증거가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  wrap(s, x, y, mw, px, lh) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const w = s.split(' '), L = []; let c = ''; w.forEach((v) => { const t = c ? c + ' ' + v : v; if (c && cx.measureText(t).width > mw) { L.push(c); c = v; } else c = t; }); L.push(c); cx.fillStyle = '#fff'; cx.textAlign = 'left'; L.forEach((t, i) => cx.fillText(t, x, y + (i - (L.length - 1) / 2) * lh)); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '세포 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res, K = window.RP6; if (!q) { cx.restore(); return; }
    this.fit('비밀 세포에서 일어나는 분열은?', 550, 76, 1060, 36, '#ffd60a', 900);
    this.EVB.forEach((b, i) => {
      const on = this.open[i];
      this.box(b.x, b.y, b.w, b.h, on ? '#1b3450' : '#243449', on ? '#4cc9f0' : '#ffd60a', on ? 3 : 2);
      this.fit(DV_EV[i], b.x + b.w / 2, b.y + 46, b.w - 16, 30, '#9fd3ff', 900);
      this.fit(on ? q.v[i] : '눌러서 열기', b.x + b.w / 2, b.y + 110, b.w - 16, 32, on ? '#fff' : '#ffd60a', 900);
    });
    this.box(14, 264, 1072, 212, '#101f30', '#2d4560', 2);
    if (r && K) {
      cx.save(); cx.beginPath(); cx.rect(20, 268, 360, 204); cx.clip();
      if (q.a === 0) K.pair(cx, 200, 370, .34, 0, 3.6, 0); else K.pair(cx, 200, 370, .34, 1, q.a === 1 ? 3.6 : 6.7, 0);
      cx.restore();
      cx.textAlign = 'left'; cx.fillStyle = '#7cf29a'; cx.font = '900 36px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText(DV_NAME[q.a], 400, 320);
      this.wrap(DV_WHY[q.a], 400, 400, 660, 30, 44);
    } else { this.fit('?', 550, 400, 200, 120, '#3b5572', 900); this.fit('증거를 열고 아래에서 골라요', 550, 455, 1000, 28, '#a9bbd4'); }
    this.ANS.forEach((b, i) => {
      const good = r && i === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#1f6b39' : bad ? '#6b2b2b' : '#1d4a7a', good ? '#30d158' : bad ? '#ff6b6b' : '#fff', good || bad ? 6 : 3);
      this.fit(DV_NAME[i] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 70, b.w - 20, 40, '#fff', 900);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.divx = function () {
  const S = DV_STAT, n = S.w[0] + S.w[1] + S.w[2];
  if (!n && !S.guess) return { hint: '나뉘는 것과 염색체 수의 변화를 잘 비교했어요.' };
  if (S.guess > n) return { weak: '증거 확인하기', hint: '그 증거로 분열이 하나만 남는지 확인한 뒤 골라요.' };
  const m = S.w.indexOf(Math.max(S.w[0], S.w[1], S.w[2]));
  return { weak: DV_NAME[m], hint: DV_WHY[m] };
};
