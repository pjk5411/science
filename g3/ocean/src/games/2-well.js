/* ---------- 수권과 해수의 순환 2차시 · 마을 우물 지키기 (손맛 조준) ----------
   6년 동안 마을 우물을 맡음. 해마다 그해의 비(장마처럼 많음·보통·가뭄)와 마을에 필요한 물(막대 위 노란 선)이 나옴.
   오른쪽 큰 펌프 단추를 꾹 누르는 동안 퍼 올릴 양이 올라가고, 손을 떼면 1년이 흐름 → 지하수면이 오르내림.
   지하수 물 셈은 실험(oc2-core.js OC2.wellModel)과 같음: 지하수 변화 = 스며든 빗물 − 퍼 올린 물 − 강으로 빠져나간 물.
   점수(한 해): 물 공급 0~3점(댄 물 ÷ 필요한 물 × 3, 반올림) + 해가 끝날 때 지하수면이 안전선 위면 +2, 우물이 마르면 −2.
   비가 적은 해에 필요한 물을 다 퍼 올리면 지하수면이 안전선 아래로 내려가므로, 채워지는 양을 생각해 조절해야 점수가 커짐.
   맨 처음 두 해는 연습(기록 없음). 양은 단위 없는 모형, 1년은 2초 빨리 감기. 결과(지하수면 변화·점수)는 손을 뗀 뒤에만 보임. */
const WL_RAIN = { wet: { n: '비가 많은 해', r: 3.0 }, mid: { n: '보통인 해', r: 1.6 }, dry: { n: '가뭄', r: .45 } };
const WL_SURF = { soil: { n: '흙·풀', f: .6 }, block: { n: '스며드는 보도블록', f: .42 } };
const WL_M = { H0: 8.2, RIV: 7.4, K: 1.0, S: .32, BOT: 4.7, CONE: .35, SAFE: 6.4, TOP: 9.6, PMAX: 2.0 };
const WL_STAT = { dryOver: 0, wetUnder: 0, years: 0 };
const WL_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WL_BTN = { x: 836, y: 300, w: 250, h: 250 };
function wlYear(h, rain, surf, P) {
  /* 한 해를 작은 걸음으로 나눠 셈 · 반환: 끝 높이, 마른 적, 평균 흐름 */
  let inf = 0, out = 0, riv = 0, dry = false; const n = 40, dt = 1 / n;
  for (let i = 0; i < n; i++) {
    const fi = WL_RAIN[rain].r * WL_SURF[surf].f, d = h - WL_M.CONE * P < WL_M.BOT, o = d ? 0 : P, rv = Math.max(0, WL_M.K * (h - WL_M.RIV));
    if (d) dry = true; h = Math.max(2.2, Math.min(WL_M.TOP, h + (fi - o - rv) / WL_M.S * dt)); inf += fi * dt; out += o * dt; riv += rv * dt;
  }
  return { h, dry, inf, out, riv };
}
const WLG = { gate: true, id: 'well', n: 2, title: '마을 우물 지키기', link: '2차시 수자원과 지하수',
  how: '해마다 그해의 비와 마을에 필요한 물(막대의 노란 선)이 나와요. 오른쪽 큰 펌프 단추를 꾹 누르고 있으면 퍼 올릴 양이 올라가요. 알맞을 때 손을 떼면 1년이 흘러요. 필요한 물을 댈수록 점수를 얻고, 해가 끝날 때 지하수면이 안전선 위에 있으면 +2점, 우물이 마르면 −2점이에요. 맨 처음 두 해는 연습이에요.',
  note: '기록 기준: 6년 동안 모은 점수예요(최고 30점). 높을수록 위예요. 지하수는 빗물이 스며든 만큼 채워져요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 가뭄인 해에도 필요한 물을 다 퍼 올렸더니 지하수면이 안전선 아래로 내려갔어요. 다음엔 가뭄에는 조금 덜 퍼 올리고, 비가 많은 해에 넉넉히 퍼 올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !WLG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { WL_STAT.dryOver = 0; WL_STAT.wetUnder = 0; WL_STAT.years = 0; }
    this.N = this.prac ? 2 : 6; this.yr = 0; this.score = 0; this.h = WL_M.H0; this.amt = 0; this.hold = false; this.phase = 'aim'; this.res = null; this.anim = 0; this.t = 0; this.log = [];
    this.surf = 'soil';
    const seq = this.prac ? ['mid', 'dry'] : ['wet', 'mid', 'mid', 'dry', 'dry', 'wet'].sort(() => Math.random() - .5);
    if (!this.prac && seq[0] === 'dry') { const j = seq.indexOf('mid'); [seq[0], seq[j]] = [seq[j], seq[0]]; }
    this.seq = seq; this.newYear();
    msg(this.prac ? '연습이에요(기록 없음). 펌프 단추를 꾹 눌렀다 떼요.' : '비가 적은 해에는 어떻게 할까요?', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.phase === 'aim' && this.hold) this.amt = Math.min(WL_M.PMAX, this.amt + dt * .85);
      if (this.phase === 'run') { this.anim += dt / 2; if (this.anim >= 1) { this.anim = 1; this.phase = 'show'; this.showT = 0; this.scoreYear(); } }
      else if (this.phase === 'show') { this.showT += dt; if (this.showT > 2.6) { if (this.yr >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '6년 · 우물이 마른 해 ' + this.log.filter((l) => l.dry).length + '번 · 안전선을 지킨 해 ' + this.log.filter((l) => l.safe).length + '번'); return false; } this.newYear(); } }
      this.draw(); });
  },
  endPrac() { if (WLG._pracDone) return; WLG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newYear() {
    this.yr++; this.rain = this.seq[this.yr - 1]; this.need = Math.round((.9 + Math.random() * .4) * 10) / 10; this.amt = 0; this.phase = 'aim'; this.res = null; this.anim = 0; this.h0 = this.h;
  },
  release() {
    if (this.phase !== 'aim') return; this.hold = false;
    const r = wlYear(this.h, this.rain, this.surf, this.amt); this.res = r; this.phase = 'run'; this.anim = 0;
  },
  scoreYear() {
    const r = this.res, sup = Math.round(3 * Math.min(1, r.out / this.need)), safe = r.h >= WL_M.SAFE, tb = r.dry ? -2 : safe ? 2 : 0, gain = sup + tb;
    this.h = r.h; this.res.sup = sup; this.res.tb = tb; this.res.gain = gain;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); WL_STAT.years++; if (this.rain === 'dry' && (r.dry || !safe)) WL_STAT.dryOver++; if (this.rain === 'wet' && sup < 3) WL_STAT.wetUnder++; }
    this.log.push({ dry: r.dry, safe: safe && !r.dry });
    msg((this.prac ? '' : (gain >= 0 ? '+' : '') + gain + '점 · ') + '물 공급 ' + sup + '점' + (r.dry ? ' · 우물이 말랐어요 −2' : safe ? ' · 안전선 지킴 +2' : ' · 지하수면이 안전선 아래 0'), gain >= 4 ? 'ok' : gain <= 1 ? 'no' : '');
  },
  down(e) { if (this.done) return; const p = this.p(e); const b = WL_BTN; if (this.phase === 'aim' && p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) this.hold = true; },
  move() {},
  up() { if (this.hold) this.release(); },
  ty(h) { return 250 + (10 - h) * 30; },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.yr + '</b>년째 / 6년 · 점수 <b>' + this.score + '</b>', '땅: ' + WL_SURF[this.surf].n);
    /* ---- 단면 (왼쪽) ---- */
    const L = { x: 12, y: 48, w: 690, h: 560 };
    cx.save(); WL_RR(L.x, L.y, L.w, L.h, 16); cx.clip();
    const wet = this.rain === 'wet', dry = this.rain === 'dry', run = this.phase !== 'aim';
    const sk = cx.createLinearGradient(0, 48, 0, 250); sk.addColorStop(0, dry ? '#4f86b8' : '#3a4d63'); sk.addColorStop(1, dry ? '#c4dcef' : '#8aa3b8'); cx.fillStyle = sk; cx.fillRect(L.x, 48, L.w, 202);
    if (dry) { cx.fillStyle = '#ffd34d'; cx.beginPath(); cx.arc(620, 100, 28, 0, 6.283); cx.fill(); }
    const nc = wet ? 5 : dry ? 1 : 3; cx.fillStyle = dry ? 'rgba(255,255,255,.6)' : 'rgba(205,214,226,.95)';
    for (let i = 0; i < nc; i++) { const x = 80 + i * 130, y = 90 + (i % 2) * 12; cx.beginPath(); cx.ellipse(x, y, 58, 18, 0, 0, 6.283); cx.ellipse(x - 30, y + 6, 30, 13, 0, 0, 6.283); cx.ellipse(x + 32, y + 6, 34, 13, 0, 0, 6.283); cx.fill(); }
    if (run && !dry || wet) { cx.strokeStyle = 'rgba(190,225,255,.7)'; cx.lineWidth = 2; const n = wet ? 40 : 22; for (let i = 0; i < n; i++) { const x = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1) * 660 + 20, y = 110 + ((this.t * 300 + (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1) * 130) % 130); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 4, y + 13); cx.stroke(); } }
    /* 땅 */
    const h = run && this.res ? this.h0 + (this.res.h - this.h0) * this.anim : this.h, ty = this.ty(h);
    cx.fillStyle = '#c69a62'; cx.fillRect(L.x, 250, L.w, 340);
    for (let g = 0; g < 220; g++) { const gx = 14 + ((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1)) * 686, gy = 262 + ((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1)) * 320; cx.fillStyle = 'rgba(225,190,140,.7)'; cx.beginPath(); cx.arc(gx, gy, 3 + g % 3, 0, 6.283); cx.fill(); }
    cx.fillStyle = 'rgba(50,120,215,.5)'; cx.fillRect(L.x, ty, L.w, 590 - ty);
    cx.fillStyle = '#5b5550'; cx.fillRect(L.x, 590, L.w, 20);
    cx.fillStyle = this.surf === 'soil' ? '#6fae55' : '#9aa1a8'; cx.fillRect(L.x, 246, L.w, 10);
    /* 안전선 · 우물 바닥 */
    const sy = this.ty(WL_M.SAFE), by = this.ty(WL_M.BOT);
    cx.strokeStyle = '#30d158'; cx.lineWidth = 3; cx.setLineDash([10, 8]); cx.beginPath(); cx.moveTo(L.x, sy); cx.lineTo(560, sy); cx.stroke(); cx.setLineDash([]);
    text('안전선', 24, sy - 8, '#7cf29a', 18, 'left');
    cx.strokeStyle = 'rgba(140,210,255,.95)'; cx.lineWidth = 3; cx.setLineDash([12, 8]); cx.beginPath(); cx.moveTo(L.x, ty); cx.lineTo(L.x + L.w, ty); cx.stroke(); cx.setLineDash([]);
    text('지하수면', 600, ty - 8, '#9fe0ff', 18, 'left');
    /* 우물 */
    const WXg = 320; cx.fillStyle = 'rgba(180,190,200,.95)'; cx.fillRect(WXg - 8, 190, 16, by - 190 + 6); cx.fillStyle = '#4b5563'; cx.fillRect(WXg - 20, by + 2, 40, 8); text('우물 바닥', WXg + 28, by + 10, 'rgba(255,255,255,.8)', 15, 'left');
    if (run && this.res && !this.res.dry && this.amt > 0) { cx.fillStyle = 'rgba(70,160,255,.85)'; cx.fillRect(WXg - 5, Math.max(200, ty), 10, by - Math.max(200, ty)); }
    cx.fillStyle = '#6b7280'; WL_RR(WXg - 32, 170, 64, 30, 8); cx.fill();
    [470, 580].forEach((x) => { cx.fillStyle = '#e9dcc6'; cx.fillRect(x - 30, 206, 60, 42); cx.fillStyle = '#c0533f'; cx.beginPath(); cx.moveTo(x - 38, 208); cx.lineTo(x, 178); cx.lineTo(x + 38, 208); cx.closePath(); cx.fill(); });
    if (run && this.res && this.res.dry && this.anim > .5) { cx.fillStyle = 'rgba(12,14,20,.85)'; WL_RR(WXg - 150, by + 22, 300, 40, 10); cx.fill(); text('올해 우물이 마른 때가 있었어요', WXg, by + 50, '#ff8a80', 20, 'center'); }
    text('잘라 본 모습 · 양은 모형', 690, 600, 'rgba(255,255,255,.5)', 14, 'right');
    cx.restore();
    /* ---- 오른쪽: 올해 카드 · 펌프 막대 · 단추 ---- */
    cx.fillStyle = '#1c1c1f'; WL_RR(716, 52, 372, 230, 16); cx.fill();
    text(this.yr + '년째 비', 734, 88, '#c7c7cc', 20, 'left');
    text(WL_RAIN[this.rain].n, 734, 130, dry ? '#ffb340' : wet ? '#64d2ff' : '#fff', 34, 'left');
    text('마을에 필요한 물', 734, 176, '#c7c7cc', 20, 'left');
    for (let i = 0; i < 10; i++) { cx.fillStyle = i < Math.round(this.need * 5) ? '#ffd60a' : 'rgba(255,255,255,.12)'; WL_RR(734 + i * 33, 190, 28, 28, 6); cx.fill(); }
    text('(노란 칸 = 필요한 물)', 734, 248, '#8e8e93', 16, 'left');
    /* 막대 */
    const GX = 730, GY = 300, GH = 250, GW = 84;
    cx.fillStyle = 'rgba(255,255,255,.08)'; WL_RR(GX, GY, GW, GH, 12); cx.fill();
    const fh = GH * this.amt / WL_M.PMAX; cx.fillStyle = '#0A84FF'; WL_RR(GX, GY + GH - fh, GW, Math.max(0, fh), 12); cx.fill();
    const ny = GY + GH - GH * this.need / WL_M.PMAX; cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(GX - 6, ny); cx.lineTo(GX + GW + 6, ny); cx.stroke();
    text('필요', GX + GW / 2, ny - 8, '#ffd60a', 16, 'center');
    text('퍼 올릴 양', GX + GW / 2, GY + GH + 26, '#fff', 18, 'center');
    /* 단추 */
    const b = WL_BTN, on = this.hold;
    cx.fillStyle = this.phase === 'aim' ? (on ? '#0060df' : '#0A84FF') : '#2c2c2e'; WL_RR(b.x, b.y, b.w, b.h, 24); cx.fill();
    if (this.phase === 'aim') { text('꾹 눌러', b.x + b.w / 2, b.y + 96, '#fff', 30, 'center'); text('퍼 올리기', b.x + b.w / 2, b.y + 138, '#fff', 30, 'center'); text('떼면 1년이 흘러요', b.x + b.w / 2, b.y + 190, 'rgba(255,255,255,.8)', 18, 'center'); }
    else if (this.phase === 'run') text('1년 흐르는 중…', b.x + b.w / 2, b.y + 132, '#ffd60a', 24, 'center');
    else if (this.res) { const r = this.res; text((r.gain >= 0 ? '+' : '') + r.gain + '점', b.x + b.w / 2, b.y + 70, r.gain >= 4 ? '#7cf29a' : r.gain <= 1 ? '#ff8a80' : '#fff', 40, 'center');
      const items = [['스며든 빗물', r.inf, '#7cc4ff'], ['퍼 올린 물', r.out, '#ffd60a'], ['강으로 나감', r.riv, '#2fd0c0']];
      items.forEach((it, i) => { const y = b.y + 112 + i * 44; text(it[0], b.x + 14, y + 16, '#fff', 16, 'left'); cx.fillStyle = 'rgba(255,255,255,.12)'; WL_RR(b.x + 112, y + 2, 124, 18, 6); cx.fill(); cx.fillStyle = it[2]; WL_RR(b.x + 112, y + 2, Math.max(2, 124 * Math.min(1, it[1] / 2.2)), 18, 6); cx.fill(); }); }
    cx.restore();
  }
};
/* 결과 카드: 가뭄인 해에 너무 많이 퍼 올렸는지, 비가 많은 해에 덜 퍼 올렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.well = function () {
  if (WL_STAT.dryOver) return { weak: '가뭄인 해', hint: '가뭄인 해에는 스며드는 빗물이 아주 적어요. 필요한 물을 다 퍼 올리면 지하수면이 안전선 아래로 내려가요. 조금 덜 퍼 올려 보세요.' };
  if (WL_STAT.wetUnder) return { weak: '비가 많은 해', hint: '비가 많은 해에는 빗물이 많이 스며들어요. 필요한 물을 넉넉히 퍼 올려도 지하수면이 지켜져요.' };
  return { hint: '채워지는 양을 생각하며 잘 조절했어요. 땅이 아스팔트라면 어떻게 달라질까요?' };
};
