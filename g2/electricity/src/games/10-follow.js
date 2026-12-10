/* ---------- 전기 10차시 전동기와 활용 · 진동판 따라 하기 ----------
   전류 손잡이를 위아래로 끌면 스피커의 코일·진동판이 앞뒤로 움직인다.
   노란 점선(소리 신호가 원하는 위치)에 진동판을 겹친다.
   - 30초 · 기록 = 겹친 정도를 100점 만점으로 · 진동판의 위치는 전류의 세기에 비례 */
const E10 = { gate: true, id: 'follow', n: 10, title: '진동판 따라 하기', link: '10차시 전동기와 생활 속 활용',
  how: '전류 손잡이를 위아래로 끌어 진동판을 노란 점선(목표)에 겹쳐요. 목표가 자석 반대쪽이면 밀고, 자석 쪽이면 당겨야 해요. 어느 극을 만들지 생각해 보세요. 손을 대면 시작해요.',
  note: '기록 기준: 30초 동안 점선에 겹친 정도(100점 만점)예요. 실제 소리는 훨씬 빠르게 떨려요. 여기서는 아주 느리게 보여 줘요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 전류 방향이 바뀌면 진동판이 반대로 움직였어요. 점선이 가운데를 지날 때 손잡이도 가운데를 지나게 할래요.',
  init() { this.h = 0; this.disp = 0; this.run = false; this.hold = false; this.left = 30; this.u = 0; this.sum = 0;
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
      this.disp += (this.h * 34 - this.disp) * Math.min(1, dt * 22);
      if (this.run) { this.left -= dt; this.u += dt; this.sum += Math.max(0, 1 - Math.max(0, Math.abs(this.disp - this.goal()) - 6) / 30) * dt; }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score(), '점선과 겹친 정도예요'); return false; } this.draw(); }); },
  goal() { const u = this.u; return 34 * (1.15 * Math.sin(u * 1.25) + .55 * Math.sin(u * 2.6) * Math.min(1, u / 10)); },
  score() { return Math.min(100, Math.round(this.sum / 30 * 100)); },
  set(e) { const p = pt(e); this.h = Math.max(-2, Math.min(2, (300 - p.y) / 170 * 2)); },
  down(e) { if (this.done) return; this.hold = true; this.run = true; this.set(e); },
  move(e) { if (this.hold && !this.done) this.set(e); },
  up() { this.hold = false; },
  draw() {
    const C = window.EECoil8, M = window.EEMotor10; cx.clearRect(0, 0, W, H); if (!C || !M) return;
    const x0 = 560, y = 300, dir = Math.abs(this.h) < .08 ? 0 : this.h > 0 ? -1 : 1;
    C.magnet(cx, 352, y, 170, 110, true);
    M.speaker(cx, x0, y, this.disp, dir);
    // 목표(노란 점선)는 진동판 위에 그려야 가려지지 않는다
    const gx = x0 + this.goal();
    cx.save(); cx.setLineDash([10, 8]); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 5; cx.beginPath();
    cx.moveTo(gx + 44, y - 58); cx.quadraticCurveTo(gx + 130, y - 90, gx + 190, y - 190);
    cx.moveTo(gx + 44, y + 58); cx.quadraticCurveTo(gx + 130, y + 90, gx + 190, y + 190); cx.stroke(); cx.restore();
    // 위치 눈금 : 노란 고리 = 목표, 흰 점 = 지금 (움직임을 3배로 크게)
    C.line(cx, [[350, 548], [770, 548]], '#4a5b6e', 6); C.line(cx, [[560, 532], [560, 564]], '#9fb0c2', 3);
    text('← 자석 쪽', 278, 555, '#a1a1a8', 20, 'center'); text('반대쪽 →', 840, 555, '#a1a1a8', 20, 'center');
    cx.strokeStyle = '#FFD60A'; cx.lineWidth = 5; cx.beginPath(); cx.arc(560 + this.goal() * 3, 548, 18, 0, 6.2832); cx.stroke();
    C.disc(cx, 560 + this.disp * 3, 548, 10, '#fff');
    // 지금 흘린 전류가 만든 극과 힘
    if (dir) text(dir < 0 ? '코일 N극 : 밀려요' : '코일 S극 : 끌려요', 940, 420, dir < 0 ? '#FF7A6B' : '#6FB0FF', 24, 'center');
    C.box(cx, 103, 130, 14, 340, 7, '#0c141d', '#7d93aa', 2); C.line(cx, [[86, 300], [134, 300]], '#7d93aa', 3);
    C.disc(cx, 110, 300 - this.h / 2 * 170, 30, '#FFD60A', '#fff', 4);
    text('전류 손잡이', 110, 82, '#fff', 24, 'center'); text(Math.abs(this.h).toFixed(1) + ' A', 110, 540, '#64D2FF', 30, 'center');
    const err = Math.abs(this.disp - this.goal());
    text(!this.run ? '손잡이를 끌면 시작!' : err < 10 ? '딱 맞아요!' : err < 24 ? '거의 맞아요' : '점선을 따라가요', 940, 300, err < 10 && this.run ? '#30D158' : '#f5f5f7', 28, 'center');
    text('노란 점선 = 목표 위치', 940, 350, '#FFD60A', 20, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 592, W - 120, 12); cx.fillStyle = this.left < 8 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 592, (W - 120) * this.left / 30, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '점수 <b>' + this.score() + '점</b>');
  } };
