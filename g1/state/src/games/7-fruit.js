/* ---------- 물질의 상태 변화 7차시 · 오렌지 지키기 (손맛 조준) ----------
   한파 예보(밤 최저 기온)를 보고, [꾹 눌러 물 뿌리기] 단추를 길게 눌러 뿌릴 물의 양을 정한다. 손을 떼면 그 양이 고정되고, 다시 누르면 처음부터 다시 정한다.
   [확인!]을 누르면 그날 밤 결과(오렌지 온도·얼었는지)가 나온다. 필요한 물의 양과 결과는 확인한 뒤에만 보인다.
   과학 약속: 뿌린 물이 얼 때 열을 방출하고, 그 열이 오렌지가 추위에 식는 것을 막는다. 물이 모자라면 방출하는 열이 모자라 온도가 내려가고,
   너무 많이 뿌리면 물만 낭비된다(필요한 양은 예보 기온이 낮을수록 늘어난다 — 모형값). 숫자는 예시이고 실제 과수원과 다를 수 있다.
   점수: 알맞게(1~1.3배) 3점 · 조금 많이(1.3~1.7배) 2점 · 너무 많이 1점(물 낭비) · 모자라도 얼지 않았으면 1점 · 얼면 0점.
   60초. 맨 처음 한 판은 연습(기록 없음). */
