/* ---------- 물질의 특성 1차시 · 미지 물질 수사대 (사건 추리) ----------
   미지 물질 X 한 가지가 나옴(액체 또는 고체). 오른쪽 증거 카드 5장(겉모습 · 질량 · 부피 · 밀도 · 끓는/녹는 온도) 중 필요한 것만 열고,
   왼쪽 후보 네 가지 중 정체를 골라 [이 물질이에요!].
   맞히면 6 − 연 카드 수(1장 5점 … 5장 1점), 틀리면 −1점과 힌트. 정답 설명과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 질량·부피는 시료 양에 따라 사건마다 달라지므로 혼자서는 정체를 못 밝힘(둘 다 열면 질량÷부피로 밀도를 구할 수 있음).
   밀도·끓는 온도·녹는 온도는 물질의 특성(1기압, 실온 근처 값). 에탄올과 아세톤은 밀도가 같아(0.79 g/mL) 한 가지 특성만으로는 못 가림 → 여러 특성을 비교해야 함(지도서 오개념 지도).
   값: 물 1.00·100 °C, 에탄올 0.79·78 °C, 아세톤 0.79·56 °C, 식용유 0.92·200 °C까지 끓지 않음 / 철 7.9·1538 °C, 알루미늄 2.7·660 °C, 구리 9.0·1085 °C, 납 11.3·327 °C, 금 19.3·1064 °C.
   60초. 맨 처음 한 판은 연습(기록 없음). */
const UN_STAT = { onlyMV: 0, single: 0, miss: 0, hit: 0, open: 0 };
const UN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
function unLiq() { return [
  { n: '물', look: '색이 없고 투명해요', d: 1.00, t: '100 °C', tint: 'rgba(120,190,255,.35)' },
  { n: '에탄올', look: '색이 없고 투명해요', d: 0.79, t: '78 °C', tint: 'rgba(120,190,255,.35)' },
  { n: '아세톤', look: '색이 없고 투명해요', d: 0.79, t: '56 °C', tint: 'rgba(120,190,255,.35)' },
  { n: '식용유', look: '연한 노란색이에요', d: 0.92, t: '200 °C까지 안 끓어요', tint: 'rgba(245,205,80,.75)' }]; }
function unSol() { return [
  { n: '철', look: '은색 금속이에요', d: 7.9, t: '1538 °C', tint: '#7b838e' },
  { n: '알루미늄', look: '은색 금속이에요', d: 2.7, t: '660 °C', tint: '#c9d1db' },
  { n: '구리', look: '붉은 갈색 금속이에요', d: 9.0, t: '1085 °C', tint: '#b8693c' },
  { n: '납', look: '어두운 회색 금속이에요', d: 11.3, t: '327 °C', tint: '#5d6470' },
  { n: '금', look: '노란색 금속이에요', d: 19.3, t: '1064 °C', tint: '#e0b33a' }]; }
