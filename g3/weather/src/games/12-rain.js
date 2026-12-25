/* ---------- 날씨와 기후 변화 12차시 · 비 오는 마을 찍기 (확신 걸기) ----------
   위에서 본 지도에 전선 하나와 마을 8곳이 나옴. 지금 비가 오는 마을을 모두 눌러 고르고 [확인]을 누름.
   진행 방향은 화살표 없이 기호(삼각형 · 반원)가 가리키는 쪽으로 읽어야 함. 방향 · 위치는 판마다 바뀜.
   한랭 전선: 전선 뒤쪽 좁은 곳(가까운 마을)에 강한 비 · 온난 전선: 전선 앞쪽 넓은 곳에 약한 비.
   모두 맞히면 +2점, 하나라도 틀리면 −1점(0점 아래로는 안 내려감). 확인하면 그 판의 단면 그림이 지도 아래에 나와 왜 그런지 보여 줌.
   60초. 맨 처음 한 판은 연습(기록 없음).
   확신 카드(맞으면 크게 얻고 틀리면 더 잃음)는 공통 틀(games-head.js) 반영 대기라, 지금은 걸지 않고 기본 점수만 셈.
   지도와 단면은 간단히 그렸고, 단면의 높이는 크게 과장함. 비 구역의 폭은 비교용 모형. */
const RN_TX = [100, 228, 356, 484, 612, 740, 868, 996];   /* 마을 x 자리 (지도와 단면이 같은 가로 눈금) */
const RN_MY0 = 58, RN_MY1 = 330, RN_TY = 236;              /* 지도 위아래 · 마을 줄 높이 */
const RN_SY0 = 346, RN_GY = 596;                           /* 단면 판 위 · 땅 */
const RN_CW = 170, RN_WW = 420;                            /* 비 구역 폭: 한랭(뒤쪽) · 온난(앞쪽) */
const RN_STAT = { c: 0, cx: 0, w: 0, wx: 0 };               /* 판 수 · 틀린 수 (결과 카드 약한 유형) */
const RN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const RNS = { gate: true, id: 'rain', n: 12, title: '비 오는 마을 찍기', link: '12차시 전선',
  how: '지도에 전선 하나와 마을 8곳이 있어요. 기호의 삼각형이나 반원이 가리키는 쪽이 전선이 움직이는 쪽이에요. 지금 비가 오는 마을을 모두 눌러 고르고 [확인]을 눌러요. 모두 맞히면 2점, 틀리면 1점이 깎이고 그 판의 단면이 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 지도와 단면은 간단히 그렸고, 단면의 높이는 크게 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기호가 가리키는 쪽을 먼저 보고, 한랭 전선이면 뒤쪽 가까운 마을만 골랐다. 온난 전선은 앞쪽으로 넓게 골라야 해서 다음엔 더 멀리까지 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  btn() { return { x: 896, y: 520, w: 176, h: 68 }; },
  init() {
    this.prac = !RNS._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { RN_STAT.c = RN_STAT.cx = RN_STAT.w = RN_STAT.wx = 0; }
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.lastK = null;
    this.newRound(); msg(this.prac ? '연습이에요(기록 없음). 비가 오는 마을을 모두 눌러 고르고 [확인]을 눌러요.' : '기호가 가리키는 쪽이 전선이 움직이는 쪽이에요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000), dt = Math.min(.05, raw); last = now; this.t += dt;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newRound(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '모두 맞힌 판 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '판'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RNS._pracDone) return; RNS._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  ans(x) { const d = (x - this.xf) * this.dir; return this.k === 'C' ? (d <= 0 && d >= -RN_CW) : (d >= 0 && d <= RN_WW); },
  newRound() {
    /* 종류는 섞되 같은 판이 세 번 이어지지 않게 · 마을이 비 구역 경계에 너무 가깝지 않게 */
    let k = Math.random() < .5 ? 'C' : 'W'; if (this.lastK && this.lastK[0] === k && this.lastK[1] === k) k = k === 'C' ? 'W' : 'C';
    this.lastK = [k, (this.lastK || [])[0]];
    let xf, dir, ok = false, n = 0;
    while (!ok && n++ < 200) {
      dir = Math.random() < .5 ? 1 : -1; xf = 170 + Math.random() * 760;
      const edge = k === 'C' ? [xf, xf - dir * RN_CW] : [xf, xf + dir * RN_WW];
      const clear = RN_TX.every((x) => Math.abs(x - xf) > 46 && Math.abs(x - edge[1]) > 30);
      this.k = k; this.dir = dir; this.xf = xf;
      const m = RN_TX.filter((x) => this.ans(x)).length;
      ok = clear && m >= 1 && m <= 5 && RN_TX.some((x) => !this.ans(x));
    }
    this.sel = RN_TX.map(() => false); this.res = null; this.pause = 0; this.round++;
  },
  check() {
    if (this.res || this.pause > 0) return;
    if (!this.sel.some(Boolean)) { msg('비가 오는 마을을 한 곳 이상 눌러 고르고 [확인]을 눌러요.', 'no'); return; }
    const right = RN_TX.map((x) => this.ans(x)), good = right.every((a, i) => a === this.sel[i]);
    const name = this.k === 'C' ? '한랭 전선' : '온난 전선', why = this.k === 'C' ? '뒤쪽 좁은 곳에 강한 비' : '앞쪽 넓은 곳에 약한 비';
    this.res = { good: good, right: right };
    if (!this.prac) { if (this.k === 'C') { RN_STAT.c++; if (!good) RN_STAT.cx++; } else { RN_STAT.w++; if (!good) RN_STAT.wx++; } }
    if (good) { if (!this.prac) { this.score += 2; this.hit++; } msg('정답! ' + name + ' · ' + why + (this.prac ? '' : ' +2점'), 'ok'); this.pause = 1.9; }
    else {
      const miss = right.some((a, i) => a && !this.sel[i]), extra = right.some((a, i) => !a && this.sel[i]);
      let h = name + '이에요. ' + why + '가 와요.';
      if (extra && !miss) h += this.k === 'C' ? ' 너무 넓게 골랐어요.' : ' 전선 뒤쪽은 비가 그쳤어요.';
      else if (miss && !extra) h += this.k === 'C' ? ' 가까운 뒤쪽 마을을 더 봐요.' : ' 앞쪽으로 더 멀리까지 와요.';
      if (!this.prac) this.score = Math.max(0, this.score - 1);
      msg((this.prac ? '아쉬워요. ' : '아쉬워요, −1점. ') + h + ' 아래 단면을 봐요.', 'no'); this.pause = 3.4;
    }
  },
  down(e) {
    if (this.done) return; const p = this.p(e);
    if (this.res || this.pause > 0) return;
    const b = this.btn(); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.check(); return; }
    if (p.y > RN_MY0 && p.y < RN_MY1 + 6) { let bi = -1, bd = 64; RN_TX.forEach((x, i) => { const d = Math.abs(p.x - x); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0) this.sel[bi] = !this.sel[bi]; }
  },
  move() {}, up() {},
  front(x, y0, y1) { /* 위에서 본 지도의 전선 기호: 기호가 붙은 쪽 = 움직이는 쪽 */
    const C = this.k === 'C', col = C ? '#3d9bff' : '#ff5a4f', d = this.dir;
    cx.strokeStyle = col; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath();
    for (let y = y0; y <= y1; y += 6) { const xx = x + Math.sin(y * .03) * 6; if (y === y0) cx.moveTo(xx, y); else cx.lineTo(xx, y); } cx.stroke();
    cx.fillStyle = col;
    for (let y = y0 + 24; y < y1 - 10; y += 46) { const xx = x + Math.sin(y * .03) * 6;
      cx.beginPath();
      if (C) { cx.moveTo(xx, y - 13); cx.lineTo(xx + d * 22, y); cx.lineTo(xx, y + 13); }
      else cx.arc(xx, y, 13, d > 0 ? -Math.PI / 2 : Math.PI / 2, d > 0 ? Math.PI / 2 : Math.PI * 1.5);
      cx.closePath(); cx.fill(); }
  },
  house(x, y, i) {
    const s = this.sel[i], r = this.res;
    if (r && r.right[i]) { /* 정답 비 */
      const strong = this.k === 'C'; cx.fillStyle = 'rgba(200,210,222,.95)'; cx.beginPath(); cx.arc(x - 18, y - 70, 18, 0, 6.283); cx.arc(x + 4, y - 78, 22, 0, 6.283); cx.arc(x + 24, y - 68, 16, 0, 6.283); cx.fill();
      cx.strokeStyle = '#7fc4ff'; cx.lineWidth = strong ? 3 : 2; for (let j = 0; j < (strong ? 7 : 4); j++) { const rx = x - 26 + j * (strong ? 8.5 : 15), ry = y - 52 + ((this.t * 160 + j * 23) % 36); cx.beginPath(); cx.moveTo(rx, ry); cx.lineTo(rx - 3, ry + 10); cx.stroke(); } }
    cx.fillStyle = '#f3e6cf'; cx.fillRect(x - 22, y - 18, 44, 30); cx.fillStyle = '#c95a48'; cx.beginPath(); cx.moveTo(x - 28, y - 16); cx.lineTo(x, y - 40); cx.lineTo(x + 28, y - 16); cx.closePath(); cx.fill();
    cx.fillStyle = '#6b4a2f'; cx.fillRect(x - 6, y - 4, 12, 16);
    /* 번호 원 · 고른 마을은 노란 테와 「비!」 (색만으로 구분하지 않음) */
    cx.fillStyle = s ? '#ffd60a' : '#2c2c2e'; cx.beginPath(); cx.arc(x, y + 38, 20, 0, 6.283); cx.fill(); cx.strokeStyle = s ? '#fff' : '#636366'; cx.lineWidth = 3; cx.stroke();
    text(String(i + 1), x, y + 46, s ? '#000' : '#fff', 22, 'center');
    if (s) { cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; RN_RR(x - 52, y - 100, 104, 172, 16); cx.stroke(); text('비!', x + 34, y - 82, '#ffd60a', 18, 'center'); }
    if (r) { const a = r.right[i];
      if (s && !a) { cx.strokeStyle = '#ff6b6b'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(x - 20, y - 20); cx.lineTo(x + 20, y + 20); cx.moveTo(x + 20, y - 20); cx.lineTo(x - 20, y + 20); cx.stroke(); }
      if (!s && a) { cx.setLineDash([8, 6]); cx.strokeStyle = '#ffb347'; cx.lineWidth = 4; RN_RR(x - 52, y - 100, 104, 172, 16); cx.stroke(); cx.setLineDash([]); text('놓침', x, y - 106, '#ffb347', 17, 'center'); } }
  },
  hsec(x) { /* 단면에서 땅 위 찬 공기 두께 (높이 크게 과장) */
    const d = (x - this.xf) * this.dir;
    if (this.k === 'C') { const b = -d; return b <= 0 ? 0 : 150 * (1 - Math.exp(-b * 2.6 / 150)); }
    return d <= 0 ? 0 : 175 * (1 - Math.exp(-d * .42 / 175));
  },
  section() {
    const C = this.k === 'C', y0 = RN_SY0, gy = RN_GY;
    cx.save(); RN_RR(16, y0, 1068, gy - y0 + 14, 14); cx.clip();
    const sg = cx.createLinearGradient(0, y0, 0, gy); sg.addColorStop(0, '#3a2b2b'); sg.addColorStop(1, '#5b4440'); cx.fillStyle = sg; cx.fillRect(16, y0, 1068, gy - y0);
    /* 찬 공기 */
    cx.beginPath(); cx.moveTo(16, gy); for (let x = 16; x <= 1084; x += 4) cx.lineTo(x, gy - this.hsec(x)); cx.lineTo(1084, gy); cx.closePath(); cx.fillStyle = 'rgba(60,125,225,.9)'; cx.fill();
    cx.setLineDash([9, 7]); cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.beginPath(); let st = false; for (let x = 16; x <= 1084; x += 4) { const h = this.hsec(x); if (h > .5) { if (!st) { cx.moveTo(x, gy - h); st = true; } else cx.lineTo(x, gy - h); } } cx.stroke(); cx.setLineDash([]);
    /* 구름과 비 */
    const rx0 = C ? Math.min(this.xf, this.xf - this.dir * RN_CW) : Math.min(this.xf, this.xf + this.dir * RN_WW), rx1 = C ? Math.max(this.xf, this.xf - this.dir * RN_CW) : Math.max(this.xf, this.xf + this.dir * RN_WW);
    if (C) { const cxm = this.xf - this.dir * 70; cx.fillStyle = 'rgba(214,220,230,.95)'; [[0, -170, 46], [-36, -140, 40], [34, -138, 40], [-10, -110, 44], [22, -92, 34], [-30, -96, 30], [0, -200, 30], [44, -184, 28]].forEach((b) => { cx.beginPath(); cx.arc(cxm + b[0], gy + b[1] - 40, b[2], 0, 6.283); cx.fill(); }); }
    else { cx.fillStyle = 'rgba(214,220,230,.9)'; for (let x = rx0; x <= rx1; x += 26) { const h = this.hsec(x); cx.beginPath(); cx.arc(x, gy - h - 30, 22, 0, 6.283); cx.fill(); } }
    cx.strokeStyle = 'rgba(160,210,255,.9)'; cx.lineWidth = C ? 3 : 2;
    for (let x = rx0 + 6; x < rx1; x += C ? 12 : 22) { const top = C ? gy - 150 : gy - this.hsec(x) - 14; for (let y = top + ((this.t * 220 + x * 3) % 34); y < gy - 4; y += 34) { cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 3, y + (C ? 14 : 9)); cx.stroke(); } }
    /* 따뜻한 공기 오르는 화살표 */
    const ax = C ? this.xf + this.dir * 30 : this.xf + this.dir * 120, ah = this.hsec(ax); arrow(ax + this.dir * 40, gy - ah - 26, ax - this.dir * (C ? -6 : 20), gy - ah - (C ? 120 : 70), '#ffb37a', 4);
    cx.restore();
    cx.fillStyle = '#5f8a46'; cx.fillRect(16, gy, 1068, 14);
    RN_TX.forEach((x) => { cx.fillStyle = '#f3e6cf'; cx.fillRect(x - 7, gy - 10, 14, 10); });
    const cold = this.k === 'C' ? this.xf - this.dir * 330 : this.xf + this.dir * 330, warm = this.xf + (this.k === 'C' ? 1 : -1) * this.dir * 300;
    text('찬 공기', Math.max(80, Math.min(1020, cold)), gy - 16, '#e6f2ff', 20, 'center');
    text('따뜻한 공기', Math.max(90, Math.min(1010, warm)), y0 + 84, '#ffd0a8', 20, 'center');
    text((C ? '한랭 전선' : '온난 전선') + ' 단면 · ' + (C ? '뒤쪽 좁은 곳에 강한 비' : '앞쪽 넓은 곳에 약한 비'), 30, y0 + 28, '#fff', 19, 'left');
    text('옆에서 본 단면 · 높이 크게 과장', 1072, y0 + 28, 'rgba(255,255,255,.75)', 15, 'right');
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '판 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    /* 위에서 본 지도 */
    cx.fillStyle = '#4f7a45'; RN_RR(16, RN_MY0, 1068, RN_MY1 - RN_MY0, 14); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 9; i++) { cx.beginPath(); cx.ellipse(60 + i * 128, 110 + (i % 3) * 60, 50, 18, 0, 0, 6.283); cx.fill(); }
    text('위에서 본 지도', 30, RN_MY0 + 28, 'rgba(255,255,255,.85)', 17, 'left');
    this.front(this.xf, RN_MY0 + 8, RN_MY1 - 8);
    RN_TX.forEach((x, i) => this.house(x, RN_TY, i));
    if (this.res) { const nm = this.k === 'C' ? '한랭 전선' : '온난 전선', lx = Math.max(110, Math.min(990, this.xf + this.dir * 70)); RN_RR(lx - 76, RN_MY0 + 12, 152, 38, 10); cx.fillStyle = 'rgba(10,14,22,.9)'; cx.fill(); text(nm, lx, RN_MY0 + 38, this.k === 'C' ? '#9fd0ff' : '#ffb3a8', 20, 'center'); }
    /* 아래: 확인 전에는 안내와 [확인], 확인 뒤에는 단면 */
    if (this.res) this.section();
    else {
      cx.fillStyle = '#1c1c1f'; RN_RR(16, RN_SY0, 1068, RN_GY - RN_SY0 + 14, 14); cx.fill();
      text('지금 비가 오는 마을을 모두 눌러 고른 뒤 [확인]을 눌러요.', 40, RN_SY0 + 56, '#fff', 26, 'left');
      text('기호의 삼각형이나 반원이 가리키는 쪽이 전선이 움직이는 쪽이에요.', 40, RN_SY0 + 104, '#c7c7cc', 21, 'left');
      text('한 번 더 누르면 고르기를 풀어요.', 40, RN_SY0 + 142, '#8e8e93', 19, 'left');
      const nsel = this.sel.filter(Boolean).length; text('고른 마을 ' + nsel + '곳', 40, RN_SY0 + 214, '#ffd60a', 24, 'left');
      const b = this.btn(); cx.fillStyle = nsel ? '#0A84FF' : '#3a3a3c'; RN_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); text('확인', b.x + b.w / 2, b.y + 45, '#fff', 30, 'center');
    }
    cx.restore();
  }
};
/* 결과 카드: 어느 전선에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rain = function () {
  const rc = RN_STAT.c ? RN_STAT.cx / RN_STAT.c : 0, rw = RN_STAT.w ? RN_STAT.wx / RN_STAT.w : 0;
  if (!RN_STAT.cx && !RN_STAT.wx) return { hint: '기호를 먼저 보고 움직이는 쪽을 정한 뒤, 앞쪽인지 뒤쪽인지 확인해요.' };
  return rc >= rw ? { weak: '한랭 전선 · 뒤쪽 좁은 곳', hint: '한랭 전선은 전선면이 가팔라서, 전선이 지나간 뒤쪽 가까운 마을에만 강한 비가 와요.' }
    : { weak: '온난 전선 · 앞쪽 넓은 곳', hint: '온난 전선은 전선면이 완만해서, 전선이 오기 전 앞쪽 넓은 곳에 약한 비가 오래 와요.' };
};
