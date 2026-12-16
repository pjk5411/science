/* ---------- 날씨와 기후 변화 9차시 · 고집 구름 (반 협동 보스전 · 학생 태블릿 판) ----------
   마을 위에서 비를 내리지 않는 「고집 구름」. 구름 속 그림을 보고 네 가지 물음(꼭대기 온도 → 병합/빙정, 얼음 알갱이가 자라는 층,
   지금 떨어질지 머무를지, 0 ℃ 높이 → 비/눈)에 답한다. 맞히면 구름 속 알갱이가 자라 비나 눈이 내리고 구름 힘이 줄어든다.
   틀리면 구름이 다시 뭉쳐 힘을 얻는다. 맞히면 +1, 틀리면 −1 · 60초. 운으로 얻는 점수 없음.
   TV 반 게이지·결과 카드는 공통 틀이 생기면 이어 붙임(지금은 개인 기록만). 크기·높이는 그림용 */
const BOSS_Q = {
  top() { const cold = Math.random() < .5; return { k: 'top', cold, q: '이 구름에서 알갱이는 어떻게 커질까?', opts: ['물방울끼리 부딪쳐 합쳐져요', '수증기가 얼음 알갱이에 달라붙어요'], ans: cold ? 1 : 0,
    why: cold ? '꼭대기가 0 ℃보다 차가워 얼음 알갱이와 물방울이 함께 있어요. 수증기가 얼음 알갱이에 달라붙어 커져요(빙정설).' : '꼭대기까지 0 ℃보다 따뜻해 얼음 알갱이가 없어요. 물방울끼리 부딪쳐 합쳐지며 커져요(병합설).' }; },
  layer() { const v = Math.floor(Math.random() * 3); const Q = ['얼음 알갱이가 가장 잘 커지는 층은?', '얼음 알갱이가 거의 자라지 않는 층은?', '떨어지던 얼음 알갱이가 녹는 층은?'], A = [1, 0, 2];
    const W = ['얼음 알갱이와 물방울이 함께 있는 층이에요. 물방울에서 증발한 수증기가 얼음 알갱이에 달라붙어요.', '맨 위층은 얼음 알갱이만 있어 둘레에 물방울이 없어요. 그래서 거의 자라지 않아요.', '0 ℃보다 따뜻한 아래층에서 얼음 알갱이가 녹아요.'];
    return { k: 'layer', q: Q[v], opts: ['맨 위층', '가운데 층', '아래층'], ans: A[v], why: W[v] }; },
  fall() { if (Math.random() < .5) { const big = Math.random() < .5; return { k: 'fall', big, q: '노란 테두리 물방울은 지금 어떻게 될까?', opts: ['구름 속에 머물러요', '떨어져요'], ans: big ? 1 : 0,
      why: big ? '구름 물방울보다 훨씬 커서 상승 기류보다 빨리 떨어져요.' : '구름 물방울만큼 작아서 아주 천천히 떨어지고, 상승 기류가 받쳐 구름에 머물러요.' }; }
    const left = Math.random() < .5; return { k: 'pair', left, q: '두 물방울 가운데 먼저 떨어지기 시작하는 쪽은?', opts: ['왼쪽', '오른쪽'], ans: left ? 0 : 1, why: '더 큰 물방울이 더 빨리 떨어져 상승 기류를 먼저 이겨요.' }; },
  zero() { const low = Math.random() < .5; return { k: 'zero', low, q: '마을에는 무엇이 내릴까?', opts: ['비', '눈'], ans: low ? 1 : 0,
    why: low ? '땅 근처까지 0 ℃보다 차가워 얼음 알갱이가 녹지 않아요. 눈이 내려요.' : '0 ℃보다 따뜻한 공기를 길게 지나며 얼음 알갱이가 다 녹아요. 비가 내려요.' }; }
};
const BOSS = { gate: true, id: 'boss', n: 9, title: '고집 구름', link: '9차시 강수',
  how: '마을 위에 비를 내리지 않는 고집 구름이 있어요. 오른쪽 구름 속 그림을 보고 아래 답을 눌러요. 맞히면 비나 눈이 내리고 구름 힘이 줄어요. 틀리면 구름이 다시 뭉쳐요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요. 그림 크기·높이는 실제 비율이 아니에요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 구름 꼭대기가 0 ℃보다 차가운지 먼저 봐야 했어요. 다음엔 꼭대기 온도부터 볼래요.',
  ui() { return ''; },
  next() { if (!this.bag || !this.bag.length) { this.bag = ['top', 'layer', 'fall', 'zero'].sort(() => Math.random() - .5); } return BOSS_Q[this.bag.pop()](); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hp = 6; this.max = 6; this.beat = 0; this.fx = []; this.pf = 0; this.flash = 0; this.bag = null; this.q = this.next(); this.t = 0; let last = performance.now();
    msg('', '');
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt; if (this.flash > 0) this.flash -= dt; if (this.pf > 0) this.pf -= dt;
      this.fx = this.fx.filter((f) => { f.y += f.v * dt; f.x += Math.sin(this.t * 2 + f.s) * (f.snow ? 18 : 0) * dt; return f.y < 330; });
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개 · 비를 내리게 한 구름 ' + this.beat + '개'); return false; }
      this.draw(); }); },
  btn(i) { const n = this.q.opts.length, gap = 16, w = (1040 - gap * (n - 1)) / n; return { x: 30 + i * (w + gap), y: 430, w, h: 110 }; },
  down(e) { if (this.done) return; const p = pt(e); for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const good = i === this.q.ans, q = this.q;
    if (good) { this.ok++; this.hp--; const snow = (q.k === 'zero' && q.low); for (let j = 0; j < 26; j++) this.fx.push({ x: 70 + Math.random() * 440, y: 160 + Math.random() * 40, v: snow ? 70 : 260, snow, s: Math.random() * 6 });
      if (this.hp <= 0) { this.beat++; this.max = Math.min(10, this.max + 1); this.hp = this.max; msg('정답! 구름이 비를 다 내렸어요. 새 고집 구름이 왔어요! ' + q.why, 'ok'); } else msg('정답! ' + q.why, 'ok'); }
    else { this.no++; this.hp = Math.min(this.max, this.hp + 1); this.pf = .5; msg('아쉬워요. ' + q.why, 'no'); }
    this.flash = .35; this.fk = i; this.good = good; this.q = this.next(); },
  cloud(x, y, w, h, col) { cx.fillStyle = col; cx.beginPath(); cx.roundRect(x, y + h * .35, w, h * .65, h * .3); cx.fill(); for (let i = 0; i < 3; i++) { cx.beginPath(); cx.arc(x + w * (i + .5) / 3, y + h * .4, h * (.34 + .08 * (i % 2)), 0, 6.2832); cx.fill(); } },
  drp(x, y, r, edge) { cx.fillStyle = '#7cc8ff'; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); if (edge) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.stroke(); } },
  flk(x, y, r) { cx.strokeStyle = '#fff'; cx.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); cx.stroke(); } },
  pic() { const q = this.q, X0 = 590, Y0 = 60, Wd = 480, Ht = 300;
    cx.fillStyle = '#0f1826'; cx.beginPath(); cx.roundRect(X0, Y0, Wd, Ht, 18); cx.fill(); text('구름 속', X0 + 16, Y0 + 30, '#a1a1a8', 18);
    if (q.k === 'top') { this.cloud(X0 + 60, Y0 + 50, 360, 200, 'rgba(200,210,224,.22)');
      if (q.cold) { [[0, 0], [120, 10], [240, -6]].forEach(([a, b]) => this.flk(X0 + 140 + a, Y0 + 110 + b, 10)); [[40, 70], [160, 80], [260, 60]].forEach(([a, b]) => this.drp(X0 + 120 + a, Y0 + 120 + b, 6)); text('꼭대기: 0 ℃보다 차가움', X0 + Wd / 2, Y0 + 280, '#9fd0ff', 24, 'center'); }
      else { [[0, 0], [90, 30], [190, 10], [260, 50], [60, 70], [150, 80]].forEach(([a, b], i) => this.drp(X0 + 130 + a, Y0 + 110 + b, 4 + (i % 3) * 2)); text('꼭대기까지 0 ℃보다 따뜻함', X0 + Wd / 2, Y0 + 280, '#ffb067', 24, 'center'); } }
    else if (q.k === 'layer') { const ys = [Y0 + 50, Y0 + 130, Y0 + 210, Y0 + 280];
      cx.fillStyle = 'rgba(120,180,255,.16)'; cx.fillRect(X0 + 30, ys[0], Wd - 60, 80); cx.fillStyle = 'rgba(120,180,255,.08)'; cx.fillRect(X0 + 30, ys[1], Wd - 60, 80); cx.fillStyle = 'rgba(255,170,90,.12)'; cx.fillRect(X0 + 30, ys[2], Wd - 60, 70);
      [0, 1, 2, 3].forEach((i) => this.flk(X0 + 90 + i * 90, ys[0] + 40, 9)); [0, 1].forEach((i) => this.flk(X0 + 120 + i * 180, ys[1] + 40, 9)); [0, 1, 2].forEach((i) => this.drp(X0 + 80 + i * 150, ys[1] + 30 + (i % 2) * 20, 6)); [0, 1, 2, 3].forEach((i) => this.drp(X0 + 80 + i * 100, ys[2] + 35, 6));
      cx.setLineDash([8, 6]); cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(X0 + 30, ys[2]); cx.lineTo(X0 + Wd - 30, ys[2]); cx.stroke(); cx.setLineDash([]); text('0 ℃', X0 + Wd - 34, ys[2] - 6, '#ff9f0a', 18, 'right');
      text('맨 위층', X0 + 40, ys[0] + 22, '#dbeeff', 18); text('가운데 층', X0 + 40, ys[1] + 22, '#dbeeff', 18); text('아래층', X0 + 40, ys[2] + 22, '#ffd2a8', 18); }
    else if (q.k === 'fall') { this.cloud(X0 + 40, Y0 + 40, 400, 220, 'rgba(200,210,224,.18)'); for (let i = 0; i < 3; i++) arrow(X0 + 110 + i * 130, Y0 + 250, X0 + 110 + i * 130, Y0 + 190, '#FFD60A', 4);
      [[60, 100], [330, 90], [120, 170], [300, 180]].forEach(([a, b]) => this.drp(X0 + 40 + a, Y0 + b, 5)); this.drp(X0 + 240, Y0 + 140, q.big ? 26 : 5, true); text('노란 화살표: 상승 기류', X0 + Wd / 2, Y0 + 285, '#ffe680', 18, 'center'); }
    else if (q.k === 'pair') { this.cloud(X0 + 40, Y0 + 40, 400, 220, 'rgba(200,210,224,.18)'); for (let i = 0; i < 3; i++) arrow(X0 + 110 + i * 130, Y0 + 250, X0 + 110 + i * 130, Y0 + 190, '#FFD60A', 4);
      this.drp(X0 + 150, Y0 + 140, q.left ? 22 : 9, true); this.drp(X0 + 330, Y0 + 140, q.left ? 9 : 22, true); text('왼쪽', X0 + 150, Y0 + 205, '#fff', 20, 'center'); text('오른쪽', X0 + 330, Y0 + 205, '#fff', 20, 'center'); }
    else if (q.k === 'zero') { this.cloud(X0 + 60, Y0 + 30, 360, 90, 'rgba(200,210,224,.25)'); cx.fillStyle = '#3c5a32'; cx.fillRect(X0 + 20, Y0 + 250, Wd - 40, 36);
      const ly = q.low ? Y0 + 282 : Y0 + 140; if (!q.low) { cx.fillStyle = 'rgba(255,150,70,.15)'; cx.fillRect(X0 + 20, ly, Wd - 40, Y0 + 250 - ly); }
      cx.setLineDash([10, 7]); cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(X0 + 20, ly); cx.lineTo(X0 + Wd - 20, ly); cx.stroke(); cx.setLineDash([]); text('0 ℃', X0 + 30, ly - 8, '#ff9f0a', 20);
      [[100, 0], [220, 20], [340, 6]].forEach(([a, b]) => this.flk(X0 + a, Y0 + 130 + b, 9)); text(q.low ? '땅 근처까지 0 ℃보다 차가움' : '0 ℃ 높이가 땅에서 높음', X0 + Wd / 2, Y0 + 240, q.low ? '#9fd0ff' : '#ffb067', 20, 'center'); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    /* 마을 */
    cx.fillStyle = '#2a3442'; cx.fillRect(30, 50, 520, 300); cx.fillStyle = '#5a4a32'; cx.fillRect(30, 320, 520, 30);
    [[110, 300], [250, 296], [400, 302]].forEach(([x, y]) => { cx.fillStyle = '#d9c8a8'; cx.fillRect(x - 26, y - 6, 52, 26); cx.fillStyle = '#9b4a3a'; cx.beginPath(); cx.moveTo(x - 34, y - 4); cx.lineTo(x, y - 30); cx.lineTo(x + 34, y - 4); cx.fill(); });
    text(this.beat ? '마을에 비가 내렸어요 · ' + this.beat + '번' : '가뭄이 든 마을', 290, 342, '#ffe680', 18, 'center');
    this.fx.forEach((f) => { if (f.snow) this.flk(f.x, f.y, 6); else { cx.strokeStyle = '#9fd0ff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - 2, f.y + 16); cx.stroke(); } });
    /* 고집 구름 */
    const sc = 1 + (this.pf > 0 ? .08 * Math.sin(this.pf * 30) : 0) + .03 * Math.sin(this.t * 2), gx = 290, gy = 130;
    cx.save(); cx.translate(gx, gy); cx.scale(sc, sc); this.cloud(-200, -80, 400, 160, '#6e7684'); cx.fillStyle = '#1d1d1f'; cx.beginPath(); cx.arc(-50, 10, 10, 0, 6.2832); cx.arc(50, 10, 10, 0, 6.2832); cx.fill();
    cx.strokeStyle = '#1d1d1f'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(-72, -16); cx.lineTo(-30, -6); cx.moveTo(72, -16); cx.lineTo(30, -6); cx.stroke(); cx.beginPath(); cx.moveTo(-24, 44); cx.lineTo(24, 44); cx.stroke(); cx.restore();
    text('고집 구름', 290, 76, '#fff', 22, 'center');
    cx.fillStyle = '#3a3a3c'; cx.beginPath(); cx.roundRect(90, 236, 400, 20, 10); cx.fill(); cx.fillStyle = '#FF9F0A'; cx.beginPath(); cx.roundRect(90, 236, 400 * this.hp / this.max, 20, 10); cx.fill(); text('구름 힘', 80, 253, '#ffd2a8', 16, 'right');
    this.pic();
    text(this.q.q, 550, 405, '#fff', 30, 'center');
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i), hl = this.flash > 0 && false; cx.fillStyle = hl ? '#3a3200' : '#2c2c2e'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = '#48484a'; cx.lineWidth = 3; cx.stroke(); text(this.q.opts[i], b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', this.q.opts[i].length > 12 ? 26 : 32, 'center'); }
    if (this.flash > 0) { cx.fillStyle = this.good ? 'rgba(48,209,88,.25)' : 'rgba(255,69,58,.25)'; cx.fillRect(0, 0, W, H); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(30, 586, 1040, 14); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(30, 586, 1040 * this.left / 60, 14);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