const UNG = { gate: true, id: 'unknown', n: 1, title: '미지 물질 수사대', link: '1차시 물질의 특성과 밀도',
  how: '미지 물질 X가 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 왼쪽 후보 네 가지 중 정체를 골라 [이 물질이에요!]를 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 5점 … 5장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 질량과 부피는 사건마다 시료 양이 달라요. 값은 1기압, 실온 근처 값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 질량만 열었더니 아무것도 알 수 없었어요. 양에 따라 달라지지 않는 밀도를 먼저 열고, 밀도가 같은 후보가 있으면 끓는 온도까지 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3, 4].map((i) => ({ x: 672, y: 64 + i * 82, w: 412, h: 74, i })); },
  cand(i) { return { x: 30 + (i % 2) * 312, y: 376 + Math.floor(i / 2) * 112, w: 300, h: 100, i }; },
  okB() { return { x: 672, y: 486, w: 412, h: 112 }; },
  init() {
    this.prac = !UNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; UN_STAT.onlyMV = 0; UN_STAT.single = 0; UN_STAT.miss = 0; UN_STAT.hit = 0; UN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.lastAns = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 미지 물질의 정체를 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (UNG._pracDone) return; UNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const liq = Math.random() < .5, all = liq ? unLiq() : unSol();
    let ans; do { ans = all[Math.floor(Math.random() * all.length)]; } while (ans.n === this.lastAns);
    this.lastAns = ans.n;
    let cands = all.slice();
    if (!liq) { const others = all.filter((s) => s.n !== ans.n).sort(() => Math.random() - .5).slice(0, 3); cands = others.concat([ans]); }
    cands.sort(() => Math.random() - .5);
    const V = liq ? [25, 40, 60, 80, 120, 150][Math.floor(Math.random() * 6)] : [2, 4, 5, 8, 12, 20][Math.floor(Math.random() * 6)];
    this.cs = { liq, ans, cands, V, m: Math.round(ans.d * V * 10) / 10 };
    this.round++; this.open = [false, false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
  },
  val(i) {
    const c = this.cs, u = c.liq ? 'mL' : 'cm³';
    return [c.ans.look, c.m.toFixed(1) + ' g', c.V + ' ' + u, (c.liq ? c.ans.d.toFixed(2) + ' g/mL' : c.ans.d.toFixed(1) + ' g/cm³'), (c.liq ? '끓는 온도 ' : '녹는 온도 ') + c.ans.t][i];
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽 후보 네 가지 중 하나를 골라요.', 'no'); return; }
    const pick = this.cs.cands[this.guess], good = pick.n === this.cs.ans.n, gain = good ? 6 - nOpen : -1;
    this.res = { good, gain }; this.st = 0;
    const onlyMV = !this.open[0] && !this.open[3] && !this.open[4];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } else { UN_STAT.miss++; if (onlyMV) UN_STAT.onlyMV++; else if (nOpen === 1) UN_STAT.single++; } UN_STAT.hit += good ? 1 : 0; UN_STAT.open += nOpen; }
    let why = '';
    if (!good) why = onlyMV ? '질량과 부피는 양에 따라 달라져요. 밀도나 끓는(녹는) 온도처럼 양과 관계없는 증거를 봐요.'
      : (pick.d === this.cs.ans.d ? pick.n + '도 밀도가 같아요. 한 가지 특성만으로 정하지 말고 다른 특성도 비교해요.' : '양과 관계없는 증거(밀도·끓는 온도)를 후보의 값과 맞춰 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.8 : 4.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 4; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  sample(x, y) {
    const c = this.cs, show = this.open[0] || !!this.res;
    if (c.liq) {
      cx.fillStyle = 'rgba(200,225,255,.08)'; cx.fillRect(x - 70, y - 120, 140, 140);
      cx.fillStyle = show ? c.ans.tint : 'rgba(150,160,175,.55)'; cx.fillRect(x - 66, y - 70, 132, 86);
      cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 76, y - 124); cx.lineTo(x - 70, y - 116); cx.lineTo(x - 70, y + 20); cx.lineTo(x + 70, y + 20); cx.lineTo(x + 70, y - 120); cx.stroke();
    } else {
      cx.fillStyle = show ? c.ans.tint : '#6e7682'; UN_RR(x - 70, y - 80, 140, 96, 10); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.35)'; cx.lineWidth = 3; cx.stroke();
      cx.fillStyle = 'rgba(255,255,255,.25)'; UN_RR(x - 60, y - 72, 70, 16, 6); cx.fill();
    }
    if (!show) { cx.fillStyle = 'rgba(20,22,28,.7)'; UN_RR(x - 60, y - 52, 120, 44, 10); cx.fill(); text('덮개 속', x, y - 22, '#e8eef6', 20, 'center'); }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#141c2a'; UN_RR(16, 52, 640, 556, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    const c = this.cs;
    text('미지 물질 X · ' + (c.liq ? '액체' : '고체'), 34, 90, '#fff', 26, 'left');
    text('증거를 열어 정체를 밝혀요', 34, 122, '#aeb8c6', 19, 'left');
    this.sample(500, 260);
    if (this.res) { text('정답: ' + c.ans.n, 34, 190, this.res.good ? '#7cf29a' : '#ffb4a8', 26, 'left'); text('밀도 ' + this.val(3) + ' · ' + this.val(4), 34, 226, '#e8eef6', 18, 'left'); }
    text(this.res ? '' : '후보 물질 자료(1기압) · 정체는 무엇일까?', 34, 362, '#c7c7cc', 19, 'left');
    for (let i = 0; i < 4; i++) { const b = this.cand(i), s = c.cands[i], sel = this.guess === i, right = this.res && s.n === c.ans.n, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; UN_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(s.n, b.x + 18, b.y + 44, '#fff', 28, 'left');
      text('밀도 ' + (c.liq ? s.d.toFixed(2) : s.d.toFixed(1)) + ' · ' + (s.n === '식용유' ? '200 °C까지 안 끓음' : (c.liq ? '끓는 ' : '녹는 ') + s.t), b.x + 18, b.y + 80, '#aeb8c6', 18, 'left'); }
    const nm = ['겉모습', '질량', '부피', '밀도', c.liq ? '끓는 온도' : '녹는 온도'], sub = ['색과 모습', '저울로 잰 값', '눈금실린더로 잰 값', '질량 ÷ 부피', '1기압에서 잰 값'];
    text('증거 · 필요한 것만 열어요', 672, 50, '#c7c7cc', 19, 'left');
    this.cards().forEach((b) => { const on = this.open[b.i] || !!this.res;
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; UN_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 16, b.y + 30, on ? '#64aaff' : '#ffd60a', 20, 'left');
      text(on ? this.val(b.i).replace(/^(끓는|녹는) 온도 /, '') : sub[b.i] + ' (눌러서 열기)', b.x + 16, b.y + 62, on ? '#fff' : '#aeaeb2', on ? 22 : 17, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; UN_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이 물질이에요!', ob.x + ob.w / 2, ob.y + 70, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 20, ob.y + 30, this.res.good ? '#7cf29a' : '#ff8a80', 22, 'right');
    cx.restore();
  }
};
/* 결과 카드: 어떤 실수를 많이 했는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.unknown = function () {
  const s = UN_STAT, avg = s.hit ? s.open / s.hit : 0;
  if (!s.miss) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 밀도부터 열어 증거를 아껴 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  if (s.onlyMV >= s.single) return { weak: '질량·부피만 보고 고르기', hint: '질량과 부피는 양에 따라 달라서 물질의 특성이 아니에요. 밀도나 끓는(녹는) 온도처럼 양과 관계없는 값을 먼저 열어요.' };
  return { weak: '한 가지 특성만 보고 고르기', hint: '에탄올과 아세톤처럼 밀도가 같은 물질도 있어요. 후보 중 같은 값이 있으면 다른 특성까지 비교해요.' };
};
