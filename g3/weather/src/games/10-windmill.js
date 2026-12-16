/* ---------- 날씨와 기후 변화 10차시 · 바람개비 세기 맞추기 (손맛 조준) ----------
   바닷가에 바람개비가 있음. 목표 카드는 바람의 방향(해풍·육풍 또는 「바다 → 육지」처럼 방향)과 세기 칸.
   낮(햇빛으로 데우기) 또는 밤(식히기)을 고른 뒤 큰 단추를 꾹 누르는 동안 육지와 바다의 온도가 변함(육지가 훨씬 빨리 변함).
   손을 떼면 그 온도 차로 바람이 불어 바람개비가 돎: 방향은 기압이 높은 쪽(덜 데워진·더 차가운 쪽) → 낮은 쪽,
   세기는 온도 차가 클수록 셈(세기 = 온도 차 × 1.4, 10칸 막대). 매번 두 곳 온도가 같은 데서 다시 시작.
   점수: 한 번에 맞히면 3, 두 번째 2, 그 뒤 1 · 세기 칸 한가운데(±0.3)면 +1. 60초. 맨 처음 한 판은 연습(기록 없음).
   온도 변화 빠르기·바람개비 세기 눈금은 꾸민 예시(실제 값 아님). */
const WM_DAY = { land: 9, sea: 2.2 }, WM_NIGHT = { land: -7, sea: -1.6 }, WM_TAU = 2.2, WM_K = 1.4;
const WM_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WM_IN = (b, p) => p.x >= b[0] && p.x <= b[0] + b[2] && p.y >= b[1] && p.y <= b[1] + b[3];
const WM_BD = [40, 470, 210, 130], WM_BN = [264, 470, 210, 130], WM_BH = [500, 470, 560, 130];
const WMD = { gate: true, id: 'windmill', n: 10, title: '바람개비 세기 맞추기', link: '10차시 기압과 바람',
  how: '목표 바람을 보고 낮(데우기)이나 밤(식히기)을 고른 뒤, 큰 단추를 꾹 눌렀다 떼요. 누르는 동안 육지와 바다의 온도가 변하고, 손을 떼면 바람이 불어요. 바람의 방향과 세기를 목표에 맞추면 점수예요. 매번 두 곳의 온도가 같을 때부터 다시 시작해요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 한 번에 맞히면 3점, 두 번째 2점, 그 뒤 1점, 세기 칸 한가운데면 +1점. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 육풍을 만들려고 낮을 골랐다가 바람이 반대로 불었어요. 밤에는 육지가 더 빨리 식어서 바다 쪽 기압이 낮아지니까, 다음엔 밤을 고르고 조금 더 오래 누를래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  init() {
    this.prac = !WMD._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    this.pts = 0; this.hits = 0; this.left = 60; this.t = 0; this.mode = null; this.hold = 0; this.holding = false; this.res = null; this.resT = 0;
    this.ang = 0; this.spin = 0; this.flag = 0; this.tries = 0; this.flash = 0; this.tip = ''; this.newTarget(); msg(this.prac ? '연습이에요(기록 없음). ① 낮이나 밤을 고르고 ② 큰 단추를 꾹 눌렀다 떼요.' : '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.pts, '맞춘 바람 ' + this.hits + '번 · ' + this.pts + '점'); return false; } }
      this.tick(dt); this.draw(); });
  },
  endPrac() { if (WMD._pracDone) return; WMD._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newTarget() {
    const prev = this.tg; let wantSea, s;
    for (let k = 0; k < 20; k++) { wantSea = Math.random() < .5; s = wantSea ? 2 + Math.random() * 6.5 : 2 + Math.random() * 5; s = Math.round(s * 2) / 2; if (!prev || prev.wantSea !== wantSea || Math.abs(prev.s - s) >= 2) break; }
    const byName = Math.random() < .55;
    this.tg = { wantSea: wantSea, s: s, byName: byName, seaLeft: Math.random() < .5 };
    this.tries = 0; this.res = null; this.mode = null; this.hold = 0; this.tip = '';
  },
  temps() { const m = this.mode === 'day' ? WM_DAY : this.mode === 'night' ? WM_NIGHT : { land: 0, sea: 0 }, u = 1 - Math.exp(-this.hold / WM_TAU); return { land: 20 + m.land * u, sea: 20 + m.sea * u }; },
  tick(dt) {
    if (this.flash > 0) this.flash -= dt;
    if (this.holding && this.mode) this.hold += dt;
    const T = this.temps(), d = T.land - T.sea;
    if (this.res) { this.resT += dt; const target = this.res.s * (this.res.sea ? 1 : -1); this.flag += (target / 10 - this.flag) * Math.min(1, dt * 3); this.spin += (this.res.s - this.spin) * Math.min(1, dt * 2.5);
      if (this.resT > (this.res.ok ? 1.6 : 2.0)) { if (this.res.ok) this.newTarget(); else { this.res = null; this.hold = 0; } } }
    else { this.flag += (0 - this.flag) * Math.min(1, dt * 2); this.spin += (0 - this.spin) * Math.min(1, dt * 2); }
    this.ang += this.spin * 1.2 * dt;
    this.d = d;
  },
  release() {
    const T = this.temps(), d = T.land - T.sea, s = Math.min(10, Math.abs(d) * WM_K), sea = d > 0, tg = this.tg; this.tries++;
    const dirOk = s >= .5 && sea === tg.wantSea, lo = tg.s - .8, hi = tg.s + .8, inBand = s >= lo && s <= hi;
    let ok = dirOk && inBand, tip = '';
    if (s < .5) tip = '온도 차가 거의 없어 바람이 거의 안 불어요. 조금 더 오래 눌러요.';
    else if (!dirOk) tip = '바람이 반대로 불었어요. 어느 쪽 기압이 낮았을까요? 낮과 밤을 바꿔 봐요.';
    else if (s < lo) tip = '방향은 맞아요! 조금 약해요. 조금 더 오래 눌러요.';
    else if (s > hi) tip = '방향은 맞아요! 조금 세요. 조금 짧게 눌러요.';
    let gain = 0;
    if (ok) { gain = Math.max(1, 4 - this.tries); const mid = Math.abs(s - tg.s) <= .3; if (mid) gain++; this.hits++; if (!this.prac) this.pts += gain; this.flash = 1;
      tip = (sea ? '해풍(바다 → 육지)' : '육풍(육지 → 바다)') + ' 세기 ' + s.toFixed(1) + (mid ? ' · 한가운데! ' : ' · ') + (this.prac ? '연습 성공!' : '+' + gain + '점');
      if (this.prac && this.hits >= 2) setTimeout(() => this.endPrac(), 1700); }
    this.res = { s: s, sea: sea, ok: ok, T: T, gain: gain }; this.resT = 0; this.tip = tip;
    msg(tip, ok ? 'ok' : 'no');
  },
  sc() { return W / 1100; },
  lp(e) { const p = pt(e), k = this.sc(); return { x: p.x / k, y: p.y / k }; },
  down(e) { if (this.done) return; const p = this.lp(e);
    if (this.res) return;
    if (WM_IN(WM_BD, p)) { this.mode = 'day'; this.hold = 0; return; }
    if (WM_IN(WM_BN, p)) { this.mode = 'night'; this.hold = 0; return; }
    if (WM_IN(WM_BH, p)) { if (!this.mode) { this.tip = '먼저 낮(데우기)이나 밤(식히기)을 골라요.'; msg(this.tip, 'no'); return; } this.hold = 0; this.holding = true; this.tip = ''; msg(''); }
  },
  move() {},
  up() { if (!this.holding) return; this.holding = false; if (this.hold < .08) { this.hold = 0; return; } this.release(); },
  pin(x, y, r) {
    cx.save(); cx.translate(x, y); cx.rotate(this.ang);
    const cols = ['#ff453a', '#ffd60a', '#30d158', '#0a84ff'];
    for (let i = 0; i < 4; i++) { cx.rotate(Math.PI / 2); cx.fillStyle = cols[i]; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(r, -r * .15); cx.quadraticCurveTo(r * .9, r * .55, r * .2, r * .2); cx.closePath(); cx.fill(); }
    cx.restore(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, 7, 0, 6.2832); cx.fill();
  },
  btn(b, s, sub, on, col) { WM_RR(b[0], b[1], b[2], b[3], 20); cx.fillStyle = on ? col : 'rgba(255,255,255,.08)'; cx.fill(); cx.strokeStyle = col; cx.lineWidth = 4; cx.stroke();
    text(s, b[0] + b[2] / 2, b[1] + (sub ? 62 : 78), on ? '#111' : '#fff', 38, 'center'); if (sub) text(sub, b[0] + b[2] / 2, b[1] + 104, on ? '#222' : '#c7c7cc', 24, 'center'); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    const tg = this.tg, sl = tg.seaLeft, T = this.temps(), night = this.mode === 'night';
    /* 하늘 */
    const g = cx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, night ? '#0b1530' : '#3d8fd6'); g.addColorStop(1, night ? '#1f2f55' : '#9fd3f5'); cx.fillStyle = g; cx.fillRect(0, 0, 1100, 460);
    if (this.mode === 'day') { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(1000, 90, 32, 0, 6.2832); cx.fill(); if (this.holding) { cx.strokeStyle = 'rgba(255,214,10,.6)'; cx.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832 + this.t; cx.beginPath(); cx.moveTo(1000 + Math.cos(a) * 40, 90 + Math.sin(a) * 40); cx.lineTo(1000 + Math.cos(a) * 52, 90 + Math.sin(a) * 52); cx.stroke(); } } }
    if (night) { cx.fillStyle = '#f2f2f7'; cx.beginPath(); cx.arc(1000, 90, 28, 0, 6.2832); cx.fill(); cx.fillStyle = '#0b1530'; cx.beginPath(); cx.arc(1013, 80, 26, 0, 6.2832); cx.fill(); }
    /* 바다 · 육지 */
    const SX = sl ? 0 : 560, LX = sl ? 560 : 0, GY = 380;
    cx.fillStyle = '#2a6fb0'; cx.fillRect(SX, GY, 540, 80); cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 3;
    for (let r = 0; r < 2; r++) { cx.beginPath(); for (let x = SX + 6; x < SX + 534; x += 6) { const y = GY + 16 + r * 26 + Math.sin(x * .05 + this.t * 2 + r) * 3; x === SX + 6 ? cx.moveTo(x, y) : cx.lineTo(x, y); } cx.stroke(); }
    cx.fillStyle = '#6f8f4a'; cx.fillRect(LX, GY - 14, 540, 94); cx.fillStyle = '#d9bf7f'; cx.fillRect(sl ? 540 : 520, GY - 6, 40, 86);
    const hx = sl ? 900 : 200; cx.fillStyle = '#b5651d'; cx.fillRect(hx - 50, GY - 74, 100, 60); cx.fillStyle = '#7a3e12'; cx.beginPath(); cx.moveTo(hx - 60, GY - 72); cx.lineTo(hx, GY - 116); cx.lineTo(hx + 60, GY - 72); cx.closePath(); cx.fill();
    text('바다', SX + 270, GY + 46, '#dff1ff', 30, 'center'); text('육지', LX + 270, GY + 46, '#1e2a12', 30, 'center');
    /* 온도 */
    const lx = LX + (sl ? 380 : 160), sx = SX + (sl ? 160 : 380);
    [[sx, T.sea, '바다'], [lx, T.land, '육지']].forEach((a) => { cx.fillStyle = 'rgba(10,14,22,.82)'; WM_RR(a[0] - 92, 146, 184, 66, 14); cx.fill(); text(a[2], a[0] - 78, 190, '#c7c7cc', 24, 'left'); text(a[1].toFixed(1) + ' ℃', a[0] + 80, 192, '#ffd60a', 32, 'right'); });
    /* 바람개비 · 깃발 */
    cx.strokeStyle = '#e5e5ea'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(550, GY - 6); cx.lineTo(550, 262); cx.stroke();
    this.pin(550, 262, 52);
    const f = this.flag, fx = 610, fy = 280; cx.strokeStyle = '#e5e5ea'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(fx, GY - 8); cx.lineTo(fx, fy); cx.stroke();
    const dirX = (f >= 0) === sl ? 1 : -1, L = 16 + 58 * Math.min(1, Math.abs(f) * 1.4), dr = 40 * (1 - Math.min(1, Math.abs(f) * 1.4));
    cx.fillStyle = '#ff453a'; cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(fx + dirX * L, fy + 8 + dr); cx.lineTo(fx + dirX * L * .9, fy + 30 + dr); cx.lineTo(fx, fy + 30); cx.closePath(); cx.fill();
    /* 결과: 땅 가까이 바람 · 기압 */
    if (this.res && this.res.s >= .5) { const toLand = this.res.sea, dx = (toLand === sl) ? 1 : -1, n = Math.min(1, this.res.s / 8);
      for (let i = 0; i < 4; i++) { const x0 = 180 + i * 220 + ((this.resT * 90 * n) % 120) * dx; arrow(x0 - dx * (30 + 30 * n), 344, x0 + dx * (30 + 30 * n), 344, 'rgba(255,255,255,.9)', 5); }
      const warm = toLand ? lx : sx, cool = toLand ? sx : lx;
      cx.fillStyle = 'rgba(10,14,22,.78)'; WM_RR(warm - 76, 220, 152, 38, 10); cx.fill(); text('기압 낮음', warm, 247, '#ffb340', 22, 'center');
      cx.fillStyle = 'rgba(10,14,22,.78)'; WM_RR(cool - 76, 220, 152, 38, 10); cx.fill(); text('기압 높음', cool, 247, '#64d2ff', 22, 'center'); }
    /* 목표 카드 */
    cx.fillStyle = this.flash > 0 ? 'rgba(48,209,88,.35)' : 'rgba(10,14,22,.85)'; WM_RR(300, 50, 500, 86, 18); cx.fill();
    const dirTxt = tg.byName ? (tg.wantSea ? '해풍' : '육풍') : (tg.wantSea ? '바다 → 육지 바람' : '육지 → 바다 바람');
    text((this.prac ? '연습 목표 · ' : '목표 · ') + dirTxt, 320, 88, '#fff', 30, 'left');
    /* 세기 막대 (목표 칸) */
    const BX = 320, BW = 460, BY = 104; cx.fillStyle = 'rgba(255,255,255,.16)'; cx.fillRect(BX, BY, BW, 20);
    cx.fillStyle = 'rgba(255,214,10,.75)'; cx.fillRect(BX + BW * Math.max(0, tg.s - .8) / 10, BY - 4, BW * 1.6 / 10, 28);
    for (let i = 0; i <= 10; i += 2) { cx.fillStyle = 'rgba(255,255,255,.6)'; cx.fillRect(BX + BW * i / 10 - 1, BY + 20, 2, 6); }
    text('약', BX - 8, BY + 18, '#c7c7cc', 18, 'right'); text('셈', BX + BW + 8, BY + 18, '#c7c7cc', 18, 'left');
    if (this.res) { const mx = BX + BW * this.res.s / 10; cx.fillStyle = this.res.ok ? '#30d158' : '#ff9f0a'; cx.beginPath(); cx.moveTo(mx, BY - 6); cx.lineTo(mx - 10, BY - 20); cx.lineTo(mx + 10, BY - 20); cx.closePath(); cx.fill(); cx.fillRect(mx - 2, BY - 6, 4, 32); }
    /* 단추 */
    this.btn(WM_BD, '☀ 낮', '데우기', this.mode === 'day', '#ffb340');
    this.btn(WM_BN, '☾ 밤', '식히기', this.mode === 'night', '#8e9cff');
    const on = this.holding; WM_RR(WM_BH[0], WM_BH[1], WM_BH[2], WM_BH[3], 24); cx.fillStyle = on ? '#30d158' : (this.mode ? 'rgba(48,209,88,.28)' : 'rgba(255,255,255,.06)'); cx.fill(); cx.strokeStyle = '#30d158'; cx.lineWidth = 4; cx.stroke();
    text(on ? '누르는 중… 떼면 바람!' : '꾹 누르기', 780, 548, on ? '#04210d' : '#fff', 40, 'center');
    if (on) { cx.fillStyle = 'rgba(4,33,13,.35)'; cx.fillRect(WM_BH[0] + 20, 572, (WM_BH[2] - 40) * Math.min(1, this.hold / 6), 12); }
    else text(this.mode ? (this.mode === 'day' ? '햇빛으로 데워요' : '해가 진 뒤 식어요') : '먼저 낮이나 밤을 골라요', 780, 584, '#c7c7cc', 22, 'center');
    text('온도 변화 빠르기·세기 눈금은 꾸민 예시', 1090, 452, 'rgba(255,255,255,.75)', 16, 'right');
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(40, 606, 1020, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(40, 606, 1020 * this.left / 60, 10); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞춘 바람 <b>' + this.hits + '</b>/2' : '점수 <b>' + this.pts + '</b>');
  } };
