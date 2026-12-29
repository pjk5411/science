/* ---------- 날씨와 기후 변화 7차시 · 이슬점 조준 (손맛 조준) ----------
   컵 판: 공기 카드(기온·수증기압)를 보고 오른쪽 곡선에서 이슬점을 찾는다. [얼음 넣기]를 누르고 있으면 컵 표면 온도가
   계속 내려가고(오래 누를수록 빨라짐), 손을 떼면 그때 결과가 보인다. 컵이 이슬점 이하이면 물방울이 생김.
     이슬점 바로 아래(0~2 ℃ 아래) = 딱 맞음, 2~4 ℃ 아래 = 조금 지나침(+1), 그보다 아래이거나 이슬점보다 높으면 빗나감.
   가습 판: 방의 기온과 목표 상대 습도를 보고, [가습하기]를 누르고 있다가 뗀다. 상대 습도 = 수증기압 ÷ 포화 수증기압 × 100.
     목표 ±5 %p = 딱 맞음, ±10 %p = +1, 100 %에 닿으면 포화(빗나감).
   점수: 첫 번에 맞힘 +3, 빗나가면 한 번 더 → 맞힘 +2 · 조금 +1 · 빗나감 0 (빼는 점수 없음).
   연습 판 30초(기록 안 함) → 본 게임 60초 판. 이슬점과 결과는 손을 뗀 뒤에만 보임.
   포화 수증기압은 wx7-core.js 와 같은 식(Buck): 0 ℃ 6.1 · 20 ℃ 23.4 · 40 ℃ 73.8 hPa. 온도가 바뀌는 빠르기는 과장. */
