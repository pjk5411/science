/* ---------- 날씨와 기후 변화 3차시 · 더 따뜻한 세계는? ----------
   두 세계(대기 있음/없음, 태양까지 가까움/같음/멂)를 보고 평균 온도가 더 높은 쪽을 누른다. 똑같으면 「같아요」.
   맞으면 +1, 틀리면 −1 · 60초. 대기와 거리 판단이 엇갈려 답이 정해지지 않는 짝(가깝지만 대기 없음 ↔ 멀지만 대기 있음)은 내지 않음.
   온실 기체 양이 많아지는 경우(다음 차시)는 다루지 않음. 그림 크기·거리 비율 아님 */
const WRM = { gate: true, id: 'warm', n: 3, title: '더 따뜻한 세계는?', link: '3차시 온실 효과',
  how: '두 세계를 보고 평균 온도가 더 높은 쪽을 눌러요. 똑같다면 가운데 「같아요」를 눌러요. 60초 동안 계속돼요. 그림 크기와 거리는 실제 비율이 아니에요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 거리만 보고 골랐다가 틀렸어요. 다음엔 대기가 있는지 먼저 볼래요.',
  ui() { return ''; },
  /* 세계: a = 대기 있음(true/false), d = 태양까지 거리(0 가까움, 1 보통, 2 멂) */
  make() {
    const r = Math.random(), A = Math.random() < .5;
    let L, R, ans, why;
    if (r < .4) { const d = Math.floor(Math.random() * 3); L = { a: true, d }; R = { a: false, d }; ans = 0; why = '거리가 같으면 대기가 있는 쪽이 더 따뜻해요. 대기가 지표에서 나온 에너지를 흡수했다가 지표로도 다시 내보내니까요.'; }
    else if (r < .7) { const a = Math.random() < .5, d1 = Math.floor(Math.random() * 2); L = { a, d: d1 }; R = { a, d: d1 + 1 }; ans = 0; why = '대기 조건이 같으면 태양에 더 가까운 쪽이 태양 에너지를 더 많이 받아 더 따뜻해요.'; }
    else if (r < .85) { const d = Math.floor(Math.random() * 3), a = Math.random() < .5; L = { a, d }; R = { a, d }; ans = 2; why = '대기도 거리도 같으면 평균 온도도 같아요.'; }
    else { L = { a: true, d: 0 }; R = { a: false, d: 1 + Math.floor(Math.random() * 2) }; ans = 0; why = '더 가깝고 대기도 있으니 더 따뜻해요.'; }
    if (A && ans === 0) { const t = L; L = R; R = t; ans = 1; }
    return { L, R, ans, why };
  },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.flash = 0; this.q = this.make(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); this.left -= dt; last = now; if (this.flash > 0) this.flash -= dt;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  hit(x, y) { if (y > 110 && y < 520) { if (x > 30 && x < 450) return 0; if (x > 650 && x < 1070) return 1; } if (x > 465 && x < 635 && y > 260 && y < 380) return 2; return -1; },
  down(e) { if (this.done) return; const p = pt(e), k = this.hit(p.x, p.y); if (k < 0) return;
    const good = k === this.q.ans; good ? this.ok++ : this.no++; this.good = good; this.flash = .35; this.fk = k;
    this.fb = (good ? '정답! ' : '아쉬워요. ') + this.q.why; msg(this.fb, good ? 'ok' : 'no'); this.q = this.make(); },
  world(x0, w, o, hl) {
    cx.fillStyle = hl ? '#3a3200' : '#101a28'; cx.beginPath(); cx.roundRect(x0, 110, w, 410, 22); cx.fill();
    if (hl) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 4; cx.stroke(); }
    const sr = [70, 48, 30][o.d], sx = x0 + 70, sy = 200;
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(sx, sy, sr, 0, 6.2832); cx.fill();
    const px = x0 + w - 130, py = 300, pr = 62;
    if (o.a) { const g = cx.createRadialGradient(px, py, pr * .9, px, py, pr * 1.35); g.addColorStop(0, 'rgba(100,190,255,.6)'); g.addColorStop(1, 'rgba(100,190,255,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, pr * 1.4, 0, 6.2832); cx.fill(); }
    cx.fillStyle = o.a ? '#2f6db0' : '#8e8e96'; cx.beginPath(); cx.arc(px, py, pr, 0, 6.2832); cx.fill();
    if (!o.a) { cx.fillStyle = 'rgba(70,70,80,.5)'; [[-.3, -.2, .2], [.3, .25, .15], [.1, -.45, .12]].forEach(([a, b, r]) => { cx.beginPath(); cx.arc(px + a * pr, py + b * pr, r * pr, 0, 6.2832); cx.fill(); }); }
    text('대기 ' + (o.a ? '있음' : '없음'), x0 + w / 2, 440, o.a ? '#64d2ff' : '#ffb067', 30, 'center');
    text('태양까지 ' + ['가까움', '보통', '멂'][o.d], x0 + w / 2, 490, '#ffe680', 28, 'center');
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const f = this.flash > 0 ? this.fk : -1;
    text('평균 온도가 더 높은 쪽은?', 550, 82, '#fff', 34, 'center');
    this.world(30, 420, this.q.L, f === 0); this.world(650, 420, this.q.R, f === 1);
    cx.fillStyle = f === 2 ? '#3a3200' : '#2c2c2e'; cx.beginPath(); cx.roundRect(465, 260, 170, 120, 20); cx.fill(); cx.strokeStyle = f === 2 ? '#FFD60A' : '#48484a'; cx.lineWidth = 3; cx.stroke();
    text('같아요', 550, 332, '#fff', 32, 'center');
    text('그림 크기·거리 비율 아님', 1070, 556, '#a1a1a8', 18, 'right');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(30, 586, 1040, 14); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(30, 586, 1040 * this.left / 60, 14);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
