/* ---------- 화학 반응 10차시 · 열은 어느 쪽으로? ----------
   관찰 카드: 반응하는 물질(왼쪽)과 주변(오른쪽), 그리고 관찰한 것(따뜻해짐 · 차가워짐 · 계속 가열해야 함).
   ① 두 상자 사이를 끌어 열 화살표의 방향을 정하고 ② [발열] 또는 [흡열]을 누른다.
   둘 다 맞아야 1점. 열은 늘 온도가 높은 쪽 → 낮은 쪽. 60초 · 높을수록 위.
   예는 모두 화학 반응만 쓴다(물에 녹을 때는 쓰지 않음). 「냉기」라는 말은 쓰지 않는다. 열량은 쓰지 않는다. */
const FL_Q = [
  // [관찰, 반응하는 물질, 주변, 발열이면 true]
  ['손난로를 흔들었더니 손이 따뜻해졌어요', '철 가루 + 산소', '손', true],
  ['발열 도시락에 물을 부었더니 음식이 데워졌어요', '산화 칼슘 + 물', '음식', true],
  ['가스레인지의 메테인이 타면서 냄비 속 물이 데워졌어요', '메테인 + 산소', '냄비 속 물', true],
  ['숯이 타면서 위에 올린 고기가 익었어요', '숯(탄소) + 산소', '고기', true],
  ['아연에 묽은 염산을 넣었더니 시험관이 따뜻해졌어요', '아연 + 묽은 염산', '시험관을 쥔 손', true],
  ['양초가 타면서 둘레의 공기가 따뜻해졌어요', '양초 + 산소', '둘레의 공기', true],
  ['순간접착제가 면장갑에 묻었더니 손이 뜨거워졌어요', '순간접착제 + 면장갑', '손', true],
  ['마그네슘 리본이 타면서 둘레가 뜨거워졌어요', '마그네슘 + 산소', '둘레의 공기', true],
  ['수산화 바륨과 염화 암모늄을 섞었더니 플라스크 밑의 물이 얼었어요', '수산화 바륨 + 염화 암모늄', '플라스크 밑의 물', false],
  ['수산화 바륨과 염화 암모늄을 섞은 플라스크를 쥐었더니 손이 차가워졌어요', '수산화 바륨 + 염화 암모늄', '손', false],
  ['탄산수소 나트륨은 불꽃으로 계속 가열할 때만 분해돼요', '탄산수소 나트륨', '불꽃', false],
  ['석회석(탄산 칼슘)은 아주 높은 온도로 계속 가열해야 분해돼요', '탄산 칼슘', '불꽃', false]
];
const FLOWG = { gate: true, id: 'flow', n: 10, title: '열은 어느 쪽으로?', link: '10차시 화학 반응에서의 열에너지 출입',
  how: '관찰 카드를 읽어요. ① 두 상자 사이를 끌어 열 화살표를 그려요. 열이 나가는 쪽에서 들어가는 쪽으로 끌어요. ② [발열] 또는 [흡열]을 눌러요. 둘 다 맞아야 1점이에요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞힌 카드 수예요. 높을수록 위예요. 화살표를 다시 그리려면 다시 끌면 돼요.',
  better: 'high', fmt: (v) => v + '장', ph: '예) 차가워지는 반응은 손의 열이 반응하는 물질로 가는 거라서 화살표를 손에서 시작했어요.',
  ui() { return '<button class="gb" data-r="flx" style="min-width:150px">발열</button><button class="gb" data-r="fln" style="min-width:150px">흡열</button>'; },
  bind() { CTL.querySelector('[data-r=flx]').onclick = () => this.judge(true); CTL.querySelector('[data-r=fln]').onclick = () => this.judge(false); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hold = 0; this.pool = FL_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t = (this.t || 0) + dt;
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok, '맞힘 ' + this.ok + '장 · 틀림 ' + this.no + '장'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.dir = 0; this.res = null; this.hold = 0; this.dr = null; msg(''); },
  judge(exo) { if (this.done || !this.q || this.res) return;
    if (!this.dir) { msg('먼저 두 상자 사이를 끌어 열 화살표를 그려요', ''); return; }
    const a = this.q[3], dirOk = this.dir === (a ? 1 : -1), kOk = exo === a, good = dirOk && kOk;
    good ? this.ok++ : this.no++; this.res = { good, exo }; this.hold = good ? 1.2 : 2.6;
    msg(good ? '맞았어요! ' + (a ? '발열: 반응하는 물질 → 주변' : '흡열: 주변 → 반응하는 물질')
      : (dirOk ? '화살표는 맞았어요. ' : '화살표 방향이 달라요. ') + (a ? '발열 반응이라 열은 반응하는 물질에서 주변으로 가요.' : '흡열 반응이라 열은 주변에서 반응하는 물질로 가요.'), good ? 'ok' : 'no'); },
  geo() { const k = W / 1100; return { k, A: [W * .06, H * .42, W * .36, H * .34], B: [W * .58, H * .42, W * .36, H * .34] }; },
  inBox(p, r) { return p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; },
  down(e) { if (this.res || !this.q) return; const p = pt(e), g = this.geo(); if (this.inBox(p, g.A)) this.dr = { from: 1, x: p.x, y: p.y }; else if (this.inBox(p, g.B)) this.dr = { from: -1, x: p.x, y: p.y }; },
  move(e) { if (!this.dr) return; const p = pt(e); this.dr.x = p.x; this.dr.y = p.y; },
  up() { if (!this.dr) return; const g = this.geo(), p = { x: this.dr.x, y: this.dr.y };
    if (this.dr.from === 1 && this.inBox(p, g.B)) this.dir = 1; else if (this.dr.from === -1 && this.inBox(p, g.A)) this.dir = -1; this.dr = null; },
  wrap(s, x, y, maxW, size, col) { cx.font = '600 ' + size + 'px system-ui'; const ws = s.split(' '); let line = '', yy = y; const out = [];
    ws.forEach((w) => { const tt = line ? line + ' ' + w : w; if (cx.measureText(tt).width > maxW && line) { out.push(line); line = w; } else line = tt; }); out.push(line);
    out.forEach((l, i) => text(l, x, yy + i * size * 1.3, col, size, 'center')); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const g = this.geo(), k = g.k, A = g.A, B = g.B, HC = '#ff9f43';
    // 관찰 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .04, H * .11, W * .92, H * .24, 14); cx.fill();
    text('관찰', W * .07, H * .11 + 36 * k, '#a1a1a8', Math.round(24 * k), 'left');
    this.wrap(this.q[0], W / 2, H * .11 + 84 * k, W * .84, Math.round(34 * k), '#fff');
    // 두 상자
    [[A, '반응하는 물질', this.q[1], '#2c3a4a'], [B, '주변', this.q[2], '#2c3a2f']].forEach(([r, h, s, col]) => {
      cx.fillStyle = col; cx.beginPath(); cx.roundRect(r[0], r[1], r[2], r[3], 16); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 2; cx.stroke();
      text(h, r[0] + r[2] / 2, r[1] + 38 * k, '#a8b4c0', Math.round(25 * k), 'center');
      this.wrap(s, r[0] + r[2] / 2, r[1] + r[3] / 2 + 14 * k, r[2] - 30 * k, Math.round(31 * k), '#fff'); });
    // 열 화살표 (그린 것 / 끄는 중)
    const ay = A[1] + A[3] / 2, ax1 = A[0] + A[2] + 10 * k, ax2 = B[0] - 10 * k;
    const drawArr = (x1, x2, col) => { arrow(x1, ay, x2, ay, col, 7); cx.fillStyle = 'rgba(12,24,36,.92)'; cx.beginPath(); cx.roundRect((x1 + x2) / 2 - 26 * k, ay - 58 * k, 52 * k, 38 * k, 8); cx.fill(); text('열', (x1 + x2) / 2, ay - 30 * k, col, Math.round(27 * k), 'center'); };
    if (this.dr) { cx.globalAlpha = .7; arrow(this.dr.from === 1 ? ax1 : ax2, ay, this.dr.x, this.dr.y, HC, 6); cx.globalAlpha = 1; }
    else if (this.dir) drawArr(this.dir === 1 ? ax1 : ax2, this.dir === 1 ? ax2 : ax1, HC);
    else { cx.setLineDash([8, 8]); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax1, ay); cx.lineTo(ax2, ay); cx.stroke(); cx.setLineDash([]); text('끌어서', W / 2, ay + 38 * k, '#a1a1a8', Math.round(20 * k), 'center'); text('화살표 그리기', W / 2, ay + 64 * k, '#a1a1a8', Math.round(20 * k), 'center'); }
    if (this.res) { const a = this.q[3]; text(this.res.good ? '정답' : '정답: ' + (a ? '발열' : '흡열') + ' · ' + (a ? '물질 → 주변' : '주변 → 물질'), W / 2, H * .87, this.res.good ? '#30d158' : '#ff6b6b', Math.round(32 * k), 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
