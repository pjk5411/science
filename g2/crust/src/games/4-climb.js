/* ---------- 지권의 변화 4차시 · 지층 절벽 오르기 (확신 걸기) ----------
   왼쪽 줄무늬 절벽에서 깃발 위의 층(1·2·3층)을 눌러 「몇 층을 걸지」 먼저 정하고, 오른쪽 문제의 답을 누름.
   맞으면 건 만큼 올라가고(1·2·3층), 틀리면 건 것보다 하나 적게 미끄러짐(0·1·2층). 땅 아래로는 안 내려감. 기록 = 올라간 높이(층).
   문제: 알갱이 크기(역암·사암·이암) / 석회암 / 쌓이는 곳 / 만들어지는 과정 / 줄무늬와 흔적. 그림에는 이름을 적지 않음.
   60초, 맨 처음 두 문제는 연습(기록 없음). 3차시(손맛 조준)와 다른 방식.
   과학 약속: 흐르는 물에서 큰 알갱이가 가까이, 작은 알갱이가 멀리 쌓임. 석회암은 크기로 나누지 않음. 다져짐은 위에 쌓인 퇴적물의 무게. */
const CL_STAT = { size: 0, sizex: 0, lime: 0, limex: 0, place: 0, placex: 0, proc: 0, procx: 0, trace: 0, tracex: 0 };
const CL_SC = [
  { k: 'size', pic: 'cong', q: '이 암석의 이름은?', o: ['역암', '사암', '이암'], a: 0, why: '자갈이 섞여 있어요. 역암이에요.' },
  { k: 'size', pic: 'sandstone', q: '이 암석의 이름은?', o: ['역암', '사암', '이암'], a: 1, why: '주로 모래 알갱이로 되어 있어요. 사암이에요.' },
  { k: 'size', pic: 'redsand', q: '색이 붉은 이 암석의 이름은?', o: ['역암', '사암', '이암'], a: 1, why: '색이 달라도 주로 모래가 굳었으면 사암이에요.' },
  { k: 'size', pic: 'mudstone', q: '묽은 염산에 거품이 없는 이 암석은?', o: ['역암', '사암', '이암'], a: 2, why: '낱알이 안 보일 만큼 작은 진흙이 굳은 이암이에요.' },
  { k: 'lime', pic: 'acid', q: '묽은 염산을 떨어뜨렸어요. 이 암석은?', o: ['이암', '석회암', '사암'], a: 1, why: '거품(이산화 탄소)이 생기는 석회암이에요.' },
  { k: 'lime', pic: 'limestone', q: '석회암을 이루는 것은?', o: ['식은 마그마', '석회질 물질·조개껍데기', '큰 자갈'], a: 1, why: '바닷물 속 석회질 물질이나 조개껍데기 등이 쌓여 굳어요.' },
  { k: 'lime', pic: 'three', q: '알갱이 크기로 나누지 않는 암석은?', o: ['역암', '석회암', '이암'], a: 1, why: '석회암은 알갱이 크기가 아니라 이루는 물질로 구별해요.' },
  { k: 'place', pic: 'map0', q: '★ 자리에 주로 쌓이는 것은?', o: ['자갈', '모래', '진흙'], a: 0, why: '큰 알갱이는 빨리 가라앉아 강어귀 가까이에 쌓여요.' },
  { k: 'place', pic: 'map2', q: '★ 자리에 주로 쌓이는 것은?', o: ['자갈', '모래', '진흙'], a: 2, why: '작은 진흙은 오래 떠서 먼 바다까지 가요.' },
  { k: 'place', pic: 'map2', q: '★ 자리의 퇴적물이 굳으면?', o: ['역암', '사암', '이암'], a: 2, why: '먼 곳에는 진흙이 쌓이고, 굳으면 이암이 돼요.' },
  { k: 'place', pic: 'map1', q: '★ 자리의 퇴적물이 굳으면?', o: ['역암', '사암', '이암'], a: 1, why: '중간 거리에는 주로 모래가 쌓여 사암이 돼요.' },
  { k: 'proc', pic: 'loose', q: '헐겁게 쌓인 알갱이에 먼저 일어나는 일은?', o: ['열에 녹는다', '위의 무게에 다져진다', '식어서 결정이 된다'], a: 1, why: '위에 퇴적물이 쌓일수록 눌려 틈이 줄어요.' },
  { k: 'proc', pic: 'tight', q: '다져진 알갱이가 암석이 되려면?', o: ['광물 성분이 붙여야 한다', '마그마가 되어야 한다', '바람에 날려야 한다'], a: 0, why: '물에 녹아 있던 광물 성분이 틈에 쌓여 알갱이를 붙여요.' },
  { k: 'proc', pic: 'tight', q: '아랫부분의 틈이 줄어든 까닭은?', o: ['마그마의 열', '위에 쌓인 퇴적물의 무게', '알갱이가 녹아서'], a: 1, why: '위에 쌓인 퇴적물이 누르는 무게 때문이에요. 녹지 않아요.' },
  { k: 'trace', pic: 'stripes', q: '이런 가로줄무늬를 무엇이라 할까?', o: ['층리', '조흔색', '결정'], a: 0, why: '서로 다른 퇴적물이 번갈아 쌓여 생긴 층리예요.' },
  { k: 'trace', pic: 'stripes', q: '줄무늬가 생긴 까닭은?', o: ['천천히 식어서', '퇴적물이 번갈아 쌓여서', '바람에 긁혀서'], a: 1, why: '알갱이의 크기나 색이 다른 퇴적물이 번갈아 쌓였어요.' },
  { k: 'trace', pic: 'foot', q: '바위에 남은 발자국 같은 것을?', o: ['층리', '화석', '광물'], a: 1, why: '옛 생물의 몸체나 흔적이 남은 것이 화석이에요.' }
];
const CL_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const CL_LH = 56, CL_X = 16, CL_W = 330, CL_BASE = 452;
const CL_TYPES = [['sand', null], ['mud', null], ['gravel', null], ['sand', 'rgba(150,60,30,.3)'], ['lime', null], ['mud', 'rgba(120,80,40,.25)']];
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="climb"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="climb"] .ghud,.gm[data-game="climb"] .ghud *{font-size:30px!important}.gm[data-game="climb"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="climb"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="climb"] .gnote{font-size:24px}.gm[data-game="climb"] .gside .small{font-size:23px}' +
    '.gm[data-game="climb"] .gb{min-height:68px;font-size:26px}.gm[data-game="climb"].playing .ghow{display:none}' +
    '#sc-game[data-game="climb"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="climb"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const CLG = { gate: true, id: 'climb', n: 4, title: '지층 절벽 오르기', link: '4차시 퇴적암',
  how: '① 절벽에서 깃발 위의 층(1·2·3층)을 눌러 몇 층을 걸지 먼저 정해요. ② 답을 눌러요. 맞으면 건 만큼 올라가고, 틀리면 1층 걸기는 그대로, 2층은 1층, 3층은 2층 미끄러져요. 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 올라간 높이(층)예요. 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '층',
  ph: '예) 색만 보고 3층을 걸었다가 미끄러졌어요. 다음엔 알갱이 크기를 먼저 보고 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  btns() { return [0, 1, 2].map((i) => ({ x: 366 + i * 244, y: 488, w: 232, h: 118, i })); },
  cover() {
    this.h = 0; this.show = 0; this.bet = 0; this.res = null; this.cur = null; this.st = 0; this.prac = false; this.round = 0; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.92)'; CL_RR(360, 200, 720, 220, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('지층 절벽 오르기', 720, 300, 660, 64, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 720, 376, 660, 32, '#ffd60a', 800); cx.restore();
  },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  lines(s, mw, px, wt) { cx.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; if (cx.measureText(s).width <= mw) return [s]; const w = s.split(/(?<=[ ·])/); let a = '', out = []; w.forEach((t) => { if (cx.measureText(a + t).width > mw && a) { out.push(a.trim()); a = t; } else a += t; }); out.push(a.trim()); return out; },
  init() {
    this.prac = !CLG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(CL_STAT).forEach((k) => { CL_STAT[k] = 0; }); }
    this.h = 0; this.show = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bet = 0; this.res = null; this.bag = []; this.last = -1; this.st = 0; this.drag = false;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 깃발 위의 층을 먼저 눌러요.' : '확신이 클수록 높이 걸어요. 틀리면 미끄러져요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      this.show += (this.h - this.show) * Math.min(1, raw * 4);
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.show = this.h; this.draw(); finish(this.h, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CLG._pracDone) return; CLG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = CL_SC.map((s, i) => i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 7;
    this.cur = CL_SC[k]; this.last = k; this.res = null; this.bet = 0; this.st = 0; this.round++;
  },
  flagY() { return CL_BASE; },
  setBet(y) { const d = this.flagY() - y; this.bet = Math.max(1, Math.min(3, Math.ceil(d / CL_LH))); msg(this.bet + '층을 걸었어요. 이제 답을 눌러요.', ''); },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    if (p.x < CL_X + CL_W + 14 && p.y > this.flagY() - 3 * CL_LH - 30 && p.y < this.flagY() + 20) { this.drag = true; this.setBet(p.y); return; }
    for (const b of this.btns()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.answer(b.i); return; }
  },
  move(e) { if (this.drag && !this.res) this.setBet(this.p(e).y); },
  up() { this.drag = false; },
  answer(i) {
    if (!this.bet) { msg('먼저 절벽에서 몇 층을 걸지 눌러요.', 'no'); return; }
    const S = this.cur, good = i === S.a, c = this.bet, gain = good ? c : -Math.min(this.h, c - 1);
    this.res = { good, gain, pick: i }; this.h += gain;
    if (!this.prac) { if (good) this.hit++; CL_STAT[S.k]++; if (!good) CL_STAT[S.k + 'x']++; }
    msg((good ? '정답! ' : '아쉬워요. ') + (gain > 0 ? gain + '층 올라가요' : gain < 0 ? (-gain) + '층 미끄러져요' : '제자리예요'), good ? 'ok' : 'no'); this.pause = good ? 2.4 : 4;
  },
  cliff(still) {
    const R = window.CR4, sh = this.show, off = sh * CL_LH, H0 = 619;
    cx.save(); CL_RR(CL_X, 56, CL_W, 551, 16); cx.clip();
    const sky = cx.createLinearGradient(0, 56, 0, 607); sky.addColorStop(0, '#2b5f96'); sky.addColorStop(1, '#a9d2ea'); cx.fillStyle = sky; cx.fillRect(CL_X, 56, CL_W, 551);
    /* 층: 0층 = 바닷가 바닥. 화면에서는 깃발이 CL_BASE 에 오도록 절벽이 내려감 */
    const first = Math.max(0, Math.floor((off - (H0 - CL_BASE)) / CL_LH)), lastL = first + 14;
    for (let n = first; n < lastL; n++) {
      const y1 = CL_BASE + off - n * CL_LH, y0 = y1 - CL_LH; if (y0 > 610 || y1 < 50) continue;
      const T = CL_TYPES[n % CL_TYPES.length], inset = 14 * Math.abs(Math.sin(n * 2.3));
      if (R) R.band(cx, CL_X - 4 + inset * .2, CL_W - 34 - inset, y0, y1, T[0], n % 9 + 1, { ti: n + 1, bi: n, amp: 3, tint: T[1] });
      cx.fillStyle = 'rgba(0,0,0,.28)'; cx.fillRect(CL_X, y1 - 3, CL_W - 34 - inset, 4);
    }
    const sea = CL_BASE + off; if (sea < 607) { const g = cx.createLinearGradient(0, sea, 0, 607); g.addColorStop(0, '#2f83ad'); g.addColorStop(1, '#0c3354'); cx.fillStyle = g; cx.fillRect(CL_X, sea, CL_W, 607 - sea); cx.strokeStyle = 'rgba(235,250,255,.8)'; cx.lineWidth = 3; cx.beginPath(); for (let x = CL_X; x <= CL_X + CL_W; x += 8) { const yy = sea + 3 + Math.sin(x * .09 + this.st * 2.4) * 2.5; x === CL_X ? cx.moveTo(x, yy) : cx.lineTo(x, yy); } cx.stroke(); }
    /* 걸 수 있는 층 */
    const fy = this.flagY();
    if (still !== true && !this.res) for (let i = 1; i <= 3; i++) {
      const y0 = fy - i * CL_LH, on = this.bet >= i, top = this.bet === i;
      cx.fillStyle = on ? 'rgba(255,214,10,.34)' : 'rgba(255,255,255,.08)'; cx.fillRect(CL_X + 4, y0 + 3, CL_W - 8, CL_LH - 6);
      cx.strokeStyle = top ? '#ffd60a' : 'rgba(255,255,255,.75)'; cx.lineWidth = top ? 5 : 2.5; cx.setLineDash(top ? [] : [9, 7]); cx.strokeRect(CL_X + 4, y0 + 3, CL_W - 8, CL_LH - 6); cx.setLineDash([]);
      cx.fillStyle = top ? '#ffd60a' : 'rgba(8,12,18,.86)'; CL_RR(CL_X + 16, y0 + 10, 118, 38, 19); cx.fill(); this.fit(i + '층 걸기', CL_X + 75, y0 + 38, 106, 25, top ? '#1b1404' : '#fff', 900);
    }
    /* 깃발 (올라간 높이) */
    const fx = CL_X + CL_W - 92; cx.strokeStyle = '#eef2f6'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(fx, fy - 74); cx.stroke();
    const wv = Math.sin(this.st * 5) * 3; cx.fillStyle = '#ff453a'; cx.beginPath(); cx.moveTo(fx + 2, fy - 74); cx.quadraticCurveTo(fx + 28, fy - 70 + wv, fx + 56, fy - 58); cx.quadraticCurveTo(fx + 28, fy - 50 - wv, fx + 2, fy - 44); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(0,0,0,.4)'; cx.beginPath(); cx.ellipse(fx, fy + 2, 20, 5, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(8,12,18,.9)'; CL_RR(CL_X + 20, fy + 14, 160, 44, 12); cx.fill(); this.fit('지금 ' + this.h + '층', CL_X + 100, fy + 45, 148, 30, '#ffd60a', 900);
    cx.restore();
  },
  pic(S) {
    const R = window.CR4, x = 366, y = 134, w = 720, h = 340, mx = x + w / 2, my = y + h / 2; if (!R) return;
    cx.save(); CL_RR(x, y, w, h, 16); cx.fillStyle = '#14202f'; cx.fill(); cx.clip();
    const t = this.st;
    if (S.pic === 'three') { ['cong', 'limestone', 'mudstone'].forEach((ty, i) => R.rock(cx, x + 130 + i * 230, my, 98, ty, { seed: ty.length + 2 })); }
    else if (S.pic === 'cong' || S.pic === 'sandstone' || S.pic === 'redsand' || S.pic === 'mudstone' || S.pic === 'limestone' || S.pic === 'acid') {
      const ty = S.pic === 'acid' ? 'limestone' : S.pic, sd = ty.length + 2;
      R.rock(cx, x + 190, my, 138, ty, { seed: sd }); R.lens(cx, x + 530, my - 4, 140, ty, { seed: sd }); R.ring(cx, x + 530, my - 4, 140);
      this.fit('돋보기로 본 모습', x + 530, y + h - 12, 300, 22, '#c9d6e4', 700);
      if (S.pic === 'acid') { for (let k = 0; k < 24; k++) { const u = (t * .9 + k * .137) % 1, bx = x + 190 + ((k * 37) % 100 - 50) * 1.3, by = my - 46 + ((k * 53) % 40 - 20) - u * 50; cx.strokeStyle = 'rgba(245,252,255,' + (1 - u * .8) + ')'; cx.fillStyle = 'rgba(220,240,255,.35)'; cx.lineWidth = 2.4; cx.beginPath(); cx.arc(bx, by, 4 + (k % 5) * 2 * (1 - u * .5), 0, 6.2832); cx.fill(); cx.stroke(); } this.fit('묽은 염산 → 거품', x + 190, y + h - 12, 300, 24, '#7cf29a', 900); }
    }
    else if (S.pic.slice(0, 3) === 'map') {
      const n = +S.pic[3], star = [235, 455, 900][n];
      cx.save(); cx.translate(x, y - 58); cx.scale(w / 1120, w / 1120); R.profile(cx, t, 100);
      const sx = star, sy = R.floorY(sx) - 26 + Math.sin(t * 4) * 4; cx.fillStyle = '#ffd60a'; cx.strokeStyle = '#1b1404'; cx.lineWidth = 5; cx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr0 = i % 2 ? 15 : 34; cx.lineTo(sx + Math.cos(a) * rr0, sy + Math.sin(a) * rr0); } cx.closePath(); cx.stroke(); cx.fill(); cx.restore();
      cx.fillStyle = 'rgba(8,12,18,.86)'; CL_RR(x + 250, y + 12, 360, 40, 12); cx.fill(); this.fit('강물이 바다로 흘러드는 곳 (옆 모습)', x + 430, y + 40, 340, 22, '#fff', 800);
    }
    else if (S.pic === 'loose' || S.pic === 'tight') { R.grains(cx, mx, my, 150, 'sand', S.pic === 'loose' ? 0 : 1, 0, t); R.ring(cx, mx, my, 150); this.fit('알갱이를 크게 본 모습', x + 130, y + h - 16, 240, 23, '#c9d6e4', 700); }
    else if (S.pic === 'stripes') { const T = [['sand', null], ['mud', null], ['gravel', null], ['sand', 'rgba(150,60,30,.3)'], ['mud', null], ['sand', null]]; T.forEach((q, i) => R.band(cx, x + 80, w - 160, y + 26 + i * 48, y + 74 + i * 48, q[0], i + 2, { ti: i + 1, bi: i + 2, amp: 4, tint: q[1] })); }
    else if (S.pic === 'foot') {
      R.band(cx, x + 40, w - 80, y + 20, y + h - 20, 'mud', 3, { amp: 6, s: 1.2 });
      [[x + 190, y + 228, -.25], [x + 350, y + 128, .12], [x + 505, y + 232, -.08]].forEach((f) => {
        const shape = () => { cx.beginPath(); cx.moveTo(0, 54); cx.bezierCurveTo(-22, 52, -30, 34, -28, 18); cx.bezierCurveTo(-42, 6, -60, -14, -70, -46); cx.bezierCurveTo(-52, -40, -30, -22, -15, -6); cx.bezierCurveTo(-15, -32, -11, -58, 0, -82); cx.bezierCurveTo(11, -58, 15, -32, 15, -6); cx.bezierCurveTo(30, -22, 52, -40, 70, -46); cx.bezierCurveTo(60, -14, 42, 6, 28, 18); cx.bezierCurveTo(30, 34, 22, 52, 0, 54); cx.closePath(); };
        cx.save(); cx.translate(f[0], f[1]); cx.rotate(f[2]); cx.translate(4, 5); shape(); cx.fillStyle = 'rgba(255,238,214,.55)'; cx.fill(); cx.translate(-7, -9); shape(); cx.fillStyle = 'rgba(14,8,4,.75)'; cx.fill(); cx.translate(3, 4); shape(); cx.fillStyle = 'rgba(58,44,34,.92)'; cx.fill(); cx.restore();
      });
    }
    cx.restore();
  },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    if (still !== true) hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 높이 <b>' + this.h + '</b>층', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.cliff(still);
    const S = this.cur, res = this.res;
    cx.fillStyle = '#1c1c1f'; CL_RR(366, 56, 720, 68, 14); cx.fill();
    if (S) {
      this.fit(S.q, 726, 102, 690, 36, '#ffd60a', 900);
      this.pic(S);
      if (res) { cx.fillStyle = res.good ? '#123c24' : '#481c20'; CL_RR(380, 394, 692, 72, 14); cx.fill(); const L = this.lines(S.why, 660, 26, 800); L.forEach((s, i) => this.fit(s, 726, (L.length > 1 ? 424 : 440) + i * 31, 668, 26, '#fff', 800)); }
      this.btns().forEach((b) => {
        const right = res && b.i === S.a, wrong = res && res.pick === b.i && !res.good;
        cx.fillStyle = right ? '#1f7a44' : wrong ? '#8a2f35' : '#2c2c2e'; CL_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ffb4a8' : this.bet ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
        const L = this.lines(S.o[b.i], b.w - 24, 32, 900); L.forEach((s, i) => this.fit(s, b.x + b.w / 2, b.y + b.h / 2 + 11 + (i - (L.length - 1) / 2) * 38, b.w - 18, 32, '#fff', 900));
        if (right) this.fit('정답', b.x + b.w - 34, b.y + 24, 56, 20, '#7cf29a', 900);
        if (wrong) this.fit('내 답', b.x + b.w - 34, b.y + 24, 56, 20, '#ffd2cc', 900);
      });
    } else { cx.fillStyle = '#14202f'; CL_RR(366, 134, 720, 472, 16); cx.fill(); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.climb = function () {
  const S = CL_STAT, L = [['size', '알갱이 크기로 암석 나누기', '자갈이 섞이면 역암, 주로 모래면 사암, 주로 진흙이면 이암이에요.'], ['lime', '석회암 구별하기', '석회암은 크기가 아니라 석회질 물질로 구별해요. 묽은 염산에 거품이 나요.'], ['place', '알갱이가 쌓이는 곳', '큰 알갱이는 가까이, 작은 알갱이는 먼 곳에 쌓여요.'], ['proc', '퇴적암이 만들어지는 과정', '쌓임 → 다져짐 → 광물 성분이 붙임 순서예요. 녹지 않아요.'], ['trace', '층리와 화석', '번갈아 쌓이면 층리, 생물의 몸체나 흔적이 남으면 화석이에요.']];
  let w = null; L.forEach((r) => { if (S[r[0] + 'x'] && (!w || S[r[0] + 'x'] > S[w[0] + 'x'])) w = r; });
  return w ? { weak: w[1], hint: w[2] } : { hint: '틀린 문제 없이 잘 올라갔어요.' };
};
