/* ---------- 물질의 상태 변화 2차시 · 냄새 출발점 찾기 (사건 추리) ----------
   위에서 본 교실(팝콘 냄새) 또는 수조(잉크)가 나옴. 냄새·잉크가 출발한 곳은 숨겨져 있음.
   오른쪽 증거 카드 4장(먼저 맡은 학생 · 다음 학생들 · … · 아직 못 맡은 학생)을 필요한 만큼 열고,
   판에서 출발점을 눌러 [여기가 출발점]으로 정함. 맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트.
   과학 약속: 바람이 없으므로 출발점에서 모든 방향으로 퍼지고, 가까운 곳에 먼저 닿음.
   닿는 차례는 거리의 제곱에 비례하는 시간 + 작은 흔들림(입자가 아무 방향으로나 움직이므로 딱 맞게 원 모양이 아님).
   출발점·퍼짐 그림은 답한 뒤에만 보임. 60초. 맨 처음 한 판은 연습(기록 없음). 증거는 꾸민 예시. */
const SC_STAT = { cl: 0, clx: 0, tk: 0, tkx: 0, open: 0, hit: 0 };
const SC_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const SC_B = { x: 16, y: 58, w: 640, h: 546 };            /* 판 (게임 좌표 1100×619) */
const SC_G = () => { const u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
const SC_TOL = 56;
function scStudent(x, y, k, mark) {
  /* 위에서 본 학생 (st2-core.js 의 학생 그림과 같은 모양을 0.85배로) */
  const hair = ['#2b211b', '#3b2a1f', '#1d1a18', '#4a3224'][k % 4], sh = [['#e9eef5', '#b7c2d1'], ['#2d4f7c', '#1d3557'], ['#e9eef5', '#b7c2d1'], ['#3c5a3a', '#25402a']][(k * 7) % 4], SK = '#f0c4a0', SK2 = '#d99e76';
  cx.save(); cx.translate(x, y); cx.scale(.85, .85);
  cx.fillStyle = '#6d6f76'; SC_RR(-24, 14, 48, 16, 6); cx.fill();
  const dg = cx.createLinearGradient(0, -64, 0, -28); dg.addColorStop(0, '#c99b66'); dg.addColorStop(1, '#a87848'); cx.fillStyle = dg; SC_RR(-44, -64, 88, 36, 6); cx.fill();
  const g = cx.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, sh[1]); g.addColorStop(.5, sh[0]); g.addColorStop(1, sh[1]); cx.fillStyle = g;
  cx.beginPath(); cx.moveTo(-30, 4); cx.bezierCurveTo(-32, -14, -20, -20, 0, -20); cx.bezierCurveTo(20, -20, 32, -14, 30, 4); cx.bezierCurveTo(22, 14, -22, 14, -30, 4); cx.fill();
  const arm = (sd) => { cx.strokeStyle = sh[1]; cx.lineWidth = 11; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(sd * 24, -10); cx.quadraticCurveTo(sd * 30, -28, sd * 12, -40); cx.stroke(); cx.fillStyle = SK; cx.beginPath(); cx.ellipse(sd * 10, -44, 7, 8, sd * .3, 0, 6.283); cx.fill(); };
  arm(-1); if (!(mark && mark.hand)) arm(1);
  cx.fillStyle = SK2; cx.beginPath(); cx.ellipse(-14, -8, 4, 6, 0, 0, 6.283); cx.ellipse(14, -8, 4, 6, 0, 0, 6.283); cx.fill();
  cx.fillStyle = hair; cx.beginPath(); cx.ellipse(0, -8, 14, 16, 0, 0, 6.283); cx.fill();
  if (mark && mark.hand) { cx.strokeStyle = sh[0]; cx.lineWidth = 13; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(24, -8); cx.lineTo(28, -20); cx.stroke();
    cx.fillStyle = SK; cx.strokeStyle = SK2; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(30, -26, 10, 11, -.2, 0, 6.283); cx.fill(); cx.stroke();
    [[-8, -10], [-3, -14], [3, -15], [8, -12]].forEach((f) => { cx.beginPath(); cx.ellipse(30 + f[0], -26 + f[1], 3.2, 7, f[0] * .04, 0, 6.283); cx.fill(); cx.stroke(); }); }
  cx.restore();
  if (mark && mark.n) { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x - 26, y - 30, 14, 0, 6.283); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.stroke(); text(String(mark.n), x - 26, y - 24, '#000', mark.n > 9 ? 14 : 17, 'center'); }
  if (mark && mark.no) { cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 34, y - 44); cx.lineTo(x - 18, y - 28); cx.moveTo(x - 18, y - 44); cx.lineTo(x - 34, y - 28); cx.stroke(); }
}
const SCG = { gate: true, id: 'scent', n: 2, title: '냄새 출발점 찾기', link: '2차시 확산',
  how: '교실이나 수조를 위에서 본 판이 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 냄새나 잉크가 출발한 곳을 판에서 눌러요. [여기가 출발점]을 누르면 정답이 나와요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎이고 힌트가 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 창문은 모두 닫혀 있고(바람 없음), 증거는 꾸민 예시예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 처음 손 든 학생 한 명만 보고 찍었더니 틀렸어요. 냄새는 모든 방향으로 퍼지니까 먼저 손 든 학생들의 한가운데를 찍어야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 96 + i * 92, w: 412, h: 82, i })); },
  okB() { return { x: 672, y: 500, w: 412, h: 96 }; },
  init() {
    this.prac = !SCG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(SC_STAT).forEach((k) => { SC_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고, 판에서 출발점을 눌러요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (SCG._pracDone) return; SCG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const kind = this.prac ? 'class' : (this.last === 'class' ? (Math.random() < .65 ? 'tank' : 'class') : (Math.random() < .65 ? 'class' : 'tank'));
    this.last = kind; this.kind = kind; this.round++; this.open = [false, false, false, false]; this.guess = null; this.res = null; this.st = 0;
    const B = SC_B;
    if (kind === 'class') {
      this.items = [];
      for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) this.items.push({ x: B.x + 70 + i * 100, y: B.y + 118 + j * 96, k: j * 6 + i });
      /* 출발점: 학생 자리와 겹치지 않는 통로 쪽 (가장 가까운 학생과 40~70 떨어짐) */
      let sx, sy, ok = false;
      for (let g = 0; g < 200 && !ok; g++) { sx = B.x + 60 + Math.random() * (B.w - 120); sy = B.y + 90 + Math.random() * (B.h - 140); const d = Math.min(...this.items.map((s) => Math.hypot(s.x - sx, s.y - sy))); ok = d > 42 && d < 72; }
      this.src = { x: sx, y: sy };
    } else {
      this.items = [];
      const cw = B.w / 8, ch = (B.h - 40) / 5;
      for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) this.items.push({ x: B.x + cw * (i + .5), y: B.y + 40 + ch * (j + .5), w: cw, h: ch, k: j * 8 + i });
      this.src = { x: B.x + 60 + Math.random() * (B.w - 120), y: B.y + 90 + Math.random() * (B.h - 150) };
    }
    this.items.forEach((s) => { const d = Math.hypot(s.x - this.src.x, s.y - this.src.y); s.t = d * d * (1 + .14 * SC_G()); });
    const ord = this.items.slice().sort((a, b) => a.t - b.t); ord.forEach((s, i) => { s.o = i + 1; });
    /* 증거 묶음 */
    const n = this.items.length;
    this.ev = kind === 'class'
      ? [{ t: '처음 손 든 학생', set: ord.slice(0, 1) }, { t: '2~4번째로 손 든 학생', set: ord.slice(1, 4) }, { t: '5~10번째로 손 든 학생', set: ord.slice(4, 10) }, { t: '맨 나중까지 못 맡은 학생', set: ord.slice(n - 6), no: true }]
      : [{ t: '1초 뒤 색이 보인 칸', set: ord.slice(0, 2) }, { t: '3초 뒤 새로 색이 보인 칸', set: ord.slice(2, 6) }, { t: '6초 뒤 새로 색이 보인 칸', set: ord.slice(6, 13) }, { t: '10초 뒤에도 색이 안 보인 칸', set: ord.slice(n - 12), no: true }];
    this.ev.forEach((e, i) => e.set.forEach((s) => { s.ev = i; }));
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (!this.guess) { msg('판에서 출발점이라고 생각하는 곳을 먼저 눌러요.', 'no'); return; }
    const d = Math.hypot(this.guess.x - this.src.x, this.guess.y - this.src.y), good = d <= SC_TOL, gain = good ? 5 - nOpen : -1;
    this.res = { good, gain, d }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; }
      if (this.kind === 'class') { SC_STAT.cl++; if (!good) SC_STAT.clx++; } else { SC_STAT.tk++; if (!good) SC_STAT.tkx++; } SC_STAT.open += nOpen; SC_STAT.hit++; }
    const what = this.kind === 'class' ? '먼저 손 든 학생들' : '먼저 색이 보인 칸들';
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + what + '의 한가운데를 찾아봐요. 모든 방향으로 퍼지니까요.', good ? 'ok' : 'no');
    this.pause = good ? 2.8 : 4.2;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b) && !this.open[b.i]) { this.open[b.i] = true; } });
    if (hit(this.okB())) { this.confirm(); return; }
    const B = SC_B; if (p.x > B.x + 10 && p.x < B.x + B.w - 10 && p.y > B.y + 40 && p.y < B.y + B.h - 6) this.guess = { x: p.x, y: p.y };
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = SC_B;
    cx.save(); SC_RR(B.x, B.y, B.w, B.h, 14); cx.clip();
    if (this.kind === 'class') {
      const fg = cx.createLinearGradient(0, B.y, 0, B.y + B.h); fg.addColorStop(0, '#5a4734'); fg.addColorStop(1, '#46372a'); cx.fillStyle = fg; cx.fillRect(B.x, B.y, B.w, B.h);
      cx.fillStyle = '#1f4a36'; SC_RR(B.x + 200, B.y + 4, 240, 14, 4); cx.fill(); text('칠판', B.x + 320, B.y + 36, 'rgba(255,255,255,.5)', 16, 'center');
      for (let q = 0; q < 4; q++) { cx.fillStyle = '#6d8fae'; cx.fillRect(B.x, B.y + 70 + q * 120, 8, 80); }
      text('창문 닫힘', B.x + 16, B.y + 30, '#cfe8ff', 16, 'left');
      this.items.forEach((s) => { const e = s.ev != null && this.open[s.ev] ? this.ev[s.ev] : null; scStudent(s.x, s.y, s.k, e ? (e.no ? { no: 1 } : { hand: 1, n: s.o }) : (this.res && s.o <= 10 ? { hand: 1, n: s.o } : null)); });
    } else {
      cx.fillStyle = '#16324f'; cx.fillRect(B.x, B.y, B.w, B.h); cx.fillStyle = 'rgba(80,160,230,.45)'; cx.fillRect(B.x, B.y + 40, B.w, B.h - 40);
      text('위에서 본 넓은 수조 · 물', B.x + B.w / 2, B.y + 28, '#cfe8ff', 18, 'center');
      this.items.forEach((s) => { const sh = (s.ev != null && this.open[s.ev]) || this.res ? (s.ev != null ? this.ev[s.ev] : null) : null;
        cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.lineWidth = 1; cx.strokeRect(s.x - s.w / 2, s.y - s.h / 2, s.w, s.h);
        if (sh && !sh.no) { cx.fillStyle = ['rgba(150,60,210,.75)', 'rgba(150,60,210,.55)', 'rgba(150,60,210,.35)'][s.ev]; cx.fillRect(s.x - s.w / 2 + 2, s.y - s.h / 2 + 2, s.w - 4, s.h - 4);
          cx.save(); cx.beginPath(); cx.rect(s.x - s.w / 2 + 2, s.y - s.h / 2 + 2, s.w - 4, s.h - 4); cx.clip(); cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 2; for (let q = -s.h; q < s.w; q += 12 - s.ev * 2) { cx.beginPath(); cx.moveTo(s.x - s.w / 2 + q, s.y + s.h / 2); cx.lineTo(s.x - s.w / 2 + q + s.h, s.y - s.h / 2); cx.stroke(); } cx.restore();
          text(['1초', '3초', '6초'][s.ev], s.x, s.y + 7, '#fff', 18, 'center'); }
        if (sh && sh.no) text('✕', s.x, s.y + 8, 'rgba(255,255,255,.8)', 24, 'center'); });
    }
    /* 답한 뒤: 출발점과 퍼진 입자 (모든 방향) */
    if (this.res) {
      const u = Math.min(1, this.st / 1.6);
      for (let i = 0; i < 70; i++) { const a = i * 2.39996, r = Math.sqrt((i + 1) / 70) * 230 * u + 6 * Math.sin(this.st * 5 + i); const px = this.src.x + Math.cos(a) * r, py = this.src.y + Math.sin(a) * r;
        if (px < B.x || px > B.x + B.w || py < B.y || py > B.y + B.h) continue; cx.fillStyle = this.kind === 'class' ? 'rgba(255,192,98,.85)' : 'rgba(231,184,255,.9)'; cx.beginPath(); cx.arc(px, py, 4.5, 0, 6.283); cx.fill(); }
      if (this.kind === 'class') { cx.fillStyle = '#d8322f'; cx.beginPath(); cx.arc(this.src.x, this.src.y, 20, 0, 6.283); cx.fill(); cx.fillStyle = '#f7e7c4'; cx.beginPath(); cx.arc(this.src.x, this.src.y, 14, 0, 6.283); cx.fill(); }
      else { cx.fillStyle = '#7b2fc2'; cx.beginPath(); cx.arc(this.src.x, this.src.y, 12, 0, 6.283); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke(); }
      cx.strokeStyle = '#ffd60a'; cx.setLineDash([6, 5]); cx.lineWidth = 2; cx.beginPath(); cx.arc(this.src.x, this.src.y, SC_TOL, 0, 6.283); cx.stroke(); cx.setLineDash([]);
      { const lb = this.kind === 'class' ? '팝콘 통' : '잉크를 떨어뜨린 곳'; cx.font = '600 18px system-ui'; const tw = cx.measureText(lb).width + 18, ly = Math.min(this.src.y + SC_TOL + 22, B.y + B.h - 10); cx.fillStyle = 'rgba(10,12,18,.85)'; SC_RR(this.src.x - tw / 2, ly - 20, tw, 28, 8); cx.fill(); text(lb, this.src.x, ly, '#ffd60a', 18, 'center'); }
    }
    if (this.guess) { const g = this.guess; cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(g.x, g.y, 16, 0, 6.283); cx.moveTo(g.x - 24, g.y); cx.lineTo(g.x + 24, g.y); cx.moveTo(g.x, g.y - 24); cx.lineTo(g.x, g.y + 24); cx.stroke(); cx.strokeStyle = '#ff375f'; cx.lineWidth = 2; cx.beginPath(); cx.arc(g.x, g.y, 16, 0, 6.283); cx.stroke(); }
    cx.restore();
    cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; SC_RR(B.x, B.y, B.w, B.h, 14); cx.stroke();
    /* 증거 카드 */
    text(this.kind === 'class' ? '증거 · 냄새를 맡으면 손을 들어요' : '증거 · 색이 보이기 시작한 칸', 672, 82, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; SC_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1), b.x + 18, b.y + 32, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? e.t : '눌러서 열기', b.x + 18, b.y + 66, on ? '#fff' : '#aeaeb2', 22, 'left');
      if (on) text('판에 표시', b.x + b.w - 16, b.y + 34, '#8e8e93', 16, 'right'); });
    const ob = this.okB(), ready = this.guess && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; SC_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('여기가 출발점!', ob.x + ob.w / 2, ob.y + 60, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (!this.res) text(this.guess ? '' : '판을 눌러 출발점을 표시해요', ob.x + ob.w / 2, ob.y - 14, '#8e8e93', 18, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w / 2, ob.y - 14, this.res.good ? '#7cf29a' : '#ff8a80', 26, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 판에서 더 많이 틀렸는지, 증거를 몇 장 열었는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.scent = function () {
  const rc = SC_STAT.cl ? SC_STAT.clx / SC_STAT.cl : 0, rt = SC_STAT.tk ? SC_STAT.tkx / SC_STAT.tk : 0, avg = SC_STAT.hit ? SC_STAT.open / SC_STAT.hit : 0;
  if (!SC_STAT.clx && !SC_STAT.tkx) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  if (rc >= rt) return { weak: '교실 판(냄새)', hint: '냄새는 출발점에서 모든 방향으로 퍼져요. 먼저 손 든 학생 여러 명의 한가운데를 찍어요.' };
  return { weak: '수조 판(잉크)', hint: '잉크도 물속에서 모든 방향으로 퍼져요. 1초 칸과 3초 칸이 둘러싼 한가운데가 출발점이에요.' };
};
