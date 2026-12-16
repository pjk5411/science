
/* ---------- 열 7차시 철로 틈 설계 ----------
   레일(철) 선팽창 계수 12e-6 /℃ · 한여름 레일 온도 60 ℃, 한겨울 영하 20 ℃
   여름 틈 = 틈 − α·L·(60 − 깐 날 온도) < 0 이면 레일이 휨(30 mm 벌점)
   겨울 틈 = 틈 + α·L·(깐 날 온도 + 20) · 기록 = 세 구간 겨울 틈의 합(mm, 작을수록 위) */
const RAIL_R = [[25, 20], [25, 35], [40, 10]];
const H7 = { gate: true, id: 'rail', n: 7, title: '철로 틈 설계', link: '7차시 열팽창',
  how: '레일을 까는 날의 온도와 레일 길이를 보고, 레일 사이의 틈(mm)을 정해요. 한여름(레일 60 ℃)에 틈이 0보다 작아지면 레일이 휘어 버려요. 한겨울(영하 20 ℃)에는 틈이 넓어져 덜컹거려요. 휘지 않는 범위에서 가장 좁게!',
  note: '기록 기준: 세 구간의 겨울 틈을 더한 값(mm)이에요. 작을수록 위예요. 레일이 휘면 30 mm가 더해져요. 철의 실제 열팽창 정도로 계산해요.',
  ph: '예) 한여름에는 레일이 늘어나니까 틈을 남겨야 해요. 다음에는 겨울 틈이 너무 크지 않게 줄여 볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + ' mm',
  ui() { return '<div class="grow"><span>틈</span><input type="range" min="0" max="30" step="0.5" value="10" data-r="g"><span class="val" data-r="gv">10.0 mm</span></div><button class="gb" data-r="lay">깔기</button>'; },
  bind() { const g = CTL.querySelector('[data-r=g]'); g.oninput = () => { this.gap = +g.value; CTL.querySelector('[data-r=gv]').textContent = this.gap.toFixed(1) + ' mm'; this.draw(); };
    CTL.querySelector('[data-r=lay]').onclick = () => this.lay(); },
  init() { this.r = 0; this.sum = 0; this.gap = 10; this.res = null; this.lock = false; this.draw(); },
  lay() { if (this.lock) return; const [L, Ti] = RAIL_R[this.r], a = 12e-6 * L * 1000, s = this.gap - a * (60 - Ti), w = this.gap + a * (Ti + 20), bent = s < 0;
    this.res = { s, w, bent }; this.sum += bent ? w + 30 : w; this.lock = true;
    msg(bent ? '한여름에 레일이 휘었어요! 30 mm 벌점' : '좋아요! 여름 틈 ' + s.toFixed(1) + ' mm · 겨울 틈 ' + w.toFixed(1) + ' mm', bent ? 'no' : 'ok'); this.draw();
    setTimeout(() => { this.r++; this.res = null; this.lock = false; if (this.r >= RAIL_R.length) { this.done = true; this.draw(); const v = Math.round(this.sum * 10) / 10; finish(v, '세 구간 겨울 틈의 합 ' + v.toFixed(1) + ' mm'); return; } msg(''); this.draw(); }, 2200); },
  draw() {
    cx.clearRect(0, 0, W, H); const rr = RAIL_R[Math.min(this.r, RAIL_R.length - 1)];
    text('구간 ' + Math.min(this.r + 1, 3) + ' · 레일 길이 ' + rr[0] + ' m · 까는 날 레일 온도 ' + rr[1] + ' ℃', W / 2, 60, '#f5f5f7', 24, 'center');
    const row = (y, label, gp, col, bent) => { text(label, 40, y - 20, '#a1a1a8', 20, 'left'); const g = Math.max(0, gp) * 8, cxm = W / 2;
      cx.fillStyle = '#6b4a2b'; for (let i = 0; i < 8; i++) cx.fillRect(60 + i * (W - 120) / 8, y + 6, 40, 40);
      cx.fillStyle = col; if (bent) { cx.save(); cx.translate(cxm - 4, y); cx.rotate(-.12); cx.fillRect(-(cxm - 60), 0, cxm - 60, 18); cx.restore(); cx.save(); cx.translate(cxm + 4, y); cx.rotate(.12); cx.fillRect(0, 0, cxm - 60, 18); cx.restore(); }
      else { cx.fillRect(60, y, cxm - 60 - g / 2, 18); cx.fillRect(cxm + g / 2, y, cxm - 60 - g / 2, 18); }
      text(bent ? '휘었어요!' : gp.toFixed(1) + ' mm', cxm, y + 70, bent ? '#FF453A' : '#FFD60A', 22, 'center'); };
    row(150, '까는 날', this.gap, '#c7c7cc', false);
    if (this.res) { row(300, '한여름 (60 ℃)', this.res.s, '#FF9F0A', this.res.bent); row(450, '한겨울 (영하 20 ℃)', this.res.w, '#64D2FF', false); }
    else text('틈을 정하고 「깔기」를 눌러요', W / 2, 360, '#6e6e73', 22, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3구간</b>', '겨울 틈 합 <b>' + this.sum.toFixed(1) + ' mm</b>');
  } };
