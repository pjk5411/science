/* ---------- 물질의 특성 7차시 · 먼저 나오는 쪽은? (확신 걸기) ----------
   장면마다 섞여 있는 두 물질 A·B 와 나누는 방법(가열해 기화 · 판에서 녹이기 · 원유를 나누는 탑)이 나옴.
   먼저 확신 카드(1 · 2 · 3)를 고르고 A · B · 같아요 중 하나를 답함. 확신 1: +1/0 · 2: +2/−1 · 3: +3/−2 (0점 아래로는 안 내려감).
   핵심 관계: 끓는점이 낮은 물질이 먼저 (더 많이) 기화, 녹는점이 낮은 물질이 먼저 녹음, 탑은 위로 갈수록 온도가 낮아 끓는점이 낮은 물질이 위쪽.
   끓는점·녹는점은 물질의 특성이라 양과 관계없이 같음. 끓는점 차가 클수록 잘 나뉨.
   답하기 전에는 두 칸이 같은 모습(기화·녹음·위치 표시 없음). 답한 뒤에 결과 그림과 한 줄 설명. 60초, 맨 처음 두 장면은 연습(기록 없음).
   6차시(손맛 조준)와 다른 방식. 확신 카드는 공통 틀 반영 전이라 이 게임 안에서만 만듦(3차시 「더 톡 쏘는 쪽은?」과 같은 규칙).
   「증류」라는 용어는 쓰지 않음. 값은 1기압 대략값. */
const FR_STAT = { boil: 0, boilx: 0, melt: 0, meltx: 0, tower: 0, towerx: 0, same: 0, samex: 0, pure: 0, purex: 0, b3: 0, b3x: 0 };
const FR_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const FR_PW = 302, FR_PH = 330;
const FR_H = (i) => { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); };
/* 입자: 모양으로도 구분 (0 ○ · 1 ▲ · 2 ■ · 3 ◆) */
function frP(k, x, y, r, col) { cx.fillStyle = col; cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 1; cx.beginPath();
  if (k === 0) cx.arc(x, y, r, 0, 6.283); else if (k === 1) { cx.moveTo(x, y - r * 1.2); cx.lineTo(x + r * 1.1, y + r * .85); cx.lineTo(x - r * 1.1, y + r * .85); cx.closePath(); }
  else if (k === 2) cx.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8); else { cx.moveTo(x, y - r * 1.25); cx.lineTo(x + r * 1.1, y); cx.lineTo(x, y + r * 1.25); cx.lineTo(x - r * 1.1, y); cx.closePath(); }
  cx.fill(); cx.stroke(); }
