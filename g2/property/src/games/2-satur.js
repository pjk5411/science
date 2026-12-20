/* ---------- 물질의 특성 2차시 · 포화 딱 맞추기 (손맛 조준) ----------
   비커마다 목표가 나옴: 물질 · 온도 · 물의 양(50 g / 100 g / 200 g). 왼쪽 용해도 곡선에서 그 온도의 용해도(물 100 g에 최대로 녹는 g)를 읽고,
   물의 양에 맞게 바꿔(50 g이면 절반, 200 g이면 두 배) 포화 용액이 되는 양을 정해야 함.
   오른쪽 큰 단추를 꾹 누르는 동안 용질이 부어지고(저울 숫자가 올라감), 손을 떼면 녹여 봄 → 바닥에 남는지(넘침) · 더 녹을 수 있는지(모자람)가 보임.
   점수(한 비커): 포화가 되는 양과의 차이가 6 % 안 5점 · 12 % 안 3점 · 22 % 안 1점. 5점이 아니면 결과를 보고 새 비커로 한 번 더(두 번째는 −1점), 둘 중 높은 점수.
   맨 처음 한 비커는 연습(기록 없음), 본 게임 여섯 비커(최고 30점). 포화가 되는 양·곡선 위 점은 손을 뗀 뒤에만 보임.
   용해도는 실험 core 와 같은 대략적인 자료값(질산 칼륨 40 °C 63.9 g 등). 석출량 계산은 넣지 않음. */
const SA_STAT = { water: 0, curve: 0, over: 0, under: 0 };
const SA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
function saTable() { return {
  '질산 칼륨': [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 109],
  '질산 나트륨': [73, 80, 88, 96, 104, 114, 124],
  '염화 나트륨': [35.7, 35.8, 35.9, 36.1, 36.4, 36.7, 37.1] }; }
