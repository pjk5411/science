/* ---------- 날씨와 기후 변화 2차시 · 목표 온도 ----------
   적외선등을 끌어 컵과의 거리(10~50 cm)를 바꾼다. 컵 온도가 더 변하지 않을 때(흡수 = 방출, 복사 평형)
   그 온도가 목표 온도 ±0.6 ℃ 안이면 +1점. 60초. 등은 계속 켜져 있다.
   모형은 wx2-core.js 와 같음: 방출 ∝ (T(K))^4, 흡수 = 주변 1 + 등 0.083×(20/d)^1.5. 시간은 아주 빠르게(과장). */
const TG_K0 = 298.15, TG_E = (T) => Math.pow((T + 273.15) / TG_K0, 4), TG_L = (d) => 0.083 * Math.pow(20 / d, 1.5);
const TG_EQ = (d) => TG_K0 * Math.pow(1 + TG_L(d), .25) - 273.15;
const TGT = { gate: true, id: 'target', n: 2, title: '목표 온도', link: '2차시 복사 평형',
  how: '적외선등을 좌우로 끌어 컵과의 거리를 바꿔요. 컵의 온도가 더 변하지 않을 때(흡수 = 방출) 그 온도가 목표 온도와 같으면 1점이에요. 60초 동안 계속돼요. 시간은 아주 빠르게 돌아가요.',
  note: '기록 기준: 목표 온도에서 평형을 만든 횟수예요. 많을수록 위예요.',
  better: 'high', fmt: (v) => v + '번', ph: '예) 등을 너무 가까이 두면 평형 온도가 높아졌어요. 다음엔 목표가 낮으면 먼저 멀리 둘래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.left = 60; this.T = 25; this.d = 50; this.hold = 0; this.still = 0; this.flash = 0; this.miss = ''; this.tgt = TG_EQ(50); this.newTarget(); this.drag = null; this.t = 0; msg('');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok, '목표 온도 평형 ' + this.ok + '번'); return false; }
      this.tick(dt); this.draw(); }); },
  newTarget() { const prev = this.tgt; let v = prev; for (let k = 0; k < 30 && Math.abs(v - prev) < 2; k++) { const d = 11 + Math.floor(Math.random() * 35); v = Math.round(TG_EQ(d) * 2) / 2; } this.tgt = v; this.hold = 0; this.still = 0; this.miss = ''; },
  net() { return 1 + TG_L(this.d) - TG_E(this.T); },
  tick(dt) {
    const sp = 4.6, n = 6; for (let i = 0; i < n; i++) this.T += this.net() * 12.42 * sp * dt / n;     /* 시간 상수 약 1.3초 */
    const rate = Math.abs(this.net() * 12.42);           /* 1분에 몇 ℃ 변하는지(모형 시간) */
    if (this.flash > 0) this.flash -= dt;
    if (this.drag) { this.hold = 0; this.still = 0; return; }
    if (rate < .04) { this.still += dt;
      if (Math.abs(this.T - this.tgt) <= .6) { this.hold += dt; if (this.hold > .5) { this.ok++; this.flash = 1; msg('흡수 = 방출! ' + this.T.toFixed(1) + ' ℃에서 평형이에요. 다음 목표!', 'ok'); this.newTarget(); } }
      else if (this.still > .6 && !this.miss) { this.miss = this.T > this.tgt ? '높아요' : '낮아요'; msg('온도가 ' + this.T.toFixed(1) + ' ℃에서 일정해졌어요 · 목표보다 ' + this.miss, 'no'); }
    } else { this.still = 0; this.hold = 0; }
  },
  lampX() { return 520 - this.d * 8; },
  down(e) { if (this.done) return; const p = pt(e), lx = this.lampX(); if (p.x > lx - 110 && p.x < lx + 30 && p.y > 150 && p.y < 420) { this.drag = { dx: lx - p.x }; this.miss = ''; } },
  move(e) { if (!this.drag) return; const p = pt(e); this.d = Math.max(10, Math.min(50, Math.round((520 - (p.x + this.drag.dx)) / 8))); },
  up() { this.drag = null; },
  wave(x1, y1, x2, y2, col, w, ph) { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = 14, n = Math.floor((L - h) / 3);
    cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); for (let i = 0; i <= n; i++) { const s = i * (L - h) / n, o = Math.sin(s * .32 - ph) * 5 * Math.min(1, s / 12); const x = x1 + ux * s - uy * o, y = y1 + uy * s + ux * o; i ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke();
    const bx = x2 - ux * h, by = y2 - uy * h; cx.fillStyle = col; cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(bx - uy * 8, by + ux * 8); cx.lineTo(bx + uy * 8, by - ux * 8); cx.fill(); },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, W, H);
    const lx = this.lampX(), cy = 300, rate = this.net() * 12.42;
    // 탁자 · 자
    cx.fillStyle = '#7a5a3c'; cx.fillRect(40, 380, 600, 14);
    cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(120, 418); cx.lineTo(520, 418); cx.stroke();
    for (let k = 10; k <= 50; k += 10) { const x = 520 - k * 8; cx.beginPath(); cx.moveTo(x, 418); cx.lineTo(x, 406); cx.stroke(); text(String(k), x, 444, '#c8d2dc', 20, 'center'); }
    text('cm', 528, 444, '#c8d2dc', 20, 'left');
    // 적외선
    cx.globalAlpha = Math.min(1, .35 + TG_L(this.d) * 3); [-24, 0, 24].forEach((o, i) => this.wave(lx + 6, cy + o, 512, cy + o * .8, '#ff7a2a', 2 + TG_L(this.d) * 14, this.t * 6 + i)); cx.globalAlpha = 1;
    const e = TG_E(this.T), el = 30 + (e - 1) * 300; cx.globalAlpha = .85;
    [[0, -1], [1, -.5], [1, .2]].forEach((v, i) => { const L = Math.hypot(v[0], v[1]), sx = v[0] ? 590 : 555, sy = v[0] ? 300 + i * 20 : 232; this.wave(sx, sy, sx + v[0] / L * el, sy + v[1] / L * el, '#4fb4ff', 2 + (e - 1) * 30, this.t * 6 + i); });
    cx.globalAlpha = 1;
    // 컵
    cx.fillStyle = '#1b1c1f'; cx.beginPath(); cx.roundRect(520, 270, 70, 110, 8); cx.fill(); cx.fillStyle = '#2b2c30'; cx.beginPath(); cx.roundRect(514, 260, 82, 12, 5); cx.fill();
    cx.strokeStyle = '#c8ccd2'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(569, 340); cx.lineTo(569, 200); cx.stroke();
    cx.fillStyle = '#0d1117'; cx.beginPath(); cx.roundRect(500, 140, 140, 56, 12); cx.fill(); text(this.T.toFixed(1) + ' ℃', 570, 180, '#7cf29a', 32, 'center');
    // 등
    cx.fillStyle = '#5b6670'; cx.fillRect(lx - 56, cy + 10, 10, 380 - cy - 10); cx.fillRect(lx - 86, 370, 70, 10);
    cx.fillStyle = this.drag ? '#ffd60a' : '#8f9aa6'; cx.beginPath(); cx.moveTo(lx - 66, cy - 22); cx.lineTo(lx, cy - 56); cx.lineTo(lx, cy + 56); cx.lineTo(lx - 66, cy + 22); cx.closePath(); cx.fill();
    cx.fillStyle = '#ff5a2a'; cx.beginPath(); cx.ellipse(lx - 4, cy, 9, 52, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(10,14,22,.85)'; cx.beginPath(); cx.roundRect((lx + 520) / 2 - 50, 196, 100, 40, 10); cx.fill(); text(this.d + ' cm', (lx + 520) / 2, 225, '#ffd60a', 26, 'center');
    if (!this.drag && this.ok === 0 && this.t < 6) text('↔ 등을 끌어요', lx - 34, 130, '#FFD60A', 24, 'center');
    // 막대
    const X0 = 110, U = 180, K = 820, a1 = TG_L(this.d) * K, ew = U + (e - 1) * K;
    text('흡수', 40, 497, '#ffd9b0', 24, 'left'); cx.fillStyle = '#6b7682'; cx.fillRect(X0, 474, U, 32); cx.fillStyle = '#ff7a2a'; cx.fillRect(X0 + U + 2, 474, a1, 32);
    text('방출', 40, 547, '#bfe6ff', 24, 'left'); cx.fillStyle = '#3aa0e8'; cx.fillRect(X0, 524, ew, 32);
    const eq = Math.abs(rate) < .04, st = eq ? '흡수 = 방출 · 온도 일정' : rate > 0 ? '흡수 > 방출 · 온도 오름' : '흡수 < 방출 · 온도 내림';
    text(st, 40, 590, eq ? '#7cf29a' : rate > 0 ? '#ffb067' : '#8fd0ff', 24, 'left');
    text('막대 차이 과장 · 시간 아주 빠르게', 640, 590, '#a1a1a8', 18, 'right');
    // 목표 · 온도계
    cx.fillStyle = this.flash > 0 ? 'rgba(48,209,88,.3)' : '#1c1c1f'; cx.beginPath(); cx.roundRect(690, 60, 380, 120, 20); cx.fill();
    text('목표 온도', 720, 100, '#c8d2dc', 24, 'left'); text(this.tgt.toFixed(1) + ' ℃', 1050, 156, '#FFD60A', 56, 'right');
    const ty = (T) => 540 - (T - 24) / 18 * 320, tx = 880;
    cx.fillStyle = 'rgba(255,214,10,.28)'; cx.fillRect(tx - 60, ty(this.tgt + .6), 120, ty(this.tgt - .6) - ty(this.tgt + .6));
    cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(tx - 60, ty(this.tgt)); cx.lineTo(tx + 60, ty(this.tgt)); cx.stroke(); text('목표', tx + 66, ty(this.tgt) + 8, '#FFD60A', 20, 'left');
    cx.fillStyle = 'rgba(255,255,255,.14)'; cx.beginPath(); cx.roundRect(tx - 14, 206, 28, 350, 14); cx.fill();
    const tc = Math.max(24, Math.min(42, this.T)); cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.roundRect(tx - 8, ty(tc), 16, 556 - ty(tc), 8); cx.fill(); cx.beginPath(); cx.arc(tx, 566, 20, 0, 6.2832); cx.fill();
    for (let T = 25; T <= 40; T += 5) { cx.fillStyle = 'rgba(255,255,255,.6)'; cx.fillRect(tx - 34, ty(T) - 1, 14, 3); text(String(T), tx - 40, ty(T) + 7, '#c8d2dc', 18, 'right'); }
    if (eq) { cx.fillStyle = 'rgba(48,209,88,.9)'; cx.beginPath(); cx.roundRect(950, 300, 120, 50, 12); cx.fill(); text('평형', 1010, 335, '#04210d', 26, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(40, 606, 1020, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(40, 606, 1020 * this.left / 60, 10);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '평형 성공 <b>' + this.ok + '</b>');
  } };
