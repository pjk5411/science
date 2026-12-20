/* ---------- 수권과 해수의 순환 6차시 · 어느 바다일까? 바다 탐정 (사건 추리) ----------
   두 종류의 사건이 섞임. ① 「어느 바다일까?」 정답: 동해·황해·남해  ② 「왜 그럴까?」 정답: 위도가 낮아서·강물이 섞여서·깊이 차이 때문에
   오른쪽 증거 카드 4장(사건마다 섞임)을 필요한 만큼 열고 아래 답 단추를 누름. 맞히면 5 − 연 카드 수, 틀리면 −1점과 풀이. 60초.
   맨 처음 한 판은 연습(기록 없음). 증거 문장에는 정답 이름을 쓰지 않음. 수온·염분·깊이는 예시값(지도서 탐구의 경향).
   남해 수온은 위도 중심, 황해 염분은 강물 중심(지도서 유의점). 5차시(확신 걸기)와 다른 방식. */
const KS_STAT = { miss: {}, open: 0, hit: 0 };
const KS_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const KS_SEA = ['east', 'yellow', 'south'], KS_WHY = ['lat', 'river', 'depth'];
const KS_NAME = { east: '▲ 동해', yellow: '● 황해', south: '■ 남해', lat: '위도가 낮아서', river: '강물이 섞여서', depth: '깊이 차이 때문에' };
const KS_CLUES = {
  east: ['어느 가을날 수온 17 °C, 염분 34 psu', '평균 깊이가 1000 m를 훌쩍 넘어요', '흘러드는 큰 강이 거의 없어요', '울릉도와 독도가 이 바다에 있어요', '해안선이 비교적 단조로워요', '세 바다 중 염분이 비교적 높은 편이에요'],
  yellow: ['어느 가을날 염분이 29 psu였어요', '평균 깊이가 50 m도 안 돼요', '한강·금강이 이 바다로 흘러들어요', '중국 대륙과 한반도 사이에 있어요', '갯벌이 넓게 펼쳐져 있어요', '여름과 겨울의 수온 차이가 아주 커요'],
  south: ['어느 가을날 수온이 22 °C쯤이었어요', '세 바다 중 위도가 가장 낮아요', '크고 작은 섬이 아주 많아요', '제주도가 이 바다의 남쪽에 있어요', '따뜻한 해류가 갈라져 흘러들어요', '겨울에도 다른 두 바다보다 따뜻한 편이에요'],
  lat: ['이 바다들은 북위 33~35° 쯤에 있어요', '한낮의 해가 더 높이 떠요', '같은 넓이가 받는 햇빛 에너지가 더 많아요', '적도에 더 가까운 쪽이에요', '봄·가을에 재도 마찬가지예요'],
  river: ['바로 옆에 큰 강의 하구가 있어요', '하구에서 멀어질수록 염분이 높아져요', '염류가 거의 없는 물이 섞여요', '비가 많이 온 뒤에는 더 낮아져요', '물이 늘어도 염류의 양은 그대로예요'],
  depth: ['평균 깊이가 50 m도 안 되는 바다와 1000 m가 넘는 바다를 비교해요', '얕은 바다는 바닷물 전체가 빨리 데워지고 빨리 식어요', '깊은 곳까지는 햇빛과 바람이 닿지 않아요', '깊은 바다의 아래쪽 물은 위쪽과 잘 섞이지 않아요', '얕은 바다일수록 계절에 따른 변화가 커요']
};
const KS_CASE = {
  lat: ['제주·여수 바다가 인천·속초 바다보다 따뜻해요. 왜일까?', '남해의 수온이 세 바다 중 가장 높아요. 왜일까?'],
  river: ['군산 앞바다의 염분이 먼바다보다 훨씬 낮아요. 왜일까?', '큰비가 온 다음 날, 인천 앞바다의 염분이 더 낮아졌어요. 왜일까?', '양쯔강 물이 많은 여름, 제주 근처의 염분이 낮아졌어요. 왜일까?'],
  depth: ['황해는 여름과 겨울의 수온 차이가 아주 커요. 왜일까?', '동해는 계절이 바뀌어도 깊은 곳 수온이 거의 그대로예요. 왜일까?']
};
const KS_EXP = { east: '깊고 강물이 적어 염분이 비교적 높은 바다는 동해예요.', yellow: '큰 강물이 많이 흘러들어 염분이 낮고 얕은 바다는 황해예요.', south: '위도가 가장 낮아 수온이 높은 바다는 남해예요.',
  lat: '위도가 낮을수록 같은 넓이가 받는 태양 에너지가 많아 수온이 높아요.', river: '강물(담수)이 섞이면 염류는 그대로인데 물이 늘어 염분이 낮아져요.', depth: '얕은 바다는 물 전체가 계절에 따라 빨리 데워지고 식고, 깊은 바다의 아래쪽은 거의 변하지 않아요.' };
