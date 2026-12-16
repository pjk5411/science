
/* ---------- 열 3차시 어느 쪽이 더 차가울까? ----------
   손(33 ℃)이 닿은 면의 온도 Tc = (e손·33 + e물체·T)/(e손 + e물체), e = √(kρc) 실제 값
   Tc 가 낮은 쪽이 더 차갑게 느껴진다. 8문제 · 틀리면 +5초 · 기록 = 걸린 시간 */
const FEEL_M = [['스티로폼', 36, '#e8e8ea'], ['나무', 310, '#b07a45'], ['플라스틱', 490, '#4f8fd6'], ['유리', 1450, '#9fd6e0'], ['대리석', 2580, '#cfcac2'], ['철', 16800, '#8a8f96'], ['알루미늄', 24000, '#c4c9cf'], ['구리', 37200, '#c87533']];
const feelTc = (e, T) => (1000 * 33 + e * T) / (1000 + e);
const H3 = { gate: true, id: 'feel', n: 3, title: '어느 쪽이 더 차가울까?', link: '3차시 전도',
  how: '두 물체를 손으로 만진다고 생각해요. 재질과 온도를 보고 더 차갑게 느껴질 쪽을 눌러요. 온도가 같으면 열을 잘 전도하는 쪽이 더 차갑게 느껴져요. 온도가 다르면 잘 생각해 보세요!',
  note: '기록 기준: 8문제를 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 느끼는 온도는 실제 피부와 물질의 열 성질로 계산해요.',
  ph: '예) 온도가 같으면 열이 잘 전해지는 물체가 더 차갑게 느껴져요. 다음에는 재질부터 먼저 살펴볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return ''; }, bind() {},
  init() { this.r = 0; this.t = 0; this.pen = 0; this.lock = false; this.newRound(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); if (!this.lock) this.t += Math.min(.05, (now - last) / 1000); last = now; this.draw(); }); },
  newRound() {
    const pick = () => FEEL_M[Math.floor(Math.random() * FEEL_M.length)];
    for (let k = 0; k < 50; k++) {
      const a = pick(), b = pick(), same = this.r < 3;
      const Ta = same ? 10 + 5 * Math.floor(Math.random() * 3) : 0 + 5 * Math.floor(Math.random() * 9), Tb = same ? Ta : 0 + 5 * Math.floor(Math.random() * 9);
      const ca = feelTc(a[1], Ta), cb = feelTc(b[1], Tb);
      if (a[0] !== b[0] && Math.abs(ca - cb) > 1.2) { this.q = [{ m: a, T: Ta, tc: ca }, { m: b, T: Tb, tc: cb }]; break; }
    }
    this.reveal = false; this.lock = false;
  },
  down(e) { if (this.lock || this.done) return; const p = pt(e); const i = p.x < W / 2 ? 0 : 1; if (p.y < 80 || p.y > 520) return; this.answer(i); },
  answer(i) {
    const ok = this.q[i].tc < this.q[1 - i].tc; this.lock = true; this.reveal = true;
    if (!ok) { this.pen += 5; msg('아쉬워요! 5초가 더해져요. 느끼는 온도를 확인해요.', 'no'); } else msg('정답!', 'ok');
    setTimeout(() => { this.r++; if (this.r >= 8) { this.done = true; this.draw(); const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); msg(''); }, ok ? 900 : 1700);
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    this.q.forEach((o, i) => { const x = i ? W * .75 : W * .25;
      cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(x - 230, 90, 460, 420, 26); cx.fill();
      cx.fillStyle = o.m[2]; cx.beginPath(); cx.roundRect(x - 150, 150, 300, 170, 20); cx.fill();
      text(o.m[0], x, 250, '#000', 40, 'center');
      text(o.T + ' ℃', x, 400, '#f5f5f7', 56, 'center');
      text('물체의 온도', x, 440, '#a1a1a8', 20, 'center');
      if (this.reveal) text('손이 느끼는 온도 ' + o.tc.toFixed(1) + ' ℃', x, 490, o.tc < this.q[1 - i].tc ? '#64D2FF' : '#FFB36B', 24, 'center'); });
    text('더 차갑게 느껴질 쪽을 눌러요', W / 2, 560, '#a1a1a8', 20, 'center');
    hud('<b>' + Math.min(8, this.r + 1) + ' / 8문제</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };
