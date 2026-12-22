/* ---------- 지권의 변화 2차시 · 광물 수사대 (사건 추리) ----------
   이름 모르는 광물 X 가 나옴. 왼쪽 후보의 특성표(겉색·조흔색·염산·클립·굳기)를 보고, 오른쪽 실험 카드 중 후보를 갈라 주는 것만 골라 연 뒤 후보를 고름.
   맞히면 5 − 연 실험 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트. 겉색이 같은 후보만 모아 두어 「어떤 특성이 구별에 쓸모 있는가」를 써야 점수가 남.
   특성표를 주므로 이름·값 암기는 필요 없음. 굳기 카드는 석영·방해석 / 장석·방해석 사건에만 나옴(방해석에 흠집이 나는지).
   과학 약속: 조흔색 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색, 금 노란색, 황철석 검은색. 거품은 방해석, 클립은 자철석만.
   X 는 같은 겉색 무리면 같은 모양으로 그려 모양으로 맞힐 수 없음. 60초. 맨 처음 한 판은 연습(기록 없음). */
const MN_STAT = { useless: 0, miss: 0, hit: 0, open: 0 };
const MN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MN_INFO = {
  quartz: { n: '석영', cn: '무색·흰색', st: '흰색', acid: false, mag: false, hard: true },
  calcite: { n: '방해석', cn: '무색·흰색', st: '흰색', acid: true, mag: false, hard: false },
  feld: { n: '장석', cn: '흰색', st: '흰색', acid: false, mag: false, hard: true },
  biotite: { n: '흑운모', cn: '검은색', st: '흰색', acid: false, mag: false },
  magnetite: { n: '자철석', cn: '검은색', st: '검은색', acid: false, mag: true },
  hematite: { n: '적철석', cn: '검은색', st: '적갈색', acid: false, mag: false },
  gold: { n: '금', cn: '노란색', st: '노란색', acid: false, mag: false },
  pyrite: { n: '황철석', cn: '노란색', st: '검은색', acid: false, mag: false } };
const MN_CASES = [
  { c: ['magnetite', 'hematite', 'biotite'] }, { c: ['quartz', 'calcite'], hard: true }, { c: ['feld', 'calcite'], hard: true },
  { c: ['gold', 'pyrite'] }, { c: ['quartz', 'calcite', 'magnetite', 'hematite'] }, { c: ['feld', 'calcite', 'biotite', 'magnetite'] }, { c: ['quartz', 'hematite', 'gold', 'pyrite'] }];
