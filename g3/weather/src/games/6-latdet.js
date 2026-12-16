/* ---------- 날씨와 기후 변화 6차시 · 위도 탐정 (사건 추리) ----------
   북반구 어느 땅에서 온 단서 카드 4장(햇빛 · 흡수·방출 · 바람 · 에너지 운반)이 엎어져 있음.
   카드를 열어 보고, 핀을 위도 띠(적도~30° / 30°~38° / 38°~60° / 60°~90°)에 끌어다 놓아 그 땅이 어디인지 맞힘.
   맞히면 5 − 연 카드 수(적어도 1장은 열어야 함), 틀리면 −1점. 60초 동안 사건이 이어짐. 점수가 기록.
   흡수·방출 카드는 38° 경계(남음/부족), 바람 카드는 5차시 바람 띠(무역풍·편서풍·극동풍)를 알아야 씀. 1년 평균 예시, 수치·단위 없음 */
const LDT_B = [[0, 30, '적도~30°'], [30, 38, '30°~38°'], [38, 60, '38°~60°'], [60, 90, '60°~90°']];
const LDT_A = (l) => { const x = Math.sin(l * Math.PI / 180); return 1 - .72 * x * x; };
const LDT_E = (l) => { const x = Math.sin(l * Math.PI / 180), X0 = Math.sin(38 * Math.PI / 180), P = 2.694; return LDT_A(l) - .5 * (Math.pow(X0, P) - Math.pow(x, P)); };
const LDT_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const LDT_CARD = [['sun', '햇빛'], ['bud', '흡수·방출'], ['wind', '바람'], ['carry', '에너지 운반']];
const LDT = { gate: true, id: 'latdet', n: 6, title: '위도 탐정', link: '6차시 위도별 에너지와 대기 대순환의 역할',
  how: '북반구 어느 땅의 단서 카드 4장이 엎어져 있어요. 카드를 눌러 열고, 빨간 핀을 끌어 그 땅의 위도 띠에 놓아요. 적게 열고 맞힐수록 점수가 커요(맞히면 5 − 연 카드 수, 틀리면 −1). 60초 동안 사건이 이어져요.',
  note: '기록 기준: 점수예요. 높을수록 위예요. 카드는 1년 평균 예시이고, 띠 칸 높이는 같게 그렸어요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 흡수가 방출보다 많고 서쪽에서 바람이 불면 30°~38° 띠라고 생각했어요. 다음엔 바람 카드부터 열래요.',
  ui() { return ''; },
  /* 카드 자리 (2×2) · 띠 자리 · 핀 처음 자리 */
  cr(i) { return { x: 24 + (i % 2) * 268, y: 64 + Math.floor(i / 2) * 272, w: 252, h: 256 }; },
  br(i) { const top = 64, h = 128; return { x: 640, y: top + (3 - i) * (h + 4), w: 440, h: h }; },
  home() { return { x: 588, y: 340 }; },
  init() {
    this.score = 0; this.left = 60; this.t = 0; this.case = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.last = -1;
    this.newCase(); msg('카드를 눌러 단서를 열고, 빨간 핀을 위도 띠에 놓아요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) this.newCase(); }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 사건 ' + this.hit + '개 / ' + this.case + '개' + (this.hit ? ' · 평균 연 카드 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; }
      this.draw(); });
  },
  newCase() {
    let b; do { b = Math.floor(Math.random() * 4); } while (b === this.last && Math.random() < .7); this.last = b;
    const lo = LDT_B[b][0] + 2, hi = LDT_B[b][1] - 2; this.lat = lo + Math.random() * (hi - lo); this.band = b;
    this.open = [false, false, false, false]; this.pin = this.home(); this.drag = null; this.res = null; this.case++; this.pause = 0;
  },
  down(e) { if (this.done || this.pause > 0) return; const p = pt(e);
    if (Math.hypot(p.x - this.pin.x, p.y - this.pin.y) < 44) { this.drag = { dx: this.pin.x - p.x, dy: this.pin.y - p.y }; return; }
    for (let i = 0; i < 4; i++) { const r = this.cr(i); if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h && !this.open[i]) { this.open[i] = true; this.draw(); return; } }
  },
  move(e) { if (!this.drag) return; const p = pt(e); this.pin = { x: Math.max(20, Math.min(W - 20, p.x + this.drag.dx)), y: Math.max(40, Math.min(H - 20, p.y + this.drag.dy)) }; },
  up() { if (!this.drag) return; this.drag = null; let z = -1;
    for (let i = 0; i < 4; i++) { const r = this.br(i); if (this.pin.x > r.x && this.pin.x < r.x + r.w && this.pin.y > r.y && this.pin.y < r.y + r.h) z = i; }
    if (z < 0) { this.pin = this.home(); return; }
    const n = this.open.filter(Boolean).length;
    if (!n) { this.pin = this.home(); msg('카드를 적어도 한 장 열고 골라요.', 'no'); return; }
    const why = this.why();
    if (z === this.band) { const s = 5 - n; this.score += s; this.hit++; this.opened += n; this.res = { ok: true, z: z }; msg('정답! +' + s + '점 · ' + why, 'ok'); this.pause = 1.6; }
    else { this.score -= 1; this.res = { ok: false, z: z }; msg('아쉬워요, −1점 · 답은 ' + LDT_B[this.band][2] + ' 띠 · ' + why, 'no'); this.pause = 2.4; }
  },
  why() { const l = this.lat, m = LDT_A(l) > LDT_E(l) ? '흡수 > 방출(남음)' : '흡수 < 방출(부족)', w = l < 30 ? '무역풍' : l < 60 ? '편서풍' : '극동풍'; return m + ', ' + w; },
  card(i) {
    const r = this.cr(i), o = this.open[i], k = LDT_CARD[i][0], l = this.lat;
    cx.fillStyle = o ? '#1c2b3c' : '#2c2c2e'; cx.strokeStyle = o ? '#64aaff' : '#48484a'; cx.lineWidth = 3; LDT_RR(r.x, r.y, r.w, r.h, 16); cx.fill(); cx.stroke();
    text(LDT_CARD[i][1], r.x + r.w / 2, r.y + 34, o ? '#fff' : '#d6d6db', 24, 'center');
    if (!o) { text('?', r.x + r.w / 2, r.y + 160, '#FFD60A', 80, 'center'); text('눌러서 열기', r.x + r.w / 2, r.y + r.h - 20, '#a1a1a8', 18, 'center'); return; }
    const cxm = r.x + r.w / 2, gy = r.y + 200;
    if (k === 'sun') { /* 정오(춘분·추분) 햇빛이 땅에 들어오는 기울기 · 숫자 없음 */
      const alt = (90 - l) * Math.PI / 180; cx.fillStyle = '#5b7a40'; cx.fillRect(r.x + 20, gy, r.w - 40, 14);
      cx.save(); cx.beginPath(); cx.rect(r.x + 6, r.y + 48, r.w - 12, gy - r.y - 46); cx.clip();
      for (let j = -2; j <= 2; j++) { const bx = cxm + 20 + j * 30; arrow(bx - Math.cos(alt) * 140, gy - Math.sin(alt) * 140, bx, gy - 2, '#ffd60a', 4); }
      cx.restore();
      text('정오 햇빛의 기울기', cxm, r.y + r.h - 16, '#a1a1a8', 17, 'center'); }
    if (k === 'bud') { /* 1년 평균 흡수 · 방출 막대 */
      const a = LDT_A(l), e = LDT_E(l), s = 150; cx.fillStyle = '#ffcf3f'; cx.fillRect(cxm - 70, gy - a * s, 50, a * s); cx.fillStyle = '#ff7a59'; cx.fillRect(cxm + 20, gy - e * s, 50, e * s);
      cx.fillStyle = 'rgba(255,255,255,.5)'; cx.fillRect(r.x + 30, gy, r.w - 60, 2);
      text('흡수', cxm - 45, gy + 24, '#ffcf3f', 18, 'center'); text('방출', cxm + 45, gy + 24, '#ff7a59', 18, 'center');
      text(a > e ? '흡수 > 방출' : '흡수 < 방출', cxm, r.y + 64, '#fff', 20, 'center'); }
    if (k === 'wind') { /* 지표 근처 바람이 불어오는 쪽 */
      const v = l < 30 ? [.707, -.707] : l < 60 ? [-1, 0] : [1, 0], word = l < 30 ? '북동쪽에서 불어와요' : l < 60 ? '서쪽에서 불어와요' : '동쪽에서 불어와요';
      /* 나침반 */ cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(cxm, r.y + 130, 62, 0, 6.283); cx.stroke();
      text('북', cxm, r.y + 62, '#a1a1a8', 16, 'center'); text('동', cxm + 76, r.y + 136, '#a1a1a8', 16, 'center'); text('서', cxm - 76, r.y + 136, '#a1a1a8', 16, 'center'); text('남', cxm, r.y + 212, '#a1a1a8', 16, 'center');
      /* 바람이 불어오는 쪽(화면 위 = 북)에서 가운데를 지나 반대쪽으로 */
      const fx = cxm + v[0] * 58, fy = r.y + 130 + v[1] * 58, tx = cxm - v[0] * 58, ty = r.y + 130 - v[1] * 58;
      arrow(fx, fy, tx, ty, '#7fd6ff', 6); text(word, cxm, r.y + r.h - 16, '#fff', 18, 'center'); }
    if (k === 'carry') { /* 대기 대순환이 이 땅의 에너지를 */
      const out = LDT_A(l) > LDT_E(l); cx.fillStyle = '#3a6a9a'; LDT_RR(cxm - 40, r.y + 100, 80, 60, 10); cx.fill(); text('이 땅', cxm, r.y + 137, '#fff', 18, 'center');
      if (out) arrow(cxm, r.y + 96, cxm, r.y + 58, '#ff9f0a', 7); else arrow(cxm, r.y + 58, cxm, r.y + 96, '#ff9f0a', 7);
      text(out ? '에너지를 내보내요' : '에너지를 받아요', cxm, r.y + r.h - 16, '#fff', 18, 'center'); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, W, H);
    hud('사건 <b>' + this.case + '</b> · 점수 <b>' + this.score + '</b>', '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    for (let i = 0; i < 4; i++) this.card(i);
    for (let i = 0; i < 4; i++) { const r = this.br(i), hit = this.res && (this.res.z === i || (!this.res.ok && this.band === i));
      cx.fillStyle = hit ? (this.band === i ? 'rgba(48,209,88,.28)' : 'rgba(255,107,107,.25)') : 'rgba(255,255,255,.06)'; cx.strokeStyle = hit && this.band === i ? '#30d158' : 'rgba(255,255,255,.3)'; cx.lineWidth = hit ? 4 : 2;
      LDT_RR(r.x, r.y, r.w, r.h, 14); cx.fill(); cx.stroke();
      text(LDT_B[i][2], r.x + 24, r.y + r.h / 2 + 10, '#fff', 28, 'left');
      if (hit && this.band === i) text('정답 띠', r.x + r.w - 20, r.y + r.h / 2 + 8, '#30d158', 22, 'right');
      else if (hit) text('고른 띠', r.x + r.w - 20, r.y + r.h / 2 + 8, '#ff6b6b', 22, 'right'); }
    text('북극 쪽', 860, 56, '#a1a1a8', 17, 'center'); text('적도 쪽', 860, H - 6, '#a1a1a8', 17, 'center');
    /* 핀 */ const p = this.pin; cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(p.x, p.y - 14, 18, 0, 6.283); cx.fill(); cx.beginPath(); cx.moveTo(p.x - 10, p.y - 6); cx.lineTo(p.x + 10, p.y - 6); cx.lineTo(p.x, p.y + 16); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(p.x, p.y - 14, 7, 0, 6.283); cx.fill();
  }
};
