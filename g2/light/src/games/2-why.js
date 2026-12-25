/* ---------- 빛과 파동 2차시 · 보일까? 빛 탐정 (사건 추리: 증거 카드를 적게 열고 「보이는지, 왜인지」 알아맞히기) ----------
   물체가 광원인지(이름으로 앎)에 따라 꼭 필요한 증거가 달라짐. 증거 3장: 광원 켜짐 / 광원–물체 사이 / 물체–눈 사이.
   까닭이 하나로 정해질 만큼 열고 맞히면 5 − 연 장수, 근거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 첫 사건은 연습.
   빛의 길은 답한 뒤에만 보임. 방 안의 다른 빛은 없다고 정한 모형. 그림 도구는 lt2-core.js(LT2) */
const WHY_STAT = { src: 0, other: 0, dark: 0, block: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="why"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="why"] .ghud,.gm[data-game="why"] .ghud *{font-size:30px!important}.gm[data-game="why"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="why"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="why"] .gnote{font-size:24px}.gm[data-game="why"] .gside .small{font-size:23px}' +
    '.gm[data-game="why"] .gb{min-height:68px;font-size:26px}.gm[data-game="why"].playing .ghow{display:none}' +
    '#sc-game[data-game="why"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="why"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const WHY_ANS = [['direct', '보여요 · 광원의 빛이 바로 눈에'], ['reflect', '보여요 · 반사한 빛이 눈에'], ['dark', '안 보여요 · 비추는 빛이 없어요'], ['block', '안 보여요 · 빛의 길이 막혔어요']];
