/* ---------- 물질의 특성 5차시 · 순물질 감별 수사대 (사건 추리) ----------
   정체를 숨긴 시료 X 한 가지가 나옴(액체 또는 고체). 오른쪽 증거 카드 4장(① 겉모습 · ② 여러 병(조각)의 밀도 · ③ 한 병(덩어리)의 두 곳 비교 · ④ 한 곳을 크게 본 입자 모형)
   중 필요한 것만 열고, 왼쪽에서 「순물질 / 균일 혼합물 / 불균일 혼합물」 중 하나를 골라 [이거예요!].
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 연 증거로 판단할 수 없었는데 맞히면 1점(어림짐작 방지), 틀리면 −1점과 힌트. 정답과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 순물질은 특정한 조건에서 밀도가 일정(어느 병·어느 곳이나 같음), 한 종류의 입자. 혼합물은 섞인 비율에 따라 밀도가 달라짐(병마다 다름), 여러 종류의 입자.
   균일 혼합물은 한 병 안 어느 곳이나 같고, 불균일 혼합물은 곳마다 다름. 겉모습이 투명하고 고르다고 순물질이라 할 수 없음(소금물·설탕물).
   밀도(g/mL, g/cm³, 20 °C)는 대략값: 증류수 0.998, 에탄올 0.789, 구리 8.96, 소금물·설탕물은 녹인 양에 따라, 식초 약 1.005~1.01,
   흙탕물·물과 식용유·화강암·모래와 철 가루는 곳·덩어리마다 다름. 끓는 온도는 증거로 쓰지 않음(흙탕물처럼 녹지 않은 알갱이는 끓는 동안 온도를 바꾸지 않아 헷갈림).
   60초. 맨 처음 한 판은 연습(기록 없음). */
const PU_STAT = { lookPure: 0, kindMix: 0, miss: 0, hit: 0, open: 0, lucky: 0 };
const PU_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const PU_TY = ['순물질', '균일 혼합물', '불균일 혼합물'];
function puCases() { return [
  { n: '증류수', ty: 0, sol: false, look: '색이 없고 투명해요', d3: '0.998 · 0.998 · 0.998', d2: '위 0.998 · 아래 0.998', k: [[0, 12]], art: 'clear' },
  { n: '에탄올', ty: 0, sol: false, look: '색이 없고 투명해요', d3: '0.789 · 0.789 · 0.789', d2: '위 0.789 · 아래 0.789', k: [[2, 12]], art: 'clear' },
  { n: '구리', ty: 0, sol: true, look: '붉은 갈색 금속이고 고르게 보여요', d3: '8.96 · 8.96 · 8.96', d2: '왼쪽 8.96 · 오른쪽 8.96', k: [[3, 12]], art: 'metal' },
  { n: '소금물', ty: 1, sol: false, look: '색이 없고 투명해요', d3: '1.021 · 1.043 · 1.065', d2: '위 1.043 · 아래 1.043', k: [[0, 9], [1, 3]], art: 'clear' },
  { n: '설탕물', ty: 1, sol: false, look: '색이 없고 투명해요', d3: '1.038 · 1.081 · 1.127', d2: '위 1.081 · 아래 1.081', k: [[0, 9], [4, 3]], art: 'clear' },
  { n: '식초', ty: 1, sol: false, look: '색이 거의 없고 투명해요', d3: '1.005 · 1.007 · 1.010', d2: '위 1.007 · 아래 1.007', k: [[0, 9], [2, 3]], art: 'clear' },
  { n: '흙탕물', ty: 2, sol: false, look: '뿌옇고 알갱이가 떠다녀요', d3: '1.01 · 1.04 · 1.08', d2: '위 1.01 · 아래 1.09', k: [[0, 9], [5, 2]], art: 'mud' },
  { n: '물과 식용유', ty: 2, sol: false, look: '두 층으로 나뉘어 있어요', d3: '0.95 · 0.96 · 0.97', d2: '위 0.92 · 아래 0.998', k: [[0, 7], [6, 4]], art: 'layer' },
  { n: '화강암', ty: 2, sol: true, look: '알갱이 색이 군데군데 달라요', d3: '2.63 · 2.68 · 2.75', d2: '왼쪽 2.65 · 오른쪽 2.74', k: [[4, 5], [3, 4], [7, 3]], art: 'rock' },
  { n: '모래와 철 가루', ty: 2, sol: true, look: '검은 가루와 모래 알갱이가 보여요', d3: '2.9 · 3.6 · 4.4', d2: '왼쪽 3.1 · 오른쪽 4.2', k: [[7, 5], [5, 4]], art: 'sand' }]; }
/* 입자 모양 (색만으로 구분하지 않음): 0 ○ 파랑 · 1 ◆ 흰색 · 2 ○ 보라 · 3 ○ 구리색 · 4 ▲ 노랑 · 5 ■ 갈색(알갱이) · 6 ▲ 주황 · 7 ■ 회색 */
const PU_K = [['c', '#7cc4ff'], ['d', '#f5f5f5'], ['c', '#c3a5ff'], ['c', '#e08a5a'], ['t', '#ffd84a'], ['s', '#8a6438'], ['t', '#ffb04a'], ['s', '#9aa4b2']];
function puDot(k, x, y, r) { const K = PU_K[k]; cx.fillStyle = K[1]; cx.strokeStyle = 'rgba(0,0,0,.45)'; cx.lineWidth = 1.5; cx.beginPath();
  if (K[0] === 'c') cx.arc(x, y, r, 0, 6.2832); else if (K[0] === 'd') { cx.moveTo(x, y - r * 1.25); cx.lineTo(x + r * 1.15, y); cx.lineTo(x, y + r * 1.25); cx.lineTo(x - r * 1.15, y); cx.closePath(); }
  else if (K[0] === 't') { cx.moveTo(x, y - r * 1.2); cx.lineTo(x + r * 1.15, y + r * .85); cx.lineTo(x - r * 1.15, y + r * .85); cx.closePath(); } else cx.rect(x - r, y - r, r * 2, r * 2);
  cx.fill(); cx.stroke(); }
