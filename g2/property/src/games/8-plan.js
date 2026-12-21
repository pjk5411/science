/* ---------- 물질의 특성 8차시 · 분리 설계 수사대 (사건 추리) ----------
   두 물질이 섞인 혼합물과 얻고 싶은 물질이 나옴. 오른쪽 증거 카드 5장(① 겉모습 · ② 물에 녹는지 · ③ 밀도 · ④ 끓는점 · ⑤ 온도에 따른 용해도)
   중 필요한 것만 열고, 왼쪽 분리 방법 5가지 중 가장 알맞은 것을 골라 [이 방법!].
   맞히면 6 − 연 카드 수(1장 5점 … 5장 1점), 연 증거로 판단할 수 없었는데 맞히면 1점(짐작 방지), 틀리면 −1점과 힌트. 정답과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 섞이지 않는 액체 → 분별 깔때기(밀도 차), 한 고체만 물에 녹음 → 물에 녹여 거르기(용해도 차), 물에 녹지 않는 고체의 밀도가 물 기준 위아래 → 물에 넣어 뜬 것 건지기,
   끓는점 차 → 가열해 나온 기체를 식혀 모으기, 온도에 따른 용해도 차 → 녹였다 식혀 거르기. 값은 20 °C, 1기압 대략값(지도서·앞 차시 자료).
   「증류」 용어는 쓰지 않음. 60초. 맨 처음 한 판은 연습(기록 없음). */
const PL_STAT = { miss: 0, hit: 0, open: 0, lucky: 0, wrongK: [0, 0, 0, 0, 0] };
const PL_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const PL_M = [['분별 깔때기로', '아래층 빼기'], ['물에 녹여', '거르기'], ['물에 넣어', '뜬 것 건지기'], ['가열해 나온 기체', '식혀 모으기'], ['뜨거운 물에 녹였다', '식혀 거르기']];
function plCases() { return [
  { n: '물 + 식용유', want: '식용유', m: 0, art: 'layer', need: [[0], [1, 2]], ev: ['두 액체가 위아래 층으로 나뉘어 있어요', '식용유는 물에 녹지 않아요 (섞이지 않음)', '물 0.998 · 식용유 0.92 g/cm³', '물 100 °C · 식용유는 끓기 전에 타요', '식용유는 물에 녹지 않아요'] },
  { n: '간장 + 참기름', want: '참기름', m: 0, art: 'layer', need: [[0], [1, 2]], ev: ['두 액체가 위아래 층으로 나뉘어 있어요', '참기름은 간장(물)에 녹지 않아요', '간장 약 1.2 · 참기름 약 0.92 g/cm³', '참기름은 끓기 전에 타요', '참기름은 물에 녹지 않아요'] },
  { n: '모래 + 소금', want: '소금', m: 1, art: 'sand', need: [[1]], ev: ['흰 알갱이와 모래 알갱이가 섞였어요', '소금은 물에 녹고 모래는 녹지 않아요', '모래 약 2.6 · 소금 2.16 g/cm³', '소금 1413 °C · 모래는 매우 높아요', '소금은 온도가 바뀌어도 녹는 양이 비슷해요'] },
  { n: '설탕 + 모래', want: '설탕', m: 1, art: 'sand', need: [[1]], ev: ['흰 알갱이와 모래 알갱이가 섞였어요', '설탕은 물에 녹고 모래는 녹지 않아요', '모래 약 2.6 · 설탕 약 1.6 g/cm³', '설탕은 끓기 전에 타요', '설탕은 물에 아주 잘 녹아요'] },
  { n: 'PP 조각 + 모래', want: 'PP 조각', m: 2, art: 'chips', need: [[1, 2]], ev: ['흰 조각과 모래 알갱이가 섞였어요', '둘 다 물에 녹지 않아요', 'PP 0.90~0.92 · 모래 약 2.6 g/cm³', 'PP는 끓기 전에 녹고 타요', '둘 다 물에 녹지 않아요'] },
  { n: '톱밥 + 모래', want: '톱밥', m: 2, art: 'chips', need: [[1, 2]], ev: ['나무 부스러기와 모래 알갱이가 섞였어요', '둘 다 물에 녹지 않아요', '톱밥은 물보다 작음 · 모래 약 2.6 g/cm³', '톱밥은 가열하면 타요', '둘 다 물에 녹지 않아요'] },
  { n: '물 + 에탄올', want: '에탄올', m: 3, art: 'clear', need: [[3, 0], [3, 1]], ev: ['한 가지 액체처럼 보여요 (층이 없음)', '에탄올은 물에 아주 잘 섞여요', '물 0.998 · 에탄올 0.789 g/cm³', '물 100 °C · 에탄올 약 78 °C', '에탄올은 물과 어떤 비율로도 섞여요'] },
  { n: '바닷물', want: '마실 물', m: 3, art: 'clear', need: [[3]], ev: ['투명한 액체예요', '소금이 물에 녹아 있어요', '바닷물 약 1.03 g/cm³', '물 100 °C · 소금 1413 °C', '소금은 온도가 바뀌어도 녹는 양이 비슷해요'] },
  { n: '질산 칼륨 + 염화 나트륨(조금)', want: '질산 칼륨', m: 4, art: 'white', need: [[4]], ev: ['흰 가루 두 가지가 섞였어요', '둘 다 물에 잘 녹아요', '질산 칼륨 2.11 · 염화 나트륨 2.16 g/cm³', '둘 다 매우 높아요', '질산 칼륨은 온도에 따라 크게 변하고, 염화 나트륨은 거의 그대로예요'] },
  { n: '붕산 + 염화 나트륨', want: '붕산', m: 4, art: 'white', need: [[4]], ev: ['흰 가루 두 가지가 섞였어요', '둘 다 물에 녹아요', '붕산 1.44 · 염화 나트륨 2.16 g/cm³', '둘 다 매우 높아요', '붕산은 온도에 따라 크게 변하고, 염화 나트륨은 거의 그대로예요'] }]; }
