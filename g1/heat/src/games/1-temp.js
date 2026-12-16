/* ---------- 열 1차시 온도 탐정 ----------
   상자 세 개에 같은 기체(질소)가 들어 있고 온도만 다르다. 입자 속력은 실제 비율(√T) 그대로.
   온도가 높은 상자부터 차례로 누른다. 5단계 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) */
const KB = 1.380649e-23, MN2 = 28.014 * 1.66054e-27;
const vMean = (Tc) => Math.sqrt(8 * KB * (Tc + 273.15) / (Math.PI * MN2));
const randn = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
const H1 = { gate: true, id: 'temp', n: 1, title: '온도 탐정', link: '1차시 온도와 입자 운동',
  how: '세 상자에 같은 기체가 들어 있고 온도만 달라요. 입자의 움직임을 보고 온도가 가장 높은 상자부터 차례로 눌러요. 「자취 보기」를 켜면 노란 입자가 지나간 길이 보여요. 같은 시간에 더 먼 길을 가면 더 빠른 거예요.',
  note: '기록 기준: 5단계를 모두 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 입자의 빠르기는 실제 비율 그대로예요.',
  ph: '예) 입자가 빠르게 움직이는 상자가 온도가 높다고 생각하고 골랐어요. 다음에는 자취의 길이도 같이 비교해 볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  rounds: [[-170, 30, 400], [-100, 50, 300], [-50, 60, 220], [-20, 70, 200], [0, 80, 180]],
  ui() { return '<button class="gb gh" data-r="trail">자취 보기</button><button class="gb gh" data-r="undo">다시 고르기</button><button class="gb" data-r="next" style="display:none">다음 단계 → <span data-r=nexttxt></span></button>'; },
  bind() {
    CTL.querySelector('[data-r=trail]').onclick = (e) => { this.trail = !this.trail; e.target.style.background = this.trail ? '#0A84FF' : ''; e.target.style.color = this.trail ? '#fff' : ''; this.B.forEach((b) => (b.tr = [])); };
    CTL.querySelector('[data-r=undo]').onclick = () => { if (!this.lock) { this.pick = []; this.draw(); } };
    CTL.querySelector('[data-r=next]').onclick = () => this.advance();
  },
  init() { this.r = 0; this.t = 0; this.pen = 0; this.trail = this.trail || false; this.lock = false; this.newRound(); this.timer(); },
  geo(i) { const w = (W - 80) / 3; return { x: 20 + i * (w + 20), y: 100, w: w, h: H - 190 }; },
  newRound() {
    const T = this.rounds[this.r].slice(); for (let i = 2; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [T[i], T[j]] = [T[j], T[i]]; }
    this.pick = []; this.reveal = false; this.lock = false;
    const nb = CTL.querySelector('[data-r=next]'); if (nb) nb.style.display = 'none';
    this.B = T.map((Tc, i) => { const g = this.geo(i), n = 22, r = 8, p = [], s = 95 * vMean(Tc) / vMean(20) / Math.sqrt(Math.PI / 2);
      for (let k = 0; k < n; k++) p.push({ x: r + (k % 5 + .5) * (g.w - 2 * r) / 5, y: r + (Math.floor(k / 5) + .5) * (g.h - 2 * r) / 5, vx: randn() * s, vy: randn() * s });
      return { T: Tc, g: g, p: p, r: r, tr: [] }; });
  },
  timer() { let last = performance.now(); loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.04, (now - last) / 1000); last = now; if (!this.lock) this.t += dt; this.sim(dt); this.draw(); }); },
  sim(dt) {
    this.B.forEach((b) => { const g = b.g, r = b.r, P = b.p; for (let s = 0; s < 2; s++) { const h = dt / 2;
      P.forEach((q) => { q.x += q.vx * h; q.y += q.vy * h; if (q.x < r) { q.x = r; q.vx = Math.abs(q.vx); } if (q.x > g.w - r) { q.x = g.w - r; q.vx = -Math.abs(q.vx); } if (q.y < r) { q.y = r; q.vy = Math.abs(q.vy); } if (q.y > g.h - r) { q.y = g.h - r; q.vy = -Math.abs(q.vy); } });
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], c = P[j], dx = c.x - a.x, dy = c.y - a.y, d2 = dx * dx + dy * dy; if (d2 < 4 * r * r && d2 > 1e-6) { const L = Math.sqrt(d2), nx = dx / L, ny = dy / L, ov = (2 * r - L) / 2; a.x -= nx * ov; a.y -= ny * ov; c.x += nx * ov; c.y += ny * ov; const pr = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny; if (pr > 0) { a.vx -= pr * nx; a.vy -= pr * ny; c.vx += pr * nx; c.vy += pr * ny; } } } }
      b.tr.push([P[0].x, P[0].y, performance.now()]); while (b.tr.length && performance.now() - b.tr[0][2] > 1500) b.tr.shift(); });
  },
  down(e) {
    if (this.lock || this.done) return; const q = pt(e);
    for (let i = 0; i < 3; i++) { const g = this.B[i].g; if (q.x > g.x && q.x < g.x + g.w && q.y > g.y && q.y < g.y + g.h && this.pick.indexOf(i) < 0) { this.pick.push(i); break; } }
    if (this.pick.length === 3) this.check();
  },
  check() {
    const ok = this.pick.every((i, k) => k === 0 || this.B[this.pick[k - 1]].T > this.B[i].T);
    if (!ok) { this.pen += 5; msg('틀렸어요! 5초가 더해져요. 다시 골라 보세요.', 'no'); this.lock = true; setTimeout(() => { this.pick = []; this.lock = false; }, 900); return; }
    this.reveal = true; this.lock = true; msg((this.r + 1) + '단계 정답! 실제 온도를 확인하고 「다음 단계」를 눌러요.', 'ok');
    const nb = CTL.querySelector('[data-r=next]'); if (nb) { nb.style.display = ''; nb.querySelector('[data-r=nexttxt]').textContent = (this.r + 1 >= this.rounds.length) ? '결과 보기' : (this.r + 2) + '단계'; }
  },
  advance() {
    const nb = CTL.querySelector('[data-r=next]'); if (nb) nb.style.display = 'none';
    this.r++; if (this.r >= this.rounds.length) { this.done = true; this.draw(); const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); msg('');
  },
  draw() {
    cx.clearRect(0, 0, W, H);
    if (!this.B) return;
    this.B.forEach((b, i) => { const g = b.g, k = this.pick.indexOf(i);
      cx.fillStyle = '#0d2236'; cx.fillRect(g.x, g.y, g.w, g.h); cx.strokeStyle = k >= 0 ? '#FFD60A' : '#3a4a5a'; cx.lineWidth = k >= 0 ? 5 : 3; cx.strokeRect(g.x, g.y, g.w, g.h);
      cx.save(); cx.beginPath(); cx.rect(g.x, g.y, g.w, g.h); cx.clip();
      if (this.trail && b.tr.length > 1) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(g.x + b.tr[0][0], g.y + b.tr[0][1]); b.tr.forEach((p) => cx.lineTo(g.x + p[0], g.y + p[1])); cx.stroke(); }
      b.p.forEach((q, j) => { cx.fillStyle = (this.trail && j === 0) ? '#FFD60A' : '#9ad3ff'; cx.beginPath(); cx.arc(g.x + q.x, g.y + q.y, b.r, 0, 6.2832); cx.fill(); });
      cx.restore();
      text(String.fromCharCode(65 + i), g.x + 14, g.y - 14, '#a1a1a8', 22);
      if (k >= 0) { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(g.x + g.w - 30, g.y - 26, 20, 0, 6.2832); cx.fill(); text(String(k + 1), g.x + g.w - 30, g.y - 18, '#000', 22, 'center'); }
      if (this.reveal) text(b.T + ' ℃ · 평균 ' + Math.round(vMean(b.T)) + ' m/s', g.x + g.w / 2, g.y + g.h + 34, '#FFD60A', 22, 'center');
    });
    if (!this.reveal) text('뜨거운 상자부터 1 → 2 → 3 차례로 눌러요', W / 2, H - 22, '#a1a1a8', 18, 'center');
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5단계</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };

