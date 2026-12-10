/* ---------- 전기 9차시 코일이 받는 힘 · 코일 그네 높이 올리기 ----------
   화면을 누를 때마다 전류의 방향이 바뀐다 → 자석 앞 코일이 받는 힘의 방향이 바뀐다.
   그네가 움직이는 방향과 힘의 방향이 같게 바꿔 주면 흔들림이 점점 커진다.
   - 30초 · 기록 = 가장 크게 올라간 각도 · 힘의 크기는 거리와 관계없이 같다고 봄(화면에 밝힘) */
const E9 = { gate: true, id: 'swing', n: 9, title: '코일 그네 높이 올리기', link: '9차시 자기장 속 코일이 받는 힘',
  how: '화면을 누를 때마다 전류의 방향이 바뀌어요. 힘이 작아서 가만두면 조금 기울고 멈춰요. 때를 잘 맞춰 바꿔 그네를 가장 높이 올려 보세요.',
  note: '기록 기준: 30초 동안 가장 크게 올라간 각도(°)예요. 클수록 위예요. 흔들림은 느리게 보여 주고, 힘의 크기는 거리와 관계없이 같다고 봤어요.',
  better: 'high', fmt: (v) => v + '°', ph: '예) 그네가 자석 쪽으로 갈 때는 끌어당기고, 돌아올 때는 밀어내게 바꿔 볼래요. 움직이는 방향으로 힘을 줘야 커지니까요.',
  init() { this.th = 0; this.om = 0; this.dir = 0; this.best = 0; this.left = 30; this.t = 0; this.taps = 0;
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); let dt = Math.min(.05, (now - last) / 1000); last = now;
      if (this.dir) this.left -= dt;
      this.t += dt;
      for (let k = 0; k < 4; k++) { const h = dt / 4, sg = this.dir ? window.EEForce9.forceSign(this.dir, 'N') : 0;
        this.om += (-9.87 * (Math.sin(this.th) - sg * .072 * Math.cos(this.th)) - .34 * this.om) * h; this.th += this.om * h; }
      if (this.th > .96) { this.th = .96; this.om = 0; } if (this.th < -.96) { this.th = -.96; this.om = 0; }
      this.best = Math.max(this.best, Math.abs(this.th) * 180 / Math.PI);
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(Math.round(this.best), '전류 방향을 ' + this.taps + '번 눌렀어요'); return false; } this.draw(); }); },
  down() { if (this.done) return; this.dir = this.dir ? -this.dir : 1; this.taps++; },
  draw() {
    const C = window.EECoil8, F = window.EEForce9; cx.clearRect(0, 0, W, H); if (!C || !F) return;
    const px = 440, py = 70, L = 330;
    C.box(cx, px - 36, py - 18, 72, 20, 6, '#33475c', '#b9c8d8', 2);
    // 지나간 가장 높은 각도
    const b = this.best * Math.PI / 180;
    cx.strokeStyle = 'rgba(255,255,255,.16)'; cx.lineWidth = 3; cx.beginPath(); cx.arc(px, py, L, Math.PI / 2 - .96, Math.PI / 2 + .96); cx.stroke();
    if (this.best > 1) [-1, 1].forEach((s) => { C.line(cx, [[px + s * Math.sin(b) * (L - 22), py + Math.cos(b) * (L - 22)], [px + s * Math.sin(b) * (L + 22), py + Math.cos(b) * (L + 22)]], '#FFD60A', 5); });
    F.faceMagnet(cx, 790, py + L - 30, 190, 100, 'N');
    F.swingCoil(cx, px, py, L, this.th, 66, this.dir, this.t, false);
    text('지금 ' + Math.round(Math.abs(this.th) * 180 / Math.PI) + '°', 120, 150, '#f5f5f7', 30, 'center');
    text('최고 ' + Math.round(this.best) + '°', 120, 196, '#FFD60A', 34, 'center');
    const lbl = this.dir === 0 ? '화면을 눌러 시작!' : '앞쪽 전류 ' + (this.dir > 0 ? '아래 ↓' : '위 ↑');
    C.box(cx, 300, 506, 280, 62, 16, 'rgba(255,214,10,.14)', '#FFD60A', 2); text(lbl, 440, 546, '#FFD60A', 26, 'center');
    text('누를 때마다 전류 방향이 바뀌어요', 885, 500, '#a1a1a8', 20, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 592, W - 120, 12); cx.fillStyle = this.left < 8 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 592, (W - 120) * this.left / 30, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '최고 <b>' + Math.round(this.best) + '°</b>');
  } };
