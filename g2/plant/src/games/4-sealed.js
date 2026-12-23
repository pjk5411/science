/* ---------- 식물과 에너지 4차시 · 밀폐 상자 탐정 (사건 추리: 가려진 상자 속 일을 단서로 알아냄. 적게 열수록 높은 점수) ----------
   핵심 관계: 겉으로 드나든 기체만으로는 속을 다 알 수 없는 때가 있다(변화 없음 = 같은 양으로 함께 일어남 또는 둘 다 안 함,
   산소 감소 = 광합성이 더 적음 또는 호흡만). 단서 3가지: 산소 센서 · 빛 · 잎. 틀리면 −1. 60초, 연습 2상자 */
const SE_STAT = { out: 0, same: 0, less: 0, dark: 0, none: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="sealed"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="sealed"] .ghud,.gm[data-game="sealed"] .ghud *{font-size:30px!important}.gm[data-game="sealed"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="sealed"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="sealed"] .gnote{font-size:24px}.gm[data-game="sealed"] .gside .small{font-size:23px}' +
    '.gm[data-game="sealed"] .gb{min-height:68px;font-size:26px}.gm[data-game="sealed"].playing .ghow{display:none}' +
    '#sc-game[data-game="sealed"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="sealed"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SEALED = { gate: true, id: 'sealed', title: '밀폐 상자 탐정', link: '4차시 광합성과 호흡의 관계',
  how: '① 단서 카드를 눌러 열어요. ② 상자 속에서 일어나는 일을 골라요. 단서 1개로 맞히면 3점, 2개면 2점, 3개면 1점. 연 단서로 정할 수 없는데 맞히면 1점, 틀리면 −1점이에요. 첫 두 상자는 연습이에요.',
  note: '상자는 막혀 있고 안에는 잎이 들어 있어요. 빛은 상자마다 달라요. 기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 산소가 그대로라서 바로 골랐는데 삶은 잎이었어요. 다음에는 잎이 살아 있는지도 열어 볼게요.',
  CHOICE: ['광합성이 호흡보다 많아요', '광합성과 호흡의 양이 같아요', '광합성이 호흡보다 적어요', '호흡만 해요', '광합성도 호흡도 안 해요'],
  KEY: ['out', 'same', 'less', 'dark', 'none'],
  /* o: 산소 센서(1 늘어남, 0 그대로, -1 줄어듦), l: 빛(2 밝음, 1 약함, 0 없음), a: 살아 있는 잎, c: 정답 */
  CASE: [{ o: 1, l: 2, a: 1, c: 0 }, { o: 0, l: 1, a: 1, c: 1 }, { o: -1, l: 1, a: 1, c: 2 }, { o: -1, l: 0, a: 1, c: 3 }, { o: 0, l: 2, a: 0, c: 4 }, { o: 0, l: 1, a: 0, c: 4 }, { o: 0, l: 0, a: 0, c: 4 }],
  CLUE: [['o', '산소 센서'], ['l', '빛'], ['a', '잎']],
  val(k, v) { return k === 'o' ? (v > 0 ? '산소가 늘었어요' : v < 0 ? '산소가 줄었어요' : '산소가 그대로예요') : k === 'l' ? ['빛이 없어요', '빛이 약해요', '빛이 밝아요'][v] : v ? '살아 있는 잎' : '삶은 잎'; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  clue(i) { return { x: 40, y: 290 + i * 104, w: 420, h: 90 }; },
  opt(i) { return { x: 490, y: 142 + i * 92, w: 570, h: 80 }; },
  mystery(x, y, s) { this.box({ x: x - 110 * s, y: y - 70 * s, w: 220 * s, h: 140 * s }, '#2b3342', '#cfe0ff', 3); this.box({ x: x - 122 * s, y: y - 90 * s, w: 244 * s, h: 26 * s }, '#4a5670', '#cfe0ff', 2); this.fit('?', x, y + 26 * s, 100 * s, 72 * s, '#ffd60a', 900); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.mystery(100, 530, .7); this.mystery(1000, 530, .7);
    this.box({ x: 210, y: 160, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('밀폐 상자 탐정', 550, 268, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 348, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SEALED._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in SE_STAT) SE_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.case = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 눌러 열어요.' : '단서를 열고 상자 속 일을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 상자 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SEALED._pracDone) return; SEALED._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = {};
    /* 다섯 가지 답이 한 번씩 섞여 나옴. 연습은 산소가 늘어난 상자 → 그대로인 상자 */
    let c;
    if (this.prac) c = this.round === 1 ? 0 : 1;
    else { if (!this.bag.length) { this.bag = [0, 1, 2, 3, 4]; for (let i = 4; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } } c = this.bag.pop(); }
    const list = this.CASE.filter((s) => s.c === c); let pick = list[Math.floor(Math.random() * list.length)];
    this.case = pick;
  },
  /* 연 단서와 맞는 상자들의 답이 하나뿐인가 */
  sure() { const keys = Object.keys(this.open); return new Set(this.CASE.filter((s) => keys.every((k) => s[k] === this.case[k])).map((s) => s.c)).size === 1; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (inb(this.clue(i))) { this.open[this.CLUE[i][0]] = 1; msg(''); return; }
    for (let i = 0; i < 5; i++) if (inb(this.opt(i))) { this.pick(i); return; }
  },
  pick(i) {
    const n = Object.keys(this.open).length, c = this.case.c;
    if (!n) { msg('단서를 하나는 열어요.', 'no'); return; }
    const good = i === c, sure = this.sure(), s = good ? (sure ? 4 - n : 1) : -1;
    const why = ['광합성에서 생긴 산소가 남아 늘었어요.', '살아 있는 잎이라 두 일이 다 일어나고, 양이 같아 변화가 없어요.', '빛이 약해 광합성이 호흡보다 적어요.', '빛이 없어 호흡만 해요.', '삶은 잎은 광합성도 호흡도 하지 않아요.'][c];
    if (!this.prac) { this.score += s; if (good) this.hit++; else SE_STAT[this.KEY[c]]++; }
    this.res = { i, good, s }; this.pause = good ? 2.6 : 3.4; this.open = { o: 1, l: 1, a: 1 };
    msg((good ? '+' + s + '점 ' + (sure ? '' : '(운이 따랐어요) ') : '−1점 ') + why, good ? 'ok' : 'no');
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '상자 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.case) { cx.restore(); return; }
    this.fit('이 상자 속에서는 무슨 일이?', 550, 108, 1000, 38, '#ffd60a', 900);
    this.mystery(250, 208, .82);
    this.CLUE.forEach((c, i) => {
      const b = this.clue(i), on = this.open[c[0]];
      this.box(b, on ? '#22344c' : '#0a63c9', on ? '#ffd60a' : '#cfe0ff');
      if (on) { this.fit(c[1], b.x + b.w / 2, b.y + 32, b.w - 30, 24, '#cfe0ff', 700); this.fit(this.val(c[0], this.case[c[0]]), b.x + b.w / 2, b.y + 73, b.w - 30, 36, '#fff', 900); }
      else this.fit('🔍 ' + c[1] + ' 열기', b.x + b.w / 2, b.y + 58, b.w - 30, 34, '#fff', 900);
    });
    this.CHOICE.forEach((t, i) => {
      const b = this.opt(i), r = this.res, ans = r && i === this.case.c, mine = r && i === r.i;
      this.box(b, ans ? '#1f6a3a' : mine ? '#7a2a24' : '#2c2c2e', ans ? '#30d158' : mine ? '#ff6b6b' : '#8e8e93');
      this.fit(t + (ans ? ' ✓' : mine ? ' ✗' : ''), b.x + b.w / 2, b.y + 52, b.w - 30, 36, '#fff', 800);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.sealed = function () {
  const S = SE_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '겉으로 보이는 변화와 속의 일을 잘 나눠 봤어요.' };
  return { out: { weak: '산소가 늘어난 상자', hint: '산소가 남는 것은 광합성이 더 많다는 뜻이에요.' }, same: { weak: '변화가 없는 상자', hint: '살아 있는 잎이면 두 일이 같은 양으로 일어날 수 있어요.' }, less: { weak: '약한 빛의 상자', hint: '빛이 있어도 광합성이 호흡보다 적을 수 있어요.' }, dark: { weak: '빛 없는 상자', hint: '빛이 없으면 호흡만 해요.' }, none: { weak: '삶은 잎 상자', hint: '삶은 잎은 살아 있지 않아 두 일 모두 하지 않아요.' } }[top];
};
