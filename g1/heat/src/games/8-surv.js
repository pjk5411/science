
/* ---------- 열 8차시 열 단원 서바이벌 ----------
   문제마다 10초 · 틀리거나 시간이 지나면 하트 −1 · 하트 3개 · 기록 = 맞힌 개수 (높을수록 위) */
const SURV_Q = [
  ['온도는 물체를 이루는 입자의 무엇을 나타낼까?', ['운동이 활발한 정도', '입자의 크기', '입자의 개수'], 0],
  ['찬물 속 입자는?', ['느리게 계속 움직인다', '멈춰 있다', '크기가 작아진다'], 0],
  ['온도가 다른 두 물체가 닿으면 열은 어디로?', ['높은 쪽 → 낮은 쪽', '낮은 쪽 → 높은 쪽', '움직이지 않는다'], 0],
  ['두 물체의 온도가 같아진 상태는?', ['열평형', '열팽창', '단열'], 0],
  ['열평형일 때 두 물체 사이에서는?', ['주고받는 열의 양이 같다', '열이 전혀 오가지 않는다', '열이 한쪽으로만 간다'], 0],
  ['국에 담근 숟가락 손잡이가 뜨거워지는 방식은?', ['전도', '대류', '복사'], 0],
  ['냄비 물 전체가 데워지는 주된 방식은?', ['대류', '전도', '복사'], 0],
  ['태양의 열이 지구로 오는 방식은?', ['복사', '대류', '전도'], 0],
  ['열이 가장 빠르게 전도되는 것은?', ['구리', '유리', '나무'], 0],
  ['방 전체를 데우려면 난방기는?', ['아래쪽에', '위쪽에', '어디든 같다'], 0],
  ['보온병의 진공층이 막는 것은?', ['전도와 대류', '복사만', '아무것도 못 막는다'], 0],
  ['보온병의 은색 면이 막는 것은?', ['복사', '전도', '대류'], 0],
  ['오리털 패딩이 따뜻한 까닭은?', ['갇힌 공기가 열을 잘 전도하지 않아서', '깃털이 열을 만들어서', '차가운 기운을 막아서'], 0],
  ['같은 열을 받았을 때 온도가 더 많이 오르는 것은? (질량 같음)', ['식용유', '물', '똑같다'], 0],
  ['비열이 큰 물질은?', ['온도가 잘 변하지 않는다', '온도가 잘 변한다', '잘 팽창한다'], 0],
  ['한낮 해수욕장에서 더 뜨거운 것은?', ['모래', '바닷물', '똑같다'], 0],
  ['낮에 바다에서 육지로 부는 바람은?', ['해풍', '육풍', '계절풍'], 0],
  ['프라이팬을 금속으로 만드는 까닭은?', ['비열이 작아 빨리 뜨거워져서', '비열이 커서', '열팽창이 작아서'], 0],
  ['가열하면 입자 사이의 거리는?', ['멀어진다', '가까워진다', '그대로다'], 0],
  ['열팽창할 때 입자 하나의 크기는?', ['그대로다', '커진다', '작아진다'], 0],
  ['바이메탈은 가열하면 어느 쪽으로 휠까?', ['열팽창이 작은 금속 쪽', '열팽창이 큰 금속 쪽', '휘지 않는다'], 0],
  ['철로 사이에 틈을 두는 까닭은?', ['여름에 늘어나 휘지 않게', '물이 빠지게', '소리를 줄이려고'], 0],
  ['안 열리는 금속 뚜껑 유리병은?', ['뚜껑을 뜨거운 물에 담근다', '찬물에 담근다', '얼린다'], 0],
  ['온수 매트에 물을 쓰는 까닭과 관계있는 것은?', ['비열', '열팽창', '복사'], 0]];
const H8 = { gate: true, id: 'surv', n: 8, title: '열 단원 서바이벌', link: '8차시 단원 정리',
  how: '문제가 나오면 10초 안에 답을 눌러요. 틀리거나 시간이 지나면 하트가 하나 줄어요. 하트 세 개가 다 없어질 때까지, 또는 모든 문제를 풀 때까지 계속돼요.',
  note: '기록 기준: 맞힌 개수예요. 높을수록 위예요.',
  ph: '예) 열이 이동하는 방식을 헷갈려서 틀렸어요. 다음에는 전도·대류·복사의 차이를 먼저 떠올리고 누를래요.',
  better: 'high', fmt: (v) => v + '문제',
  ui() { return ''; }, bind() {},
  init() { this.ok = 0; this.life = 3; this.deck = SURV_Q.slice().sort(() => Math.random() - .5); this.lock = false; this.next();
    loop((dt) => { if (this.done) return false; if (!this.lock) { this.left -= dt; if (this.left <= 0) this.answer(-1); } this.draw(); }); },
  next() { const q = this.deck.pop(); if (!q) { this.end(); return; } const idx = q[1].map((_, i) => i).sort(() => Math.random() - .5);
    this.q = { t: q[0], o: idx.map((i) => q[1][i]), a: idx.indexOf(q[2]) }; this.left = 10; this.pick = -1; this.lock = false; },
  end() { this.done = true; this.draw(); finish(this.ok, '맞힌 개수 ' + this.ok + ' / 남은 하트 ' + this.life); },
  down(e) { if (this.lock || this.done) return; const p = pt(e); this.q.o.forEach((_, i) => { const y = 260 + i * 90; if (p.y > y && p.y < y + 72 && p.x > 80 && p.x < W - 80) this.answer(i); }); },
  answer(i) { this.lock = true; this.pick = i; const ok = i === this.q.a; if (ok) this.ok++; else this.life--;
    msg(ok ? '정답!' : (i < 0 ? '시간 초과! ' : '아쉬워요! ') + '답: ' + this.q.o[this.q.a], ok ? 'ok' : 'no');
    setTimeout(() => { msg(''); if (this.life <= 0) { this.end(); return; } this.next(); }, ok ? 700 : 1500); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    text(this.q.t, W / 2, 200, '#f5f5f7', 30, 'center');
    this.q.o.forEach((o, i) => { const y = 260 + i * 90, sel = this.lock && (i === this.q.a ? '#30D158' : i === this.pick ? '#FF453A' : null);
      cx.fillStyle = sel || '#2c2c2e'; cx.beginPath(); cx.roundRect(80, y, W - 160, 72, 16); cx.fill(); text(o, W / 2, y + 46, '#fff', 26, 'center'); });
    cx.fillStyle = '#3a3a3c'; cx.fillRect(80, 120, W - 160, 12); cx.fillStyle = this.left < 3 ? '#FF453A' : '#0A84FF'; cx.fillRect(80, 120, (W - 160) * Math.max(0, this.left) / 10, 12);
    hud('<b>' + '♥'.repeat(Math.max(0, this.life)) + '<span style="opacity:.3">' + '♥'.repeat(3 - Math.max(0, this.life)) + '</span></b>', '맞힘 <b>' + this.ok + '</b>');
  } };