/* on 광원 켜짐, sb 광원–물체 사이 가림, eb 물체–눈 사이 가림. 안 보이는 까닭은 하나뿐 */
const whyAns = (c) => c.emit ? (c.eb ? 'block' : 'direct') : !c.on ? 'dark' : (c.sb || c.eb) ? 'block' : 'reflect';
const WHY_ALL = (() => { const a = []; [true, false].forEach((emit) => [true, false].forEach((on) => [[0, 0], [1, 0], [0, 1]].forEach(([sb, eb]) => { if (!emit && !on && (sb || eb)) return; a.push({ emit, on, sb: !!sb, eb: !!eb }); }))); return a; })();
const WHY_KEY = ['on', 'sb', 'eb'];
const WHY_OBJ = { phone: ['휴대 기기 화면', true], candle: ['켜진 촛불', true], fly: ['빛을 내는 반딧불이', true], book: ['책', false], ball: ['공', false], flower: ['꽃', false] };
const WHY = { gate: true, id: 'why', title: '보일까? 빛 탐정', link: '2차시 물체가 보이는 길',
  how: '① 눈이 물건을 볼 수 있을까요? ② 증거 카드를 눌러 열어요(적게 열수록 점수가 커요). ③ 알맞은 답을 골라요. 첫 사건은 연습이에요. 방 안에 다른 빛은 없어요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 꼭 필요한 증거만 골라 열면 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 화면은 광원이라 전등 카드를 안 열어도 됐어요. 다음에는 물체가 광원인지부터 확인해 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  cardB(i) { return { x: 20 + i * 357, y: 304, w: 346, h: 122 }; },
  ansB(i) { return { x: 20 + (i % 2) * 535, y: 440 + Math.floor(i / 2) * 88, w: 525, h: 78 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('보일까? 빛 탐정', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !WHY._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in WHY_STAT) WHY_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 답을 골라요.' : '물체가 광원인지부터 확인해 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHY._pracDone) return; WHY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 사건 주머니: 네 가지 답이 고루 나오게 섞어서 꺼냄 */
  next() {
    this.round++; this.res = null; this.open = {};
    if (!this.bag.length) this.bag = WHY_ANS.map((a) => a[0]).sort(() => Math.random() - .5);
    const want = this.prac ? 'reflect' : this.bag.pop(), pick = (a) => a[Math.floor(Math.random() * a.length)];
    let c, key;
    do {
      c = Object.assign({}, pick(WHY_ALL.filter((v) => whyAns(v) === want)));
      key = pick(Object.keys(WHY_OBJ).filter((k) => WHY_OBJ[k][1] === c.emit));
    } while (this.prac ? key !== 'book' : key === this.lastKey);
    this.lastKey = key; c.obj = key; c.sun = key === 'flower'; this.C = c;
  },
  /* 연 증거만으로 답이 하나로 정해지는가 */
  enough() { const C = this.C, set = new Set(WHY_ALL.filter((v) => v.emit === C.emit && WHY_KEY.every((k) => !this.open[k] || v[k] === C[k])).map(whyAns)); return set.size === 1; },
  cardText(k) {
    const C = this.C;
    if (k === 'on') return C.sun ? (C.on ? '해가 떠 있어요' : '빛이 없는 밤이에요') : (C.on ? '전등이 켜져 있어요' : '전등이 꺼져 있어요');
    if (k === 'sb') return C.sb ? '판이 가로막고 있어요' : '가리는 것이 없어요';
    return C.eb ? '판이 가로막고 있어요' : '가리는 것이 없어요';
  },
  cardTitle(k) { const s = this.C.sun ? '해' : '전등'; return k === 'on' ? '① ' + s + (s === '해' ? '는?' : '은?') : k === 'sb' ? '② ' + s + '과 물체 사이' : '③ 물체와 눈 사이'; },
  answer(i) {
    const right = whyAns(this.C), ok = WHY_ANS[i][0] === right, n = Object.keys(this.open).length, en = this.enough();
    const add = ok ? (en ? 5 - n : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else { WHY_STAT[right === 'dark' ? 'dark' : right === 'block' ? 'block' : this.C.emit ? 'src' : 'other']++; } }
    this.res = { ok, i, right, add }; this.pause = ok ? 2.6 : 4;
    const why = right === 'direct' ? '광원의 빛은 바로 눈에 들어와요.' : right === 'reflect' ? '광원의 빛이 물체에서 반사해 눈에 들어와요.' : right === 'dark' ? '광원이 아닌 물체는 비추는 빛이 없으면 안 보여요.' : '눈까지 오는 빛의 길이 끊겼어요.';
    msg(ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') + why : why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.C || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.cardB(i))) { this.open[WHY_KEY[i]] = true; return; }
    for (let i = 0; i < 4; i++) if (hit(this.ansB(i))) { this.answer(i); return; }
  },
  scene() {
    const C = this.C, L = window.LT2, show = !!this.res, OX = 540, OY = 228, EX = 950, EY = 128, SX = 160, SY = 112;
    const srcSeen = show || this.open.on, lit = C.emit || (C.on && !C.sb);
    /* 빛의 길 (답한 뒤) */
    if (show) {
      if (!C.emit && C.on) {
        if (C.sb) L.beam(cx, SX, SY, 340, SY + (OY - SY) * (340 - SX) / (OX - SX), 1, this.t);
        else L.beam(cx, SX, SY, OX, OY - 30, 1, this.t);
      }
      if (lit) { const y0 = C.emit ? OY : OY - 30; if (C.eb) L.beam(cx, OX, y0, 736, y0 + (EY - y0) * (736 - OX) / (EX - 44 - OX), 1, this.t); else L.beam(cx, OX, y0, EX - 44, EY, 1, this.t); }
    }
    /* 광원 자리 */
    if (C.sun) { if (srcSeen && !C.on) { cx.fillStyle = '#cfd6e6'; cx.beginPath(); cx.arc(SX, SY, 40, 0, 7); cx.fill(); cx.fillStyle = '#0c1824'; cx.beginPath(); cx.arc(SX + 18, SY - 10, 36, 0, 7); cx.fill(); } else if (srcSeen) L.sun(cx, SX, SY); else { cx.fillStyle = '#39465c'; cx.beginPath(); cx.arc(SX, SY, 46, 0, 7); cx.fill(); } }
    else L.desk(cx, SX, SY - 6, srcSeen && C.on);
    if (!srcSeen) this.fit('?', SX, SY + (C.sun ? 20 : -2), 80, 54, '#ffd60a', 900);
    /* 물체 */
    const dark = show && !lit;
    if (C.obj === 'ball') L.ball(cx, OX, OY, 52, dark);
    else {
      cx.save(); if (dark) cx.filter = 'brightness(.22)';
      if (C.obj === 'book') L.book(cx, OX, OY, 1.05);
      else if (C.obj === 'phone') { cx.translate(OX, OY); cx.scale(.85, .85); L.device(cx, 0, 0); }
      else if (C.obj === 'flower') { cx.translate(OX, OY - 26); cx.scale(.82, .82); L.flower(cx, 0, 0); }
      else if (C.obj === 'candle') { L.glow(cx, OX, OY - 34, 80, 'rgba(255,205,90,.85)'); const g = cx.createLinearGradient(OX - 24, 0, OX + 24, 0); g.addColorStop(0, '#f4ead2'); g.addColorStop(1, '#c9b98f'); cx.fillStyle = g; cx.beginPath(); cx.roundRect(OX - 24, OY, 48, 54, 7); cx.fill(); cx.strokeStyle = '#4a3b22'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(OX, OY); cx.lineTo(OX, OY - 14); cx.stroke(); cx.fillStyle = '#ffb02e'; cx.beginPath(); cx.moveTo(OX, OY - 68); cx.bezierCurveTo(OX + 30, OY - 34, OX + 16, OY - 12, OX, OY - 12); cx.bezierCurveTo(OX - 16, OY - 12, OX - 30, OY - 34, OX, OY - 68); cx.fill(); cx.fillStyle = '#fff2b8'; cx.beginPath(); cx.ellipse(OX, OY - 28, 8, 16, 0, 0, 7); cx.fill(); }
      else { L.glow(cx, OX + 18, OY + 6, 74, 'rgba(200,255,90,.9)'); cx.fillStyle = 'rgba(220,235,255,.6)'; cx.beginPath(); cx.ellipse(OX - 22, OY - 24, 34, 12, -.6, 0, 7); cx.fill(); cx.beginPath(); cx.ellipse(OX + 4, OY - 28, 30, 11, .5, 0, 7); cx.fill(); cx.fillStyle = '#5a4526'; cx.beginPath(); cx.ellipse(OX - 14, OY, 34, 18, -.15, 0, 7); cx.fill(); cx.beginPath(); cx.arc(OX - 50, OY - 2, 12, 0, 7); cx.fill(); cx.fillStyle = '#e9ff8a'; cx.beginPath(); cx.ellipse(OX + 22, OY + 6, 20, 15, -.15, 0, 7); cx.fill(); }
      cx.restore();
    }
    L.eye(cx, EX, EY, .95);
    /* 사이의 판 (연 증거 또는 답한 뒤) */
    [[340, 'sb'], [750, 'eb']].forEach(([x, k]) => {
      const seen = show || this.open[k];
      if (!seen) { this.fit('?', x, 205, 60, 52, '#ffd60a', 900); return; }
      if (C[k]) { const g = cx.createLinearGradient(x - 13, 0, x + 13, 0); g.addColorStop(0, '#b98a57'); g.addColorStop(1, '#7a5630'); cx.fillStyle = g; cx.beginPath(); cx.roundRect(x - 13, 98, 26, 180, 7); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); }
    });
    this.fit(C.sun ? '해' : '전등', SX - 30, 292, 120, 28, '#dfeaff');
    this.fit(WHY_OBJ[C.obj][0], OX, 292, 330, 30, '#ffd60a', 900);
    this.fit('눈', EX + 10, 292, 80, 28, '#dfeaff');
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.C) { cx.restore(); return; }
    this.scene();
    for (let i = 0; i < 3; i++) {
      const b = this.cardB(i), key = WHY_KEY[i], on = this.res || this.open[key];
      this.box(b.x, b.y, b.w, b.h, on ? '#22344c' : '#0a84ff', on ? '#7fa2cc' : '#fff');
      this.fit(this.cardTitle(key), b.x + b.w / 2, b.y + 44, b.w - 24, 30, '#fff', 900);
      this.fit(on ? this.cardText(key) : '눌러서 열기', b.x + b.w / 2, b.y + 92, b.w - 24, 30, on ? '#ffd60a' : '#e4f0ff', 800);
    }
    for (let i = 0; i < 4; i++) {
      const b = this.ansB(i), r = this.res, right = r && WHY_ANS[i][0] === r.right, wrong = r && r.i === i && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + WHY_ANS[i][1], b.x + b.w / 2, b.y + 50, b.w - 24, 31, '#fff', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.why = function () {
  const S = WHY_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '빛의 길을 잘 생각해 봤어요.' };
  return { src: { weak: '광원을 보는 길', hint: '광원은 빛이 바로 눈에 와요. 전등이 꺼져 있어도 보여요.' }, other: { weak: '물체를 보는 길', hint: '광원 → 물체에서 반사 → 눈, 세 곳이 모두 이어지는지 확인해요.' }, dark: { weak: '비추는 빛이 없는 경우', hint: '광원이 아닌 물체는 비추는 빛이 없으면 안 보여요.' }, block: { weak: '빛의 길이 막힌 경우', hint: '눈까지 오는 길 가운데 하나만 끊겨도 안 보여요.' } }[top];
};