function puHash(i) { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
const PUG = { gate: true, id: 'pure', n: 5, title: '순물질 감별 수사대', link: '5차시 순물질과 혼합물',
  how: '정체를 숨긴 시료 X가 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 왼쪽에서 순물질·균일 혼합물·불균일 혼합물 중 하나를 골라 [이거예요!]를 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 증거 없이 짐작으로 맞히면 1점, 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 밀도는 20 °C에서 잰 대략값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 투명해서 순물질인 줄 알았는데 세 병의 밀도가 서로 달라서 혼합물이었어요. 혼합물이면 한 병의 위와 아래가 같은지 봐서 균일인지 불균일인지 정했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 668, y: 62 + i * 96, w: 416, h: 88, i })); },
  cand(i) { return { x: 24 + i * 210, y: 418, w: 198, h: 96, i }; },
  okB() { return { x: 668, y: 452, w: 416, h: 112 }; },
  init() {
    this.prac = !PUG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; PU_STAT.lookPure = 0; PU_STAT.kindMix = 0; PU_STAT.miss = 0; PU_STAT.hit = 0; PU_STAT.open = 0; PU_STAT.lucky = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = ''; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 시료가 무엇인지 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 시료 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (PUG._pracDone) return; PUG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    /* 같은 시료가 바로 다시 나오지 않게, 세 종류가 고르게 나오게 섞어 둔 순서대로 */
    if (!this.bag.length) this.bag = puCases().sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs.n === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    if (this.prac) cs = puCases()[3];   /* 연습은 투명한 소금물: 겉모습만으로는 못 정함 */
    this.last = cs.n; this.cs = cs; this.round++; this.open = [false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
  },
  val(i) {
    const c = this.cs, u = c.sol ? 'g/cm³' : 'g/mL';
    return [c.look, c.d3 + ' ' + u, c.d2, ''][i];
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽에서 하나를 골라요.', 'no'); return; }
    /* 연 증거로 정말 판단할 수 있었는지: 순물질·혼합물은 ② 또는 ④, 균일·불균일은 ① 또는 ③ (보이는 불균일은 ①만으로 충분) */
    const o = this.open, ty = this.cs.ty, enough = ty === 0 ? (o[1] || o[3]) : ty === 1 ? ((o[1] || o[3]) && (o[0] || o[2])) : (o[0] || o[2]);
    const good = this.guess === ty, gain = good ? (enough ? 5 - nOpen : 1) : -1;
    this.res = { good, gain }; this.st = 0;
    const lookOnly = this.open[0] && nOpen === 1;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } else { PU_STAT.miss++; if (this.guess === 0 && this.cs.ty === 1) PU_STAT.lookPure++; else PU_STAT.kindMix++; } PU_STAT.hit += good ? 1 : 0; PU_STAT.open += nOpen; if (good && !enough) PU_STAT.lucky++; }
    let why = '';
    if (!good) why = this.guess === 0 ? (lookOnly ? '투명하고 고르게 보여도 혼합물일 수 있어요. 여러 병의 밀도나 입자 모형으로 순물질인지 확인해요.' : '여러 병의 밀도가 서로 다르거나 입자가 여러 종류면 혼합물이에요.')
      : (this.cs.ty === 0 ? '밀도가 어느 병이나 같고 입자가 한 종류면 순물질이에요.' : '한 병의 두 곳이 같으면 균일, 다르면 불균일 혼합물이에요.');
    const jo = (this.cs.n.charCodeAt(this.cs.n.length - 1) - 0xAC00) % 28 ? '이에요. ' : '예요. '; msg(good ? (enough ? '정답! ' + this.cs.n + jo + (this.prac ? '' : '+' + gain + '점') : '맞았지만 증거가 부족했어요' + (this.prac ? '. ' : '(+1점). ') + '겉모습이 고르게 보여도 혼합물일 수 있어요. 밀도나 입자 모형으로 확인해요.') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.8 : 4.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 3; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  /* 시료 그림: 겉모습 카드를 열기 전에는 덮개로 가림 */
  sample(x, y) {
    const c = this.cs, show = this.open[0] || !!this.res, t = this.st;
    if (!c.sol) {
      cx.save(); cx.beginPath(); cx.rect(x - 78, y - 120, 156, 140); cx.clip();
      if (!show) { cx.fillStyle = 'rgba(150,160,175,.5)'; cx.fillRect(x - 74, y - 80, 148, 96); }
      else if (c.art === 'clear') { cx.fillStyle = 'rgba(140,195,245,.32)'; cx.fillRect(x - 74, y - 80, 148, 96); }
      else if (c.art === 'mud') { const g = cx.createLinearGradient(0, y - 80, 0, y + 16); g.addColorStop(0, 'rgba(150,120,80,.35)'); g.addColorStop(1, 'rgba(110,80,45,.9)'); cx.fillStyle = g; cx.fillRect(x - 74, y - 80, 148, 96);
        for (let k = 0; k < 18; k++) { cx.fillStyle = '#7a5a36'; cx.beginPath(); cx.arc(x - 66 + puHash(k) * 132, y - 74 + Math.pow(puHash(k * 3), .6) * 86 + Math.sin(t + k) * 2, 2.5, 0, 6.28); cx.fill(); } }
      else { cx.fillStyle = 'rgba(140,195,245,.32)'; cx.fillRect(x - 74, y - 40, 148, 56); cx.fillStyle = 'rgba(245,205,80,.75)'; cx.fillRect(x - 74, y - 80, 148, 40); }
      cx.restore();
      cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 84, y - 124); cx.lineTo(x - 78, y - 116); cx.lineTo(x - 78, y + 20); cx.lineTo(x + 78, y + 20); cx.lineTo(x + 78, y - 120); cx.stroke();
    } else {
      cx.fillStyle = !show ? '#6e7682' : c.art === 'metal' ? '#b8693c' : c.art === 'rock' ? '#c9c2b8' : '#a8977c'; PU_RR(x - 76, y - 90, 152, 106, 12); cx.fill();
      if (show && c.art !== 'metal') for (let k = 0; k < 46; k++) { cx.fillStyle = c.art === 'rock' ? ['#e8e6e1', '#e7b7a8', '#2c2a2b'][k % 3] : (k % 2 ? '#2a2a2c' : '#d9c49a'); cx.beginPath(); cx.arc(x - 68 + puHash(k * 3) * 136, y - 82 + puHash(k * 5) * 90, 2.5 + 2 * puHash(k), 0, 6.28); cx.fill(); }
      if (show && c.art === 'metal') { cx.fillStyle = 'rgba(255,255,255,.25)'; PU_RR(x - 64, y - 80, 80, 14, 6); cx.fill(); }
    }
    if (!show) { cx.fillStyle = 'rgba(20,22,28,.75)'; PU_RR(x - 64, y - 58, 128, 44, 10); cx.fill(); text('덮개 속', x, y - 28, '#e8eef6', 20, 'center'); }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '시료 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#141c2a'; PU_RR(12, 50, 640, 558, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    const c = this.cs;
    text('시료 X · ' + (c.sol ? '고체' : '액체'), 32, 90, '#fff', 26, 'left');
    text('증거를 열어 정체를 밝혀요', 32, 122, '#aeb8c6', 19, 'left');
    this.sample(500, 250);
    if (this.res) { text('정답: ' + c.n, 32, 196, this.res.good ? '#7cf29a' : '#ffb4a8', 28, 'left'); text(PU_TY[c.ty], 32, 234, '#e8eef6', 22, 'left'); }
    text(this.res ? '' : '이 시료는 무엇일까?', 32, 404, '#c7c7cc', 20, 'left');
    for (let i = 0; i < 3; i++) { const b = this.cand(i), sel = this.guess === i, right = this.res && i === c.ty, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; PU_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      const nm = PU_TY[i].split(' '); if (nm.length > 1) { text(nm[0], b.x + b.w / 2, b.y + 42, '#fff', 26, 'center'); text(nm[1], b.x + b.w / 2, b.y + 76, '#fff', 26, 'center'); } else text(nm[0], b.x + b.w / 2, b.y + 60, '#fff', 28, 'center'); }
    const nm = ['겉모습', '세 ' + (c.sol ? '조각' : '병') + '의 밀도', '한 ' + (c.sol ? '덩어리' : '병') + '의 두 곳', '한 곳 크게 보기'], sub = ['색과 모습', '다른 곳에서 가져온 시료', c.sol ? '왼쪽·오른쪽의 밀도' : '위·아래의 밀도', '입자 모형(꾸민 그림)'];  /* 물과 식용유는 두 층의 경계를 크게 봄 */
    text('증거 · 필요한 것만 열어요', 668, 50, '#c7c7cc', 19, 'left');
    this.cards().forEach((b) => { const on = this.open[b.i] || !!this.res;
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; PU_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 16, b.y + 30, on ? '#64aaff' : '#ffd60a', 20, 'left');
      if (!on) { text(sub[b.i] + ' (눌러서 열기)', b.x + 16, b.y + 66, '#aeaeb2', 17, 'left'); return; }
      if (b.i === 3) { cx.save(); PU_RR(b.x + 12, b.y + 40, b.w - 24, 42, 8); cx.fillStyle = '#0a1018'; cx.fill(); cx.clip();
        const L = []; c.k.forEach((q) => { for (let j = 0; j < q[1]; j++) L.push(q[0]); });
        L.forEach((kk, j) => { const lay = c.art === 'layer', yy = lay ? (kk === 6 ? b.y + 50 : b.y + 72) : b.y + 52 + puHash(j * 7) * 20;
          puDot(kk, b.x + 30 + ((j * 37 + puHash(j + c.n.length) * 30) % (b.w - 60)), yy + Math.sin(this.st * 2 + j) * (lay ? 1 : 2), kk === 5 || kk === 7 ? 9 : 7); });
        if (c.art === 'layer') { cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.setLineDash([5, 5]); cx.beginPath(); cx.moveTo(b.x + 14, b.y + 61); cx.lineTo(b.x + b.w - 14, b.y + 61); cx.stroke(); cx.setLineDash([]); }
        cx.restore(); return; }
      let s = this.val(b.i); cx.font = '600 21px system-ui'; let fs = 21; while (fs > 14 && cx.measureText(s).width > b.w - 32) { fs--; cx.font = '600 ' + fs + 'px system-ui'; }
      text(s, b.x + 16, b.y + 66, '#fff', fs, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; PU_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이거예요!', ob.x + ob.w / 2, ob.y + 70, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 20, ob.y + 30, this.res.good ? '#7cf29a' : '#ff8a80', 22, 'right');
    cx.restore();
  }
};
/* 결과 카드: 어떤 실수를 많이 했는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pure = function () {
  const s = PU_STAT, avg = s.hit ? s.open / s.hit : 0;
  if (!s.miss && s.lucky) return { weak: '증거 없이 겉모습만 보고 고르기', hint: '투명하고 고르게 보이는 시료는 순물질인지 혼합물인지 알 수 없어요. 여러 병의 밀도나 입자 모형을 먼저 열어요.' };
  if (!s.miss) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 겉모습부터 열어 증거를 아껴 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  if (s.lookPure >= s.kindMix) return { weak: '투명하면 순물질이라고 고르기', hint: '소금물·설탕물도 투명해요. 여러 병의 밀도가 같은지, 입자가 한 종류인지로 순물질을 확인해요.' };
  return { weak: '균일·불균일 혼합물 헷갈리기', hint: '혼합물이면 한 병(덩어리)의 두 곳을 비교해요. 같으면 균일, 다르면 불균일 혼합물이에요.' };
};