const FR_STAT = { under: 0, over: 0, ok: 0, n: 0 };
const FR_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const FR_SC = { x: 16, y: 58, w: 560, h: 546 };
const FR_HOLD = { x: 600, y: 286, w: 484, h: 84 };
const FR_OK = { x: 600, y: 488, w: 484, h: 96 };
const FR_ORA = [[-62, -92], [34, -120], [78, -60], [-20, -40], [-92, -30], [44, -18], [6, -150], [-52, -148]];
const FR_HINT = '뿌린 물이 얼 때 <b>열을 방출</b>해요. 기온이 낮을수록 막아 줄 열이 더 많이 필요해서 물도 더 많이 뿌려야 해요.';
const FRG = { gate: true, id: 'fruit', n: 7, title: '오렌지 지키기', link: '7차시 열 방출',
  how: '한파 예보가 나와요. [꾹 눌러 물 뿌리기]를 길게 눌러 물의 양을 정하고, 알맞다고 생각하면 [확인!]을 눌러요. 물이 얼며 방출하는 열이 오렌지를 지켜 줘요. 알맞게 뿌리면 3점, 조금 많으면 2점, 너무 많으면 물이 낭비돼 1점이에요. 모자라서 오렌지가 얼면 0점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 숫자는 예시이고 실제 과수원과 다를 수 있어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기온이 −6 °C라서 물을 많이 뿌렸더니 얼지 않았어요. 물이 얼 때 열을 방출해서 오렌지가 지켜져요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !FRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(FR_STAT).forEach((k) => { FR_STAT[k] = 0; });
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.res = null; this.st = 0; this.lastT = 0; this.holding = false;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 단추를 길게 눌러 물의 양을 정해요.' : '예보를 보고 물의 양을 정해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.holding && !this.res) this.amt = Math.min(100, this.amt + 38 * raw);
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '알맞게 뿌린 밤 ' + this.hit + '번 · 푼 문제 ' + FR_STAT.n + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FRG._pracDone) return; FRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let t; do { t = -(2 + Math.floor(Math.random() * 7)); } while (t === this.lastT); this.lastT = t; this.tout = t;
    this.round++; this.res = null; this.st = 0; this.amt = 0; this.touched = false; this.holding = false;
  },
  need() { return 10 * Math.abs(this.tout); },
  confirm() {
    if (this.res || this.pause > 0) return;
    if (!this.touched) { msg('단추를 길게 눌러 물의 양을 정한 뒤에 확인해요.', 'no'); return; }
    const need = this.need(), r = this.amt / need, ft = r >= 1 ? 0 : this.tout * (1 - r), dmg = ft <= -2; let gain = 0, tag = 'no', kind = 'ok';
    if (dmg) { gain = 0; kind = 'under'; } else if (r < 1) { gain = 1; kind = 'under'; tag = 'no'; } else if (r <= 1.3) { gain = 3; tag = 'ok'; } else if (r <= 1.7) { gain = 2; tag = 'ok'; kind = 'over'; } else { gain = 1; kind = 'over'; tag = 'no'; }
    this.res = { gain, tag, r, ft, dmg, kind, need }; this.st = 0;
    if (!this.prac) { this.score += gain; FR_STAT.n++; if (kind === 'under') FR_STAT.under++; else if (kind === 'over') FR_STAT.over++; else FR_STAT.ok++; if (gain === 3) this.hit++; }
    const g = this.prac ? '' : '+' + gain + '점 · ';
    msg(dmg ? '오렌지가 얼었어요. ' + g + '물이 모자라 방출하는 열이 모자랐어요.' : r < 1 ? '아슬아슬하게 얼지 않았어요. ' + g + '물을 조금 더 뿌리면 더 안전해요.' : r <= 1.3 ? '알맞아요! ' + g + '물이 얼며 방출한 열이 오렌지를 지켰어요.' : r <= 1.7 ? '지켰어요. ' + g + '조금 많이 뿌렸어요.' : '지켰지만 물이 너무 많아요. ' + g + '물 낭비예요.', tag);
    this.pause = tag === 'ok' ? 2.4 : 3.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const o = FR_OK; if (p.x > o.x && p.x < o.x + o.w && p.y > o.y && p.y < o.y + o.h) { this.confirm(); return; }
    const h = FR_HOLD; if (p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h) { this.holding = true; this.touched = true; this.amt = 0; }
  },
  move() {},
  up() { this.holding = false; },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '밤 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = FR_SC, t = this.st + this.round * 3, ice = this.amt / 100;
    const g = cx.createLinearGradient(0, S.y, 0, S.y + S.h); g.addColorStop(0, '#08111f'); g.addColorStop(1, '#13233a'); cx.fillStyle = g; FR_RR(S.x, S.y, S.w, S.h, 14); cx.fill();
    cx.save(); FR_RR(S.x, S.y, S.w, S.h, 14); cx.clip();
    cx.fillStyle = '#1c2c24'; cx.fillRect(S.x, S.y + S.h - 70, S.w, 70);
    for (let i = 0; i < 16; i++) { const x = S.x + (((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*100)) / 100 * S.w, y = S.y + (((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*40)) / 100 * S.h; cx.globalAlpha = .3 + .5 * Math.abs(Math.sin(t * 1.2 + i)); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, 1.8, 0, 6.283); cx.fill(); }
    cx.globalAlpha = 1;
    const tx = S.x + 250, ty = S.y + S.h - 60, sk = 1.5;
    cx.fillStyle = '#5a3d28'; cx.fillRect(tx - 9 * sk, ty - 90 * sk, 18 * sk, 90 * sk);
    cx.fillStyle = '#2f7d3e'; cx.beginPath(); cx.ellipse(tx, ty - 150 * sk, 118 * sk, 92 * sk, 0, 0, 6.283); cx.fill();
    cx.fillStyle = '#3d9650'; cx.beginPath(); cx.ellipse(tx - 24 * sk, ty - 168 * sk, 76 * sk, 56 * sk, 0, 0, 6.283); cx.fill();
    FR_ORA.forEach((o) => { const ox = tx + o[0] * sk, oy = ty - 150 * sk + o[1] * sk * .55 + 8 * sk, r = 17 * sk;
      if (ice > .02) { cx.fillStyle = 'rgba(205,235,255,' + (.3 + .5 * ice) + ')'; cx.beginPath(); cx.arc(ox, oy, r + 7 * sk * ice, 0, 6.283); cx.fill(); }
      const gr = cx.createRadialGradient(ox - r * .35, oy - r * .4, r * .15, ox, oy, r); gr.addColorStop(0, '#ffc766'); gr.addColorStop(1, this.res && this.res.dmg ? '#9fb0a0' : '#f08a0a'); cx.fillStyle = gr; cx.beginPath(); cx.arc(ox, oy, r, 0, 6.283); cx.fill();
      if (ice > .02) { cx.strokeStyle = 'rgba(235,248,255,.95)'; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(ox, oy, r + 7 * sk * ice, 0, 6.283); cx.stroke(); } });
    const sx = S.x + 470, sy = S.y + S.h - 62;
    cx.fillStyle = '#6b7380'; cx.fillRect(sx - 5, sy - 90, 10, 90); cx.fillStyle = '#8a929e'; FR_RR(sx - 16, sy - 104, 32, 18, 5); cx.fill();
    if (this.holding || (this.touched && !this.res && this.amt > 0 && this.holding)) for (let i = 0; i < 14; i++) { const a = -Math.PI * .72 + (i % 7) * .09, ph = ((t * 1.4 + i * .17) % 1), R = 250 * ph; cx.fillStyle = 'rgba(150,205,255,' + (.9 - ph * .5) + ')'; cx.beginPath(); cx.arc(sx + Math.cos(a) * R * 1.1, sy - 104 + Math.sin(a) * R + ph * ph * 160, 4, 0, 6.283); cx.fill(); }
    cx.restore();
    /* 결과 : 확인 뒤에만 */
    if (this.res) { const r = this.res; FR_RR(S.x + 20, S.y + 16, 300, 120, 14); cx.fillStyle = 'rgba(10,14,22,.92)'; cx.fill();
      text('오렌지 온도', S.x + 36, S.y + 52, '#cfe0f5', 22, 'left'); text((Math.round(r.ft * 10) / 10).toFixed(1) + ' °C', S.x + 36, S.y + 104, r.dmg ? '#ff8a80' : '#7cf29a', 46, 'left'); }
    /* 예보 카드 */
    text('오늘 밤 예보', 600, 84, '#ffd60a', 24, 'left');
    cx.fillStyle = '#1f2a3a'; FR_RR(600, 96, 484, 130, 16); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 2; cx.stroke();
    text('한파 · 최저 기온', 622, 140, '#e8eef6', 26, 'left'); text(this.tout + ' °C', 622, 202, '#9fd3ff', 56, 'left');
    text('오렌지는 −2 °C 아래로 내려가면 얼어요', 600, 258, '#aeaeb2', 20, 'left');
    /* 물의 양 눈금 */
    const bx = 600, by = 416, bw = 484, bh = 30;
    cx.fillStyle = 'rgba(255,255,255,.12)'; FR_RR(bx, by, bw, bh, 12); cx.fill();
    if (this.amt > 1) { cx.fillStyle = '#5ab4ff'; FR_RR(bx, by, Math.max(18, bw * this.amt / 100), bh, 12); cx.fill(); }
    text('뿌린 물의 양', bx, by - 8, '#cfe0f5', 20, 'left');
    if (this.res) { const nx = bx + bw * Math.min(1, this.res.need / 100); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(nx, by - 8); cx.lineTo(nx, by + bh + 8); cx.stroke(); text('꼭 필요한 양', Math.min(nx, bx + bw - 80), by + bh + 28, '#ffd60a', 20, 'center'); }
    const hd = FR_HOLD, hot = this.holding && !this.res, locked = !!this.res || this.pause > 0;
    cx.fillStyle = locked ? '#3a3a3c' : hot ? '#2a8fd8' : '#1d6fb8'; FR_RR(hd.x, hd.y, hd.w, hd.h, 18); cx.fill();
    text(this.touched ? (hot ? '뿌리는 중…' : '다시 누르면 처음부터') : '꾹 눌러 물 뿌리기', hd.x + hd.w / 2, hd.y + 54, locked ? '#aeaeb2' : '#fff', 32, 'center');
    const ob = FR_OK, ready = this.touched && !this.res && !this.holding;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; FR_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill(); text('확인!', ob.x + ob.w / 2, ob.y + 66, ready ? '#fff' : '#aeaeb2', 40, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 18, ob.y + 62, this.res.tag === 'ok' ? '#7cf29a' : '#ff8a80', 28, 'right');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fruit = function () {
  if (!FR_STAT.n) return { hint: '물이 얼 때 열을 방출한다는 점을 떠올리며 물의 양을 정해 봐요.' };
  if (FR_STAT.under >= FR_STAT.over && FR_STAT.under > 0) return { weak: '물이 모자란 밤', hint: FR_HINT };
  if (FR_STAT.over > 0) return { weak: '물을 너무 많이 뿌린 밤', hint: '필요한 양보다 훨씬 많이 뿌리면 물만 낭비돼요. 예보 기온에 맞춰 알맞게 뿌려요.' };
  return { hint: '알맞은 양을 잘 맞췄어요. 물이 얼 때 방출하는 열이 오렌지를 지켜요.' };
};