const PLG = { gate: true, id: 'plan', n: 8, title: '분리 설계 수사대', link: '8차시 혼합물 분리 실험 설계',
  how: '두 물질이 섞인 혼합물과 얻고 싶은 물질이 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 왼쪽에서 가장 알맞은 분리 방법을 골라 [이 방법!]을 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 5점 … 5장 1점). 증거 없이 짐작으로 맞히면 1점만, 틀리면 −1점이에요. 60초!',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 값은 20 °C, 1기압 대략값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 물에 녹는지 먼저 열어 봤더니 둘 다 녹아서 거르기는 안 됐어요. 온도에 따른 용해도를 열어 차이가 큰 쪽을 결정으로 얻었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3, 4].map((i) => ({ x: 668, y: 58 + i * 86, w: 416, h: 80, i })); },
  cand(i) { return { x: 24 + (i % 2) * 312, y: 318 + Math.floor(i / 2) * 96, w: 300, h: 86, i }; },
  okB() { return { x: 668, y: 500, w: 416, h: 104 }; },
  init() {
    this.prac = !PLG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; PL_STAT.miss = 0; PL_STAT.hit = 0; PL_STAT.open = 0; PL_STAT.lucky = 0; PL_STAT.wrongK = [0, 0, 0, 0, 0]; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = ''; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 알맞은 분리 방법을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 혼합물 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (PLG._pracDone) return; PLG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    if (!this.bag.length) this.bag = plCases().sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs.n === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    if (this.prac) cs = plCases()[2];   /* 연습: 모래 + 소금 */
    this.last = cs.n; this.cs = cs; this.round++; this.open = [false, false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽에서 분리 방법을 하나 골라요.', 'no'); return; }
    const c = this.cs, enough = c.need.some((set) => set.every((i) => this.open[i]));
    const good = this.guess === c.m, gain = good ? (enough ? 6 - nOpen : 1) : -1;
    this.res = { good, gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } else { PL_STAT.miss++; PL_STAT.wrongK[c.m]++; } PL_STAT.hit += good ? 1 : 0; PL_STAT.open += nOpen; if (good && !enough) PL_STAT.lucky++; }
    const why = ['섞이지 않는 두 액체는 밀도 차로 층을 이뤄요. 분별 깔때기로 아래층부터 빼요.', '한 물질만 물에 녹으면, 녹여서 걸러요. 녹지 않은 것은 거름종이에 남아요.', '둘 다 물에 녹지 않으면, 밀도가 물보다 작은 것을 물에 띄워 건져요.', '끓는점이 다르면 가열해서 먼저 기화한 물질을 식혀 모아요.', '둘 다 물에 녹으면, 온도에 따른 용해도 차가 큰 물질을 식혀서 결정으로 얻어요.'][c.m];
    msg(good ? (enough ? '정답! ' + (this.prac ? '' : '+' + gain + '점 ') + why : '맞았지만 증거가 부족했어요' + (this.prac ? '. ' : '(+1점). ') + why) : '아쉬워요. ' + why, good ? 'ok' : 'no');
    this.pause = good ? 3 : 5;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 5; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  sample(x, y) {
    const c = this.cs, show = this.open[0] || !!this.res, t = this.st;
    if (!show) { cx.fillStyle = '#3a3f48'; PL_RR(x - 90, y - 80, 180, 110, 14); cx.fill(); text('덮개 속', x, y - 18, '#e8eef6', 20, 'center'); return; }
    if (c.art === 'layer' || c.art === 'clear') {
      if (c.art === 'layer') { cx.fillStyle = 'rgba(120,180,235,.55)'; cx.fillRect(x - 70, y - 40, 140, 66); cx.fillStyle = c.n.indexOf('간장') >= 0 ? 'rgba(220,170,70,.85)' : 'rgba(240,198,60,.85)'; cx.fillRect(x - 70, y - 70, 140, 30); if (c.n.indexOf('간장') >= 0) { cx.fillStyle = 'rgba(90,50,30,.9)'; cx.fillRect(x - 70, y - 40, 140, 66); } }
      else { cx.fillStyle = 'rgba(140,195,245,.4)'; cx.fillRect(x - 70, y - 70, 140, 96); }
      cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 76, y - 96); cx.lineTo(x - 76, y + 28); cx.lineTo(x + 76, y + 28); cx.lineTo(x + 76, y - 96); cx.stroke();
    } else {
      cx.fillStyle = '#2c2a28'; cx.beginPath(); cx.ellipse(x, y + 20, 100, 16, 0, 0, 6.28); cx.fill();
      for (let k = 0; k < 70; k++) { const a = plH(k * 3), b = plH(k * 7), xx = x - 90 + a * 180, yy = y + 14 - b * 70 * (1 - Math.abs(a - .5) * 1.6);
        const two = k % 2; cx.fillStyle = c.art === 'sand' ? (two ? '#c8a878' : '#ffffff') : c.art === 'chips' ? (two ? '#c8a878' : (c.n.indexOf('톱밥') >= 0 ? '#9b6b3a' : '#eef2f7')) : (two ? '#ffffff' : '#e8ecf2');
        if (c.art === 'chips' && !two) cx.fillRect(xx - 6, yy - 3, 12, 6); else { cx.beginPath(); cx.arc(xx, yy, 3, 0, 6.28); cx.fill(); } }
    }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '혼합물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#141c2a'; PL_RR(12, 50, 640, 558, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    const c = this.cs;
    let fs = 28; cx.font = '600 ' + fs + 'px system-ui'; while (fs > 18 && cx.measureText(c.n).width > 400) { fs--; cx.font = '600 ' + fs + 'px system-ui'; }
    text(c.n, 32, 92, '#fff', fs, 'left');
    text('얻고 싶은 것: ' + c.want, 32, 128, '#ffd60a', 22, 'left');
    this.sample(540, 190);
    text(this.res ? '' : '가장 알맞은 분리 방법은?', 32, 300, '#c7c7cc', 20, 'left');
    for (let i = 0; i < 5; i++) { const b = this.cand(i), sel = this.guess === i, right = this.res && i === c.m, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; PL_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(PL_M[i][0], b.x + b.w / 2, b.y + 36, '#fff', 22, 'center'); text(PL_M[i][1], b.x + b.w / 2, b.y + 68, '#fff', 22, 'center'); }
    const nm = ['겉모습', '물에 녹는지', '밀도', '끓는점', '온도에 따른 용해도'];
    text('증거 · 필요한 것만 열어요', 668, 46, '#c7c7cc', 19, 'left');
    this.cards().forEach((b) => { const on = this.open[b.i] || !!this.res;
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; PL_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 16, b.y + 30, on ? '#64aaff' : '#ffd60a', 20, 'left');
      if (!on) { text('눌러서 열기', b.x + 16, b.y + 62, '#aeaeb2', 17, 'left'); return; }
      const s = c.ev[b.i]; let f = 20; cx.font = '600 ' + f + 'px system-ui'; while (f > 13 && cx.measureText(s).width > b.w - 32) { f--; cx.font = '600 ' + f + 'px system-ui'; }
      text(s, b.x + 16, b.y + 62, '#fff', f, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; PL_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이 방법!', ob.x + ob.w / 2, ob.y + 66, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 20, ob.y + 30, this.res.good ? '#7cf29a' : '#ff8a80', 22, 'right');
    cx.restore();
  }
};
function plH(i) { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
/* 결과 카드: 어떤 혼합물에서 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.plan = function () {
  const s = PL_STAT, avg = s.hit ? s.open / s.hit : 0;
  if (!s.miss && s.lucky) return { weak: '증거 없이 이름만 보고 고르기', hint: '혼합물 이름만 보고 고르면 1점이에요. 물에 녹는지, 밀도, 끓는점 중 꼭 필요한 증거 한두 장을 열어 근거를 가져요.' };
  if (!s.miss) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 물에 녹는지부터 열어 증거를 아껴 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const w = s.wrongK, big = w.indexOf(Math.max.apply(null, w));
  return [{ weak: '섞이지 않는 액체 나누기', hint: '두 액체가 층을 이루면 분별 깔때기로 아래층부터 빼요.' },
    { weak: '한 고체만 물에 녹는 혼합물', hint: '물에 녹는 것과 녹지 않는 것이면, 녹여서 거르기가 가장 간단해요.' },
    { weak: '물에 녹지 않는 고체끼리', hint: '둘 다 물에 녹지 않으면 밀도를 봐요. 물보다 가벼운 것은 떠요.' },
    { weak: '끓는점 차 이용하기', hint: '잘 섞인 액체나 녹아 있는 물을 얻을 때는 끓는점을 봐요. 먼저 기화한 물질을 식혀 모아요.' },
    { weak: '둘 다 물에 녹는 고체', hint: '둘 다 녹으면 온도에 따른 용해도를 봐요. 차가 큰 물질이 식힐 때 먼저 결정으로 나와요.' }][big];
};
