
/* ---------- 열 5차시 보온 컵 설계 ----------
   코코아 0.3 kg(85 ℃), 방 20 ℃. 10분 뒤 온도 T = 20 + 65·exp(−G·600/C), C = 0.3 × 4186
   G(W/K) = 벽(전도·대류) + 뚜껑 + 벽 사이 복사(이중벽일 때, 은색 코팅이면 거의 0). 예산 15,000원.
   가장 비싼 진공 벽 + 뚜껑(14,500원)은 코팅을 살 돈이 없어 복사가 새어 79.3 ℃.
   공기층 벽 + 뚜껑 + 은색 코팅 + 슬리브(12,300원)가 79.8 ℃로 더 높다: 막는 방식을 골고루 막아야 이긴다. */
const CUP_OPT = [
  { k: 'wall', name: '벽', o: [['종이컵', 200, .9], ['도자기 머그', 3000, .6], ['이중벽 · 공기층', 7000, .10], ['이중벽 · 진공', 12000, .015]] },
  { k: 'lid', name: '뚜껑', o: [['없음', 0, 1.1], ['뚜껑 닫기', 2500, .08]] },
  { k: 'coat', name: '벽 안쪽', o: [['그대로', 0, 0], ['은색 코팅', 2000, 0]] },
  { k: 'slv', name: '바깥', o: [['그대로', 0, 0], ['골판지 슬리브', 800, 0]] }];
const WON = (n) => n.toLocaleString('ko-KR') + '원', BUDGET = 15000;
const H5 = { gate: true, id: 'cup', n: 5, title: '보온 컵 설계', link: '5차시 단열',
  how: '85 ℃ 코코아를 담을 컵을 설계해요. 줄마다 하나씩 골라요. 예산은 15,000원이에요. 가장 비싼 것만 고른다고 가장 따뜻하지는 않아요. 다 고르면 「10분 기다리기」를 눌러요. 은색 코팅은 이중벽일 때 벽 사이의 복사를 막아요. 슬리브는 한 겹 벽일 때 손으로 가는 전도를 줄여요.',
  note: '기록 기준: 10분 뒤 코코아의 온도예요. 높을수록 위예요. 식는 빠르기는 실제 컵들과 비슷하게 맞췄어요.',
  ph: '예) 벽 사이를 진공으로 하면 열이 덜 전해져요. 다음에는 예산을 어디에 쓰면 가장 따뜻할지 다시 나눠 볼래요.',
  better: 'high', fmt: (v) => v.toFixed(1) + ' ℃',
  ui() { return '<button class="gb" data-r="run">10분 기다리기</button>'; },
  bind() { CTL.querySelector('[data-r=run]').onclick = () => this.run(); },
  init() { this.sel = { wall: 0, lid: 0, coat: 0, slv: 0 }; this.anim = -1; this.draw(); },
  cost() { return CUP_OPT.reduce((s, r) => s + r.o[this.sel[r.k]][1], 0); },
  G() { const w = CUP_OPT[0].o[this.sel.wall], dbl = this.sel.wall >= 2; let g = w[2] * (this.sel.slv ? (dbl ? .9 : .6) : 1);
    g += CUP_OPT[1].o[this.sel.lid][2]; if (dbl) g += this.sel.coat ? .005 : .10; return g; },
  T(t) { return 20 + 65 * Math.exp(-this.G() * t / (0.3 * 4186)); },
  down(e) { if (this.anim >= 0) return; const p = pt(e);
    CUP_OPT.forEach((r, i) => { const y = 70 + i * 110; if (p.y < y || p.y > y + 80) return; const n = r.o.length, bw = (W * .62 - 140) / n;
      r.o.forEach((o, j) => { const x = 140 + j * bw; if (p.x > x && p.x < x + bw - 10) this.sel[r.k] = j; }); });
    this.draw(); },
  run() { if (this.anim >= 0) return; if (this.cost() > BUDGET) { msg('예산을 넘었어요! 15,000원 안으로 골라 주세요.', 'no'); return; }
    this.anim = 0; CTL.querySelector('[data-r=run]').disabled = true; msg('');
    loop((dt) => { this.anim = Math.min(1, this.anim + dt / 2.5); this.draw(); if (this.anim >= 1) { const v = Math.round(this.T(600) * 10) / 10; this.done = true; finish(v, '10분 뒤 ' + v.toFixed(1) + ' ℃ · 쓴 돈 ' + WON(this.cost())); return false; } }); },
  draw() {
    cx.clearRect(0, 0, W, H);
    CUP_OPT.forEach((r, i) => { const y = 70 + i * 110, n = r.o.length, bw = (W * .62 - 140) / n;
      text(r.name, 20, y + 48, '#a1a1a8', 22, 'left');
      r.o.forEach((o, j) => { const x = 140 + j * bw, on = this.sel[r.k] === j; cx.fillStyle = on ? '#0A84FF' : '#2c2c2e'; cx.beginPath(); cx.roundRect(x, y, bw - 10, 80, 14); cx.fill();
        text(o[0], x + (bw - 10) / 2, y + 36, on ? '#fff' : '#d1d1d6', 19, 'center'); text(WON(o[1]), x + (bw - 10) / 2, y + 64, on ? '#fff' : '#8e8e93', 17, 'center'); }); });
    const c$ = this.cost(); text('쓴 돈 ' + WON(c$) + ' / ' + WON(BUDGET), 20, 540, c$ > BUDGET ? '#FF453A' : '#FFD60A', 24, 'left');
    // 오른쪽: 온도계와 그래프
    const gx = W * .68, gy = 115, gw = W * .29, gh = 350; cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(gx, gy + gh); cx.lineTo(gx + gw, gy + gh); cx.stroke();
    const Y = (T) => gy + gh - (T - 20) / 70 * gh; [20, 40, 60, 80].forEach((T) => text(String(T), gx - 6, Y(T) + 5, '#6e6e73', 14, 'right'));
    text('0', gx, gy + gh + 18, '#6e6e73', 14, 'center'); text('10분', gx + gw, gy + gh + 18, '#6e6e73', 14, 'center');
    if (this.anim >= 0) { cx.strokeStyle = '#FF6A3D'; cx.lineWidth = 4; cx.beginPath(); const N = 60, up = Math.round(N * this.anim);
      for (let k = 0; k <= up; k++) { const t = k / N * 600, x = gx + k / N * gw; k ? cx.lineTo(x, Y(this.T(t))) : cx.moveTo(x, Y(this.T(t))); } cx.stroke();
      text(this.T(600 * this.anim).toFixed(1) + ' ℃', gx + gw / 2, gy - 20, '#FF6A3D', 30, 'center'); }
    else text('85 ℃에서 시작', gx + gw / 2, gy - 20, '#a1a1a8', 22, 'center');
    hud('<b>보온 컵 설계</b>', '쓴 돈 <b>' + WON(c$) + '</b>');
  } };