const DW_ES = (T) => 6.1121 * Math.exp((18.678 - T / 234.5) * (T / (257.14 + T)));
const DW_RI = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const DEW = { gate: true, id: 'dew', n: 7, title: '이슬점 조준', link: '7차시 포화 수증기압과 상대 습도',
  how: '컵 판: 공기의 수증기압을 오른쪽 곡선에서 따라가 이슬점을 찾아요. [얼음 넣기]를 누르고 있다가 컵이 이슬점에 닿을 때 손을 떼요. 가습 판: 목표 상대 습도가 되는 수증기압을 곡선으로 구하고, [가습하기]를 누르고 있다가 떼요. 빗나가면 한 번 더 할 수 있어요. 첫 판은 연습(30초)이에요.',
  note: '기록 기준: 60초 동안 얻은 점수예요. 첫 번에 맞히면 3점, 다시 해서 맞히면 2점, 조금 지나치면 1점이에요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 수증기압 17 hPa을 곡선에서 따라가 보니 15 ℃여서 컵을 15 ℃까지만 식혔어요.',
  pracDone: false,
  /* 가습 판 수증기 입자 자리: 시드 고정 난수(mulberry32) — 격자점 대각선 줄 대신 고른 랜덤 분포 */
  vp: (() => { const r = seedRnd(7141), a = []; for (let i = 0; i < 110; i++) a.push([r(), r(), r() * 6.283]); return a; })(),
  ui() { return ''; },
  init() { this.prac = !this.pracDone; this.left = this.prac ? 30 : 60; this.sc = 0; this.k = 0; this.hits = 0; this.t = 0; this.hold = false; this.ht = 0; this.newCh(); msg(this.prac ? '연습 판이에요. 기록은 남지 않아요.' : '본 게임! 60초 동안 점수를 모아요.');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.hold = false; this.done = true; this.draw(); this.end(); return false; }
      this.tick(dt); this.draw(); }); },
  end() {
    if (this.prac) { this.pracDone = true; const R = $('.gres');
      R.innerHTML = '<b style="font-size:26px">연습 끝! ' + this.sc + '점 (기록 안 함)</b><div class="mute small">이제 본 게임 60초예요. 곡선에서 값을 먼저 찾고 누르세요.</div><div class="gctl" style="margin-top:10px"><button class="gb" data-r="go">본 게임 시작</button></div>';
      R.querySelector('[data-r=go]').onclick = () => { this._go = true; start(); }; return; }
    finish(this.sc, '맞힌 횟수 ' + this.hits + '번 · ' + this.k + '문제');
  },
  newCh() {
    this.k++; this.try = 1; this.st = 'aim'; this.res = null; this.ht = 0; this.hold = false;
    if (this.k % 2 === 1) { const Ta = DW_RI(26, 32), Td = DW_RI(8, Ta - 7); this.ch = { kind: 'cup', Ta, Td, e: Math.round(DW_ES(Td) * 10) / 10 }; this.Ts = Ta; }
    else { const T = DW_RI(16, 28), tg = [40, 50, 60, 70, 80][DW_RI(0, 4)]; this.ch = { kind: 'hum', T, tg, e0: Math.round(DW_ES(T) * .25 * 10) / 10 }; this.e = this.ch.e0; }
  },
  retry() { this.try = 2; this.st = 'aim'; this.res = null; this.ht = 0; if (this.ch.kind === 'cup') this.Ts = this.ch.Ta; else this.e = this.ch.e0; msg('한 번 더! 곡선을 다시 보고 해 봐요.'); },
  tick(dt) {
    if (this.st === 'aim' && this.hold) { this.ht += dt;
      if (this.ch.kind === 'cup') this.Ts = Math.max(-5, this.Ts - (1.4 + 2.2 * this.ht) * dt);
      else { const es = DW_ES(this.ch.T); this.e = Math.min(es, this.e + (1.0 + 1.8 * this.ht) * dt); if (this.e >= es) { this.hold = false; this.judge(); } } }
    if (this.st === 'show') { this.sh -= dt; if (this.sh <= 0) { if (this.res.again) this.retry(); else this.newCh(); } }
  },
  judge() {
    const c = this.ch; let ok, txt;
    if (c.kind === 'cup') { const d = c.Td - this.Ts;
      if (d < 0) { ok = 'miss'; txt = '물방울이 안 생겼어요 · 컵 ' + this.Ts.toFixed(1) + ' ℃ > 이슬점 ' + c.Td + ' ℃'; }
      else if (d <= 2) { ok = 'hit'; txt = '딱 맞아요! 이슬점 ' + c.Td + ' ℃ 바로 아래 ' + this.Ts.toFixed(1) + ' ℃에서 물방울'; }
      else if (d <= 4) { ok = 'slight'; txt = '물방울은 생겼지만 조금 더 식혔어요 · 이슬점 ' + c.Td + ' ℃'; }
      else { ok = 'miss'; txt = '너무 많이 식혔어요 · 이슬점은 ' + c.Td + ' ℃'; } }
    else { const es = DW_ES(c.T), r = this.e / es * 100, d = Math.abs(r - c.tg);
      if (r >= 99.5) { ok = 'miss'; txt = '포화! 안개가 생겼어요 · 목표 ' + c.tg + ' %에 맞는 수증기압은 ' + (es * c.tg / 100).toFixed(1) + ' hPa'; }
      else if (d <= 5) { ok = 'hit'; txt = '딱 맞아요! 상대 습도 ' + Math.round(r) + ' %'; }
      else if (d <= 10) { ok = 'slight'; txt = '거의 맞아요 · 상대 습도 ' + Math.round(r) + ' % (목표 ' + c.tg + ' %)'; }
      else { ok = 'miss'; txt = '상대 습도 ' + Math.round(r) + ' % · 목표 ' + c.tg + ' %에서 멀어요'; } }
    const pts = ok === 'hit' ? (this.try === 1 ? 3 : 2) : ok === 'slight' ? 1 : 0;
    this.sc += pts; if (ok === 'hit') this.hits++;
    this.res = { ok, txt, pts, again: ok === 'miss' && this.try === 1 }; this.st = 'show'; this.sh = this.res.again ? 2.0 : 2.2;
    msg(txt + (pts ? '  +' + pts : this.res.again ? '  · 한 번 더!' : ''), ok === 'miss' ? 'no' : 'ok');
  },
  BT: { x: 20, y: 492, w: 540, h: 96 },
  sp(e) { const p = pt(e); return { x: p.x * 1100 / W, y: p.y * 619 / H }; },
  down(e) { if (this.done || this.st !== 'aim') return; const p = this.sp(e), b = this.BT; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.ht = 0; } },
  up() { if (this.hold && this.st === 'aim') { this.hold = false; this.judge(); } this.hold = false; },
  draw() {
    cx.save(); cx.clearRect(0, 0, W, H); cx.scale(W / 1100, H / 619);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const c = this.ch, show = this.st === 'show';
    /* 오른쪽 곡선 */
    const X0 = 660, X1 = 1070, Y0 = 520, Y1 = 70, gx = (T) => X0 + (X1 - X0) * T / 35, gy = (e) => Y0 - (Y0 - Y1) * e / 50;
    cx.fillStyle = '#121f2d'; cx.beginPath(); cx.roundRect(586, 40, 506, 556, 16); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.13)'; cx.lineWidth = 1;
    for (let T = 0; T <= 35; T += 5) { cx.beginPath(); cx.moveTo(gx(T), Y1); cx.lineTo(gx(T), Y0); cx.stroke(); text(String(T), gx(T), Y0 + 26, '#c8d2dc', 18, 'center'); }
    for (let e = 10; e <= 50; e += 10) { cx.beginPath(); cx.moveTo(X0, gy(e)); cx.lineTo(X1, gy(e)); cx.stroke(); text(String(e), X0 - 8, gy(e) + 6, '#c8d2dc', 18, 'right'); }
    for (let e = 5; e <= 45; e += 10) { cx.strokeStyle = 'rgba(255,255,255,.06)'; cx.beginPath(); cx.moveTo(X0, gy(e)); cx.lineTo(X1, gy(e)); cx.stroke(); }
    text('0', X0 - 8, Y0 + 6, '#c8d2dc', 18, 'right');
    cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(X0, Y1 - 8); cx.lineTo(X0, Y0); cx.lineTo(X1 + 6, Y0); cx.stroke();
    text('수증기압(hPa)', 600, 62, '#c8d2dc', 18, 'left'); text('기온(℃)', X1, Y0 + 54, '#c8d2dc', 18, 'right');
    cx.strokeStyle = '#64d2ff'; cx.lineWidth = 4; cx.beginPath(); for (let T = 0; T <= 35; T += .25) { const y = gy(DW_ES(T)); T ? cx.lineTo(gx(T), y) : cx.moveTo(gx(T), y); } cx.stroke();
    text('포화 수증기압 곡선', gx(34), gy(DW_ES(34)) + 34, '#64d2ff', 18, 'right');
    if (c.kind === 'cup') {
      cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.arc(gx(c.Ta), gy(c.e), 9, 0, 6.2832); cx.fill(); text('공기', gx(c.Ta) + 12, gy(c.e) - 10, '#ffb067', 18, 'left');
      if (show) { cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.setLineDash([6, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx(c.Ta), gy(c.e)); cx.lineTo(gx(c.Td), gy(c.e)); cx.lineTo(gx(c.Td), Y0); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.moveTo(gx(c.Td), gy(c.e) - 10); cx.lineTo(gx(c.Td) + 9, gy(c.e)); cx.lineTo(gx(c.Td), gy(c.e) + 10); cx.lineTo(gx(c.Td) - 9, gy(c.e)); cx.fill();
        text('이슬점 ' + c.Td + ' ℃', gx(c.Td), gy(c.e) - 18, '#FFD60A', 20, 'center');
        const xs = gx(Math.max(0, Math.min(35, this.Ts))); cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(xs, Y0 - 2); cx.lineTo(xs - 9, Y0 - 18); cx.lineTo(xs + 9, Y0 - 18); cx.fill(); text('컵 ' + this.Ts.toFixed(1), xs, Y0 - 24, '#fff', 17, 'center'); }
    } else {
      cx.strokeStyle = 'rgba(255,159,67,.8)'; cx.setLineDash([6, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx(c.T), Y0); cx.lineTo(gx(c.T), Y1 + 10); cx.stroke(); cx.setLineDash([]); text(c.T + ' ℃', gx(c.T), Y1 + 4, '#ffb067', 18, 'center');
      if (show) { const es = DW_ES(c.T); cx.fillStyle = '#64d2ff'; cx.beginPath(); cx.arc(gx(c.T), gy(es), 7, 0, 6.2832); cx.fill(); cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.arc(gx(c.T), gy(this.e), 9, 0, 6.2832); cx.fill();
        cx.fillStyle = 'rgba(10,14,22,.9)'; cx.beginPath(); cx.roundRect(600, 440, 470, 70, 12); cx.fill();
        text(this.e.toFixed(1) + ' ÷ ' + es.toFixed(1) + ' × 100 ≈ ' + Math.round(this.e / es * 100) + ' %', 835, 486, '#fff', 24, 'center'); }
    }
    /* 왼쪽 카드 */
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(20, 44, 540, 108, 16); cx.fill();
    if (c.kind === 'cup') { text('컵 판 · 공기  기온 ' + c.Ta + ' ℃ · 수증기압 ' + c.e.toFixed(1) + ' hPa', 40, 88, '#fff', 22, 'left'); text('컵을 이슬점까지 식혀요', 40, 130, '#FFD60A', 24, 'left'); }
    else { text('가습 판 · 방  기온 ' + c.T + ' ℃ · 지금 ' + c.e0.toFixed(1) + ' hPa', 40, 88, '#fff', 22, 'left'); text('목표 상대 습도 ' + c.tg + ' %', 40, 130, '#FFD60A', 24, 'left'); }
    if (this.try === 2) text('두 번째', 540, 130, '#ff9f0a', 20, 'right');
    if (c.kind === 'cup') this.drawCup(show); else this.drawRoom(show);
    /* 누르는 단추 */
    const b = this.BT, on = this.st === 'aim';
    cx.fillStyle = !on ? '#2c2c2e' : this.hold ? '#c9a800' : '#FFD60A'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 22); cx.fill();
    if (on && this.hold) { cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w * Math.min(1, this.ht / 6), b.h, 22); cx.fill(); }
    text(on ? (this.hold ? '손을 떼면 결과!' : '누르고 있기 · ' + (c.kind === 'cup' ? '얼음 넣기' : '가습하기')) : (this.res && this.res.pts ? '+' + this.res.pts + '점' : this.res && this.res.again ? '한 번 더!' : '다음 문제'), b.x + b.w / 2, b.y + 60, on ? '#000' : '#fff', 32, 'center');
    if (this.prac) text('연습 판 · 기록 안 함', 560, 30, '#ff9f0a', 18, 'right');
    text('온도·수증기가 바뀌는 빠르기 과장', 1090, 30, '#a1a1a8', 16, 'right');
    const TT = this.prac ? 30 : 60; cx.fillStyle = '#3a3a3c'; cx.fillRect(20, 604, 1060, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(20, 604, 1060 * this.left / TT, 10);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>' + (this.prac ? ' · 연습' : ''), '점수 <b>' + this.sc + '</b>');
  },
  drawCup(show) {
    const c = this.ch, x = 190, y = 450;
    cx.fillStyle = '#7a5a3c'; cx.fillRect(40, y, 500, 12);
    cx.fillStyle = 'rgba(200,225,255,.14)'; cx.beginPath(); cx.moveTo(x - 70, y - 250); cx.lineTo(x + 70, y - 250); cx.lineTo(x + 56, y); cx.lineTo(x - 56, y); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(80,160,255,.45)'; cx.beginPath(); cx.moveTo(x - 64, y - 190); cx.lineTo(x + 64, y - 190); cx.lineTo(x + 56, y); cx.lineTo(x - 56, y); cx.closePath(); cx.fill();
    const n = Math.min(10, Math.floor(this.ht * 2.5) + (this.st === 'show' ? 0 : 0)); for (let i = 0; i < n; i++) { cx.fillStyle = 'rgba(235,248,255,.8)'; cx.beginPath(); cx.roundRect(x - 50 + (i % 3) * 34, y - 180 + Math.floor(i / 3) * 40, 30, 28, 6); cx.fill(); }
    cx.strokeStyle = 'rgba(230,240,255,.85)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 70, y - 250); cx.lineTo(x - 56, y); cx.lineTo(x + 56, y); cx.lineTo(x + 70, y - 250); cx.stroke();
    if (show && this.Ts <= c.Td) { const m = Math.min(40, 10 + Math.round((c.Td - this.Ts) * 8)); for (let i = 0; i < m; i++) { const a = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1), b2 = (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1), yy = y - 235 + b2 * 225, half = 70 - 14 * (yy - (y - 250)) / 250; cx.fillStyle = 'rgba(255,255,255,.9)'; cx.beginPath(); cx.arc(x - half + 8 + a * (2 * half - 16), yy, 3 + (i % 3), 0, 6.2832); cx.fill(); } }
    cx.fillStyle = '#0d1117'; cx.beginPath(); cx.roundRect(330, 220, 220, 110, 16); cx.fill();
    text('컵 표면', 440, 258, '#c8d2dc', 20, 'center'); text(this.Ts.toFixed(1) + ' ℃', 440, 310, '#7cf29a', 40, 'center');
    if (show) { const r = this.res; cx.fillStyle = r.ok === 'miss' ? 'rgba(255,69,58,.9)' : 'rgba(48,209,88,.9)'; cx.beginPath(); cx.roundRect(330, 350, 220, 60, 14); cx.fill(); text(this.Ts <= c.Td ? '물방울 생김' : '물방울 없음', 440, 390, '#fff', 24, 'center'); }
    else text('결과는 손을 뗀 뒤에', 440, 390, '#a1a1a8', 18, 'center');
  },
  drawRoom(show) {
    const c = this.ch, es = DW_ES(c.T);
    cx.fillStyle = 'rgba(255,255,255,.05)'; cx.beginPath(); cx.roundRect(20, 166, 330, 312, 16); cx.fill();
    const n = Math.min(110, Math.round(this.e * 2.2)); for (let i = 0; i < n; i++) { const p = this.vp[i], a = p[0], b2 = p[1], ph = p[2]; cx.fillStyle = '#9fe7ff'; cx.beginPath(); cx.arc(36 + a * 298 + Math.cos(this.t * 1.1 + ph) * 5, 182 + b2 * 220 + Math.sin(this.t * .9 + ph * 1.6) * 5, 4, 0, 6.2832); cx.fill(); }
    cx.fillStyle = '#c9ced6'; cx.beginPath(); cx.roundRect(40, 410, 90, 60, 14); cx.fill(); cx.fillStyle = '#7d8590'; cx.fillRect(74, 398, 22, 14);
    if (this.hold) for (let k = 0; k < 4; k++) { const ph = (this.t * 1.5 + k * .25) % 1; cx.fillStyle = 'rgba(230,245,255,' + (.6 * (1 - ph)) + ')'; cx.beginPath(); cx.arc(85 + Math.sin(k * 2 + this.t) * 8, 392 - ph * 90, 10 + ph * 16, 0, 6.2832); cx.fill(); }
    if (show && this.e >= es - .05) { cx.fillStyle = 'rgba(235,245,255,.45)'; cx.beginPath(); cx.roundRect(20, 166, 330, 312, 16); cx.fill(); }
    cx.fillStyle = '#0d1117'; cx.beginPath(); cx.roundRect(366, 200, 184, 120, 16); cx.fill();
    text('수증기압', 458, 238, '#c8d2dc', 20, 'center'); text(this.e.toFixed(1), 458, 290, '#9fe7ff', 40, 'center'); text('hPa', 458, 312, '#9fe7ff', 16, 'center');
    if (show) { const r = this.res, rr = this.e / es * 100; cx.fillStyle = r.ok === 'miss' ? 'rgba(255,69,58,.9)' : 'rgba(48,209,88,.9)'; cx.beginPath(); cx.roundRect(366, 340, 184, 70, 14); cx.fill(); text('습도 ' + Math.round(rr) + ' %', 458, 386, '#fff', 26, 'center'); }
    else text('습도는 손을 뗀 뒤에', 458, 386, '#a1a1a8', 17, 'center');
  } };
