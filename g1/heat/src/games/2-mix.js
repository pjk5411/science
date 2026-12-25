
/* ---------- 열 2차시 최종 온도 맞히기 ----------
   같은 물 두 덩어리를 섞으면 열평형 온도 = (m1T1 + m2T2) / (m1 + m2) (밖으로 새는 열 없음)
   5판 · 예상 온도와 실제의 차이를 더함 (작을수록 위) */
const H2 = { gate: true, id: 'mix', n: 2, title: '최종 온도 맞히기', link: '2차시 열평형',
  how: '두 비커의 물을 큰 통에 부어 섞어요. 섞은 뒤 몇 ℃에서 열평형이 될지 막대를 움직여 고르고 「섞기」를 눌러요. 질량이 큰 쪽의 온도에 더 가까워져요.',
  note: '기록 기준: 다섯 판에서 예상 온도와 실제 열평형 온도의 차이를 모두 더한 값이에요. 작을수록 위예요. 열은 밖으로 빠져나가지 않아요.',
  ph: '예) 질량이 큰 물 쪽의 온도에 가깝게 섞인다고 생각했어요. 다음에는 두 물의 질량 차이를 더 생각해 볼래요.',
  better: 'low', fmt: (v) => '오차 ' + v.toFixed(1) + ' ℃',
  ui() { return '<div class="grow"><span>예상</span><input type="range" min="0" max="100" step="1" value="50" data-r="g"><span class="val" data-r="gv">50 ℃</span></div><button class="gb" data-r="mix">섞기</button>'; },
  bind() {
    const g = CTL.querySelector('[data-r=g]'), gv = CTL.querySelector('[data-r=gv]');
    g.oninput = () => { this.guess = +g.value; gv.textContent = g.value + ' ℃'; this.draw(); };
    CTL.querySelector('[data-r=mix]').onclick = () => this.mix();
  },
  init() { this.r = 0; this.err = 0; this.guess = 50; this.newRound(); },
  newRound() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    this.q = { T1: 50 + Math.floor(Math.random() * 41), T2: 5 + Math.floor(Math.random() * 21), m1: pick([100, 150, 200, 300, 400]), m2: pick([100, 150, 200, 300, 400]) };
    if (this.r === 0) { this.q.m1 = 200; this.q.m2 = 200; }
    this.q.Te = (this.q.m1 * this.q.T1 + this.q.m2 * this.q.T2) / (this.q.m1 + this.q.m2);
    this.anim = -1; this.lock = false;
    const b = CTL.querySelector('[data-r=mix]'); if (b) b.disabled = false;
  },
  mix() {
    if (this.lock) return; this.lock = true; CTL.querySelector('[data-r=mix]').disabled = true; this.anim = 0;
    loop((dt) => { this.anim = Math.min(1, this.anim + dt / 1.6); this.draw(); if (this.anim >= 1) { this.result(); return false; } });
  },
  result() {
    const e = Math.abs(this.guess - this.q.Te); this.err += e;
    msg((this.r + 1) + '판: 열평형 ' + this.q.Te.toFixed(1) + ' ℃ · 내 예상 ' + this.guess + ' ℃ · 오차 ' + e.toFixed(1) + ' ℃', e < 2 ? 'ok' : '');
    setTimeout(() => { this.r++; if (this.r >= 5) { this.done = true; this.draw(); finish(Math.round(this.err * 10) / 10, '다섯 판 오차의 합 ' + this.err.toFixed(1) + ' ℃'); return; } this.newRound(); this.draw(); }, 1900);
  },
  draw() {
    cx.clearRect(0, 0, W, H); const q = this.q; if (!q) return;
    const beaker = (x, m, T, col, lab) => { const bw = 180, bh = 230, y = 120, lv = bh * m / 450;
      cx.fillStyle = col; cx.globalAlpha = .55; cx.fillRect(x + 6, y + bh - lv, bw - 12, lv); cx.globalAlpha = 1;
      cx.strokeStyle = '#d2d2d7'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x, y + bh); cx.lineTo(x + bw, y + bh); cx.lineTo(x + bw, y); cx.stroke();
      text(lab, x + bw / 2, y - 40, '#a1a1a8', 20, 'center'); text(T + ' ℃ · ' + m + ' g', x + bw / 2, y - 12, col, 24, 'center'); };
    const a = this.anim;
    if (a < 0) { beaker(80, q.m1, q.T1, '#FF6A3D', '뜨거운 물'); beaker(340, q.m2, q.T2, '#64D2FF', '찬물'); }
    // 큰 통과 그래프
    const x0 = 620, y0 = 380, gw = 440, gh = 260; cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x0, y0 - gh); cx.lineTo(x0, y0); cx.lineTo(x0 + gw, y0); cx.stroke();
    text('온도(℃)', x0 - 6, y0 - gh - 10, '#a1a1a8', 16, 'left'); text('시간', x0 + gw, y0 + 22, '#a1a1a8', 16, 'right');
    const Y = (T) => y0 - T / 100 * gh;
    for (let T = 0; T <= 100; T += 25) text(String(T), x0 - 8, Y(T) + 5, '#6e6e73', 14, 'right');
    cx.setLineDash([6, 6]); cx.strokeStyle = '#FFD60A'; cx.beginPath(); cx.moveTo(x0, Y(this.guess)); cx.lineTo(x0 + gw, Y(this.guess)); cx.stroke(); cx.setLineDash([]);
    text('내 예상 ' + this.guess + ' ℃', x0 + gw - 4, Y(this.guess) - 8, '#FFD60A', 18, 'right');
    if (a >= 0) {
      const k = 4, N = 60, upto = Math.round(N * a);
      [[q.T1, '#FF6A3D'], [q.T2, '#64D2FF']].forEach(([T0, col]) => { cx.strokeStyle = col; cx.lineWidth = 4; cx.beginPath();
        for (let i = 0; i <= upto; i++) { const f = i / N, T = q.Te + (T0 - q.Te) * Math.exp(-k * f); i ? cx.lineTo(x0 + f * gw, Y(T)) : cx.moveTo(x0, Y(T)); } cx.stroke(); });
      if (a >= 1) text('열평형 ' + q.Te.toFixed(1) + ' ℃', x0 + gw / 2, Y(q.Te) + 30, '#fff', 22, 'center');
      // 섞인 통
      const bx = 140, by = 150, bw = 300, bh = 240, lv = bh * (q.m1 + q.m2) / 900; const f = Math.exp(-4 * a), Tm = q.Te;
      cx.fillStyle = 'rgb(' + Math.round(100 + 155 * (Tm / 100)) + ',140,' + Math.round(255 - 155 * (Tm / 100)) + ')'; cx.globalAlpha = .55; cx.fillRect(bx + 6, by + bh - lv, bw - 12, lv); cx.globalAlpha = 1;
      cx.strokeStyle = '#d2d2d7'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx, by); cx.lineTo(bx, by + bh); cx.lineTo(bx + bw, by + bh); cx.lineTo(bx + bw, by); cx.stroke();
      text('섞는 중… ' + (q.m1 + q.m2) + ' g', bx + bw / 2, by - 14, '#a1a1a8', 20, 'center'); if (f < .05) text(Tm.toFixed(1) + ' ℃', bx + bw / 2, by + bh - lv / 2 + 8, '#fff', 30, 'center');
    }
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5판</b>', '오차 합 <b>' + this.err.toFixed(1) + ' ℃</b>');
  } };
