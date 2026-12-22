/* ---------- 지권의 변화 6차시 · 암석 탐정 (사건 추리: 돌의 지난날을 과정 카드로 되살리기) ----------
   「처음」 돌과 「지금」 돌을 보고, 그 사이에 겪은 일을 과정 카드로 차례차례 놓아 맞힌다.
   증거 3장(돋보기·둘레·흔적)은 눌러서 열 수 있고, 적게 열고 맞힐수록 점수가 크다(0장 4점 · 1장 3점 · 2장 2점 · 3장 1점, 틀리면 −1).
   처음과 지금이 같아도 겪은 길이 다를 수 있어(화강암 → 편마암: 바로 / 퇴적암을 거쳐) 증거를 봐야 한다. 75초, 첫 문제는 연습.
   과학 약속: 부서져 운반·쌓이면 퇴적물, 눌려 굳으면 퇴적암, 녹지 않고 열·압력을 받으면 변성암, 녹으면 마그마, 식어 굳으면 화성암.
   퇴적물에서 바로 변성암·마그마가 되지 않음(먼저 퇴적암). 그림은 새로 그림(CR5 암석). */
const AH_STAT = { path: 0, clue: 0, miss: 0 };
const AH_P = { W: '부서짐·운반·쌓임', L: '눌리고 굳음', P: '높은 열·압력', M: '녹음', C: '식어서 굳음' };
const AH_KEYS = ['W', 'L', 'P', 'M', 'C'];
const AH_NEXT = { ig: { W: 'sd', P: 'meta', M: 'mg' }, sd: { L: 'sed' }, sed: { W: 'sd', P: 'meta', M: 'mg' }, meta: { W: 'sd', M: 'mg' }, mg: { C: 'ig' } };
const AH_KN = { ig: '화성암', sd: '퇴적물', sed: '퇴적암', meta: '변성암', mg: '마그마' };
const AH_KIND = { schist: 'meta', mudstone: 'sed', granite: 'ig', basalt: 'ig', sandstone: 'sed', cong: 'sed', limestone: 'sed', gncong: 'sed', gneiss: 'meta', marble: 'meta', quartzite: 'meta', bsand: 'sd' };
const AH_CASES = [
  { s: ['granite', '화강암'], e: ['sandstone', '사암'], path: ['W', 'L'], clue: [['돋보기', '둥글게 닳은 모래알이 굳어 있어요'], ['둘레', '옛 강어귀에 층층이 쌓인 곳이에요'], ['알갱이', '단단한 석영 알갱이가 많아요']] },
  { s: ['gneiss', '편마암'], e: ['gncong', '역암'], path: ['W', 'L'], clue: [['돋보기', '자갈마다 검고 흰 줄무늬가 있어요'], ['둘레', '자갈과 모래가 함께 굳어 있어요'], ['겉', '자갈 모서리가 둥글게 닳았어요']] },
  { s: ['limestone', '석회암'], e: ['marble', '대리암'], path: ['P'], clue: [['돋보기', '큰 결정이 빈틈없이 맞물려요'], ['흔적', '녹았던 흔적은 없어요'], ['염산', '묽은 염산에 거품이 나요']] },
  { s: ['mudstone', '이암'], e: ['granite', '화강암'], path: ['M', 'C'], clue: [['돋보기', '큰 결정이 방향 없이 섞였어요'], ['둘레', '땅속에서 천천히 굳은 곳이에요'], ['흔적', '진흙의 층 모양은 남아 있지 않아요']] },
  { s: ['mudstone', '이암'], e: ['schist', '편암'], path: ['P'], clue: [['돋보기', '납작한 광물이 나란히 늘어섰어요'], ['겉', '줄 방향을 따라 반짝여요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['gneiss', '편마암'], e: ['granite', '화강암'], path: ['M', 'C'], clue: [['돋보기', '큰 결정이 방향 없이 섞였어요'], ['둘레', '땅속에서 천천히 굳은 곳이에요'], ['겉', '줄무늬는 남아 있지 않아요']] },
  { s: ['granite', '화강암'], e: ['quartzite', '규암'], path: ['W', 'L', 'P'], clue: [['돋보기', '모래알이 다시 자라 맞물렸어요'], ['흔적', '모래가 쌓였던 층 모양이 남았어요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['granite', '화강암'], e: ['gneiss', '편마암'], path: ['P'], clue: [['돋보기', '큰 광물이 눌려 줄지어 있어요'], ['흔적', '자갈이나 진흙 층의 흔적은 없어요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['granite', '화강암'], e: ['gneiss', '편마암'], path: ['W', 'L', 'P'], clue: [['돋보기', '큰 광물이 눌려 줄지어 있어요'], ['흔적', '진흙이 층층이 쌓였던 흔적이 있어요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['basalt', '현무암'], e: ['bsand', '검은 모래'], path: ['W'], clue: [['돋보기', '검은 돌 부스러기 알갱이예요'], ['둘레', '검은 바위 바닷가 바로 옆이에요'], ['겉', '알갱이가 아직 굳지 않았어요']] },
  { s: ['sandstone', '사암'], e: ['cong', '역암'], path: ['W', 'L'], clue: [['돋보기', '자갈 속에 모래알이 보여요'], ['둘레', '자갈과 모래가 함께 굳어 있어요'], ['겉', '자갈 모서리가 둥글게 닳았어요']] }
];
const AH_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="history"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="history"] .ghud,.gm[data-game="history"] .ghud *{font-size:30px!important}.gm[data-game="history"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="history"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="history"] .gnote{font-size:24px}.gm[data-game="history"] .gside .small{font-size:23px}' +
    '.gm[data-game="history"] .gb{min-height:68px;font-size:26px}.gm[data-game="history"].playing .ghow{display:none}' +
    '#sc-game[data-game="history"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="history"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const AHG = { gate: true, id: 'history', title: '암석 탐정', link: '6차시 암석의 순환',
  how: '① 처음 돌과 지금 돌을 봐요. ② 그 사이에 겪은 일을 아래 과정 카드로 차례대로 놓아요. ③ [이 길이 맞아!]를 눌러요. 증거는 눌러서 볼 수 있지만 적게 볼수록 점수가 커요(0장 4점 … 3장 1점, 틀리면 −1점). 첫 문제는 연습이에요.',
  note: '기록 기준: 75초 동안 모은 점수예요. 처음과 지금이 같아도 겪은 길은 다를 수 있어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 편마암이 된 길이 두 가지라 틀렸어요. 다음에는 흔적 증거를 먼저 열어 퇴적암을 거쳤는지 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  wrap(s, mw, px) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const L = []; let a = ''; s.split(' ').forEach((w) => { if (a && cx.measureText(a + ' ' + w).width > mw) { L.push(a); a = w; } else a = a ? a + ' ' + w : w; }); L.push(a); return L; },
  pbtn(i) { return { x: 14 + i * 216, y: 462, w: 208, h: 68, i }; },
  slot(i) { return { x: 162 + i * 256, y: 374, w: 232, h: 70 }; },
  clueBox(i) { return { x: 430 + i * 220, y: 62, w: 210, h: 296 }; },
  CLR: { x: 200, y: 542, w: 200, h: 68 }, OK: { x: 424, y: 542, w: 470, h: 68 },
  pic(type, x, y, r) { if (!window.CR5 || !window.CR6) return; if (type === 'gncong') window.CR6.gncong(cx, x, y, r); else if (type === 'bsand') window.CR6.token(cx, 'sed', x, y, r, 0, 'bsand'); else window.CR5.rock(cx, x, y, r, type, { shadow: false }); },
  cover() {
    this.score = 0; this.cur = null; this.prac = false; this.round = 0; this.left = 75; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.95)'; AH_RR(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('암석 탐정', 550, 300, 660, 70, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 380, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !AHG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; AH_STAT.path = 0; AH_STAT.clue = 0; AH_STAT.miss = 0; }
    this.score = 0; this.hit = 0; this.left = 75; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 과정 카드를 눌러 길을 만들어요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); } }
      else if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (AHG._pracDone) return; AHG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.seq = []; this.open = [false, false, false]; if (!this.prac && this.round > 1) msg('');
    if (this.prac) this.cur = AH_CASES[0];
    else {
      if (!this.bag.length) { this.bag = AH_CASES.slice(1).map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map((v) => v[1]); }
      this.cur = this.bag.pop();
    }
  },
  walk(start, seq) { let k = start; const out = [k]; for (const p of seq) { k = AH_NEXT[k] && AH_NEXT[k][p]; if (!k) return null; out.push(k); } return out; },
  judge() {
    const c = this.cur, good = this.seq.join() === c.path.join(), n = this.open.filter(Boolean).length;
    const pts = good ? Math.max(1, 4 - n) : -1;
    this.score = Math.max(0, this.score + pts); this.res = { good, pts };
    if (!this.prac) { if (good) this.hit++; else { AH_STAT.miss++; const w = this.walk(AH_KIND[c.s[0]], this.seq); if (!w || w[w.length - 1] !== AH_KIND[c.e[0]]) AH_STAT.path++; else AH_STAT.clue++; } }
    if (good) msg('길을 밝혔어요! +' + pts + '점', 'ok');
    else {
      const w = this.walk(AH_KIND[c.s[0]], this.seq);
      msg(!w ? '그 순서로는 바뀔 수 없어요. 정답 길을 봐요.' : w[w.length - 1] !== AH_KIND[c.e[0]] ? '그 길은 ' + AH_KN[w[w.length - 1]] + '에서 끝나요. 정답 길을 봐요.' : '갈 수 있는 길이지만 이 돌의 흔적과는 달라요.', 'no');
    }
    this.pause = good ? 2.8 : 4.4;
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.clueBox(i))) { this.open[i] = true; return; }
    for (let i = 0; i < 3; i++) if (hit(this.slot(i)) && i < this.seq.length) { this.seq.length = i; return; }
    for (let i = 0; i < 5; i++) if (hit(this.pbtn(i))) { if (this.seq.length < 3) this.seq.push(AH_KEYS[i]); else msg('칸이 다 찼어요. 칸을 눌러 지워요.', ''); return; }
    if (hit(this.CLR)) { this.seq = []; return; }
    if (hit(this.OK)) { if (!this.seq.length) { msg('과정 카드를 하나 이상 놓아요.', 'no'); return; } this.judge(); }
  },
  move() {}, up() {},
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    if (still !== true) hud(this.prac ? '연습 문제 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const c = this.cur; if (!c || !window.CR5) { cx.restore(); return; }
    /* 처음 · 지금 */
    cx.fillStyle = '#14202f'; AH_RR(14, 62, 404, 296, 16); cx.fill();
    this.fit('처음', 112, 104, 170, 32, '#9fd3ff', 900); this.fit('지금', 320, 104, 170, 32, '#ffd60a', 900);
    this.pic(c.s[0], 112, 206, 66); this.pic(c.e[0], 320, 206, 72);
    this.fit(c.s[1], 112, 306, 180, 34, '#fff', 900); this.fit(c.e[1], 320, 306, 180, 34, '#fff', 900);
    this.fit('?', 216, 224, 40, 60, '#ffd60a', 900);
    this.fit('무슨 일을 겪었을까?', 216, 346, 390, 26, '#c9d6e4', 800);
    /* 증거 3장 */
    for (let i = 0; i < 3; i++) {
      const b = this.clueBox(i), op = this.open[i] || (this.res && !this.res.good);
      cx.fillStyle = op ? '#22344c' : '#1c1c24'; AH_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = op ? '#9fd3ff' : '#ffd60a'; cx.lineWidth = 3; cx.stroke();
      this.fit('증거 ' + (i + 1) + ' · ' + c.clue[i][0], b.x + b.w / 2, b.y + 44, b.w - 16, 27, op ? '#9fd3ff' : '#ffd60a', 900);
      if (op) { const L = this.wrap(c.clue[i][1], b.w - 24, 30); L.forEach((s, j) => this.fit(s, b.x + b.w / 2, b.y + 180 + (j - (L.length - 1) / 2) * 42, b.w - 16, 30, '#fff', 800)); }
      else { this.fit('?', b.x + b.w / 2, b.y + 184, 100, 90, 'rgba(255,214,10,.85)', 900); this.fit('눌러서 보기', b.x + b.w / 2, b.y + 264, b.w - 20, 26, '#c9d6e4', 800); }
    }
    /* 시간 줄 */
    this.fit('처음', 74, 420, 120, 30, '#9fd3ff', 900); this.fit('지금', 1026, 420, 120, 30, '#ffd60a', 900);
    const shown = this.res && !this.res.good ? c.path : this.seq;
    for (let i = 0; i < 3; i++) {
      const b = this.slot(i), v = shown[i];
      arrow(b.x - 22, b.y + 35, b.x - 2, b.y + 35, '#8a9bb0', 5);
      cx.fillStyle = v ? (this.res ? '#1f7a44' : '#0a84ff') : 'rgba(255,255,255,.06)'; AH_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.setLineDash(v ? [] : [10, 8]); cx.strokeStyle = v ? '#bfe2ff' : '#64788f'; cx.lineWidth = 2.5; cx.stroke(); cx.setLineDash([]);
      this.fit(v ? AH_P[v] : (i + 1) + '번째', b.x + b.w / 2, b.y + 45, b.w - 14, v ? 29 : 26, v ? '#fff' : '#7d91a8', 900);
    }
    arrow(912, 409, 940, 409, '#8a9bb0', 5);
    if (!this.res) {
      for (let i = 0; i < 5; i++) { const b = this.pbtn(i); cx.fillStyle = '#2c2c2e'; AH_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 3; cx.stroke(); this.fit(AH_P[AH_KEYS[i]], b.x + b.w / 2, b.y + 44, b.w - 14, 29, '#fff', 900); }
      cx.fillStyle = '#1c2733'; AH_RR(this.CLR.x, this.CLR.y, this.CLR.w, this.CLR.h, 16); cx.fill(); cx.strokeStyle = '#8a9bb0'; cx.lineWidth = 2.5; cx.stroke(); this.fit('지우기', this.CLR.x + 100, this.CLR.y + 44, 180, 30, '#c9d6e4', 800);
      cx.fillStyle = this.seq.length ? '#0a84ff' : '#1c3550'; AH_RR(this.OK.x, this.OK.y, this.OK.w, this.OK.h, 16); cx.fill(); this.fit('이 길이 맞아!', this.OK.x + this.OK.w / 2, this.OK.y + 46, this.OK.w - 20, 36, '#fff', 900);
    } else {
      const g = this.res.good, ks = this.walk(AH_KIND[c.s[0]], c.path);
      cx.fillStyle = g ? '#123c24' : '#3a2024'; AH_RR(14, 456, 1072, 156, 18); cx.fill(); cx.strokeStyle = g ? '#7cf29a' : '#ffb4a8'; cx.lineWidth = 3; cx.stroke();
      this.fit(g ? '맞았어요! +' + this.res.pts + '점' : '정답 길 (−1점)', 550, 500, 1040, 34, g ? '#7cf29a' : '#ffb4a8', 900);
      let s = c.s[1]; for (let i = 0; i < c.path.length; i++) s += ' → ' + (i === c.path.length - 1 ? c.e[1] : AH_KN[ks[i + 1]]);
      this.fit(s, 550, 550, 1040, 38, '#fff', 900);
      this.fit(c.path.map((p) => AH_P[p]).join(' → '), 550, 596, 1040, 28, '#ffd60a', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.history = function () {
  const S = AH_STAT;
  if (S.clue && S.clue >= S.path) return { weak: '흔적을 보고 길 고르기', hint: '처음과 지금이 같아도 길은 여러 가지예요. 「흔적」 증거에서 퇴적암을 거쳤는지 살펴봐요.' };
  if (S.path) return { weak: '과정의 순서', hint: '부서져 쌓이면 퇴적물 → 눌려 굳으면 퇴적암, 녹으면 마그마 → 식으면 화성암이에요.' };
  return { hint: '길을 모두 잘 밝혔어요.' };
};
