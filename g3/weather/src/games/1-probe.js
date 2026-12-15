/* ---------- 날씨와 기후 변화 1차시 · 탐사선 배치 ----------
   단서 카드를 읽고 탐사선을 알맞은 권역으로 끌어 놓는다. 맞으면 +1, 틀리면 −1 · 60초
   해설은 놓은 뒤에만 보인다. 권역 그림은 높이 비율 아님 */
const PRB_Q = [
  ['높이 올라갈수록 기온이 낮아지고, 비와 눈이 내려요', 0, '대류권은 위로 갈수록 기온이 낮아지고 기상 현상이 나타나요.'],
  ['대기 전체 공기의 대부분이 모여 있어요', 0, '공기의 약 80 %가 대류권에 있어요.'],
  ['대류가 활발하고 수증기가 있어요', 0, '대류권은 대류가 활발하고 수증기가 있어 구름이 생겨요.'],
  ['높이 올라갈수록 기온이 높아지고, 오존층이 있어요', 1, '성층권의 오존층이 자외선을 흡수해 위로 갈수록 기온이 높아져요.'],
  ['오존이 자외선을 흡수해 공기를 데워요', 1, '오존층은 성층권에 있어요.'],
  ['이곳의 오존이 줄면 땅에 닿는 자외선이 늘어나요', 1, '성층권의 오존층이 자외선을 막아 생물을 보호해요.'],
  ['유성이 빛을 내요', 2, '유성은 주로 중간권에서 빛나요.'],
  ['높이 올라갈수록 기온이 낮아지지만 구름이 생기지 않아요', 2, '중간권은 대류는 있어도 수증기가 거의 없어 기상 현상이 없어요.'],
  ['대기권에서 가장 낮은 기온이 나타나요', 2, '중간권 꼭대기 부근의 기온이 가장 낮아요.'],
  ['오로라가 빛나요', 3, '오로라는 열권에서 나타나요.'],
  ['높이 올라갈수록 기온이 높아지고, 공기가 매우 희박해요', 3, '열권은 태양 에너지를 직접 흡수해 기온이 높아지고 공기는 아주 희박해요.'],
  ['낮과 밤의 기온 차가 매우 커요', 3, '열권은 공기가 희박해 낮과 밤의 기온 차가 커요.'],
];
const PRB_N = ['대류권', '성층권', '중간권', '열권'];
const PRB_C = ['#1c3a5c', '#3a2456', '#4a3218', '#4a1c1c'];
const PRB = { gate: true, id: 'probe', n: 1, title: '탐사선 배치', link: '1차시 대기권',
  how: '단서 카드를 읽고, 탐사선을 끌어 알맞은 층에 놓아요. 60초 동안 계속돼요. 층 그림은 높이 비율이 아니에요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 기온이 높아지는 층이 두 개라서 헷갈렸어요. 다음엔 오존층인지 공기가 희박한지를 먼저 볼래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = PRB_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.k > 0 && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.px = 800; this.py = 470; this.drag = null; msg(this.fb, this.good ? 'ok' : 'no'); },
  band(y) { const T = [[436, 600], [300, 436], [178, 300], [40, 178]]; for (let i = 0; i < 4; i++) if (y >= T[i][0] && y < T[i][1]) return i; return -1; },
  down(e) { if (this.done) return; const p = pt(e); if (Math.hypot(p.x - this.px, p.y - this.py) < 70) this.drag = { dx: this.px - p.x, dy: this.py - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.px = p.x + this.drag.dx; this.py = p.y + this.drag.dy; },
  up() { if (!this.drag) return; this.drag = null; const b = this.px < 480 ? this.band(this.py) : -1;
    if (b < 0) { this.px = 800; this.py = 470; return; }
    const good = b === this.q[1]; good ? this.ok++ : this.no++; this.good = good;
    this.fb = (good ? '정답! ' : '아쉬워요. 정답은 ' + PRB_N[this.q[1]] + ' · ') + this.q[2]; this.next(); },
  probe(x, y) {
    cx.fillStyle = '#d7dee6'; cx.beginPath(); cx.ellipse(x, y, 30, 22, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#0a84ff'; cx.fillRect(x - 68, y - 9, 34, 18); cx.fillRect(x + 34, y - 9, 34, 18);
    cx.strokeStyle = '#d7dee6'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y - 22); cx.lineTo(x, y - 40); cx.stroke();
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x, y - 42, 5, 0, 6.2832); cx.fill();
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const T = [[436, 600], [300, 436], [178, 300], [40, 178]], hb = this.drag && this.px < 480 ? this.band(this.py) : -1;
    for (let i = 0; i < 4; i++) { cx.fillStyle = hb === i ? '#5c4a00' : PRB_C[i]; cx.fillRect(30, T[i][0], 440, T[i][1] - T[i][0]); if (hb === i) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 4; cx.strokeRect(32, T[i][0] + 2, 436, T[i][1] - T[i][0] - 4); }
      text(PRB_N[i], 52, T[i][0] + 44, '#fff', 32, 'left'); }
    cx.setLineDash([8, 6]); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2;
    [[436, '약 11 km'], [300, '약 50 km'], [178, '약 80 km']].forEach(([y, s]) => { cx.beginPath(); cx.moveTo(30, y); cx.lineTo(470, y); cx.stroke(); text(s, 462, y - 8, '#d6d6db', 20, 'right'); });
    cx.setLineDash([]); cx.fillStyle = '#3f6a28'; cx.fillRect(30, 600, 440, 12);
    text('높이 비율 아님', 470, 32, '#a1a1a8', 18, 'right');
    // 단서 카드
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.roundRect(510, 70, 570, 230, 22); cx.fill();
    text('단서', 540, 112, '#6e6e73', 24, 'left');
    const words = this.q[0].split(' '), lines = []; let l = '';
    cx.font = '600 32px system-ui'; words.forEach((w) => { const tt = l ? l + ' ' + w : w; if (cx.measureText(tt).width > 500 && l) { lines.push(l); l = w; } else l = tt; }); if (l) lines.push(l);
    lines.forEach((s, j) => text(s, 795, 168 + j * 44, '#1d1d1f', 32, 'center'));
    if (!this.drag) { text('탐사선을 끌어 층에 놓아요', 800, 560, '#FFD60A', 24, 'center'); }
    this.probe(this.px, this.py);
    cx.fillStyle = '#3a3a3c'; cx.fillRect(510, 596, 570, 14); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(510, 596, 570 * this.left / 60, 14);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
