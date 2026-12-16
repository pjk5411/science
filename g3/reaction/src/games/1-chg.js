/* ---------- 화학 반응 1차시 · 변화 감식반 ----------
   사건 카드를 물리 / 화학 / 둘 다 칸으로 끌어 놓고, 근거를 고른다.
   분류와 근거가 모두 맞아야 +1, 아니면 −1 · 60초 · 해설은 고른 뒤에만 */
const CHG_Q = [
  ['철사를 구부렸다', 0, '모양만 변하고 철 그대로라서', '힘을 주었기 때문에'],
  ['유리컵이 깨졌다', 0, '조각이 되어도 유리 그대로라서', '다시 붙일 수 없어서'],
  ['물이 끓으며 기포가 생긴다', 0, '기포는 상태만 변한 물(수증기)이라서', '기포가 생겼으므로 새 기체라서'],
  ['설탕이 물에 녹았다', 0, '섞였을 뿐 설탕은 설탕이라서', '설탕이 보이지 않아 없어졌으므로'],
  ['아이스크림이 녹았다', 0, '고체가 액체로 상태만 변해서', '흐물흐물해져 다른 물질이라서'],
  ['향수 냄새가 방에 퍼졌다', 0, '같은 입자가 퍼져 나가서', '냄새는 새로운 물질이라는 증거라서'],
  ['쇠못이 녹슬었다', 1, '철과 성질이 다른 물질이 생겨서', '겉모습이 조금이라도 변해서'],
  ['김치가 시큼하게 익었다', 1, '맛과 냄새가 다른 새로운 물질이 생겨서', '시간이 오래 지나서'],
  ['종이가 타서 재가 되었다', 1, '재는 종이와 성질이 다른 물질이라서', '크기가 작아져서'],
  ['발포 바이타민이 물속에서 기포를 낸다', 1, '반응해 새 기체가 생겨서', '물이 끓어서'],
  ['깎은 사과가 갈색이 되었다', 1, '산소와 반응해 새로운 물질이 생겨서', '물이 말라 상태가 변해서'],
  ['촛불이 켜진 채 양초가 흘러내린다', 2, '녹는 변화와 연소가 함께 있어서', '빛이 나므로 전부 새로운 물질이라서'],
  ['설탕을 가열하니 녹다가 갈색이 된다', 2, '상태 변화와 새로운 물질 생성이 모두 있어서', '가열하면 무엇이든 화학 변화라서'],
];
const RXG = { gate: true, id: 'chg', n: 1, title: '변화 감식반', link: '1차시 물질의 변화',
  how: '사건 카드를 아래 세 칸 중 하나로 끌어 놓고, 그렇게 판단한 근거를 골라요. 60초 동안 계속돼요.',
  note: '기록 기준: 분류와 근거를 모두 맞히면 +1, 하나라도 틀리면 −1이에요. 높을수록 위예요.',
  ph: '예) 새로운 물질이 생기면 화학 변화로 나눴어요. 다음에는 모양만 변하는지 성질이 변하는지 먼저 살펴볼래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = CHG_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { this.q = this.pool[this.k++ % this.pool.length]; this.pick = null; this.drag = null; this.cx0 = W / 2; this.cy0 = 190; CTL.innerHTML = ''; msg(this.fb, this.good ? 'ok' : 'no'); },
  bin(p) { if (p.y < 380) return -1; return p.x < W / 3 ? 0 : p.x < W * 2 / 3 ? 1 : 2; },
  down(e) { if (this.done || this.pick != null) return; const p = pt(e); if (Math.abs(p.x - this.cx0) < 280 && Math.abs(p.y - this.cy0) < 100) this.drag = { dx: this.cx0 - p.x, dy: this.cy0 - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.cx0 = p.x + this.drag.dx; this.cy0 = p.y + this.drag.dy; },
  up(e) { if (!this.drag) return; this.drag = null; const b = this.bin({ x: this.cx0, y: this.cy0 + 40 });
    if (b < 0) { this.cx0 = W / 2; this.cy0 = 190; return; }
    this.pick = b; this.cx0 = W / 6 + b * W / 3; this.cy0 = 300; this.ask(); },
  ask() { const o = [[this.q[2], 1], [this.q[3], 0]].sort(() => Math.random() - .5); msg('그렇게 판단한 근거는?');
    CTL.innerHTML = o.map((x, i) => '<button class="gb" data-r="why' + i + '" style="width:100%;text-align:left;background:#2c2c2e;border:2px solid #48484a">' + x[0] + '</button>').join('');
    o.forEach((x, i) => { CTL.querySelector('[data-r=why' + i + ']').onclick = () => this.judge(x[1]); }); },
  judge(why) { if (this.done) return; const names = ['물리 변화', '화학 변화', '둘 다'], good = why === 1 && this.pick === this.q[1];
    good ? this.ok++ : this.no++; this.good = good; this.fb = (good ? '정답! ' : '아쉬워요. ') + '「' + this.q[0] + '」 → ' + names[this.q[1]] + ' · ' + this.q[2]; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    ['물리 변화', '화학 변화', '둘 다'].forEach((n, i) => { const x = i * W / 3 + 16, on = this.pick === i || (this.drag && this.bin({ x: this.cx0, y: this.cy0 + 40 }) === i);
      cx.fillStyle = on ? '#1d3a5c' : '#1c1c1f'; cx.beginPath(); cx.roundRect(x, 390, W / 3 - 32, 120, 20); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
      text(n, x + (W / 3 - 32) / 2, 464, '#fff', 30, 'center'); });
    const small = this.pick != null, w = small ? 330 : 540, h = small ? 100 : 160;
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.roundRect(this.cx0 - w / 2, this.cy0 - h / 2, w, h, 22); cx.fill();
    const t = this.q[0], size = small ? 21 : 30, sp = t.indexOf(' ', Math.floor(t.length / 2) - 3);
    if (t.length > 13 && sp > 0) { text(t.slice(0, sp), this.cx0, this.cy0 - 6, '#1d1d1f', size, 'center'); text(t.slice(sp + 1), this.cx0, this.cy0 + size + 2, '#1d1d1f', size, 'center'); }
    else text(t, this.cx0, this.cy0 + size / 3, '#1d1d1f', size, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (W - 120) * this.left / 60, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
