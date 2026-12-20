/* ---------- 수권과 해수의 순환 4차시 · 혼합층 조준 (손맛 조준) ----------
   바다마다 목표가 나옴: ① 점선 그래프(목표 바다의 깊이별 수온) — 수온이 꺾이기 시작하는 깊이(혼합층 아래 끝)를 읽어야 함
   ② 말로 된 목표 「여름 동해(햇빛 강함·바람 약함)」·「겨울 동해(북서 계절풍이 셈)」 — 계절과 바람 세기의 관계를 써야 함.
   오른쪽 큰 바람 단추를 꾹 누르는 동안 바람 세기가 올라가고, 손을 떼면 바람이 불어 바닷물이 섞임 → 혼합층 두께 = 5 + 175×세기 (m).
   (실험 oc4-core.js 와 같은 약속: 바람은 물을 섞고, 셀수록 혼합층이 두꺼움. 햇빛(표층 수온)은 바다마다 정해져 있음.)
   점수(한 바다): 그래프 목표는 두께 차이 8 m 안 5점 · 16 m 안 3점 · 28 m 안 1점. 말 목표는 여름 35 m 이하 5점 · 55 m 이하 3점 · 80 m 이하 1점,
   겨울 110 m 이상 5점 · 85 m 이상 3점 · 60 m 이상 1점. 5점이 아니면 결과를 보고 한 번 더(두 번째는 −1점), 둘 중 높은 점수.
   맨 처음 한 바다는 연습(기록 없음), 본 게임 여섯 바다(최고 30점). 결과(내 그래프·점수)는 손을 뗀 뒤에만 보임. 수온·깊이는 예시값. */
const MX_STAT = { over: 0, under: 0, sumWrong: 0, winWrong: 0 };
const MX_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const MX_BTN = { x: 816, y: 312, w: 272, h: 240 };
const MX_G = { x: 500, w: 290, y0: 74, k: 2.55 };
function mxProf(ts, hm, d) { return d <= hm ? ts : 4 + (ts - 4) * Math.exp(-(d - hm) / 38); }
function mxCol(t) { const u = Math.max(0, Math.min(1, (t - 2) / 26)), st = [[40, 70, 160], [60, 140, 220], [90, 200, 200], [230, 220, 110], [240, 140, 60]];
  const k = u * (st.length - 1), i = Math.min(st.length - 2, Math.floor(k)), f = k - i, a = st[i], b = st[i + 1]; return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }
const MXG = { gate: true, id: 'mixaim', n: 4, title: '혼합층 조준', link: '4차시 해수의 연직 수온 분포 실험',
  how: '바다마다 목표가 나와요. 점선 그래프가 있으면 수온이 꺾이기 시작하는 깊이를 읽어요. 「여름 동해」·「겨울 동해」는 그 계절의 바람을 떠올려요. 오른쪽 바람 단추를 꾹 누르는 동안 바람이 세지고, 손을 떼면 바람이 불어 바닷물이 섞여요. 5점이 아니면 결과를 보고 한 번 더 고칠 수 있어요. 맨 처음 한 바다는 연습이에요.',
  note: '기록 기준: 여섯 바다에서 모은 점수예요(최고 30점). 높을수록 위예요. 바람이 셀수록 혼합층이 두꺼워요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 점선이 꺾이는 깊이를 대충 보고 눌러서 바람이 너무 셌어요. 다음엔 깊이 눈금을 먼저 읽고, 얕은 혼합층이면 짧게 누를래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !MXG._pracDone;
    if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { MX_STAT.over = 0; MX_STAT.under = 0; MX_STAT.sumWrong = 0; MX_STAT.winWrong = 0; }
    const g = () => ({ k: 'g', hm: Math.round(15 + Math.random() * 150), ts: Math.round(14 + Math.random() * 12) });
    let seq = this.prac ? [g()] : [g(), g(), g(), g(), { k: 'sum', ts: 25 }, { k: 'win', ts: 13 }].sort(() => Math.random() - .5);
    /* 그래프 목표끼리 두께가 너무 비슷하지 않게 */
    if (!this.prac) seq.forEach((r, i) => { if (r.k === 'g' && i % 2) r.hm = r.hm < 90 ? r.hm + 60 : r.hm - 60; });
    this.seq = seq; this.N = seq.length; this.r = 0; this.five = 0; this.score = 0; this.t = 0; this.done = false; this.newRound();
    msg(this.prac ? '연습이에요(기록 없음). 점선이 꺾이는 깊이를 보고 바람 단추를 꾹 눌렀다 떼요.' : '목표를 읽고 바람 세기를 맞혀요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.phase === 'aim' && this.hold) this.w = Math.min(1, this.w + dt * .55);
      if (this.phase === 'blow') { this.anim += dt / 1.2; if (this.anim >= 1) { this.anim = 1; this.judge(); } }
      else if (this.phase === 'next') { this.wait += dt; if (this.wait > 2.2) { if (this.r >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '여섯 바다 · 한 번에 5점 ' + this.five + '번'); return false; } this.newRound(); } }
      this.draw(); });
  },
  endPrac() { if (MXG._pracDone) return; MXG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newRound() { this.cur = this.seq[this.r++]; this.shot = 0; this.best = 0; this.w = 0; this.hm = null; this.hm0 = 5; this.hold = false; this.phase = 'aim'; this.anim = 0; this.wait = 0; this.res = null; },
  pts(hm) { const c = this.cur;
    if (c.k === 'sum') return hm <= 35 ? 5 : hm <= 55 ? 3 : hm <= 80 ? 1 : 0;
    if (c.k === 'win') return hm >= 110 ? 5 : hm >= 85 ? 3 : hm >= 60 ? 1 : 0;
    const d = Math.abs(hm - c.hm); return d <= 8 ? 5 : d <= 16 ? 3 : d <= 28 ? 1 : 0; },
  release() { if (this.phase !== 'aim') return; this.hold = false; this.hm0 = this.hm == null ? 5 : this.hm; this.hm = 5 + 175 * this.w; this.phase = 'blow'; this.anim = 0; this.shot++; },
  judge() {
    const c = this.cur, p = this.pts(this.hm), got = this.shot === 1 ? p : Math.max(this.best, p - 1);
    this.best = Math.max(this.best, got);
    const deep = c.k === 'g' ? this.hm > c.hm : c.k === 'sum' ? true : false;
    let why = '';
    if (p < 5) {
      if (c.k === 'g') { why = deep ? '혼합층이 목표보다 깊어요. 바람이 셌어요.' : '혼합층이 목표보다 얕아요. 바람이 약했어요.'; if (!this.prac) MX_STAT[deep ? 'over' : 'under']++; }
      else if (c.k === 'sum') { why = '여름에는 바람이 약해 혼합층이 얇아요.'; if (!this.prac) MX_STAT.sumWrong++; }
      else { why = '겨울에는 북서 계절풍이 세서 혼합층이 두꺼워요.'; if (!this.prac) MX_STAT.winWrong++; }
    }
    if (p === 5 || this.shot >= 2) {
      if (!this.prac) { this.score += this.best; if (p === 5 && this.shot === 1) this.five++; }
      msg((this.prac ? '' : '+' + this.best + '점 · ') + (p === 5 ? (this.shot === 1 ? '한 번에 맞혔어요!' : '맞혔어요!') : why), p === 5 ? 'ok' : this.best >= 3 ? '' : 'no');
      this.phase = 'next'; this.wait = 0;
    } else { msg(p + '점 · ' + why + ' 한 번 더 해 봐요(두 번째는 −1점).', p >= 3 ? '' : 'no'); this.phase = 'aim'; this.w = 0; }
    this.res = { p };
  },
  down(e) { if (this.done) return; const q = this.p(e), b = MX_BTN; if (this.phase === 'aim' && q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h) { this.hold = true; this.w = 0; } },
  move() {},
  up() { if (this.hold) this.release(); },
  dy(d) { return MX_G.y0 + d * MX_G.k; },
  gx(t) { return MX_G.x + t / 30 * MX_G.w; },
  line(ts, hm, col, dash, wd) { cx.strokeStyle = col; cx.lineWidth = wd || 4; cx.setLineDash(dash || []); cx.beginPath(); for (let d = 0; d <= 200; d += 2) { const x = this.gx(mxProf(ts, hm, d)), y = this.dy(d); if (d) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); cx.setLineDash([]); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    const c = this.cur; if (!c) { cx.restore(); return; }
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.r + '</b>번째 바다 / 6 · 점수 <b>' + this.score + '</b>', this.shot ? (this.shot + '번째 바람') : '');
    const showHm = this.hm == null ? null : (this.phase === 'blow' ? this.hm0 + (this.hm - this.hm0) * this.anim : this.hm);
    /* ---- 바다 단면 (왼쪽, 0~200 m) ---- */
    const L = { x: 12, y: 48, w: 460, h: 562 };
    cx.save(); MX_RR(L.x, L.y, L.w, L.h, 16); cx.clip();
    cx.fillStyle = c.k === 'win' ? '#5a6f86' : '#6fa7d6'; cx.fillRect(L.x, L.y, L.w, MX_G.y0 - L.y);
    for (let d = 0; d < 210; d += 4) { cx.fillStyle = showHm == null ? '#1b4f86' : mxCol(mxProf(c.ts, showHm, d + 2)); cx.fillRect(L.x, this.dy(d), L.w, 4 * MX_G.k + .6); }
    if (showHm != null) for (let i = 0; i < 5; i++) { const ex = L.x + L.w * (i + .5) / 5, ey = this.dy(showHm / 2), a = this.t * 2.2 + i; cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(ex, ey, 30, Math.max(4, showHm * MX_G.k * .36), 0, a, a + 4.2); cx.stroke(); }
    const ww = this.phase === 'blow' ? this.w : (this.hold ? this.w : 0);
    cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2.5; cx.beginPath(); for (let x = 0; x <= L.w; x += 8) { const y = MX_G.y0 + Math.sin(x * .05 + this.t * (1 + 6 * ww)) * (1.5 + 7 * ww); if (x) cx.lineTo(L.x + x, y); else cx.moveTo(L.x + x, y); } cx.stroke();
    if (ww > .02) for (let j = 0; j < 4; j++) { const u = (this.t * (.5 + ww) + j / 4) % 1, ax = L.x + 20 + u * 380; cx.globalAlpha = 1 - u; cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax, 58 + j * 3); cx.lineTo(ax + 40, 60 + j * 3); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(ax + 50, 60 + j * 3); cx.lineTo(ax + 38, 54 + j * 3); cx.lineTo(ax + 38, 66 + j * 3); cx.fill(); } cx.globalAlpha = 1;
    text('바다를 잘라 본 모습 · 예시값', L.x + 12, 600, 'rgba(255,255,255,.55)', 14, 'left');
    cx.restore();
    /* ---- 그래프 (가운데) ---- */
    const G = MX_G; cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 2; cx.strokeRect(G.x, G.y0, G.w, 200 * G.k);
    [0, 50, 100, 150, 200].forEach((d) => { text(d + ' m', G.x - 6, this.dy(d) + 6, 'rgba(255,255,255,.8)', 15, 'right'); cx.strokeStyle = 'rgba(255,255,255,.12)'; cx.beginPath(); cx.moveTo(G.x, this.dy(d)); cx.lineTo(G.x + G.w, this.dy(d)); cx.stroke(); });
    [0, 10, 20, 30].forEach((t) => text(t + '', this.gx(t), G.y0 - 8, 'rgba(255,255,255,.8)', 15, 'center'));
    text('수온 (°C)', G.x + G.w, G.y0 - 30, '#fff', 16, 'right'); text('깊이 ↓', G.x - 6, G.y0 - 30, '#fff', 16, 'right');
    if (c.k === 'g') { this.line(c.ts, c.hm, 'rgba(255,214,10,.85)', [10, 8], 3); text('목표', this.gx(c.ts) - 10, this.dy(12), '#ffd60a', 16, 'right'); }
    else if (this.phase === 'next') { const ex = c.k === 'sum' ? 22 : 130; this.line(c.ts, ex, 'rgba(255,214,10,.85)', [10, 8], 3); text((c.k === 'sum' ? '여름' : '겨울') + ' 동해(예시)', this.gx(c.ts) - 10, this.dy(c.k === 'sum' ? 40 : 150), '#ffd60a', 15, 'right'); }
    if (showHm != null) { this.line(c.ts, showHm, '#64d2ff', [], 4); if (this.phase !== 'blow') { cx.strokeStyle = 'rgba(100,210,255,.8)'; cx.setLineDash([4, 5]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(G.x, this.dy(this.hm)); cx.lineTo(G.x + G.w, this.dy(this.hm)); cx.stroke(); cx.setLineDash([]); text('내 혼합층 ' + Math.round(this.hm) + ' m', G.x + G.w - 6, this.dy(this.hm) + 20, '#64d2ff', 15, 'right'); } }
    /* ---- 오른쪽: 목표 카드 · 바람 세기 · 단추 ---- */
    cx.fillStyle = '#1c1c1f'; MX_RR(816, 52, 272, 200, 16); cx.fill();
    text('목표', 834, 86, '#c7c7cc', 19, 'left');
    if (c.k === 'g') { text('점선 그래프와', 834, 130, '#fff', 27, 'left'); text('같은 혼합층 만들기', 834, 168, '#fff', 27, 'left'); text('(꺾이는 깊이를 읽어요)', 834, 210, '#8e8e93', 17, 'left'); }
    else if (c.k === 'sum') { text('여름 동해', 834, 132, '#ff9f6b', 34, 'left'); text('햇빛 강함 · 바람은?', 834, 176, '#fff', 21, 'left'); text('그 계절의 바다처럼', 834, 214, '#8e8e93', 17, 'left'); }
    else { text('겨울 동해', 834, 132, '#9fd3ff', 34, 'left'); text('북서 계절풍이 부는 계절', 834, 176, '#fff', 20, 'left'); text('그 계절의 바다처럼', 834, 214, '#8e8e93', 17, 'left'); }
    text('바람 세기', 816, 284, '#fff', 17, 'left');
    cx.fillStyle = 'rgba(255,255,255,.1)'; MX_RR(900, 268, 188, 24, 8); cx.fill();
    cx.fillStyle = '#ffd60a'; MX_RR(900, 268, Math.max(4, 188 * (this.phase === 'aim' && !this.hold ? 0 : this.w)), 24, 8); cx.fill();
    const b = MX_BTN, on = this.hold;
    cx.fillStyle = this.phase === 'aim' ? (on ? '#0060df' : '#0A84FF') : '#2c2c2e'; MX_RR(b.x, b.y, b.w, b.h, 24); cx.fill();
    if (this.phase === 'aim') { text('꾹 눌러', b.x + b.w / 2, b.y + 92, '#fff', 30, 'center'); text('바람 세게', b.x + b.w / 2, b.y + 134, '#fff', 30, 'center'); text('떼면 바람이 불어요', b.x + b.w / 2, b.y + 184, 'rgba(255,255,255,.8)', 18, 'center'); }
    else if (this.phase === 'blow') text('섞이는 중…', b.x + b.w / 2, b.y + 128, '#ffd60a', 26, 'center');
    else if (this.res) { const p = this.res.p; text(p + '점', b.x + b.w / 2, b.y + 110, p === 5 ? '#7cf29a' : p >= 3 ? '#fff' : '#ff8a80', 48, 'center'); text(this.r >= this.N ? '끝!' : '다음 바다로…', b.x + b.w / 2, b.y + 170, '#c7c7cc', 20, 'center'); }
    cx.restore();
  }
};
/* 결과 카드: 바람을 너무 세게/약하게 했는지, 계절 바람을 헷갈렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mixaim = function () {
  if (MX_STAT.sumWrong || MX_STAT.winWrong) return { weak: '계절과 바람', hint: '겨울에는 북서 계절풍이 세게 불어 깊은 곳까지 섞여서 혼합층이 두꺼워요. 여름은 바람이 약해 혼합층이 얇아요.' };
  if (MX_STAT.over > MX_STAT.under) return { weak: '바람이 너무 셈', hint: '점선 그래프에서 수온이 꺾이기 시작하는 깊이를 먼저 읽어요. 얕은 혼합층이면 바람 단추를 짧게 눌러요.' };
  if (MX_STAT.under) return { weak: '바람이 너무 약함', hint: '혼합층이 두꺼운 바다는 그만큼 센 바람이 깊이까지 섞어 줘야 해요. 조금 더 길게 눌러 봐요.' };
  return { hint: '그래프의 꺾이는 깊이를 잘 읽었어요. 같은 바람이라도 햇빛이 약하면 표층 수온은 어떻게 될까요?' };
};
