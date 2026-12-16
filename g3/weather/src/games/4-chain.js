/* ---------- 날씨와 기후 변화 4차시 · 온난화 사슬 탐정 ----------
   사건 카드를 보고 원인 사슬 3칸(온실 기체 증가 → 평균 기온 상승 → 사건에 이어지는 변화)을 카드를 끌어 채운다.
   사슬을 다 채우면 +1, 함정 카드(태양이 가까워짐·오존층 구멍 등)를 칸에 놓으면 −1 · 60초 */
const CHN_EV = [
  ['해안 마을이 바닷물에 잠겨요', '빙하가 녹고 바닷물 부피가 늘어남', '바닷물이 증발해 줄어듦'],
  ['산호가 하얗게 변해요(백화)', '바닷물 온도가 높아짐', '바닷물이 차가워짐'],
  ['모기가 사는 곳이 넓어져요', '따뜻한 지역이 넓어짐', '겨울이 길고 추워짐'],
  ['가뭄과 큰 산불이 잦아져요', '증발이 늘어 땅이 메마름', '비가 고르게 자주 내림'],
  ['북극곰의 사냥터가 좁아져요', '극지방 바다 얼음이 녹음', '극지방에 눈이 많이 쌓임'],
  ['벚꽃이 피는 날이 빨라져요', '봄 기온이 일찍 올라감', '봄이 늦게 따뜻해짐'],
];
const CHN_TRAP = [
  ['태양이 지구에 가까워짐', '지구와 태양 사이 거리는 해마다 거의 같아요.'],
  ['오존층에 구멍이 생김', '오존층은 자외선을 막아요. 온난화의 주된 원인이 아니에요.'],
  ['태양에서 오는 에너지가 크게 늘어남', '태양에서 오는 에너지는 거의 그대로예요.'],
  ['지진이 자주 일어남', '지진은 땅속 힘 때문이에요. 기온과 관계없어요.'],
];
const CHN_A = '대기 중 온실 기체 증가', CHN_B = '지구 평균 기온 상승';
const CHN_SX = [24, 290, 556], CHN_SY = 250, CHN_SW = 236, CHN_SH = 110;
const CHN = { gate: true, id: 'chain', n: 4, title: '온난화 사슬 탐정', link: '4차시 지구 온난화와 환경 재난',
  how: '사건을 보고, 아래 카드를 끌어 원인 사슬 3칸을 순서대로 채워요. 함정 카드가 섞여 있어요. 60초 동안 계속돼요.',
  note: '기록 기준: 사슬을 다 채우면 +1, 함정 카드를 칸에 놓으면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 태양이 가까워짐 카드를 골랐어요. 다음엔 태양에서 오는 에너지는 그대로라는 걸 먼저 떠올릴래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = CHN_EV.slice().sort(() => Math.random() - .5); this.k = 0; this.wait = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '완성한 사슬 ' + this.ok + '개 · 함정 ' + this.no + '번'); return false; } this.draw(); }); },
  next() {
    if (this.k > 0 && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5);
    const e = this.pool[this.k++ % this.pool.length], tr = CHN_TRAP.slice().sort(() => Math.random() - .5).slice(0, 2);
    this.ev = e; this.slot = [null, null, null];
    const cards = [{ t: CHN_A, s: 0 }, { t: CHN_B, s: 1 }, { t: e[1], s: 2 }, { t: e[2], s: -1, why: '기온이 오르면 오히려 일어나기 어려운 일이에요.' }, { t: tr[0][0], s: -1, why: tr[0][1] }, { t: tr[1][0], s: -1, why: tr[1][1] }].sort(() => Math.random() - .5);
    cards.forEach((c, i) => { c.hx = 24 + (i % 3) * 360; c.hy = 430 + Math.floor(i / 3) * 86; c.x = c.hx; c.y = c.hy; c.used = false; });
    this.cards = cards; this.drag = null; msg(this.fb, this.good ? 'ok' : 'no');
  },
  hitSlot(x, y) { for (let i = 0; i < 3; i++) if (x > CHN_SX[i] - 20 && x < CHN_SX[i] + CHN_SW + 20 && y > CHN_SY - 30 && y < CHN_SY + CHN_SH + 30) return i; return -1; },
  down(e) { if (this.done || this.wait > 0) return; const p = pt(e); for (let i = this.cards.length - 1; i >= 0; i--) { const c = this.cards[i]; if (c.used) continue; if (p.x > c.x && p.x < c.x + 340 && p.y > c.y && p.y < c.y + 72) { this.drag = { c, dx: c.x - p.x, dy: c.y - p.y }; this.cards.splice(i, 1); this.cards.push(c); return; } } },
  move(e) { if (!this.drag) return; const p = pt(e); this.drag.c.x = p.x + this.drag.dx; this.drag.c.y = p.y + this.drag.dy; },
  up() { const d = this.drag; if (!d) return; this.drag = null; const c = d.c, s = this.hitSlot(c.x + 170, c.y + 36);
    const home = () => { c.x = c.hx; c.y = c.hy; };
    if (s < 0 || this.slot[s]) { home(); return; }
    if (c.s < 0) { this.no++; this.good = false; c.used = true; home(); msg('함정! 「' + c.t + '」 · ' + c.why, 'no'); return; }
    if (c.s !== s) { home(); msg('순서를 생각해요. 원인에서 결과 쪽으로 이어져요.', 'no'); return; }
    this.slot[s] = c; c.used = true; msg('');
    if (this.slot.every(Boolean)) { this.ok++; this.good = true; this.fb = '사슬 완성! ' + CHN_A + ' → ' + CHN_B + ' → ' + this.ev[1]; msg(this.fb, 'ok'); this.wait = .7; } },
  card(c, x, y, w, h, bg, fg) { cx.fillStyle = bg; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); cx.font = '600 24px system-ui'; const words = c.split(' '), L = []; let l = '';
    words.forEach((wd) => { const tt = l ? l + ' ' + wd : wd; if (cx.measureText(tt).width > w - 24 && l) { L.push(l); l = wd; } else l = tt; }); if (l) L.push(l);
    L.forEach((s, j) => text(s, x + w / 2, y + h / 2 + 9 - (L.length - 1) * 15 + j * 30, fg, 24, 'center')); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.ev) return;
    cx.fillStyle = '#4a1c1c'; cx.beginPath(); cx.roundRect(24, 52, 1052, 120, 20); cx.fill();
    text('사건', 50, 92, '#ff9a8a', 22, 'left'); text(this.ev[0], 550, 132, '#ffffff', 36, 'center');
    text('원인 사슬', 24, 232, '#c8d2dc', 22, 'left');
    for (let i = 0; i < 3; i++) { const x = CHN_SX[i], c = this.slot[i];
      if (c) this.card(c.t, x, CHN_SY, CHN_SW, CHN_SH, '#1f4d2e', '#ffffff');
      else { cx.setLineDash([10, 8]); cx.strokeStyle = this.drag && this.hitSlot(this.drag.c.x + 170, this.drag.c.y + 36) === i ? '#FFD60A' : 'rgba(255,255,255,.45)'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(x, CHN_SY, CHN_SW, CHN_SH, 14); cx.stroke(); cx.setLineDash([]); text((i + 1) + '', x + CHN_SW / 2, CHN_SY + 66, 'rgba(255,255,255,.4)', 40, 'center'); }
      arrow(x + CHN_SW + 4, CHN_SY + CHN_SH / 2, x + CHN_SW + 26, CHN_SY + CHN_SH / 2, '#FFD60A', 4); }
    cx.fillStyle = '#4a1c1c'; cx.beginPath(); cx.roundRect(830, CHN_SY, 246, CHN_SH, 14); cx.fill(); text('사건', 953, CHN_SY + 66, '#ff9a8a', 30, 'center');
    this.cards.forEach((c) => { if (c.used) { cx.strokeStyle = 'rgba(255,255,255,.12)'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(c.hx, c.hy, 340, 72, 14); cx.stroke(); return; } this.card(c.t, c.x, c.y, 340, 72, this.drag && this.drag.c === c ? '#0A84FF' : '#2c3a48', '#ffffff'); });
    cx.fillStyle = '#3a3a3c'; cx.fillRect(24, 604, 1052, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(24, 604, 1052 * this.left / 60, 10);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '사슬 <b>' + this.ok + '</b> · 함정 <b>' + this.no + '</b>');
  } };