const KSG = { gate: true, id: 'kseas', n: 6, title: '어느 바다일까? 바다 탐정', link: '6차시 우리나라 주변 바다의 수온과 염분',
  how: '사건 파일마다 관측 기록이나 바다 이야기가 나와요. 「어느 바다일까?」 사건은 동해·황해·남해 중에서, 「왜 그럴까?」 사건은 까닭을 골라요. 오른쪽 증거 카드를 필요한 만큼 눌러 열고 아래에서 답을 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 수온·염분·깊이는 예시값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「염분이 낮아요」만 보고 남해를 골랐다가 틀렸어요. 염분이 낮은 건 큰 강물 때문이니까 다음엔 강이나 하구 증거를 먼저 열어 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 96 + i * 98, w: 412, h: 90, i })); },
  ans() { const ids = this.kind === 'sea' ? KS_SEA : KS_WHY; return ids.map((id, i) => ({ x: 16 + i * 216, y: 500, w: 204, h: 96, id })); },
  init() {
    this.prac = !KSG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { KS_STAT.miss = {}; KS_STAT.open = 0; KS_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.last = null; this.tt = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 아래에서 답을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.tt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (KSG._pracDone) return; KSG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    this.kind = Math.random() < .6 ? 'sea' : 'why'; const ids = this.kind === 'sea' ? KS_SEA : KS_WHY; let id;
    do { id = ids[Math.floor(Math.random() * 3)]; } while (id === this.last);
    this.last = id; this.who = id; this.round++; this.res = null; this.open = [false, false, false, false];
    this.ev = KS_CLUES[id].slice().sort(() => Math.random() - .5).slice(0, 4);
    this.q = this.kind === 'sea' ? '이 관측 기록은 어느 바다에서 왔을까?' : KS_CASE[id][Math.floor(Math.random() * KS_CASE[id].length)];
  },
  pick(g) {
    if (this.res || this.pause > 0) return; const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    const good = g === this.who, gain = good ? 5 - nOpen : -1; this.res = { good, gain, g }; this.open = [true, true, true, true];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; KS_STAT.open += nOpen; KS_STAT.hit++; } else { const k = this.who + '>' + g; KS_STAT.miss[k] = (KS_STAT.miss[k] || 0) + 1; } }
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + '정답은 ' + KS_NAME[this.who] + '. ' + KS_EXP[this.who], good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.6;
  },
  down(e) { if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; }); this.ans().forEach((b) => { if (hit(b)) this.pick(b.id); }); },
  move() {}, up() {},
  wrap(s, w, size) { cx.font = '600 ' + size + 'px system-ui'; const out = []; let line = '';
    s.replace(/(\d) (m|°C|psu)/g, '$1\u00a0$2').split(' ').forEach((wd) => { const t = line ? line + ' ' + wd : wd; if (cx.measureText(t).width > w && line) { out.push(line); line = wd; } else line = t; }); if (line) out.push(line); return out; },
  fit(s, w, big, small) { for (let z = big; z >= small; z--) { const L = this.wrap(s, w, z); if (L.length <= 2) return { L, z }; } return { L: this.wrap(s, w, small).slice(0, 2), z: small }; },
  buoy(x, y) { const b = Math.sin(this.tt * 2.4) * 3; cx.save(); cx.translate(x, y + b); cx.scale(2.4, 2.4);
    cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(0, -18); cx.lineTo(0, -40); cx.stroke();
    cx.fillStyle = (this.tt * 2) % 2 < 1 ? '#ff453a' : '#ffb3ad'; cx.beginPath(); cx.arc(0, -42, 4.5, 0, 6.283); cx.fill();
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(-15, -4); cx.lineTo(-10, -20); cx.lineTo(10, -20); cx.lineTo(15, -4); cx.closePath(); cx.fill();
    cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.ellipse(0, -2, 19, 7, 0, 0, 6.283); cx.fill(); cx.restore();
    cx.strokeStyle = 'rgba(40,110,190,.7)'; cx.lineWidth = 3; cx.beginPath(); for (let k = -90; k <= 90; k += 6) { const yy = y + 14 + Math.sin(k * .08 + this.tt * 2) * 3; if (k > -90) cx.lineTo(x + k, yy); else cx.moveTo(x + k, yy); } cx.stroke(); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = { x: 16, y: 58, w: 640, h: 426 };
    cx.fillStyle = '#d9c08f'; KS_RR(B.x, B.y, B.w, B.h, 16); cx.fill(); cx.fillStyle = '#c9ad78'; KS_RR(B.x, B.y, 250, 40, 12); cx.fill();
    text((this.kind === 'sea' ? '어느 바다일까? · 사건 ' : '왜 그럴까? · 사건 ') + this.round, B.x + 125, B.y + 28, '#3b2b14', 19, 'center');
    cx.fillStyle = '#f3ead6'; KS_RR(B.x + 20, B.y + 56, B.w - 40, B.h - 76, 12); cx.fill();
    const f = this.fit(this.q, B.w - 80, 28, 22); f.L.forEach((ln, i) => text(ln, B.x + B.w / 2, B.y + 100 + i * (f.z + 10), '#1b2333', f.z, 'center'));
    const top = B.y + 100 + f.L.length * (f.z + 10);
    if (this.kind === 'sea') { this.buoy(B.x + B.w / 2, top + 150); }
    else { cx.fillStyle = '#e6d8b8'; KS_RR(B.x + 120, top + 20, B.w - 240, 150, 14); cx.fill(); text('까닭을 골라요', B.x + B.w / 2, top + 105, '#7a5c1f', 26, 'center'); }
    text(this.res ? '정답: ' + KS_NAME[this.who] : '?', B.x + B.w / 2, B.y + B.h - 36, this.res ? '#1f6b3a' : '#7a5c1f', this.res ? 30 : 40, 'center');
    if (this.res && !this.res.good) text('내가 고른 답: ' + KS_NAME[this.res.g], B.x + B.w / 2, B.y + B.h - 8, '#b3261e', 18, 'center');
    this.ans().forEach((b) => { const pick = this.res && this.res.g === b.id, right = this.res && this.who === b.id;
      cx.fillStyle = right ? '#1f5f3a' : pick ? '#6b1f1f' : '#2c2c2e'; KS_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#30d158' : pick ? '#ff6b6b' : '#48484a'; cx.lineWidth = 2; KS_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      const nm = KS_NAME[b.id]; text(nm, b.x + b.w / 2, b.y + 60, '#fff', nm.length > 7 ? 22 : 28, 'center'); });
    text('증거 · 눌러서 열어요', 672, 80, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; KS_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; KS_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      if (!on) { text('증거 ' + (b.i + 1), b.x + 18, b.y + 36, '#ffd60a', 22, 'left'); text('눌러서 열기', b.x + 18, b.y + 70, '#aeaeb2', 22, 'left'); return; }
      text('증거 ' + (b.i + 1), b.x + 14, b.y + 24, '#64aaff', 16, 'left');
      const g = this.fit(e, b.w - 30, 21, 16); g.L.forEach((ln, i) => text(ln, b.x + 14, b.y + (g.L.length > 1 ? 50 + i * (g.z + 5) : 62), '#fff', g.z, 'left')); });
    const nOpen = this.open.filter(Boolean).length;
    if (!this.res) text(nOpen ? '지금 맞히면 +' + (5 - nOpen) + '점' : '증거를 한 장 이상 열어요', 878, 520, nOpen ? '#7cf29a' : '#8e8e93', 24, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 878, 520, this.res.good ? '#7cf29a' : '#ff8a80', 30, 'center');
    text('아래 답 단추를 누르면 바로 정해져요', 878, 556, '#8e8e93', 17, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kseas = function () {
  const ms = Object.keys(KS_STAT.miss).sort((a, b) => KS_STAT.miss[b] - KS_STAT.miss[a]);
  if (!ms.length) return { hint: KS_STAT.hit && KS_STAT.open / KS_STAT.hit > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const [a, b] = ms[0].split('>');
  return { weak: KS_NAME[a] + ' · ' + KS_NAME[b], hint: KS_EXP[a] };
};
