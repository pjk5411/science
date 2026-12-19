/* ---------- 수권과 해수의 순환 1차시 · 이 물은 누구? (사건 추리) ----------
   사건 파일마다 정체를 숨긴 물(해수·빙하·지하수·하천수·호수) 하나가 나옴.
   오른쪽 증거 카드 4장(상태·맛·있는 곳·양·움직임 가운데 4가지, 순서는 섞임)을 필요한 만큼 열고 아래에서 물을 고름.
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −1점과 풀이. 60초. 맨 처음 한 판은 연습(기록 없음).
   과학 약속: 양은 숫자 대신 「가장 많다」「아주 적다」처럼 비교로만 씀(수치 암기 게임이 되지 않게).
   짠맛은 「거의 나지 않는다」(짠 호수·짠 지하수도 일부 있음). 빙하는 고체, 지하수는 흙·암석 틈의 물(동굴 속 강 아님).
   정답 그림·이름은 고른 뒤에만 보임. */
const WH_STAT = { miss: {}, open: 0, hit: 0 };
const WH_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WH_IDS = ['sea', 'ice', 'ground', 'river', 'lake'];
const WH_NAME = { sea: '해수', ice: '빙하', ground: '지하수', river: '하천수', lake: '호수' };
const WH_CLUE = {
  state: { t: '상태', v: { sea: '액체예요', ice: '고체(얼음)예요', ground: '액체예요', river: '액체예요', lake: '액체예요' } },
  salt: { t: '맛', v: { sea: '짠맛이 나요', ice: '짠맛이 거의 나지 않아요', ground: '짠맛이 거의 나지 않아요', river: '짠맛이 거의 나지 않아요', lake: '짠맛이 거의 나지 않아요' } },
  where: { t: '있는 곳', v: { sea: '바다에 있어요', ice: '극지방이나 아주 높은 산에 있어요', ground: '땅속 흙과 암석의 틈에 있어요', river: '땅 위의 물길에 있어요', lake: '땅 위의 우묵한 곳에 있어요' } },
  amount: { t: '양', v: { sea: '수권에서 가장 많아요', ice: '담수 가운데 가장 많아요', ground: '담수 가운데 두 번째로 많아요', river: '아주 적어요', lake: '아주 적어요' } },
  move: { t: '움직임', v: { sea: '파도가 치고 큰 흐름이 있어요', ice: '아주 천천히 흘러내려요', ground: '작은 틈을 따라 아주 느리게 움직여요', river: '높은 곳에서 낮은 곳으로 흘러요', lake: '한곳에 고여 있어요' } }
};
const WH_WHY = { sea: '짠맛이 나는 물은 해수예요.', ice: '고체인 물, 극지방과 높은 산의 물은 빙하예요.', ground: '땅속 틈에서 아주 느리게 움직이는 물은 지하수예요.', river: '땅 위를 높은 곳에서 낮은 곳으로 흐르는 물은 하천수예요.', lake: '땅 위 우묵한 곳에 고여 있는 물은 호수예요.' };
/* 물 그림 (oc1-core.js 의 OC1.icon 과 같은 모양을 게임 캔버스에) */
function whIcon(id, x, y, s, t) {
  if (window.OC1 && OC1.icon) { OC1.icon(cx, id, x, y, s, t); return; }
  cx.fillStyle = '#2f6fd0'; WH_RR(x - 60 * s, y - 42 * s, 120 * s, 84 * s, 14); cx.fill();
}
const WHG = { gate: true, id: 'who', n: 1, title: '이 물은 누구?', link: '1차시 수권의 분포',
  how: '사건 파일마다 정체를 숨긴 물이 하나 나와요. 오른쪽 증거 카드를 필요한 만큼 눌러 열고, 아래에서 해수·빙하·지하수·하천수·호수 가운데 하나를 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎이고 풀이가 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 증거는 상태·맛·있는 곳·양·움직임 가운데 네 가지예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「아주 적어요」 카드만 보고 하천수를 골랐다가 틀렸어요. 하천수와 호수는 둘 다 양이 적으니까, 흐르는지 고여 있는지 증거를 하나 더 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 100 + i * 96, w: 412, h: 86, i })); },
  ans() { return WH_IDS.map((id, i) => ({ x: 24 + i * 126, y: 500, w: 118, h: 96, id })); },
  init() {
    this.prac = !WHG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { WH_STAT.miss = {}; WH_STAT.open = 0; WH_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = null; this.tt = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 아래에서 물을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw; this.tt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHG._pracDone) return; WHG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let id; do { id = WH_IDS[Math.floor(Math.random() * 5)]; } while (id === this.last);
    this.last = id; this.who = id; this.round++; this.res = null; this.st = 0; this.open = [false, false, false, false];
    const types = Object.keys(WH_CLUE).sort(() => Math.random() - .5).slice(0, 4);
    this.ev = types.map((t) => ({ t: WH_CLUE[t].t, v: WH_CLUE[t].v[id], type: t }));
  },
  pick(g) {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    const good = g === this.who, gain = good ? 5 - nOpen : -1;
    this.res = { good, gain, g }; this.st = 0; this.open = [true, true, true, true];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; WH_STAT.open += nOpen; WH_STAT.hit++; } else { const k = this.who + '>' + g; WH_STAT.miss[k] = (WH_STAT.miss[k] || 0) + 1; } }
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + '정답은 ' + WH_NAME[this.who] + '. ' + WH_WHY[this.who], good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    this.ans().forEach((b) => { if (hit(b)) this.pick(b.id); });
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    /* 사건 파일 */
    const B = { x: 16, y: 58, w: 640, h: 426 };
    cx.fillStyle = '#d9c08f'; WH_RR(B.x, B.y, B.w, B.h, 16); cx.fill(); cx.fillStyle = '#c9ad78'; WH_RR(B.x, B.y, 220, 40, 12); cx.fill();
    text('사건 파일 ' + this.round, B.x + 110, B.y + 28, '#3b2b14', 20, 'center');
    cx.fillStyle = '#f3ead6'; WH_RR(B.x + 20, B.y + 56, B.w - 40, B.h - 76, 12); cx.fill();
    if (!this.res) {
      /* 정체를 숨긴 물: 물방울 실루엣 + 물음표 */
      const x = B.x + B.w / 2, y = B.y + 220, s = 1 + .03 * Math.sin(this.tt * 3);
      cx.save(); cx.translate(x, y); cx.scale(s, s); cx.fillStyle = '#2b3445'; cx.beginPath(); cx.moveTo(0, -120); cx.bezierCurveTo(70, -30, 90, 20, 90, 50); cx.bezierCurveTo(90, 110, 40, 140, 0, 140); cx.bezierCurveTo(-40, 140, -90, 110, -90, 50); cx.bezierCurveTo(-90, 20, -70, -30, 0, -120); cx.fill(); cx.restore();
      text('?', x, y + 70, '#ffd60a', 110, 'center');
      text('이 물은 누구일까?', x, B.y + B.h - 30, '#3b2b14', 24, 'center');
    } else {
      const x = B.x + B.w / 2, y = B.y + 200;
      whIcon(this.who, x, y, 2.4, this.tt);
      text(WH_NAME[this.who], x, B.y + B.h - 60, '#1b2333', 40, 'center');
      if (!this.res.good) text('내가 고른 답: ' + WH_NAME[this.res.g], x, B.y + B.h - 26, '#b3261e', 20, 'center');
    }
    /* 답 고르기 */
    this.ans().forEach((b) => { const pick = this.res && this.res.g === b.id, right = this.res && this.who === b.id;
      cx.fillStyle = right ? '#1f5f3a' : pick ? '#6b1f1f' : '#2c2c2e'; WH_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#30d158' : pick ? '#ff6b6b' : '#48484a'; cx.lineWidth = 2; WH_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text(WH_NAME[b.id], b.x + b.w / 2, b.y + 60, '#fff', 28, 'center'); });
    /* 증거 카드 */
    text('증거 · 눌러서 열어요', 672, 84, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; WH_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; WH_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text('증거 ' + (b.i + 1) + (on ? ' · ' + e.t : ''), b.x + 18, b.y + 32, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? e.v : '눌러서 열기', b.x + 18, b.y + 68, on ? '#fff' : '#aeaeb2', on && e.v.length > 15 ? 20 : 23, 'left'); });
    const nOpen = this.open.filter(Boolean).length;
    if (!this.res) text(nOpen ? '지금 맞히면 +' + (5 - nOpen) + '점' : '증거를 한 장 이상 열어요', 878, 520, nOpen ? '#7cf29a' : '#8e8e93', 24, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 878, 520, this.res.good ? '#7cf29a' : '#ff8a80', 30, 'center');
    text('아래 답 단추를 누르면 바로 정해져요', 878, 556, '#8e8e93', 17, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 물을 무엇과 헷갈렸는지, 증거를 몇 장 열었는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.who = function () {
  const ms = Object.keys(WH_STAT.miss).sort((a, b) => WH_STAT.miss[b] - WH_STAT.miss[a]), avg = WH_STAT.hit ? WH_STAT.open / WH_STAT.hit : 0;
  if (!ms.length) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요. 어떤 증거가 한 장만으로도 정체를 알려 줄까요?' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const [a, b] = ms[0].split('>');
  const pair = [a, b].sort().join('-');
  const H = { 'lake-river': '하천수와 호수는 둘 다 양이 아주 적어요. 흐르는지, 고여 있는지를 봐요.', 'ground-lake': '지하수는 땅속 틈에, 호수는 땅 위에 있어요.', 'ground-river': '지하수는 땅속 틈에서 아주 느리게, 하천수는 땅 위에서 흘러요.', 'ice-sea': '빙하는 고체이고 짠맛이 거의 나지 않아요.' };
  const jo = (w) => { const ch = w.charCodeAt(w.length - 1) - 0xAC00; return ch >= 0 && ch % 28 ? '과' : '와'; };
  return { weak: WH_NAME[a] + jo(WH_NAME[a]) + ' ' + WH_NAME[b], hint: H[pair] || ('정답은 ' + WH_NAME[a] + '였어요. ' + WH_WHY[a]) };
};