/* 그림 (칸 안 좌표 0~302 × 0~330) · o: 물질 · r: 답한 뒤 결과 강도 · t · after */
const FR_DRAW = {
  boil(o, r, t, after) {   /* 플라스크에서 끓어 나오기 */
    const x = 150, by = 214; cx.save(); cx.beginPath(); cx.moveTo(x - 16, 60); cx.lineTo(x - 16, 110); cx.lineTo(x - 70, by - 8); cx.lineTo(x + 70, by - 8); cx.lineTo(x + 16, 110); cx.lineTo(x + 16, 60); cx.closePath();
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 3; cx.stroke(); cx.clip(); cx.fillStyle = 'rgba(160,205,240,.42)'; cx.fillRect(x - 80, 150, 160, 70);
    for (let i = 0; i < 9; i++) frP(o.p, x - 50 + FR_H(i * 3) * 100, 168 + FR_H(i * 7) * 34 + Math.sin(t * 2 + i) * 2, 7, o.c);
    if (after && r > .5) for (let b = 0; b < 8; b++) { const u = (t * 1.3 + FR_H(b)) % 1; cx.strokeStyle = 'rgba(235,248,255,.85)'; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(x - 40 + FR_H(b * 5) * 80, 200 - u * 46, 3, 0, 6.283); cx.stroke(); }
    cx.restore();
    if (after && r > 0) for (let i = 0; i < Math.round(6 * r); i++) { const u = (t * .7 + i / 6) % 1; frP(o.p, x - 8 + Math.sin(t * 3 + i) * 8, 100 - u * 90, 7, o.c); }
    cx.fillStyle = '#3b414c'; FR_RR(x - 80, by - 6, 160, 20, 6); cx.fill(); cx.fillStyle = after && r > .5 ? '#ff6b3d' : '#ff9a5a'; cx.fillRect(x - 66, by - 8, 132, 4);
  },
  melt(o, r, t, after) {   /* 판 위 덩어리 녹이기 */
    const y = 196; cx.strokeStyle = '#b8c0cb'; cx.lineWidth = 8; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(40, y - 30); cx.lineTo(262, y + 10); cx.stroke();
    const left = after ? 1 - r : 1; for (let i = 0; i < 12; i++) { if (FR_H(i * 11) > left) continue; const x = 70 + FR_H(i * 5) * 110; frP(o.p, x, y - 30 + (x - 40) * 40 / 222 - 14 - FR_H(i * 3) * 18, 9, o.c); }
    if (after && r > .5) { cx.strokeStyle = o.c; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(170, y - 8); cx.lineTo(262, y + 6); cx.stroke(); const u = (t * 1.2) % 1; cx.fillStyle = o.c; cx.beginPath(); cx.arc(268, y + 16 + u * 40, 5, 0, 6.283); cx.fill(); }
    if (o.T != null) text('판 ' + o.T + ' °C', 151, 60, '#ffb06b', 24, 'center');
  },
  tower(o, r, t, after) {   /* 원유를 나누는 탑 · 답한 뒤 그 물질이 나오는 높이 */
    const x = 110, top = 30, bot = 226; const g = cx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, '#2b4c7a'); g.addColorStop(1, '#8a3a22'); cx.fillStyle = g; FR_RR(x - 40, top, 80, bot - top, 10); cx.fill();
    cx.strokeStyle = '#9aa3b0'; cx.lineWidth = 3; FR_RR(x - 40, top, 80, bot - top, 10); cx.stroke(); text('낮음', x + 58, top + 18, '#9fd3ff', 18, 'left'); text('높음', x + 58, bot - 4, '#ffb06b', 18, 'left');
    for (let i = 0; i < 8; i++) { const u = (t * .2 + FR_H(i)) % 1; cx.fillStyle = 'rgba(235,240,250,.4)'; cx.beginPath(); cx.arc(x - 26 + FR_H(i * 7) * 52, bot - 10 - u * (bot - top - 20), 3, 0, 6.283); cx.fill(); }
    if (after) { const yy = top + 14 + (bot - top - 28) * o.h; cx.strokeStyle = o.c; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(x + 40, yy); cx.lineTo(x + 110, yy); cx.stroke(); frP(0, x + 122, yy, 12, o.c); }
  },
  pair(o, r, t, after) {   /* 두 액체 혼합물 · 답한 뒤 처음 끓어 나오는 기체 */
    cx.fillStyle = 'rgba(160,205,240,.18)'; FR_RR(40, 40, 222, 186, 14); cx.fill(); cx.strokeStyle = 'rgba(225,240,255,.6)'; cx.lineWidth = 2; cx.stroke();
    text(after ? '처음 끓어 나온 기체' : '두 물질의 끓는점 차', 151, 70, '#c7d2e0', 20, 'center');
    if (after) for (let i = 0; i < 12; i++) frP(i < o.lo ? 1 : 0, 70 + (i % 6) * 32 + Math.sin(t * 2 + i) * 3, 120 + Math.floor(i / 6) * 50, 10, i < o.lo ? '#8ff0b8' : '#7cc4ff');
    else text(o.diff, 151, 150, '#fff', 40, 'center');
  }
};
/* 장면: q 질문 · v 그림 · a/b 물질(n 이름 · d 자료 · p 입자 모양 · c 색) · ans · ra/rb · why */
const FR_SC = [
  { k: 'boil', v: 'boil', q: '가열하면 먼저 더 많이 끓어 나오는 쪽은?', a: { n: '에탄올', d: '끓는점 약 78 °C', p: 1, c: '#8ff0b8' }, b: { n: '물', d: '끓는점 100 °C', p: 0, c: '#7cc4ff' }, ans: 'a', ra: 1, rb: .3, why: '끓는점이 낮은 에탄올이 먼저 더 많이 기화해요. 물도 조금 함께 나와요.' },
  { k: 'melt', v: 'melt', q: '판을 20 °C로 두면 녹아 흐르는 쪽은?', a: { n: '초', d: '약 50~60 °C에서 녹음', p: 2, c: '#ffe8a0', T: 20 }, b: { n: '얼음', d: '녹는점 0 °C', p: 0, c: '#cfe9ff', T: 20 }, ans: 'b', ra: 0, rb: 1, why: '20 °C는 얼음의 녹는점보다 높고 초가 녹는 온도보다 낮아서 얼음만 녹아요.' },
  { k: 'boil', v: 'boil', q: '가열하면 먼저 더 많이 끓어 나오는 쪽은?', a: { n: '물', d: '끓는점 100 °C', p: 0, c: '#7cc4ff' }, b: { n: '아세톤', d: '끓는점 약 56 °C', p: 3, c: '#ffb3d9' }, ans: 'b', ra: .3, rb: 1, why: '끓는점이 낮은 아세톤이 먼저 더 많이 기화해요.' },
  { k: 'boil', v: 'boil', q: '바닷물을 가열할 때 기화해 나오는 쪽은?', a: { n: '물', d: '끓는점 100 °C', p: 0, c: '#7cc4ff' }, b: { n: '소금', d: '녹는점 801 °C', p: 3, c: '#f0f4fa' }, ans: 'a', ra: 1, rb: 0, why: '물은 100 °C에서 끓어 기화하지만 소금은 801 °C에서야 녹으므로 그릇에 남아요.' },
  { k: 'melt', v: 'melt', q: '판을 250 °C로 데우면 녹아 흐르는 쪽은?', a: { n: '주석', d: '녹는점 232 °C', p: 3, c: '#d6dde6', T: 250 }, b: { n: '철', d: '녹는점 1538 °C', p: 1, c: '#a39a92', T: 250 }, ans: 'a', ra: 1, rb: 0, why: '250 °C는 주석의 녹는점보다 높고 철의 녹는점보다 훨씬 낮아서 주석만 녹아요.' },
  { k: 'melt', v: 'melt', q: '판을 80 °C로 데우면 녹아 흐르는 쪽은?', a: { n: '초', d: '약 50~60 °C에서 녹음', p: 2, c: '#ffe8a0', T: 80 }, b: { n: '모래', d: '녹는점 1000 °C 넘음', p: 1, c: '#c9a06a', T: 80 }, ans: 'a', ra: 1, rb: 0, why: '80 °C는 초가 녹는 온도보다 높고 모래가 녹는 온도보다 훨씬 낮아요.' },
  { k: 'same', v: 'melt', q: '녹기 시작하는 온도가 더 낮은 쪽은?', a: { n: '주석 10 g', d: '같은 물질 · 양만 달라요', p: 3, c: '#d6dde6' }, b: { n: '주석 50 g', d: '같은 물질 · 양만 달라요', p: 3, c: '#d6dde6' }, ans: 's', ra: .6, rb: .6, why: '녹는점은 물질의 특성이라 양이 달라도 232 °C로 같아요.' },
  { k: 'same', v: 'boil', q: '1기압에서 끓기 시작하는 온도가 더 낮은 쪽은?', a: { n: '물 50 mL', d: '같은 물질 · 양만 달라요', p: 0, c: '#7cc4ff' }, b: { n: '물 200 mL', d: '같은 물질 · 양만 달라요', p: 0, c: '#7cc4ff' }, ans: 's', ra: .6, rb: .6, why: '끓는점은 양과 관계없이 같아요. 양이 많으면 끓기까지 시간만 더 걸려요.' },
  { k: 'tower', v: 'tower', q: '원유를 나누는 탑에서 더 위쪽에서 얻는 쪽은?', a: { n: '경유', d: '약 230~350 °C', c: '#e8955a', h: .62 }, b: { n: '휘발유', d: '약 30~120 °C', c: '#ffe28a', h: .22 }, ans: 'b', ra: 1, rb: 1, why: '탑은 위로 갈수록 온도가 낮아서 끓는점이 낮은 휘발유가 위쪽에서 액화해요.' },
  { k: 'tower', v: 'tower', q: '원유를 나누는 탑에서 더 위쪽에서 얻는 쪽은?', a: { n: '석유 가스', d: '약 −42~1 °C', c: '#e8f0ff', h: 0 }, b: { n: '등유', d: '약 150~280 °C', c: '#ffc06b', h: .42 }, ans: 'a', ra: 1, rb: 1, why: '끓는점이 가장 낮은 석유 가스가 탑의 가장 위에서 나와요.' },
  { k: 'tower', v: 'tower', q: '원유를 나누는 탑에서 더 아래쪽에서 얻는 쪽은?', a: { n: '등유', d: '약 150~280 °C', c: '#ffc06b', h: .42 }, b: { n: '중유', d: '약 300 °C 이상', c: '#8a7a6a', h: 1 }, ans: 'b', ra: 1, rb: 1, why: '끓는점이 높은 물질일수록 온도가 높은 아래쪽에서 액화해요.' },
  { k: 'boil', v: 'boil', q: '액체 공기를 데우면 먼저 기화하는 쪽은?', a: { n: '산소', d: '끓는점 약 −183 °C', p: 1, c: '#ff9f80' }, b: { n: '질소', d: '끓는점 약 −196 °C', p: 0, c: '#9fb4ff' }, ans: 'b', ra: .3, rb: 1, why: '끓는점이 더 낮은 질소가 먼저 기화해요. 영하의 온도도 낮을수록 먼저예요.' },
  { k: 'pure', v: 'pair', q: '처음 끓어 나온 기체에 다른 물질이 덜 섞이는 쪽은?', a: { n: '물 + 에탄올', d: '끓는점 100 °C · 약 78 °C', diff: '약 22 °C 차', lo: 7 }, b: { n: '물 + 아세톤', d: '끓는점 100 °C · 약 56 °C', diff: '약 44 °C 차', lo: 11 }, ans: 'b', ra: 1, rb: 1, why: '끓는점 차가 클수록 처음 나오는 기체에 다른 물질이 덜 섞여 잘 나뉘어요.' }
];
const FRG = { gate: true, id: 'first', n: 7, title: '먼저 나오는 쪽은?', link: '7차시 끓는점·녹는점 차를 이용한 분리',
  how: '두 물질과 나누는 방법을 보고 질문에 답해요. 먼저 확신 카드를 고르고 A · B · 같아요 중 하나를 눌러요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 두 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 끓는점·녹는점을 비교해요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 탑에서 끓는점이 높은 쪽이 위로 갈 줄 알고 확신 3을 걸었다가 깎였어요. 다음엔 탑의 온도가 위로 갈수록 낮다는 걸 먼저 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 660 + i * 142, y: 96, w: 130, h: 104, c: i + 1 })); },
  btns() { return [{ x: 660, y: 262, w: 206, h: 96, v: 'a', t: 'A' }, { x: 878, y: 262, w: 206, h: 96, v: 'b', t: 'B' }, { x: 660, y: 370, w: 424, h: 84, v: 's', t: '같아요' }]; },
  init() {
    this.prac = !FRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(FR_STAT).forEach((k) => { FR_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '끓는점·녹는점을 비교해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '장면'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FRG._pracDone) return; FRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = FR_SC.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 1;
    const S = FR_SC[k], sw = !this.prac && Math.random() < .5 && S.ans !== 's';   /* 좌우를 바꿔 위치로 외우지 않게 */
    this.cur = sw ? { k: S.k, v: S.v, q: S.q, a: S.b, b: S.a, ra: S.rb, rb: S.ra, ans: S.ans === 'a' ? 'b' : 'a', why: S.why } : S;
    this.last = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const S = this.cur, good = v === S.ans, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++;
      FR_STAT[S.k]++; if (!good) FR_STAT[S.k + 'x']++;
      if (c === 3) { FR_STAT.b3++; if (!good) FR_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 3.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur;
    cx.fillStyle = '#1c1c1f'; FR_RR(16, 52, 620, 58, 14); cx.fill(); this.fitText(S.q, 326, 92, 596, 30, '#ffd60a');
    [['a', 16], ['b', 334]].forEach(([key, x0]) => {
      const o = S[key];
      cx.save(); FR_RR(x0, 118, FR_PW, FR_PH, 14); cx.clip(); cx.fillStyle = '#111a28'; cx.fillRect(x0, 118, FR_PW, FR_PH); cx.translate(x0, 118);
      FR_DRAW[S.v](o, key === 'a' ? S.ra : S.rb, this.st, !!this.res);
      this.fitText(o.n, 151, 268, 270, 30, '#fff'); this.fitText(o.d, 151, 306, 280, 22, '#c7d2e0');
      cx.restore();
      const win = this.res && (S.ans === key || S.ans === 's');
      cx.strokeStyle = win ? '#7cf29a' : '#3a3a3c'; cx.lineWidth = win ? 5 : 2; FR_RR(x0, 118, FR_PW, FR_PH, 14); cx.stroke();
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x0 + 30, 148, 20, 0, 6.283); cx.fill(); text(key.toUpperCase(), x0 + 30, 157, '#000', 26, 'center');
    });
    cx.fillStyle = '#1c1c1f'; FR_RR(16, 462, 620, 142, 14); cx.fill();
    if (!this.res) this.wrap('끓는점·녹는점과 나누는 방법을 비교해 봐요. 결과는 답한 뒤에 보여요.', 36, 502, 580, 24, '#c7c7cc', 34);
    else { const g = this.res.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; FR_RR(16, 462, 620, 142, 14); cx.fill();
      text((g ? '○ ' : '✕ ') + (S.ans === 's' ? '같아요' : S.ans.toUpperCase() + ' 쪽이에요'), 36, 500, g ? '#7cf29a' : '#ff8a80', 28, 'left'); this.wrap(S.why, 36, 538, 580, 22, '#e5e5ea', 30); }
    text('① 얼마나 확신해요?', 660, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; FR_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 80, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 16, b.y + 26, '#000', 22, 'center'); });
    text('② 답을 골라요', 660, 248, '#c7c7cc', 22, 'left');
    this.btns().forEach((b) => { const dim = !this.conf || this.res; cx.fillStyle = dim ? '#3a3a3c' : (b.v === 's' ? '#5e5ce6' : '#0A84FF'); FR_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + b.h / 2 + 13, dim ? '#aeaeb2' : '#fff', 36, 'center'); });
    if (!this.res) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 872, 500, '#8e8e93', 22, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 872, 510, this.res.good ? '#7cf29a' : '#ff8a80', 34, 'center');
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 16) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
/* 결과 카드: 어떤 종류의 장면에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.first = function () {
  const R = (k) => (FR_STAT[k] ? FR_STAT[k + 'x'] / FR_STAT[k] : 0);
  if (!FR_STAT.boilx && !FR_STAT.meltx && !FR_STAT.towerx && !FR_STAT.samex && !FR_STAT.purex) return { hint: FR_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const list = [['boil', '먼저 기화하는 물질', '끓는점이 낮은 물질이 먼저 더 많이 기화해요. 영하의 온도는 숫자가 클수록 더 낮아요.'], ['melt', '먼저 녹는 물질', '판의 온도가 녹는점보다 높은 물질만 녹아 흘러요.'],
    ['tower', '원유를 나누는 탑', '탑은 위로 갈수록 온도가 낮아서 끓는점이 낮은 물질이 위쪽에서 나와요.'], ['same', '양만 다를 때', '끓는점·녹는점은 물질의 특성이라 양이 달라도 같아요.'], ['pure', '잘 나뉘는 혼합물', '끓는점 차가 클수록 잘 나뉘어요.']];
  let best = list[0]; list.forEach((l) => { if (R(l[0]) > R(best[0])) best = l; });
  return { weak: best[1], hint: best[2] };
};
