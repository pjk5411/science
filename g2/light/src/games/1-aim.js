/* ---------- 빛과 파동 1차시 · 빛 배달 (손맛 조준: 빛이 닿을 곳을 끌어 정하고 발사해 별·물고기 맞히기) ----------
   거울 판: 광원에서 나온 빛이 거울의 어느 곳에 닿아야 별에 가는지 (입사각 = 반사각)
   물 판: 물 표면의 어느 곳에 닿아야 물속 물고기에게 가는지 (공기 → 물 굴절, 물의 굴절률 1.333)
   발사 전에는 조준선(들어가는 빛의 길)만 보이고, 반사·굴절한 길·법선·각도는 발사한 뒤에만 보임.
   빗나간 거리로 3·2·1·0점. 3점이 아니면 한 번 더 고칠 수 있음(−1점). 60초, 첫 판은 연습. */
const AIM_STAT = { mirror: 0, water: 0 };
const AIM_BTN = { go: { x: 868, y: 546, w: 214, h: 62 }, again: { x: 606, y: 546, w: 250, h: 62 }, next: { x: 868, y: 546, w: 214, h: 62 } };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="aim"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="aim"] .ghud,.gm[data-game="aim"] .ghud *{font-size:30px!important}.gm[data-game="aim"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="aim"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="aim"] .gnote{font-size:24px}.gm[data-game="aim"] .gside .small{font-size:23px}' +
    '.gm[data-game="aim"] .gb{min-height:68px;font-size:26px}.gm[data-game="aim"].playing .ghow{display:none}' +
    '#sc-game[data-game="aim"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="aim"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const AIM = { gate: true, id: 'aim', title: '빛 배달', link: '1차시 빛이 가는 길',
  how: '① 노란 손잡이를 끌어 빛이 거울이나 물 표면에 닿을 곳을 정해요. ② [발사!]를 눌러요. ③ 거울 판은 별, 물 판은 물고기 모양 과녁에 빛을 보내요. 첫 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 과녁 가운데에 가까울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 물 판에서 과녁을 똑바로 겨눴더니 빗나갔어요. 물에서는 꺾이니까 더 멀리 겨눌래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, s, fill) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.stroke(); this.fit(s, b.x + b.w / 2, b.y + 42, b.w - 16, 30, '#fff', 900); },
  tag(s, x, y, col, px) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const w = cx.measureText(s).width + 22; cx.fillStyle = 'rgba(5,10,18,.9)'; cx.beginPath(); cx.roundRect(x - w / 2, y - px, w, px * 1.42, 10); cx.fill(); cx.fillStyle = col; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  cover() {
    this.score = 0; this.R = null; this.prac = false; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('빛 배달', 550, 298, 660, 70, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !AIM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; AIM_STAT.mirror = 0; AIM_STAT.water = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 손잡이를 끌고 [발사!]를 눌러요.' : '빛이 가는 길을 생각하며 겨눠요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0 && !this.res.retry) { if (this.prac) { this.endPrac(); return false; } this.next(); } } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 과녁 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (AIM._pracDone) return; AIM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 조준점 ax 에서 과녁 깊이(높이)까지 갔을 때의 x */
  land(R, ax) {
    const t1 = Math.atan((ax - R.sx) / (R.line - R.sy));
    if (R.kind === 'mirror') return ax + Math.tan(t1) * (R.line - R.ty);
    const t2 = Math.asin(Math.sin(t1) / 1.333); return ax + Math.tan(t2) * (R.ty - R.line);
  },
  solve(R) { let lo = Math.min(R.sx, R.tx), hi = Math.max(R.sx, R.tx); const up = this.land(R, hi) > this.land(R, lo); for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if ((this.land(R, m) < R.tx) === up) lo = m; else hi = m; } return (lo + hi) / 2; },
  next() {
    this.round++; this.res = null; this.tries = 0; this.got = 0; this.drag = false; if (this.round > 1) msg('');
    const rnd = (a, b) => a + Math.random() * (b - a), flip = Math.random() < .5, mx = (x) => flip ? 1100 - x : x;
    const water = !this.prac && this.round % 2 === 0;
    const R = water ? { kind: 'water', line: 250, sx: mx(rnd(110, 210)), sy: rnd(80, 130), tx: mx(rnd(760, 920)), ty: rnd(430, 505) }
      : { kind: 'mirror', line: 500, sx: mx(rnd(110, 210)), sy: rnd(100, 260), tx: mx(rnd(720, 960)), ty: rnd(100, 340) };
    this.R = R; R.ans = this.solve(R);
    let a; do { a = rnd(Math.min(R.sx, R.tx) + 40, Math.max(R.sx, R.tx) - 40); } while (Math.abs(a - R.ans) < 140);
    this.ax = a;
  },
  judge() {
    const R = this.R, hx = this.land(R, this.ax), d = Math.abs(hx - R.tx);
    const pts = d <= 28 ? 3 : d <= 60 ? 2 : d <= 110 ? 1 : 0;
    this.tries++;
    const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got);
    this.got += add; this.score += add;
    const retry = !this.prac && this.tries < 2 && pts < 3;
    if (!retry) this.close(pts);
    this.res = { pts, add, hx, retry, t: 0 };
    if (pts === 3) msg('정확해요! +' + add + '점', 'ok');
    else msg((R.kind === 'water' ? '물속에서는 법선 쪽으로 꺾여요. ' : '들어간 각과 나온 각을 비교해 봐요. ') + (add ? '(+' + add + '점)' : ''), pts ? 'ok' : 'no');
    this.pause = pts === 3 ? 2.2 : 3.4;
  },
  close(pts) { if (this.prac) return; if (this.got > 0) this.hit++; if (pts < 2) AIM_STAT[this.R.kind]++; },
  down(e) {
    if (this.done || !this.R) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) {
      if (this.res.retry) { if (hit(AIM_BTN.again)) { this.res = null; msg('손잡이를 옮겨 다시 쏴요.', ''); } else if (hit(AIM_BTN.next)) { this.close(this.res.pts); this.next(); msg(''); } }
      return;
    }
    if (hit(AIM_BTN.go)) { this.judge(); return; }
    if (Math.abs(p.y - this.R.line) < 80) { this.drag = true; this.set(p.x); }
  },
  set(x) { this.ax = Math.max(30, Math.min(1070, x)); },
  move(e) { if (this.drag && !this.res) this.set(this.p(e).x); },
  up() { this.drag = false; },
  beam(x1, y1, x2, y2, a) { cx.save(); cx.globalAlpha = a == null ? 1 : a; cx.lineCap = 'round'; [['rgba(255,90,70,.28)', 16], ['#ff5a46', 6], ['#ffd9d2', 2]].forEach(([c, w]) => { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); }); cx.restore(); },
  star(x, y, r, col) { cx.fillStyle = col; cx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; cx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } cx.closePath(); cx.fill(); },
  fish(x, y, col) { cx.fillStyle = col; cx.beginPath(); cx.ellipse(x, y, 34, 20, 0, 0, 7); cx.fill(); cx.beginPath(); cx.moveTo(x + 28, y); cx.lineTo(x + 54, y - 20); cx.lineTo(x + 54, y + 20); cx.closePath(); cx.fill(); cx.fillStyle = '#12202e'; cx.beginPath(); cx.arc(x - 18, y - 5, 4.5, 0, 7); cx.fill(); },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '과녁 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const R = this.R;
    if (!R) { this.star(880, 170, 46, '#ffd60a'); this.fish(240, 470, '#ffb36b'); cx.restore(); return; }
    if (R.kind === 'water') { const g = cx.createLinearGradient(0, R.line, 0, 619); g.addColorStop(0, 'rgba(70,160,235,.38)'); g.addColorStop(1, 'rgba(30,90,170,.55)'); cx.fillStyle = g; cx.fillRect(0, R.line, 1100, 400); cx.fillStyle = 'rgba(200,235,255,.85)'; cx.fillRect(0, R.line - 2, 1100, 4); this.tag('물 표면', R.sx < 550 ? 1030 : 70, R.line - 18, '#9fd3ff', 26); }
    else { cx.fillStyle = '#bfe0ef'; cx.fillRect(20, R.line, 1060, 12); cx.strokeStyle = 'rgba(160,190,210,.55)'; cx.lineWidth = 3; for (let x = 30; x < 1070; x += 34) { cx.beginPath(); cx.moveTo(x + 16, R.line + 14); cx.lineTo(x, R.line + 34); cx.stroke(); } this.tag('거울', R.sx < 550 ? 60 : 1040, R.line - 18, '#bfe6ff', 26); }
    if (R.kind === 'water') this.fish(R.tx, R.ty, this.res && this.res.pts === 3 ? '#7cf29a' : '#ffb36b'); else this.star(R.tx, R.ty, 34, this.res && this.res.pts === 3 ? '#7cf29a' : '#ffd60a');
    /* 광원 */
    const an = Math.atan2(R.line - R.sy, this.ax - R.sx);
    cx.save(); cx.translate(R.sx, R.sy); cx.rotate(an); cx.fillStyle = '#6d7789'; cx.beginPath(); cx.roundRect(-58, -22, 60, 44, 9); cx.fill(); cx.fillStyle = '#ffd60a'; cx.fillRect(-4, -9, 10, 18); cx.restore();
    if (!this.res && !this.done) {
      cx.save(); cx.setLineDash([12, 10]); cx.strokeStyle = '#ff8a75'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(R.sx, R.sy); cx.lineTo(this.ax, R.line); cx.stroke(); cx.restore();
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(this.ax, R.line, 20, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.stroke();
      this.box(AIM_BTN.go, '발사!', '#0a84ff');
      this.tag('◀ 손잡이를 끌어요 ▶', Math.max(160, Math.min(940, this.ax)), R.line + 62, '#ffd60a', 24);
    } else if (this.res) {
      const u = Math.min(1, this.res.t / .7), u1 = Math.min(1, u * 2), u2 = Math.max(0, u * 2 - 1);
      cx.save(); cx.setLineDash([10, 9]); cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(this.ax, R.line - 150); cx.lineTo(this.ax, R.kind === 'water' ? R.line + 150 : R.line); cx.stroke(); cx.restore();
      this.beam(R.sx, R.sy, R.sx + (this.ax - R.sx) * u1, R.sy + (R.line - R.sy) * u1);
      if (u2 > 0) this.beam(this.ax, R.line, this.ax + (this.res.hx - this.ax) * u2, R.line + (R.ty - R.line) * u2);
      if (u >= 1) {
        const t1 = Math.round(Math.abs(Math.atan((this.ax - R.sx) / (R.line - R.sy))) * 180 / Math.PI), t2 = R.kind === 'water' ? Math.round(Math.asin(Math.sin(t1 * Math.PI / 180) / 1.333) * 180 / Math.PI) : t1;
        this.tag(R.kind === 'water' ? '입사각 ' + t1 + '° → 굴절각 ' + t2 + '°' : '입사각 ' + t1 + '° = 반사각 ' + t2 + '°', 550, 66, '#7cf29a', 30);
      }
      if (this.res.retry) { this.box(AIM_BTN.again, '한 번 더 (−1점)', '#0a84ff'); this.box(AIM_BTN.next, '다음 과녁', '#2c2c2e'); }
      this.tag(this.res.pts === 3 ? '정확해요! +' + this.res.add + '점' : this.res.pts ? '가까워요! +' + this.res.add + '점' : '빗나갔어요', 160, 596, this.res.pts ? '#7cf29a' : '#ffb4a8', 28);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.aim = function () {
  const S = AIM_STAT;
  if (S.water && S.water >= S.mirror) return { weak: '물에서 꺾이는 길', hint: '물속에서는 빛이 법선 쪽으로 꺾여요. 똑바로 겨눌 때보다 표면의 더 먼 곳을 겨눠요.' };
  if (S.mirror) return { weak: '거울에서 되돌아 나오는 길', hint: '닿는 점에 법선을 떠올리고, 양쪽 각이 같아지는 곳을 찾아요.' };
  return { hint: '빛이 가는 길을 잘 읽었어요.' };
};
