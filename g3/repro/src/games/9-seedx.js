/* ---------- 생식과 유전 9차시 · 씨앗 유전자 탐정 (사건 추리: 단서를 적게 열수록 높은 점수) ----------
   핵심 관계: 우성 표현형은 YY 또는 Yy, 열성 표현형은 yy. 부모에게서 하나씩 받는다. 자손을 적게 보면 YY인지 확실하지 않다.
   점수 = 5 − 연 단서의 값(1·1·1·2), 최소 1점. 단서가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. */
const SX_STAT = { guess: 0, w: { YY: 0, Yy: 0, yy: 0 } };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="seedx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="seedx"] .ghud,.gm[data-game="seedx"] .ghud *{font-size:30px!important}.gm[data-game="seedx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="seedx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="seedx"] .gnote{font-size:24px}.gm[data-game="seedx"] .gside .small{font-size:23px}' +
    '.gm[data-game="seedx"] .gb{min-height:68px;font-size:26px}.gm[data-game="seedx"].playing .ghow{display:none}' +
    '#sc-game[data-game="seedx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="seedx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SX_G = ['YY', 'Yy', 'yy'];
const SX_EV = [['씨의 색', 1], ['부모', 1], ['자손 씨 5개', 1], ['자손 씨 200개', 2]];
const SX_WHY = {
  YY: '자가수분한 씨 200개가 모두 노란색이면 YY예요. 5개만 보면 Yy에서도 모두 노란색일 수 있어요.',
  Yy: '노란색인데 초록색 자손이 나오거나 초록색 부모에게서 y를 받았다면 Yy예요.',
  yy: '초록색은 열성형질이라 겉으로 나타났다면 yy예요.'
};
function sxMix(n) { let a = 0; for (let i = 0; i < n; i++) if (Math.random() < .25) a++; return a; }
/* 문제: a = 정답, v = 단서 글, s = 단서마다 가능한 유전자형 */
function sxMake(prev) {
  let a; do { a = SX_G[Math.random() * 3 | 0]; } while (a === prev && Math.random() < .6);
  const v = [], s = [];
  v[0] = a === 'yy' ? '초록색' : '노란색'; s[0] = a === 'yy' ? ['yy'] : ['YY', 'Yy'];
  const wide = Math.random() < .35;
  if (wide) { v[1] = '둘 다 노란색'; s[1] = ['YY', 'Yy', 'yy']; }
  else if (a === 'YY') { v[1] = '한쪽이 순종 노란색'; s[1] = ['YY', 'Yy']; }
  else { v[1] = '한쪽이 초록색'; s[1] = ['Yy', 'yy']; }
  if (a === 'yy') { v[2] = '모두 초록색'; s[2] = ['yy']; v[3] = '모두 초록색'; s[3] = ['yy']; }
  else {
    const g5 = a === 'Yy' ? sxMix(5) : 0, g = Math.min(g5, 4);
    v[2] = g ? '노랑 ' + (5 - g) + ' · 초록 ' + g : '모두 노란색'; s[2] = g ? ['Yy'] : ['YY', 'Yy'];
    if (a === 'Yy') { const n = 44 + (Math.random() * 13 | 0); v[3] = '노랑 ' + (200 - n) + ' · 초록 ' + n; s[3] = ['Yy']; }
    else { v[3] = '모두 노란색'; s[3] = ['YY']; }
  }
  return { a, v, s };
}
function sxLeft(q, open) { return SX_G.filter((g) => q.s.every((set, i) => !open[i] || set.indexOf(g) >= 0)); }
const SEEDX = { gate: true, id: 'seedx', title: '씨앗 유전자 탐정', link: '9차시 유전자형과 표현형',
  how: '① 비밀 완두의 단서를 필요한 만큼만 열어요. 자손 씨는 비밀 완두를 자가수분한 결과예요. ② 유전자형을 골라요. 확실하게 맞히면 (5 − 연 단서 값)점, 틀리면 −1점이에요.',
  note: 'Y 노란색(우성), y 초록색(열성). 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 자손 씨 5개가 모두 노란색이라 YY라고 했는데, 더 많이 보니 Yy였을 수 있어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  EVB: [0, 1, 2, 3].map((i) => ({ x: 14 + i * 271, y: 120, w: 259, h: 180 })),
  ANS: [0, 1, 2].map((i) => ({ x: 14 + i * 362, y: 490, w: 348, h: 115 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.fit('씨앗 유전자 탐정', 550, 250, 900, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 360, 900, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SEEDX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; SX_STAT.guess = 0; SX_STAT.w = { YY: 0, Yy: 0, yy: 0 }; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 열어 봐요.' : '단서를 열고, 유전자형을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      /* 결과를 보여 주는 동안에도 시간이 흘러 한 판은 60초 */
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 완두 ' + this.hit + '그루'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SEEDX._pracDone) return; SEEDX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = sxMake(this.cur ? this.cur.a : ''); this.open = [false, false, false, false]; },
  cost() { return SX_EV.reduce((t, e, i) => t + (this.open[i] ? e[1] : 0), 0); },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (inb(this.EVB[i])) { if (!this.open[i]) { this.open[i] = true; msg('「' + SX_EV[i][0] + '」 단서를 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 3; i++) if (inb(this.ANS[i])) {
      const cost = this.cost();
      if (!cost) { msg('단서를 한 장 이상 열어요!', 'no'); return; }
      const g = SX_G[i], ok = g === this.cur.a, sure = sxLeft(this.cur, this.open).length === 1;
      const add = ok ? (sure ? Math.max(1, 5 - cost) : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) SX_STAT.guess++; } else SX_STAT.w[this.cur.a]++; }
      this.res = { ok, sure, pick: i }; this.pause = 3.6;
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 단서가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  lines(s, x, y, mw, px, lh, col) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const L = []; (s.indexOf(' · ') >= 0 && cx.measureText(s).width > mw ? s.split(' · ') : [s]).forEach((part) => { let c = ''; part.split(' ').forEach((v) => { const t = c ? c + ' ' + v : v; if (c && cx.measureText(t).width > mw) { L.push(c); c = v; } else c = t; }); L.push(c); }); cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; L.forEach((t, i) => cx.fillText(t, x, y + (i - (L.length - 1) / 2) * lh)); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '완두 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res; if (!q) { cx.restore(); return; }
    this.fit('비밀 완두의 유전자형은?', 550, 92, 1060, 38, '#ffd60a', 900);
    this.EVB.forEach((b, i) => {
      const on = this.open[i];
      this.box(b.x, b.y, b.w, b.h, on ? '#1b3450' : '#243449', on ? '#4cc9f0' : '#ffd60a', on ? 3 : 2);
      this.fit(SX_EV[i][0], b.x + b.w / 2, b.y + 48, b.w - 16, 32, '#9fd3ff', 900);
      if (on) this.lines(q.v[i], b.x + b.w / 2, b.y + 122, b.w - 18, 32, 40);
      else { this.fit('눌러서 열기', b.x + b.w / 2, b.y + 112, b.w - 16, 30, '#ffd60a', 900); this.fit('값 ' + SX_EV[i][1], b.x + b.w / 2, b.y + 158, b.w - 16, 26, '#a9bbd4'); }
    });
    this.box(14, 316, 1072, 160, '#101f30', '#2d4560', 2);
    if (r) {
      window.RP8.seed(cx, 110, 396, 60, q.a === 'yy' ? 'G' : 'Y', { name: true });
      this.fit(q.a, 270, 420, 150, 70, '#7cf29a', 900);
      this.lines(SX_WHY[q.a], 720, 406, 690, 30, 44);
    } else this.fit('단서를 열고 아래에서 골라요 · 적게 열수록 높은 점수', 550, 408, 1040, 32, '#a9bbd4');
    this.ANS.forEach((b, i) => {
      const good = r && SX_G[i] === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#1f6b39' : bad ? '#6b2b2b' : '#1d4a7a', good ? '#30d158' : bad ? '#ff6b6b' : '#fff', good || bad ? 6 : 3);
      this.fit(SX_G[i] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 76, b.w - 20, 52, '#fff', 900);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.seedx = function () {
  const S = SX_STAT, n = S.w.YY + S.w.Yy + S.w.yy;
  if (!n && !S.guess) return { hint: '단서를 알맞게 골라 유전자형을 좁혔어요.' };
  if (S.guess > n) return { weak: '단서 확인하기', hint: '그 단서로 유전자형이 하나만 남는지 확인한 뒤 골라요.' };
  const m = SX_G.slice().sort((a, b) => S.w[b] - S.w[a])[0];
  return { weak: m + ' 구별하기', hint: SX_WHY[m] };
};