function saSol(n, T) { const a = saTable()[n], i = Math.min(5, Math.floor(T / 10)), f = (T - i * 10) / 10; return a[i] + (a[i + 1] - a[i]) * f; }
function saLook(n) { return n === '질산 칼륨' ? { col: '#ffd60a', dash: [], mk: '●' } : n === '질산 나트륨' ? { col: '#7cf29a', dash: [14, 8], mk: '■' } : { col: '#9fd3ff', dash: [3, 7], mk: '▲' }; }
const SA_BTN = { x: 816, y: 330, w: 272, h: 230 };
const SA_G = { x0: 72, x1: 404, y0: 88, y1: 556 };
const SAG = { gate: true, id: 'satur', n: 2, title: '포화 딱 맞추기', link: '2차시 용해와 용해도',
  how: '비커마다 물질·온도·물의 양이 나와요. 왼쪽 용해도 곡선에서 그 온도의 용해도를 읽고, 물의 양에 맞게 바꿔요(물 50 g이면 절반, 200 g이면 두 배). 오른쪽 단추를 꾹 누르는 동안 용질이 부어지고, 손을 떼면 녹여 봐요. 딱 포화 용액이 되면 5점! 5점이 아니면 결과를 보고 한 번 더 할 수 있어요. 맨 처음 한 비커는 연습이에요.',
  note: '기록 기준: 여섯 비커에서 모은 점수예요(최고 30점). 높을수록 위예요. 용해도는 물 100 g에 최대로 녹는 양이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 물이 50 g인데 곡선에서 읽은 값을 그대로 부어서 바닥에 남았어요. 다음엔 물 양을 먼저 보고 절반으로 줄여서 부을래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !SAG._pracDone;
    if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { SA_STAT.water = 0; SA_STAT.curve = 0; SA_STAT.over = 0; SA_STAT.under = 0; }
    this.seq = this.prac ? [{ sub: '질산 칼륨', T: 40, w: 100 }] : this.makeSeq();
    this.N = this.seq.length; this.r = 0; this.five = 0; this.score = 0; this.t = 0; this.done = false; this.newRound();
    msg(this.prac ? '연습이에요(기록 없음). 곡선에서 40 °C의 질산 칼륨 용해도를 읽고 그만큼 부어요.' : '곡선을 읽고, 물의 양을 꼭 확인해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      const c = this.cur;
      if (this.phase === 'aim' && this.hold) this.amt = Math.min(c.max, this.amt + dt * c.max / 4.6);
      if (this.phase === 'mix') { this.anim += dt / 1.3; if (this.anim >= 1) { this.anim = 1; this.judge(); } }
      else if (this.phase === 'next') { this.wait += dt; if (this.wait > 2.6) { if (this.r >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '여섯 비커 · 한 번에 5점 ' + this.five + '번'); return false; } this.newRound(); } }
      this.draw(); });
  },
  makeSeq() {
    const subs = ['질산 칼륨', '질산 나트륨', '염화 나트륨'].sort(() => Math.random() - .5), Ts = [10, 20, 30, 40, 50, 60];
    const want = [[subs[0], 100], [subs[1], 50], [subs[2], 200], [subs[0], Math.random() < .5 ? 50 : 200], [subs[1], 100], [subs[2], 100]];
    const out = [];
    want.forEach(([sub, w]) => {
      let ok = Ts.filter((T) => { const g = saSol(sub, T) * w / 100; return g >= 24 && g <= 230 && !out.some((o) => o.sub === sub && o.T === T); });
      if (!ok.length) { w = 100; ok = Ts.filter((T) => !out.some((o) => o.sub === sub && o.T === T)); }
      out.push({ sub, w, T: ok[Math.floor(Math.random() * ok.length)] });
    });
    return out.sort(() => Math.random() - .5);
  },
  endPrac() { if (SAG._pracDone) return; SAG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newRound() { const c = this.seq[this.r++]; c.goal = saSol(c.sub, c.T) * c.w / 100; c.max = Math.round(c.w * 1.4); this.cur = c; this.shot = 0; this.best = 0; this.amt = 0; this.hold = false; this.phase = 'aim'; this.anim = 0; this.wait = 0; this.res = null; },
  pts(a) { const g = this.cur.goal, d = Math.abs(a - g) / g; return d <= .06 ? 5 : d <= .12 ? 3 : d <= .22 ? 1 : 0; },
  release() { if (this.phase !== 'aim') return; this.hold = false; if (this.amt < .5) return; this.phase = 'mix'; this.anim = 0; this.shot++; },
  judge() {
    const c = this.cur, a = this.amt, p = this.pts(a), got = this.shot === 1 ? p : Math.max(this.best, p - 1);
    this.best = Math.max(this.best, got);
    const over = a > c.goal;
    let why = '';
    if (p < 5) {
      const as100 = saSol(c.sub, c.T), other = ['질산 칼륨', '질산 나트륨', '염화 나트륨'].filter((n) => n !== c.sub).some((n) => Math.abs(a - saSol(n, c.T) * c.w / 100) <= .08 * saSol(n, c.T) * c.w / 100);
      if (c.w !== 100 && Math.abs(a - as100) <= .08 * as100) { why = '물이 ' + c.w + ' g이에요. 용해도는 물 100 g 기준이라 ' + (c.w < 100 ? '절반' : '두 배') + '으로 바꿔야 해요.'; if (!this.prac) SA_STAT.water++; }
      else if (other) { why = '다른 물질의 곡선을 읽었어요. 이름과 무늬를 확인해요.'; if (!this.prac) SA_STAT.curve++; }
      else { why = over ? '너무 많이 부어 바닥에 남았어요.' : '모자라요. 더 녹을 수 있는 불포화 용액이에요.'; if (!this.prac) SA_STAT[over ? 'over' : 'under']++; }
    }
    this.res = { p, over, a };
    if (p === 5 || this.shot >= 2) {
      if (!this.prac) { this.score += this.best; if (p === 5 && this.shot === 1) this.five++; }
      msg((this.prac ? '' : '+' + this.best + '점 · ') + (p === 5 ? (this.shot === 1 ? '딱 포화 용액이에요!' : '맞혔어요!') : why), p === 5 ? 'ok' : this.best >= 3 ? '' : 'no');
      this.phase = 'next'; this.wait = 0;
    } else { msg(p + '점 · ' + why + ' 새 비커로 한 번 더 해 봐요(두 번째는 −1점).', p >= 3 ? '' : 'no'); this.phase = 'retry'; this.wait = 0; }
  },
  down(e) { if (this.done) return; const q = this.p(e), b = SA_BTN;
    if (q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h) { if (this.phase === 'retry') { this.phase = 'aim'; this.amt = 0; this.res = null; msg('새 비커예요. 다시 부어 봐요.', ''); } if (this.phase === 'aim') { this.hold = true; this.amt = 0; } } },
  move() {},
  up() { if (this.hold) this.release(); },
  X(T) { return SA_G.x0 + (SA_G.x1 - SA_G.x0) * T / 60; },
  Y(m) { return SA_G.y1 - (SA_G.y1 - SA_G.y0) * m / 140; },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    const c = this.cur; if (!c) { cx.restore(); return; }
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.r + '</b>번째 비커 / 6 · 점수 <b>' + this.score + '</b>', this.shot ? (this.shot + '번째') : '');
    /* ---- 왼쪽: 용해도 곡선 (물 100 g 기준) ---- */
    const G = SA_G; cx.fillStyle = '#121a28'; SA_RR(12, 44, 440, 566, 16); cx.fill();
    for (let m = 0; m <= 140; m += 10) { cx.strokeStyle = m % 20 ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.14)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(G.x0, this.Y(m)); cx.lineTo(G.x1, this.Y(m)); cx.stroke(); if (!(m % 20)) text('' + m, G.x0 - 8, this.Y(m) + 6, 'rgba(255,255,255,.85)', 16, 'right'); }
    for (let T = 0; T <= 60; T += 10) { cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.beginPath(); cx.moveTo(this.X(T), G.y0); cx.lineTo(this.X(T), G.y1); cx.stroke(); text('' + T, this.X(T), G.y1 + 22, 'rgba(255,255,255,.85)', 16, 'center'); }
    text('용해도(g/물 100 g)', 22, 66, '#c7c7cc', 15, 'left'); text('온도(°C)', G.x1, G.y1 + 44, '#c7c7cc', 15, 'right');
    ['질산 칼륨', '질산 나트륨', '염화 나트륨'].forEach((n) => { const s = saLook(n); cx.strokeStyle = s.col; cx.lineWidth = n === c.sub ? 4 : 3; cx.setLineDash(s.dash); cx.beginPath(); for (let T = 0; T <= 60; T += 1) { const x = this.X(T), y = this.Y(saSol(n, T)); if (T) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); cx.setLineDash([]); });
    [['질산 나트륨', 12, 104], ['질산 칼륨', 48, 64], ['염화 나트륨', 8, 48]].forEach(([n, T, m]) => { const s = saLook(n); cx.font = '700 16px system-ui'; const w = cx.measureText(s.mk + ' ' + n).width + 14; cx.fillStyle = 'rgba(11,19,32,.92)'; SA_RR(this.X(T) - 4, this.Y(m) - 18, w, 26, 7); cx.fill(); text(s.mk + ' ' + n, this.X(T) + 3, this.Y(m) + 1, s.col, 16, 'left'); });
    cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.setLineDash([6, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(this.X(c.T), G.y0); cx.lineTo(this.X(c.T), G.y1); cx.stroke(); cx.setLineDash([]);
    text(c.T + ' °C', this.X(c.T), G.y0 - 8, '#fff', 17, 'center');
    if (this.phase === 'next' || this.phase === 'retry') { const s = saLook(c.sub), py = this.Y(saSol(c.sub, c.T)); cx.strokeStyle = s.col; cx.setLineDash([4, 5]); cx.beginPath(); cx.moveTo(G.x0, py); cx.lineTo(this.X(c.T), py); cx.stroke(); cx.setLineDash([]); cx.fillStyle = s.col; cx.beginPath(); cx.arc(this.X(c.T), py, 8, 0, 6.283); cx.fill(); }
    /* ---- 가운데: 비커 · 저울 ---- */
    const bx = 632, by = 470, bw = 220, bh = 250, lv = .28 + .0024 * c.w, top = by - bh * lv;
    cx.save(); cx.beginPath(); cx.rect(bx - bw / 2 + 3, top, bw - 6, by - top - 2); cx.clip();
    cx.fillStyle = 'rgba(120,180,240,.38)'; cx.fillRect(bx - bw / 2, top, bw, by - top); cx.fillStyle = 'rgba(210,240,255,.85)'; cx.fillRect(bx - bw / 2, top, bw, 3);
    const undis = this.phase === 'aim' ? this.amt : this.amt - Math.min(this.amt, c.goal) * (this.phase === 'mix' ? this.anim : 1);
    const pileK = Math.min(1, undis / (c.w * .45)), n = Math.round(4 + 70 * Math.sqrt(pileK));
    if (undis > .3) for (let i = 0; i < n; i++) { const u = (Math.sin(i * 12.9898) * 43758.5453) % 1, v = (Math.sin(i * 78.233) * 12345.678) % 1, uu = Math.abs(u), vv = Math.abs(v), ww = 40 + 160 * Math.sqrt(pileK), px = bx + (uu - .5) * ww, py = by - 4 - vv * (6 + 40 * Math.sqrt(pileK)) * (1 - Math.pow(2 * Math.abs(uu - .5), 1.6)); cx.fillStyle = i % 3 ? '#f2f5f8' : '#cfd8e2'; cx.fillRect(px - 4, py - 2, 8, 4); }
    if (this.phase === 'mix') for (let j = 0; j < 3; j++) { const a = this.t * 6 + j * 2.1; cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(bx, top + 30 + j * 26, 70 - j * 10, 9, 0, a, a + 2.6); cx.stroke(); }
    if (this.hold) for (let j = 0; j < 14; j++) { const yy = top - 120 + ((this.t * 2.6 + j / 14) % 1) * 120; cx.fillStyle = '#f2f5f8'; cx.fillRect(bx - 6 + Math.sin(j * 3) * 8, yy, 5, 4); }
    cx.restore();
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx - bw / 2 - 10, by - bh - 6); cx.lineTo(bx - bw / 2, by - bh + 6); cx.lineTo(bx - bw / 2, by); cx.lineTo(bx + bw / 2, by); cx.lineTo(bx + bw / 2, by - bh); cx.stroke();
    text('물 ' + c.w + ' g', bx, top - 12, '#9fd3ff', 22, 'center');
    if (this.hold) { cx.fillStyle = '#d7dde6'; SA_RR(bx - 40, by - bh - 70, 80, 40, 10); cx.fill(); text(c.sub, bx, by - bh - 42, '#1c2530', 14, 'center'); }
    cx.fillStyle = '#5d636d'; SA_RR(bx - 150, by + 10, 300, 70, 12); cx.fill(); cx.fillStyle = '#08120c'; SA_RR(bx - 110, by + 22, 220, 46, 8); cx.fill();
    text('넣은 양 ' + (Math.round(this.amt * 10) / 10).toFixed(1) + ' g', bx + 100, by + 55, '#7cf29a', 24, 'right');
    text('저울은 비커 무게를 빼고 용질만 재요', bx, by + 106, '#8e8e93', 14, 'center');
    if (this.res && (this.phase === 'next' || this.phase === 'retry')) {
      const r = this.res, s = r.p === 5 ? '딱 포화!' : r.over ? '바닥에 남았어요' : '더 녹을 수 있어요';
      cx.fillStyle = 'rgba(12,14,20,.9)'; SA_RR(bx - 150, 56, 300, 92, 14); cx.fill();
      text(s, bx, 92, r.p === 5 ? '#7cf29a' : r.over ? '#ffb4a8' : '#9fd3ff', 24, 'center');
      text('포화가 되는 양 ' + (Math.round(c.goal * 10) / 10).toFixed(1) + ' g', bx, 130, '#fff', 19, 'center');
    }
    /* ---- 오른쪽: 목표 카드 · 단추 ---- */
    cx.fillStyle = '#1c1c1f'; SA_RR(816, 52, 272, 260, 16); cx.fill();
    text('목표', 834, 86, '#c7c7cc', 19, 'left');
    const s = saLook(c.sub); text(s.mk + ' ' + c.sub, 834, 130, s.col, 29, 'left');
    text(c.T + ' °C · 물 ' + c.w + ' g', 834, 176, '#fff', 27, 'left');
    text('포화 용액을', 834, 226, '#fff', 25, 'left'); text('딱 맞게 만들기', 834, 262, '#fff', 25, 'left');
    text('(바닥에 남지 않게)', 834, 294, '#8e8e93', 16, 'left');
    const b = SA_BTN, on = this.hold;
    cx.fillStyle = this.phase === 'aim' ? (on ? '#0060df' : '#0A84FF') : this.phase === 'retry' ? '#5e5ce6' : '#2c2c2e'; SA_RR(b.x, b.y, b.w, b.h, 24); cx.fill();
    if (this.phase === 'aim') { text('꾹 눌러', b.x + b.w / 2, b.y + 92, '#fff', 30, 'center'); text('용질 붓기', b.x + b.w / 2, b.y + 134, '#fff', 30, 'center'); text('떼면 녹여 봐요', b.x + b.w / 2, b.y + 182, 'rgba(255,255,255,.8)', 18, 'center'); }
    else if (this.phase === 'mix') text('녹이는 중…', b.x + b.w / 2, b.y + 124, '#ffd60a', 26, 'center');
    else if (this.phase === 'retry') { text('눌러서', b.x + b.w / 2, b.y + 96, '#fff', 28, 'center'); text('새 비커로 다시', b.x + b.w / 2, b.y + 138, '#fff', 26, 'center'); }
    else if (this.res) { const p = this.res.p; text(p + '점', b.x + b.w / 2, b.y + 110, p === 5 ? '#7cf29a' : p >= 3 ? '#fff' : '#ff8a80', 48, 'center'); text(this.r >= this.N ? '끝!' : '다음 비커로…', b.x + b.w / 2, b.y + 170, '#c7c7cc', 20, 'center'); }
    text('용해도는 대략적인 자료값', 1088, 606, 'rgba(255,255,255,.45)', 13, 'right');
    cx.restore();
  }
};
/* 결과 카드: 물의 양을 잊었는지, 다른 곡선을 읽었는지, 넘쳤는지 모자랐는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.satur = function () {
  if (SA_STAT.water) return { weak: '물의 양 바꾸기', hint: '용해도는 물 100 g에 최대로 녹는 양이에요. 물이 50 g이면 절반, 200 g이면 두 배가 녹아요.' };
  if (SA_STAT.curve) return { weak: '곡선 고르기', hint: '물질마다 용해도 곡선이 달라요. 이름과 선 무늬(실선·점선)를 먼저 확인하고 읽어요.' };
  if (SA_STAT.over > SA_STAT.under) return { weak: '너무 많이 부음', hint: '곡선과 온도선이 만나는 점의 높이를 눈금으로 먼저 읽고, 저울 숫자가 그 값에 오면 손을 떼요.' };
  if (SA_STAT.under) return { weak: '조금 모자람', hint: '곡선 아래쪽은 더 녹을 수 있는 불포화 용액이에요. 눈금을 한 칸 더 정확히 읽어 봐요.' };
  return { hint: '곡선을 잘 읽었어요. 같은 포화 용액을 식히면 바닥에 무엇이 생길까요?' };
};
