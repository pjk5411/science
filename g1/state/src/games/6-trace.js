/* ---------- 물질의 상태 변화 6차시 · 온도 수사대 (사건 추리) ----------
   시료 X를 일정하게 가열하는 중. 지금이 가열 곡선의 어느 구간인지 모름(고체 가열 · 융해 · 액체 가열 · 기화 · 기체 가열).
   증거 카드 4장(온도 기록 · 그래프 · 입자 모형 · 받은 열의 쓰임)을 필요한 만큼 열고, 아래 다섯 칸에서 골라 [이렇게 추리해요!].
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트. 정답 설명과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 가열하는 동안 열은 계속 흡수. 온도가 오르는 구간은 입자가 한 가지 상태로만 있고(입자 36개 그대로),
   온도가 일정한 구간은 받은 열이 배열을 바꾸는 데 쓰임(융해: 고체+액체 섞임, 기화: 액체+기체 섞임). 녹는점·끓는점 이름은 쓰지 않고 수는 사건마다 다르게 꾸민 값.
   60초. 맨 처음 한 판은 연습(기록 없음). 증거는 꾸민 예시. */
const TR_STAT = { n: [0, 0, 0, 0, 0], x: [0, 0, 0, 0, 0], open: 0, hit: 0 };
const TR_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const TR_B = { x: 16, y: 58, w: 640, h: 546 };
const TR_NAME = [['고체를', '가열 중'], ['융해', '중'], ['액체를', '가열 중'], ['기화', '중'], ['기체를', '가열 중']];
const TR_FULL = ['고체 가열 중', '융해 중', '액체 가열 중', '기화 중', '기체 가열 중'];
const TR_WHY = ['입자가 모두 규칙적이고 온도가 올라요', '온도 일정, 배열이 반쯤 풀렸어요', '입자가 모두 불규칙하고 온도가 올라요', '온도 일정, 액체와 기체가 섞였어요', '입자가 모두 흩어졌고 온도가 올라요'];
const TR_TIMES = [3, 2.5, 4, 3, 3];
const TR_G = () => { const u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
/* 입자 자리 만들기: 겹치지 않게 무작위 (영역 {x0,x1,y0,y1}, 이미 놓인 점 ex, 최소 거리) */
function trPlace(n, area, ex, md) {
  const out = [];
  for (let i = 0; i < n; i++) {
    let best = null;
    for (let g = 0; g < 300; g++) {
      const x = area.x0 + Math.random() * (area.x1 - area.x0), y = area.y0 + Math.random() * (area.y1 - area.y0);
      if (ex.concat(out).every((q) => Math.hypot(q[0] - x, q[1] - y) >= md)) { best = [x, y]; break; }
    }
    if (!best) { const x = area.x0 + Math.random() * (area.x1 - area.x0), y = area.y0 + Math.random() * (area.y1 - area.y0); best = [x, y]; }
    out.push(best);
  }
  return out;
}
const TRG = { gate: true, id: 'trace', n: 6, title: '온도 수사대', link: '6차시 열 흡수',
  how: '시료를 일정하게 가열하는 중이에요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 지금 어떤 일이 일어나는지 아래 다섯 칸에서 골라요. [이렇게 추리해요!]를 누르면 정답이 나와요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 시료의 온도 숫자는 사건마다 다르게 꾸민 값이고, 증거는 꾸민 예시예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 온도 기록만 보고 찍었더니 틀렸어요. 온도가 일정하면 열을 받아도 배열이 바뀌는 중이라서, 입자 모형으로 융해인지 기화인지 확인해야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 96 + i * 92, w: 412, h: 82, i })); },
  panel(i) { return { x: 24 + (i % 2) * 316, y: 124 + Math.floor(i / 2) * 172, w: 308, h: 166 }; },
  ans(i) { return { x: 24 + i * 126, y: 504, w: 120, h: 94, i }; },
  okB() { return { x: 672, y: 500, w: 412, h: 96 }; },
  init() {
    this.prac = !TRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; TR_STAT.n = [0, 0, 0, 0, 0]; TR_STAT.x = [0, 0, 0, 0, 0]; TR_STAT.open = 0; TR_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.seg = -1;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 지금 어떤 일이 일어나는지 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (TRG._pracDone) return; TRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  temp(t) {
    const c = this.cv, T = TR_TIMES; let a = 0;
    const seg = [[c.T0, c.M, T[0]], [c.M, c.M, T[1]], [c.M, c.B, T[2]], [c.B, c.B, T[3]], [c.B, c.B + (c.B - c.M) * .6, T[4]]];
    for (let k = 0; k < 5; k++) { if (t <= a + seg[k][2] || k === 4) { const f = Math.max(0, Math.min(1, (t - a) / seg[k][2])); return seg[k][0] + (seg[k][1] - seg[k][0]) * f; } a += seg[k][2]; }
    return c.B;
  },
  newCase() {
    let s; do { s = Math.floor(Math.random() * 5); } while (s === this.seg);
    this.seg = s; this.round++; this.open = [false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
    const M = [23, 31, 44, 58][Math.floor(Math.random() * 4)], B = M + [55, 70, 85][Math.floor(Math.random() * 3)], T0 = M - [24, 30, 36][Math.floor(Math.random() * 3)];
    this.cv = { M, B, T0 };
    const before = TR_TIMES.slice(0, s).reduce((a, b) => a + b, 0), f = .4 + Math.random() * .45;
    this.f = f; this.tn = before + f * TR_TIMES[s];
    this.reads = [1.5, 1, .5, 0].map((d) => this.temp(Math.max(0, this.tn - d)));
    this.cvMax = B + (B - M) * .6 + 6; this.cvMin = T0 - 6;
    /* 입자 모형 한 장 (패널 안쪽 좌표 286×124) */
    const box = { x0: 8, x1: 278, y0: 8, y1: 116 }, pts = [];
    if (s === 0) { for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) pts.push([98 + i * 18, 24 + j * 18]); }
    else if (s === 2) trPlace(36, { x0: 12, x1: 274, y0: 62, y1: 112 }, [], 15.5).forEach((q) => pts.push(q));
    else if (s === 1) {
      const nf = Math.round(36 * f), lat = [];
      for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) lat.push([i, j]);
      lat.sort((a, b) => Math.hypot(a[0] - 2.5, a[1] - 2.5) - Math.hypot(b[0] - 2.5, b[1] - 2.5));
      const keep = lat.slice(0, 36 - nf).map((q) => [20 + q[0] * 18, 18 + q[1] * 18]);
      keep.forEach((q) => pts.push(q));
      trPlace(nf, { x0: 12, x1: 274, y0: 12, y1: 112 }, keep, 17).forEach((q) => pts.push(q));
    } else if (s === 3) {
      const ng = Math.round(36 * f), nl = 36 - ng;
      const liq = trPlace(nl, { x0: 12, x1: 274, y0: 82, y1: 112 }, [], 15.5);
      liq.forEach((q) => pts.push(q));
      trPlace(ng, { x0: 12, x1: 274, y0: 12, y1: 100 }, liq, 21).forEach((q) => pts.push(q));
    } else trPlace(36, { x0: 12, x1: 274, y0: 12, y1: 112 }, [], 23).forEach((q) => pts.push(q));
    this.pts = pts;
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('아래 다섯 칸 중에서 하나를 골라요.', 'no'); return; }
    const good = this.guess === this.seg, gain = good ? 5 - nOpen : -1;
    this.res = { good, gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } TR_STAT.n[this.seg]++; if (!good) TR_STAT.x[this.seg]++; TR_STAT.open += nOpen; TR_STAT.hit++; }
    const flat = this.seg === 1 || this.seg === 3;
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + (flat ? '온도가 일정한 구간은 받은 열이 배열을 바꾸는 중이에요. 입자 모형을 살펴봐요.' : '온도가 오르는 구간은 입자가 한 가지 상태로만 있어요. 평평한 구간을 몇 번 지났는지 봐요.'), good ? 'ok' : 'no');
    this.pause = good ? 3 : 4.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 4; i++) if (hit(this.panel(i))) this.open[i] = true;
    for (let i = 0; i < 5; i++) if (hit(this.ans(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  /* ----- 증거 그리기 ----- */
  drawPanel(i, on) {
    const P = this.panel(i), x = P.x, y = P.y, w = P.w, h = P.h, c = this.cv;
    cx.fillStyle = on ? '#162234' : '#1b1b1f'; TR_RR(x, y, w, h, 12); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#3a3a3c'; cx.lineWidth = 2; cx.stroke();
    const titles = ['증거 1 · 온도 기록', '증거 2 · 그래프', '증거 3 · 입자 모형', '증거 4 · 받은 열의 쓰임'];
    text(titles[i], x + 12, y + 24, on ? '#64aaff' : '#8e8e93', 17, 'left');
    if (!on) { text('?', x + w / 2, y + h / 2 + 22, '#48484a', 62, 'center'); return; }
    cx.save(); TR_RR(x, y, w, h, 12); cx.clip();
    if (i === 0) {
      const lb = ['1분 30초 전', '1분 전', '30초 전', '지금'];
      this.reads.forEach((v, k) => { const bx = x + 10 + k * 74, by = y + 44; cx.fillStyle = k === 3 ? '#1f3f2a' : '#0a0f16'; TR_RR(bx, by, 68, 74, 10); cx.fill(); cx.strokeStyle = k === 3 ? '#7cf29a' : '#48484a'; cx.lineWidth = 2; cx.stroke();
        text(v.toFixed(1), bx + 34, by + 38, '#7cf29a', 19, 'center'); text('°C', bx + 34, by + 60, '#aeb8c6', 14, 'center'); text(lb[k], bx + 34, by + 92, '#aeb8c6', 12, 'center'); });
      text('시료 X의 온도계 숫자', x + w / 2, y + h - 12, '#8e8e93', 14, 'center');
    } else if (i === 1) {
      const gx0 = x + 30, gx1 = x + w - 12, gy0 = y + 36, gy1 = y + h - 26, tt = 15.5;
      cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx0, gy0 - 6); cx.lineTo(gx0, gy1); cx.lineTo(gx1 + 4, gy1); cx.stroke();
      text('온도', gx0 + 6, gy0 + 4, '#aeb8c6', 13, 'left'); text('시간', gx1, gy1 + 18, '#aeb8c6', 13, 'right');
      cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 4; cx.lineJoin = 'round'; cx.beginPath();
      for (let t = 0; t <= this.tn + 1e-6; t += .1) { const px = gx0 + (gx1 - gx0) * t / tt, py = gy1 - (gy1 - gy0) * (this.temp(t) - this.cvMin) / (this.cvMax - this.cvMin); if (t === 0) cx.moveTo(px, py); else cx.lineTo(px, py); }
      cx.stroke();
      const ex = gx0 + (gx1 - gx0) * this.tn / tt, ey = gy1 - (gy1 - gy0) * (this.temp(this.tn) - this.cvMin) / (this.cvMax - this.cvMin);
      cx.fillStyle = '#fff'; cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 3; cx.beginPath(); cx.arc(ex, ey, 6, 0, 6.283); cx.fill(); cx.stroke();
      text('지금', Math.min(ex + 8, x + w - 40), Math.max(ey - 12, y + 52), '#fff', 13, 'left');
    } else if (i === 2) {
      cx.strokeStyle = 'rgba(220,235,255,.8)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x + 10, y + 34); cx.lineTo(x + 10, y + h - 8); cx.lineTo(x + w - 10, y + h - 8); cx.lineTo(x + w - 10, y + 34); cx.stroke();
      const ox = x + 11, oy = y + 38, sx = (w - 24) / 286, sy = (h - 48) / 124;
      this.pts.forEach((q) => { const px = ox + q[0] * sx, py = oy + q[1] * sy, r = 7 * Math.min(sx, sy) * 1.05; const g = cx.createRadialGradient(px - r * .35, py - r * .4, r * .15, px, py, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#6fc0ff'); g.addColorStop(1, '#1f5fa8'); cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, r, 0, 6.283); cx.fill(); });
    } else {
      const flat = this.seg === 1 || this.seg === 3;
      text('열은 계속 받는 중 ▶', x + w / 2, y + 50, '#ff9f0a', 18, 'center');
      [['온도를 높이는 데', !flat, '#ff9f0a', 76], ['배열을 바꾸는 데', flat, '#bf5af2', 124]].forEach((b) => {
        text(b[0], x + 14, b[3] + y - 4, '#e8eef6', 16, 'left');
        cx.fillStyle = 'rgba(255,255,255,.1)'; TR_RR(x + 14, b[3] + y, w - 28, 16, 6); cx.fill();
        if (b[1]) { cx.fillStyle = b[2]; TR_RR(x + 14, b[3] + y, (w - 28) * .92, 16, 6); cx.fill(); } });
    }
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = TR_B;
    cx.fillStyle = '#141c2a'; TR_RR(B.x, B.y, B.w, B.h, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    text('시료 X를 일정하게 가열하고 있어요', B.x + 14, B.y + 32, '#fff', 22, 'left');
    text('증거를 열어 지금 무슨 일이 일어나는지 추리해요', B.x + 14, B.y + 58, '#aeb8c6', 17, 'left');
    for (let i = 0; i < 4; i++) this.drawPanel(i, this.open[i] || !!this.res);
    /* 답 칸 */
    if (!this.res) text('지금 시료에서 일어나는 일은?', B.x + 14, 494, '#c7c7cc', 17, 'left');
    else text('정답: ' + TR_FULL[this.seg] + ' · ' + TR_WHY[this.seg], B.x + 14, 494, this.res.good ? '#7cf29a' : '#ffb4a8', 17, 'left');
    for (let i = 0; i < 5; i++) { const a = this.ans(i), sel = this.guess === i, right = this.res && i === this.seg, wrong = this.res && sel && i !== this.seg;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; TR_RR(a.x, a.y, a.w, a.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(TR_NAME[i][0], a.x + a.w / 2, a.y + 40, '#fff', 20, 'center'); text(TR_NAME[i][1], a.x + a.w / 2, a.y + 70, '#fff', 20, 'center'); }
    /* 증거 카드 */
    text('증거 · 필요한 것만 열어요', 672, 82, '#c7c7cc', 20, 'left');
    const sub = ['최근 1분 30초 동안', '처음부터 지금까지', '지금 모습 한 장', '열이 어디에 쓰이는지'], nm = ['온도 기록', '그래프', '입자 모형', '받은 열의 쓰임'];
    this.cards().forEach((b) => { const on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; TR_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 18, b.y + 34, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? '왼쪽 판에 열렸어요' : sub[b.i] + ' (눌러서 열기)', b.x + 18, b.y + 66, on ? '#8e8e93' : '#aeaeb2', 18, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; TR_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이렇게 추리해요!', ob.x + ob.w / 2, ob.y + 60, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (!this.res) text(this.guess >= 0 ? '' : '왼쪽 아래 다섯 칸에서 골라요', ob.x + ob.w / 2, ob.y - 14, '#8e8e93', 18, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w / 2, ob.y - 14, this.res.good ? '#7cf29a' : '#ff8a80', 26, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 구간에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.trace = function () {
  const miss = TR_STAT.x, tot = miss.reduce((a, b) => a + b, 0), avg = TR_STAT.hit ? TR_STAT.open / TR_STAT.hit : 0;
  if (!tot) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  let w = 0; miss.forEach((v, i) => { if (v > miss[w]) w = i; });
  const flat = w === 1 || w === 3;
  return { weak: TR_FULL[w] + ' 구간', hint: flat ? '온도가 일정할 때는 받은 열이 입자 배열을 바꾸는 중이에요. 입자 모형이 반쯤 풀려 있으면 융해, 액체와 기체가 섞여 있으면 기화예요.' : '온도가 오르는 구간은 입자가 한 가지 상태로만 있어요. 그래프에서 평평한 구간을 몇 번 지났는지 세어 봐요.' };
};
