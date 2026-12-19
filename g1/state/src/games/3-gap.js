/* ---------- 물질의 상태 변화 3차시 · 간격 맞추기 (손맛 조준) ----------
   단서 카드(모양·부피·입자 설명)를 읽고, 판 위에서 손가락(마우스)을 위아래로 끌어 입자 사이의 간격·배열을 맞춘다.
   위로 갈수록 입자가 멀고 불규칙·흩어짐, 아래로 갈수록 가깝고 규칙적. 손을 떼면 그 모습이 고정, 다시 끌어 고칠 수 있음.
   정답(상태 이름·알맞은 구간)은 [확인!]을 누른 뒤에만 보임. 맞으면 2점(중심 가까이 +1), 아슬아슬하게 벗어나면 1점.
   과학 약속: 같은 입자 25개, 같은 크기·색. 달라지는 것은 거리·배열·움직임뿐(같은 온도라 평균 빠르기는 같게 그림).
   60초. 맨 처음 한 판은 연습(기록 없음). 크기·기체의 듬성함은 과장. */
const GP_STAT = { s: 0, sx: 0, l: 0, lx: 0, g: 0, gx: 0, n: 0 };
const GP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const GP_B = { x: 16, y: 58, w: 560, h: 546 };
const GP_BAND = { solid: [0, 30, 14, '고체'], liquid: [30, 62, 46, '액체'], gas: [62, 100, 86, '기체'] };
const GP_CLUE = {
  solid: ['모양도 부피도 일정해요. 컵에서 그릇으로 옮겨도 모양이 그대로예요.', '입자가 서로 매우 가깝고 줄지어 있어요. 제자리에서만 떨어요.', '알갱이 하나하나를 보면 소금 가루도 이 상태예요.', '얼음 조각 속 입자의 모습이에요.'],
  liquid: ['모양은 용기를 따라 바뀌지만 부피는 일정해요.', '입자가 가깝지만 고체보다 불규칙해요. 이웃과 자리를 바꾸며 미끄러져요.', '컵의 주스를 긴 병에 옮겼어요. 높이는 달라져도 양은 그대로예요.', '컵 속 탄산음료의 모습이에요.'],
  gas: ['용기에 담으면 용기 전체를 가득 채워요.', '입자 사이가 매우 멀고, 용기 안을 자유롭게 날아다녀요.', '풍선 속 공기는 풍선 모양을 따라 가득 퍼져 있어요.', '기포 속에 들어 있는 이산화 탄소의 모습이에요.']
};
const GP_HINT = { solid: '고체는 입자가 <b>매우 가깝고 규칙적</b>이에요(판의 아래쪽).', liquid: '액체는 입자가 <b>가깝지만 고체보다 불규칙</b>해요(판의 가운데쯤).', gas: '기체는 입자가 <b>매우 멀리 흩어져</b> 있어요(판의 위쪽).' };
const GPG = { gate: true, id: 'gap', n: 3, title: '간격 맞추기', link: '3차시 세 가지 상태',
  how: '단서 카드가 나와요. 설명을 읽고, 판 위에서 손가락이나 마우스를 위아래로 끌어 입자 사이의 간격과 배열을 맞춰요. 위로 갈수록 입자가 멀어지고 흩어져요. 손을 떼면 모습이 고정돼요. 알맞다고 생각하면 [확인!]을 눌러요. 알맞은 구간에 들어오면 2점, 가운데에 가까우면 +1점, 아쉽게 벗어나면 1점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 입자 크기는 과장했고, 같은 입자 25개로 비교해요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 단서를 읽고 바로 위로 끌었더니 기체였어요. 액체는 고체보다 조금만 느슨하고 불규칙하게 맞춰야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  okB() { return { x: 600, y: 480, w: 484, h: 110 }; },
  init() {
    this.prac = !GPG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(GP_STAT).forEach((k) => { GP_STAT[k] = 0; });
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.res = null; this.st = 0; this.last = '';
    this.rx = []; this.ry = []; this.ph = []; this.gx = []; this.gy = []; this.gv = [];
    for (let i = 0; i < 25; i++) { this.rx.push(Math.random() * 2 - 1); this.ry.push(Math.random() * 2 - 1); this.ph.push(Math.random() * 6.283); this.gx.push(Math.random()); this.gy.push(Math.random()); const a = Math.random() * 6.283; this.gv.push([Math.cos(a), Math.sin(a)]); }
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 위아래로 끌어 입자 간격을 맞춰요.' : '단서를 읽고 간격을 맞춰요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개 · 푼 문제 ' + GP_STAT.n + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GPG._pracDone) return; GPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const ks = ['solid', 'liquid', 'gas'].filter((k) => k !== this.last); this.kind = ks[Math.floor(Math.random() * ks.length)]; this.last = this.kind;
    const pool = GP_CLUE[this.kind]; this.clue = pool[Math.floor(Math.random() * pool.length)]; this.round++; this.res = null; this.st = 0;
    this.u = 38 + Math.random() * 24; this.touched = false; if (this.hit == null) this.hit = 0;
  },
  setU(p) { const B = GP_B; this.u = Math.max(0, Math.min(100, (B.y + B.h - 8 - p.y) / (B.h - 16) * 100)); this.touched = true; },
  confirm() {
    if (this.res || this.pause > 0) return;
    if (!this.touched) { msg('판 위에서 위아래로 끌어 입자 간격을 맞춘 뒤에 확인해요.', 'no'); return; }
    const b = GP_BAND[this.kind], u = this.u; let gain = 0, tag = 'no';
    if (u >= b[0] && u <= b[1]) { gain = Math.abs(u - b[2]) <= 10 ? 3 : 2; tag = 'ok'; } else { const e = u < b[0] ? b[0] - u : u - b[1]; gain = e <= 8 ? 1 : 0; }
    this.res = { gain, tag }; this.st = 0;
    if (!this.prac) { this.score += gain; GP_STAT.n++; const k = this.kind[0]; GP_STAT[k]++; if (tag !== 'ok') GP_STAT[k + 'x']++; if (tag === 'ok') this.hit++; }
    msg(tag === 'ok' ? '알맞아요! ' + (this.prac ? '' : '+' + gain + '점') : (gain ? '아슬아슬해요. ' : '아쉬워요. ') + (this.prac ? '' : '+' + gain + '점 · ') + GP_HINT[this.kind].replace(/<\/?b>/g, ''), tag);
    this.pause = tag === 'ok' ? 2.2 : 3.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const o = this.okB(); if (p.x > o.x && p.x < o.x + o.w && p.y > o.y && p.y < o.y + o.h) { this.confirm(); return; }
    if (p.x > GP_B.x && p.x < GP_B.x + GP_B.w + 10 && p.y > GP_B.y && p.y < GP_B.y + GP_B.h) { this.drag = true; this.setU(p); }
  },
  move(e) { if (this.drag && !this.res) this.setU(this.p(e)); },
  up() { this.drag = false; },
  /* 입자 25개 위치: u 에 따라 고체(규칙 · 제자리 떨림) → 액체(느슨 · 불규칙 · 미끄러짐) → 기체(흩어져 날아다님) */
  pos(i, t) {
    const u = this.u, B = GP_B, gi = i % 5 - 2, gj = Math.floor(i / 5) - 2;
    const sp = u <= 30 ? 36 + .3 * u : 45 + (u - 30) * .3, dis = Math.max(0, Math.min(1, (u - 22) / 23)), g = Math.max(0, Math.min(1, (u - 55) / 20));
    const amp = 2.5 + 9 * dis, ccx = B.x + B.w / 2, ccy = B.y + B.h - 26 - 2 * sp;
    const lx = ccx + gi * sp + this.rx[i] * 13 * dis + Math.sin(t * (1.6 + dis * .9) + this.ph[i]) * amp, ly = ccy + gj * sp + this.ry[i] * 13 * dis + Math.cos(t * (1.3 + dis * .9) + this.ph[i] * 1.3) * amp;
    const tri = (v) => { v = ((v % 2) + 2) % 2; return v < 1 ? v : 2 - v; };
    const gxp = B.x + 16 + tri(this.gx[i] * 2 + this.gv[i][0] * t * .32) * (B.w - 78), gyp = B.y + 16 + tri(this.gy[i] * 2 + this.gv[i][1] * t * .32) * (B.h - 32);
    return [lx + (gxp - lx) * g, ly + (gyp - ly) * g];
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = GP_B, t = this.st + this.round * 7;
    cx.fillStyle = 'rgba(150,170,190,.08)'; GP_RR(B.x, B.y, B.w, B.h, 14); cx.fill();
    cx.strokeStyle = 'rgba(220,235,255,.85)'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(B.x, B.y - 4); cx.lineTo(B.x, B.y + B.h); cx.lineTo(B.x + B.w, B.y + B.h); cx.lineTo(B.x + B.w, B.y - 4); cx.stroke();
    for (let i = 0; i < 25; i++) { const q = this.pos(i, t), g = cx.createRadialGradient(q[0] - 4, q[1] - 5, 2, q[0], q[1], 13); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#6fc0ff'); g.addColorStop(1, '#1f5fa8'); cx.fillStyle = g; cx.beginPath(); cx.arc(q[0], q[1], 13, 0, 6.283); cx.fill(); }
    /* 간격 손잡이 (오른쪽 눈금) */
    const gx = B.x + B.w - 22, gy0 = B.y + 14, gy1 = B.y + B.h - 14, hy = gy1 - (this.u / 100) * (gy1 - gy0);
    cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(gx, gy0); cx.lineTo(gx, gy1); cx.stroke();
    if (!this.touched && !this.res) { text('판을 위아래로 끌어요', B.x + B.w / 2, B.y + 38, 'rgba(255,255,255,.75)', 24, 'center'); }
    cx.fillStyle = this.drag ? '#ffd60a' : '#ffffff'; cx.beginPath(); cx.arc(gx, hy, 15, 0, 6.283); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.stroke();
    text('멀게 ↑', gx - 22, B.y + 34, '#aeaeb2', 16, 'right'); text('가깝게 ↓', gx - 22, B.y + B.h - 14, '#aeaeb2', 16, 'right');
    /* 단서 카드 */
    text('단서 카드', 600, 84, '#ffd60a', 24, 'left');
    cx.fillStyle = '#1f2a3a'; GP_RR(600, 96, 484, 220, 16); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 2; cx.stroke();
    const words = this.clue.split(' '); let line = '', y = 148; cx.font = '700 28px Pretendard Variable, system-ui';
    words.forEach((w) => { const tt = line ? line + ' ' + w : w; if (cx.measureText(tt).width > 440 && line) { text(line, 622, y, '#fff', 28, 'left'); y += 42; line = w; } else line = tt; }); text(line, 622, y, '#fff', 28, 'left');
    text('입자의 거리와 배열을 단서에 맞춰요', 600, 346, '#aeaeb2', 20, 'left');
    if (this.res) {
      const b = GP_BAND[this.kind]; text('정답: ' + b[3], 600, 400, this.res.tag === 'ok' ? '#7cf29a' : '#ff8a80', 40, 'left');
      text(this.res.tag === 'ok' ? '알맞은 구간이에요!' : '이 구간이었어요', 600, 440, '#c7c7cc', 22, 'left');
      const bx = B.x + B.w - 6, y1 = B.y + B.h - 8 - (b[0] / 100) * (B.h - 16), y2 = B.y + B.h - 8 - (b[1] / 100) * (B.h - 16);
      cx.fillStyle = 'rgba(124,242,154,.22)'; cx.fillRect(B.x + 2, y2, B.w - 4, y1 - y2); cx.strokeStyle = '#7cf29a'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.strokeRect(B.x + 2, y2, B.w - 4, y1 - y2); cx.setLineDash([]);
    }
    const ob = this.okB(), ready = this.touched && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; GP_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill(); text('확인!', ob.x + ob.w / 2, ob.y + 70, ready ? '#fff' : '#aeaeb2', 40, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w / 2, ob.y - 14, this.res.tag === 'ok' ? '#7cf29a' : '#ff8a80', 28, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gap = function () {
  const r = { solid: GP_STAT.s ? GP_STAT.sx / GP_STAT.s : 0, liquid: GP_STAT.l ? GP_STAT.lx / GP_STAT.l : 0, gas: GP_STAT.g ? GP_STAT.gx / GP_STAT.g : 0 };
  const w = Object.keys(r).sort((a, b) => r[b] - r[a])[0];
  if (!r[w]) return { hint: '모두 알맞게 맞혔어요. 입자의 거리와 배열을 잘 구별했어요.' };
  return { weak: GP_BAND[w][3] + ' 문제', hint: GP_HINT[w] };
};