const MN_TINT = { '검은색': '#3a383f', '노란색': '#dcae38', '흰색': '#dfe4e4', '무색·흰색': '#dfe4e4' };
const MN_CARD = { st: { t: '조흔판에 긁기', sub: '가루 색을 확인' }, hard: { t: '방해석과 서로 긁기', sub: '방해석에 흠집이 나나?' }, acid: { t: '묽은 염산 떨어뜨리기', sub: '거품이 생기나?' }, mag: { t: '클립에 대기', sub: '클립이 붙나?' } };
const MN_VAL = { st: (o) => '가루 색 · ' + o.st, hard: (o) => (o.hard ? '방해석에 흠집이 남' : '비슷해서 흠집 비교 안 됨'), acid: (o) => (o.acid ? '거품이 생겨요' : '거품이 없어요'), mag: (o) => (o.mag ? '클립이 붙어요' : '클립이 안 붙어요') };
const MNG = { gate: true, id: 'mineral', n: 1, title: '광물 수사대', link: '2차시 광물의 특성',
  how: '광물 X의 정체를 밝혀요. 후보의 특성표를 보고, 오른쪽 실험 카드 중 후보를 갈라 주는 것만 눌러 열어요. 그다음 후보를 골라 [정체 확정]을 눌러요. 실험을 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 겉색이 같은 검은 광물에서 염산을 먼저 열었더니 모두 거품이 없어 쓸모가 없었어요. 결과가 서로 다른 조흔색을 먼저 열래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return this.cs.cards.map((k, i) => ({ x: 690, y: 104 + i * 97, w: 394, h: 89, k })); },
  cand(i) { return { x: 26 + (i % 2) * 320, y: 312 + Math.floor(i / 2) * 148, w: 312, h: 142, i }; },
  okB() { return { x: 690, y: 504, w: 394, h: 100 }; },
  init() {
    this.prac = !MNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; MN_STAT.useless = 0; MN_STAT.miss = 0; MN_STAT.hit = 0; MN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.bag = []; this.last = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 실험 카드를 열고 광물의 정체를 골라요.' : '실험을 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 실험 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (MNG._pracDone) return; MNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let cs;
    if (this.prac) cs = MN_CASES[0];
    else { if (!this.bag.length) this.bag = MN_CASES.slice().sort(() => Math.random() - .5); cs = this.bag.pop(); }
    const cands = cs.c.slice().sort(() => Math.random() - .5);
    let ans; let tries = 0; do { ans = cands[Math.floor(Math.random() * cands.length)]; tries++; } while (ans === this.last && tries < 8); this.last = ans;
    this.cs = { cands, ans, hard: !!cs.hard, cards: cs.hard ? ['st', 'hard', 'acid', 'mag'] : ['st', 'acid', 'mag'] };
    this.round++; this.open = {}; this.guess = -1; this.res = null;
  },
  nOpen() { return Object.keys(this.open).length; },
  useful(k) { const v = this.cs.cands.map((c) => MN_VAL[k](MN_INFO[c])); return v.some((x) => x !== v[0]); },
  confirm() {
    if (this.res || this.pause > 0) return;
    const n = this.nOpen();
    if (!n) { msg('실험 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽 후보 중 하나를 골라요.', 'no'); return; }
    const pick = this.cs.cands[this.guess], good = pick === this.cs.ans, gain = good ? 5 - n : -1, anyUseless = Object.keys(this.open).some((k) => !this.useful(k));
    this.res = { good, gain };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += n; MN_STAT.hit++; MN_STAT.open += n; } else MN_STAT.miss++; if (anyUseless) MN_STAT.useless++; }
    const why = good ? '' : (Object.keys(this.open).every((k) => !this.useful(k)) ? '연 실험은 후보가 모두 같은 결과예요. 특성표에서 값이 서로 다른 특성을 골라요.' : '실험 결과와 특성표를 비교해 맞지 않는 후보를 지워 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.4 : 4.4;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.k] = true; });
    for (let i = 0; i < this.cs.cands.length; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const c = this.cs, ans = MN_INFO[c.ans];
    cx.fillStyle = '#141c2a'; MN_RR(14, 66, 656, 548, 14); cx.fill();
    text('광물 X', 34, 112, '#fff', 36, 'left');
    text('겉색 · ' + ans.cn, 34, 156, '#ffd60a', 30, 'left');
    text('특성표를 보고 정체를 밝혀요', 34, 192, '#aeb8c6', 23, 'left');
    if (window.CR2) CR2.lump(cx, 510, 170, 88, MN_TINT[ans.cn] || '#cccccc', 9);
    if (this.res) text('정답: ' + ans.n, 34, 244, this.res.good ? '#7cf29a' : '#ffb4a8', 34, 'left');
    text('후보 특성표 (눌러서 고르기)', 34, 298, '#c7c7cc', 22, 'left');
    for (let i = 0; i < c.cands.length; i++) { const b = this.cand(i), s = MN_INFO[c.cands[i]], sel = this.guess === i, right = this.res && c.cands[i] === c.ans, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; MN_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(s.n, b.x + 14, b.y + 38, '#fff', 32, 'left');
      text('겉색 ' + s.cn + ' · 가루 ' + s.st, b.x + 14, b.y + 72, '#e4ebf3', 22, 'left');
      text('염산 거품 ' + (s.acid ? '○' : '×') + ' · 클립 ' + (s.mag ? '○' : '×'), b.x + 14, b.y + 103, '#c3cddb', 22, 'left');
      if (c.hard) text(s.hard ? '방해석에 흠집을 냄' : '방해석과 굳기 같음', b.x + 14, b.y + 132, '#c3cddb', 22, 'left'); }
    text('실험 카드 · 필요한 것만 열어요', 690, 92, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.open[b.k] || !!this.res, d = MN_CARD[b.k];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; MN_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text(d.t, b.x + 18, b.y + 37, on ? '#8cc2ff' : '#ffd60a', 26, 'left');
      text(on ? MN_VAL[b.k](ans) : d.sub, b.x + 18, b.y + 73, on ? '#fff' : '#aeaeb2', on ? 27 : 21, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.nOpen() > 0 && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; MN_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('정체 확정!', ob.x + ob.w / 2, ob.y + 62, ready ? '#fff' : '#aeaeb2', 34, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mineral = function () {
  const s = MN_STAT;
  if (!s.miss && !s.useless) return { hint: '구별에 쓸모 있는 특성을 잘 골랐어요.' };
  if (s.useless >= s.miss) return { weak: '후보가 같은 특성 고르기', hint: '겉색이 같은 광물은 결과가 서로 다른 특성을 골라야 해요. 염산과 클립은 방해석·자철석을 가릴 때만 쓸모 있어요.' };
  return { weak: '특성 결과 비교', hint: '조흔색, 염산 거품, 클립 결과를 특성표와 하나씩 맞춰 보고 맞지 않는 후보를 지워요.' };
};
