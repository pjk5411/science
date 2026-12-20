/* ---------- 수권과 해수의 순환 3차시 · 바다 수온 탐정 (사건 추리) ----------
   사건 파일마다 수온계가 찍은 기록 하나가 나옴. 두 종류의 사건이 섞임.
   ① 「이 기록은 어느 층?」 정답: 혼합층·수온 약층·심해층  ② 「이 바다는 어느 위도대?」 정답: 저위도·중위도·고위도
   오른쪽 증거 카드 4장(사건마다 섞임)을 필요한 만큼 열고 아래 답 단추를 누름. 맞히면 5 − 연 카드 수, 틀리면 −1점과 풀이. 60초.
   맨 처음 한 판은 연습(기록 없음). 증거 문장에는 정답 이름을 쓰지 않음. 깊이·수온은 예시값(지도서 그림 3-5 모양). */
const TD_STAT = { miss: {}, open: 0, hit: 0 };
const TD_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const TD_LAYER = ['mix', 'thermo', 'deep'], TD_LAT = ['low', 'midlat', 'high'];
const TD_NAME = { mix: '혼합층', thermo: '수온 약층', deep: '심해층', low: '저위도', midlat: '중위도', high: '고위도' };
const TD_CLUES = {
  mix: ['깊이 약 50 m에서 쟀어요', '바로 위·아래 물과 수온이 거의 같아요', '바람이 불면 물이 위아래로 잘 섞여요', '햇빛을 많이 받아 이 바다에서 가장 따뜻한 쪽이에요', '여름과 겨울에 수온이 많이 달라요'],
  thermo: ['깊이 약 400 m에서 쟀어요', '조금만 더 내려가도 수온이 크게 낮아져요', '위는 따뜻하고 아래는 차가워 물이 잘 섞이지 않아요', '위층과 아래층 사이에 끼어 있어요', '따뜻한 물이 위, 찬 물이 아래라 대류가 일어나지 않아요'],
  deep: ['깊이 약 2500 m에서 쟀어요', '햇빛이 전혀 닿지 않아요', '1년 내내 수온이 거의 변하지 않아요', '적도 바다와 극 바다에서 수온이 거의 같아요', '수온이 2 °C쯤으로 아주 낮아요'],
  low: ['해수면 수온이 28 °C쯤이에요', '한낮의 해가 머리 위 가까이 높이 떠요', '같은 넓이의 바다가 받는 햇빛 에너지가 가장 많아요', '적도 가까이에 있어요', '1년 내내 바닷물이 따뜻해요'],
  midlat: ['해수면 수온이 15 °C쯤이에요', '한낮의 해가 비스듬히 떠요', '여름과 겨울의 해수면 수온 차이가 커요', '적도와 극의 가운데쯤에 있어요', '우리나라 둘레 바다와 비슷한 위도예요'],
  high: ['해수면 수온이 0 °C 가까이예요', '한낮의 해가 낮게 떠요', '같은 햇빛이 넓게 퍼져 한 칸이 받는 에너지가 적어요', '바다 얼음이 떠 있을 때가 많아요', '극 가까이에 있어요']
};
const TD_WHY = { mix: '바람에 섞여 수온이 거의 일정한 맨 위층은 혼합층이에요.', thermo: '깊어질수록 수온이 급하게 낮아지고 잘 섞이지 않는 층은 수온 약층이에요.', deep: '햇빛이 닿지 않아 수온이 낮고 1년 내내 거의 일정한 층은 심해층이에요.',
  low: '햇빛이 높이 비쳐 같은 넓이가 받는 에너지가 많은 곳은 저위도예요.', midlat: '해가 비스듬히 뜨고 계절 차이가 큰 곳은 중위도예요.', high: '햇빛이 넓게 퍼져 에너지가 적고 수온이 낮은 곳은 고위도예요.' };
