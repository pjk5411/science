/* ---------- 수권과 해수의 순환 5차시 · 더 짠 바다 확신 걸기 (확신 걸기) ----------
   문제가 하나씩 나옴. 먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 4차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 맨 처음 세 문제는 연습(기록 없음).
   문제 세 가지 (모두 이 차시의 핵심 관계를 써야 맞힘):
   ① 두 바다 비교: 햇빛(증발)·비·강물·녹은 빙하가 다른 바다 A·B 중 염분이 더 높은 바다
   ② 변화: 사건(가뭄과 강한 햇볕, 장마, 큰 강의 물, 녹는 빙하, 염전)이 일어나면 염분이 높아질까 낮아질까
   ③ 위도: 두 위도의 증발량·강수량 막대를 보고 염분이 더 높은 쪽
   계산은 oc5-core.js 와 같은 약속(물 = 965 + 80 × (2(비 − 증발) + 1.5 강물 + 1.2 녹은 빙하), 염분 = 1000 × 35 ÷ (물 + 35), 위도 곡선 예시값).
   답하기 전에는 염분 숫자를 보여 주지 않음. 바닷물 색은 염분과 관계없이 같음. 수치는 예시값. */
const SA_STAT = { cmp: 0, cmpx: 0, chg: 0, chgx: 0, lat: 0, latx: 0, b3: 0, b3x: 0 };
const SA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const SA_PW = 608, SA_PH = 400;
const saWater = (e, p, r, m) => 965 + 80 * (2 * (p - e) + 1.5 * r + 1.2 * m);
const saSal = (o) => 1000 * 35 / (saWater(o.e, o.p, o.r, o.m) + 35);
const saEv = (l) => 300 + 1350 * Math.exp(-Math.pow((Math.sqrt(l * l + 25) - 18) / 28, 2));
const saPr = (l) => 380 + 1900 * Math.exp(-Math.pow((l - 3) / 10, 2)) + 700 * Math.exp(-Math.pow((Math.abs(l) - 48) / 14, 2));
const saLatS = (l) => Math.max(32.5, Math.min(37.5, 34.8 + .0012 * (saEv(l) - saPr(l))));
const saLatW = (l) => { const a = Math.round(Math.abs(l)); return a === 0 ? '적도' : (l > 0 ? '북위 ' : '남위 ') + a + '°'; };
const saE = (v) => v < .34 ? '햇빛 약함' : v < .67 ? '햇빛 보통' : '햇빛 강함';
const saP = (v) => v < .34 ? '비 적음' : v < .67 ? '비 보통' : '비 많음';
const saA = (v, n) => v < .05 ? n + ' 없음' : v < .5 ? n + ' 조금' : n + ' 많음';
const saWords = (o) => saE(o.e) + ' · ' + saP(o.p) + ' · ' + saA(o.r, '강물') + ' · ' + saA(o.m, '녹는 빙하');
const SA_CHG = [
  { t: '몇 달 동안 비가 거의 오지 않고 햇볕이 아주 강했어요.', up: true, o: { e: 1, p: 0, r: 0, m: 0 }, why: '증발로 물만 빠져나가고 염류는 남아서 염분이 높아져요.' },
  { t: '장마로 몇 주 동안 바다 위에 비가 아주 많이 내렸어요.', up: false, o: { e: .2, p: 1, r: 0, m: 0 }, why: '빗물이 바다에 물을 더해요. 염류는 그대로라 염분이 낮아져요.' },
  { t: '큰 강이 불어난 물을 바다로 많이 흘려보내요.', up: false, o: { e: .4, p: .5, r: 1, m: 0 }, why: '강물이 물을 더해서 강 하구 근처 바다의 염분이 낮아져요.' },
  { t: '날이 따뜻해져 빙하가 많이 녹아 바다로 흘러들어요.', up: false, o: { e: .3, p: .4, r: 0, m: 1 }, why: '녹은 빙하는 염류가 거의 없는 물이에요. 물이 더해져 염분이 낮아져요.' },
  { t: '바닷물을 얕은 염전에 가두고 강한 햇볕에 며칠 두었어요.', up: true, o: { e: 1, p: 0, r: 0, m: 0 }, salt: true, why: '물만 증발하고 염류는 남아서 염분이 점점 높아져요. 끝까지 마르면 소금이 남아요.' },
  { t: '가뭄으로 바다로 흐르던 강물이 거의 끊겼어요.', up: true, o: { e: .7, p: .1, r: 0, m: 0 }, why: '더해지던 강물이 줄고 증발은 계속되니 염분이 높아져요.' }
];
const SA_LAT = [[0, 25], [25, 60], [5, -20], [-25, -55], [-5, -25], [20, 50]];
function saBars(x, y, w, l, t, after) {
  /* 한 위도의 증발량(주황 막대)과 강수량(파랑 빗금 막대) · 숫자 없이 길이로 비교 */
  const e = saEv(l), p = saPr(l), k = (w - 120) / 2300;
  text(saLatW(l), x + w / 2, y + 34, '#ffd60a', 30, 'center');
  cx.fillStyle = '#ff9f6b'; cx.fillRect(x + 104, y + 74, e * k, 62); text('증발량', x + 94, y + 114, '#ffc9a3', 22, 'right');
  cx.fillStyle = '#64d2ff'; cx.fillRect(x + 104, y + 164, p * k, 62); cx.strokeStyle = 'rgba(10,40,80,.7)'; cx.lineWidth = 3;
  cx.save(); cx.beginPath(); cx.rect(x + 104, y + 164, p * k, 62); cx.clip(); for (let i = -70; i < p * k; i += 14) { cx.beginPath(); cx.moveTo(x + 104 + i, y + 226); cx.lineTo(x + 166 + i, y + 164); cx.stroke(); } cx.restore();
  text('강수량', x + 94, y + 204, '#9fe0ff', 22, 'right');
  if (after) text('염분 약 ' + saLatS(l).toFixed(1) + ' psu', x + w / 2, y + 290, '#fff', 26, 'center');
}
const SAG = { gate: true, id: 'salty', n: 5, title: '더 짠 바다 확신 걸기', link: '5차시 해수의 염류와 염분',
  how: '바다 그림과 설명을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 그다음 더 짠 바다를 고르거나 염분이 높아질지 낮아질지 골라요. 맨 처음 세 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 물이 빠지면 짜지고, 물이 더해지면 싱거워져요. 수치는 예시값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 적도가 더 짤 줄 알고 확신 3을 걸었다가 깎였어요. 다음엔 증발량과 강수량 막대를 먼저 비교하고 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { const q = this.q; if (!q) return [];
    if (q.k === 'chg') return [{ x: 650, y: 290, w: 426, h: 100, v: true, t: '염분이 높아져요' }, { x: 650, y: 408, w: 426, h: 100, v: false, t: '염분이 낮아져요' }];
    return [{ x: 650, y: 290, w: 426, h: 100, v: 0, t: (q.k === 'lat' ? saLatW(q.l[0]) : 'A 바다') + '가 더 짜요' }, { x: 650, y: 408, w: 426, h: 100, v: 1, t: (q.k === 'lat' ? saLatW(q.l[1]) : 'B 바다') + '가 더 짜요' }]; },
  init() {
    this.prac = !SAG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(SA_STAT).forEach((k) => { SA_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.lastK = ''; this.bagC = []; this.bagL = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '물이 빠지는지, 더해지는지 생각해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '문제'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SAG._pracDone) return; SAG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  mkCmp() {
    const r3 = () => [0, .5, 1][Math.floor(Math.random() * 3)];
    for (let n = 0; n < 40; n++) {
      const A = { e: r3(), p: r3(), r: Math.random() < .3 ? 1 : 0, m: Math.random() < .25 ? 1 : 0 }, B = Object.assign({}, A);
      const keys = ['e', 'p', 'r', 'm'].sort(() => Math.random() - .5).slice(0, 1 + Math.floor(Math.random() * 2));
      keys.forEach((k) => { B[k] = k === 'r' || k === 'm' ? 1 - A[k] : [0, .5, 1].filter((v) => v !== A[k])[Math.floor(Math.random() * 2)]; });
      const sa = saSal(A), sb = saSal(B);
      if (Math.abs(sa - sb) >= 2) return Math.random() < .5 ? { k: 'cmp', s: [A, B], a: sa > sb ? 0 : 1 } : { k: 'cmp', s: [B, A], a: sb > sa ? 0 : 1 };
    }
    return { k: 'cmp', s: [{ e: 1, p: 0, r: 0, m: 0 }, { e: .5, p: 1, r: 1, m: 0 }], a: 0 };
  },
  next() {
    let k = ['cmp', 'chg', 'lat'].filter((x) => x !== this.lastK)[Math.floor(Math.random() * 2)];
    if (this.prac) k = ['cmp', 'chg', 'lat'][this.round % 3];
    let q;
    if (k === 'cmp') q = this.mkCmp();
    else if (k === 'chg') { if (!this.bagC.length) this.bagC = SA_CHG.slice().sort(() => Math.random() - .5); const c = this.bagC.pop(); q = { k: 'chg', c: c, a: c.up }; }
    else { if (!this.bagL.length) this.bagL = SA_LAT.slice().sort(() => Math.random() - .5); const l = this.bagL.pop().slice(); if (Math.random() < .5) l.reverse(); q = { k: 'lat', l: l, a: saLatS(l[0]) > saLatS(l[1]) ? 0 : 1 }; }
    this.q = q; this.lastK = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; SA_STAT[q.k]++; if (!good) SA_STAT[q.k + 'x']++; if (c === 3) { SA_STAT.b3++; if (!good) SA_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  sea(x, y, w, h, o, lab, ice) {
    cx.save(); SA_RR(x, y, w, h, 10); cx.clip();
    if (window.OC5) OC5.seaScene(cx, x, y, w, h, o.e, o.p, o.r, o.m, this.t, { cs: w < 400 ? .55 : .8, sr: w < 400 ? .8 : 1, ice: !!ice });
    else { cx.fillStyle = '#2f86d8'; cx.fillRect(x, y, w, h); }
    cx.restore();
    if (lab) { cx.fillStyle = 'rgba(12,14,20,.8)'; SA_RR(x + 8, y + 8, 56, 48, 10); cx.fill(); text(lab, x + 36, y + 44, '#ffd60a', 32, 'center'); }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res;
    /* 그림 */
    cx.save(); SA_RR(16, 58, SA_PW, SA_PH, 14); cx.clip(); cx.fillStyle = '#101b2a'; cx.fillRect(16, 58, SA_PW, SA_PH);
    if (q.k === 'cmp') { const ic = q.s[0].m || q.s[1].m; this.sea(16, 58, 300, SA_PH, q.s[0], 'A', ic); this.sea(324, 58, 300, SA_PH, q.s[1], 'B', ic);
      if (R) [0, 1].forEach((i) => { cx.fillStyle = 'rgba(12,14,20,.85)'; SA_RR(36 + i * 308, 380, 260, 56, 12); cx.fill(); text('염분 약 ' + saSal(q.s[i]).toFixed(1) + ' psu', 166 + i * 308, 418, i === q.a ? '#ffd60a' : '#fff', 24, 'center'); }); }
    else if (q.k === 'chg') { this.sea(16, 58, SA_PW, SA_PH, q.c.o, '', q.c.o.m > 0);
      if (R) { cx.fillStyle = 'rgba(12,14,20,.85)'; SA_RR(136, 374, 368, 62, 12); cx.fill(); text(q.c.up ? '물이 빠져요 → 염분 높아짐' : '물이 더해져요 → 염분 낮아짐', 320, 414, '#ffd60a', 24, 'center'); } }
    else { saBars(24, 70, 296, q.l[0], this.t, !!R); saBars(324, 70, 296, q.l[1], this.t, !!R); cx.strokeStyle = 'rgba(255,255,255,.2)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(320, 80); cx.lineTo(320, 440); cx.stroke();
      text('막대 길이 = 1년 동안의 양 (예시값)', 320, 440, 'rgba(255,255,255,.55)', 18, 'center'); }
    cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; SA_RR(16, 468, SA_PW, 136, 14); cx.fill();
    if (!R) {
      if (q.k === 'cmp') { text('A: ' + saWords(q.s[0]), 32, 506, '#e5e5ea', 20, 'left'); text('B: ' + saWords(q.s[1]), 32, 540, '#e5e5ea', 20, 'left'); text('염분이 더 높은 바다는?', 32, 582, '#fff', 24, 'left'); }
      else if (q.k === 'chg') this.wrap(q.c.t + ' 이 바닷물의 염분은?', 36, 512, 572, 26, '#fff', 36);
      else this.wrap('두 위도 바다 중 염분이 더 높은 쪽은?', 36, 520, 572, 28, '#fff', 38);
    } else {
      const g = R.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; SA_RR(16, 468, SA_PW, 136, 14); cx.fill();
      const why = q.k === 'chg' ? q.c.why : q.k === 'lat' ? (saEv(q.l[q.a]) > saPr(q.l[q.a]) ? saLatW(q.l[q.a]) + '는 증발량이 강수량보다 많아 염분이 높아요.' : '강수량이 증발량보다 많은 쪽이 염분이 낮아요.') : '증발이 많으면 물이 빠져 염분이 높고, 비·강물·녹은 빙하가 많으면 물이 더해져 염분이 낮아요.';
      text(g ? '○ 맞았어요' : '✕ 아쉬워요', 36, 504, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(why, 36, 542, 572, 22, '#e5e5ea', 30);
    }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; SA_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    text(q.k === 'chg' ? '② 염분은 어떻게 될까?' : '② 더 짠 쪽은?', 650, 270, '#c7c7cc', 22, 'left');
    this.btns().forEach((b, i) => { const dim = !this.conf || R; cx.fillStyle = dim ? '#3a3a3c' : (i ? '#5e5ce6' : '#0A84FF'); SA_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + 62, dim ? '#aeaeb2' : '#fff', b.t.length > 10 ? 30 : 34, 'center'); });
    if (!R) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 552, '#8e8e93', 20, 'center');
    else text(this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점', 863, 560, R.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.salty = function () {
  const r = (k) => SA_STAT[k] ? SA_STAT[k + 'x'] / SA_STAT[k] : 0;
  if (!SA_STAT.cmpx && !SA_STAT.chgx && !SA_STAT.latx) return { hint: SA_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const m = Math.max(r('cmp'), r('chg'), r('lat'));
  if (m === r('lat')) return { weak: '위도 비교', hint: '증발량이 강수량보다 많은 위도 20~30° 바다가 염분이 높아요. 적도는 비가 많이 와요.' };
  if (m === r('chg')) return { weak: '사건과 염분 변화', hint: '물이 빠져나가면(증발) 염분이 높아지고, 물이 더해지면(비·강물·녹은 빙하) 낮아져요.' };
  return { weak: '두 바다 비교', hint: '햇빛·비·강물·빙하를 하나씩 확인해 물이 빠지는 쪽과 더해지는 쪽을 찾아요.' };
};