const TDG = { gate: true, id: 'tdet', n: 3, title: '바다 수온 탐정', link: '3차시 위도와 깊이에 따른 해수의 온도',
  how: '사건 파일마다 수온계가 찍은 기록이 하나 나와요. 「어느 층일까?」 사건과 「어느 위도대일까?」 사건이 섞여 나와요. 오른쪽 증거 카드를 필요한 만큼 눌러 열고, 아래에서 답을 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 깊이·수온은 예시값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「수온이 거의 변하지 않아요」만 보고 혼합층을 골랐다가 틀렸어요. 심해층도 수온이 일정하니까 다음엔 깊이나 햇빛 증거를 하나 더 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 100 + i * 96, w: 412, h: 86, i })); },
  ans() { const ids = this.kind === 'layer' ? TD_LAYER : TD_LAT; return ids.map((id, i) => ({ x: 24 + i * 212, y: 500, w: 200, h: 96, id })); },
  init() {
    this.prac = !TDG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { TD_STAT.miss = {}; TD_STAT.open = 0; TD_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.last = null; this.tt = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 아래에서 답을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.tt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (TDG._pracDone) return; TDG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    this.kind = Math.random() < .5 ? 'layer' : 'lat'; const ids = this.kind === 'layer' ? TD_LAYER : TD_LAT; let id;
    do { id = ids[Math.floor(Math.random() * 3)]; } while (id === this.last);
    this.last = id; this.who = id; this.round++; this.res = null; this.open = [false, false, false, false];
    this.ev = TD_CLUES[id].slice().sort(() => Math.random() - .5).slice(0, 4);
  },
  pick(g) {
    if (this.res || this.pause > 0) return; const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    const good = g === this.who, gain = good ? 5 - nOpen : -1; this.res = { good, gain, g }; this.open = [true, true, true, true];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; TD_STAT.open += nOpen; TD_STAT.hit++; } else { const k = this.who + '>' + g; TD_STAT.miss[k] = (TD_STAT.miss[k] || 0) + 1; } }
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + '정답은 ' + TD_NAME[this.who] + '. ' + TD_WHY[this.who], good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.4;
  },
  down(e) { if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; }); this.ans().forEach((b) => { if (hit(b)) this.pick(b.id); }); },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = { x: 16, y: 58, w: 640, h: 426 };
    cx.fillStyle = '#d9c08f'; TD_RR(B.x, B.y, B.w, B.h, 16); cx.fill(); cx.fillStyle = '#c9ad78'; TD_RR(B.x, B.y, 220, 40, 12); cx.fill();
    text('사건 파일 ' + this.round, B.x + 110, B.y + 28, '#3b2b14', 20, 'center');
    cx.fillStyle = '#f3ead6'; TD_RR(B.x + 20, B.y + 56, B.w - 40, B.h - 76, 12); cx.fill();
    text(this.kind === 'layer' ? '이 기록은 어느 층에서 쟀을까?' : '이 기록의 바다는 어느 위도대일까?', B.x + B.w / 2, B.y + 96, '#1b2333', 28, 'center');
    /* 수온계 기록 쪽지 그림 (정답 이름 없음) */
    const x0 = B.x + 210, y0 = B.y + 120;
    cx.fillStyle = '#fff'; TD_RR(x0, y0, 220, 208, 14); cx.fill(); cx.strokeStyle = '#b9a477'; cx.lineWidth = 2; TD_RR(x0, y0, 220, 208, 14); cx.stroke();
    cx.fillStyle = '#e5e7eb'; TD_RR(x0 + 96, y0 + 24, 28, 140, 14); cx.fill(); cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(x0 + 110, y0 + 176, 22, 0, 6.283); cx.fill();
    cx.fillRect(x0 + 104, y0 + 70 + 30 * Math.sin(this.tt * 1.6), 12, 110 - 30 * Math.sin(this.tt * 1.6));
    text(this.res ? TD_NAME[this.who] : '?', x0 + 110, y0 + 254, this.res ? (this.res.good ? '#1f6b3a' : '#b3261e') : '#7a5c1f', this.res ? 34 : 40, 'center');
    if (this.res && !this.res.good) text('내가 고른 답: ' + TD_NAME[this.res.g], B.x + B.w / 2, B.y + B.h - 18, '#b3261e', 20, 'center');
    this.ans().forEach((b) => { const pick = this.res && this.res.g === b.id, right = this.res && this.who === b.id;
      cx.fillStyle = right ? '#1f5f3a' : pick ? '#6b1f1f' : '#2c2c2e'; TD_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#30d158' : pick ? '#ff6b6b' : '#48484a'; cx.lineWidth = 2; TD_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text(TD_NAME[b.id], b.x + b.w / 2, b.y + 60, '#fff', 28, 'center'); });
    text('증거 · 눌러서 열어요', 672, 84, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; TD_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; TD_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text('증거 ' + (b.i + 1), b.x + 18, b.y + 32, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? e : '눌러서 열기', b.x + 18, b.y + 68, on ? '#fff' : '#aeaeb2', on && e.length > 20 ? 17 : on && e.length > 16 ? 19 : 23, 'left'); });
    const nOpen = this.open.filter(Boolean).length;
    if (!this.res) text(nOpen ? '지금 맞히면 +' + (5 - nOpen) + '점' : '증거를 한 장 이상 열어요', 878, 520, nOpen ? '#7cf29a' : '#8e8e93', 24, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 878, 520, this.res.good ? '#7cf29a' : '#ff8a80', 30, 'center');
    text('아래 답 단추를 누르면 바로 정해져요', 878, 556, '#8e8e93', 17, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.tdet = function () {
  const ms = Object.keys(TD_STAT.miss).sort((a, b) => TD_STAT.miss[b] - TD_STAT.miss[a]);
  if (!ms.length) return { hint: TD_STAT.hit && TD_STAT.open / TD_STAT.hit > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const [a, b] = ms[0].split('>');
  return { weak: TD_NAME[a] + ' · ' + TD_NAME[b], hint: TD_WHY[a] };
};
