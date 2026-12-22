/* ---------- 지권의 변화 8차시 · 사라진 대륙 맞추기 (손맛 조준: 대륙 조각을 끌고 돌려 옛 자리 맞히기) ----------
   바다 위에 놓인 대륙 옆으로, 떨어져 나온 조각 하나를 끌어 옮기고 노란 손잡이로 돌린 뒤 [여기야!].
   자리와 방향의 차이가 작을수록 점수(3·2·1·0점). 3점이 아니면 한 번 더 고칠 수 있음(−1점). 60초, 첫 판은 연습.
   단서: 해안선 모양 · 화석(식물 잎, 작은 파충류) · 산맥. 정답 자리(노란 점선)는 누른 뒤에만 보임.
   7차시(반 협동 보스전)와 다른 방식. 대륙 모양·옛 자리는 cr8-core.js(CR8). */
const PANG_STAT = { pos: 0, rot: 0, n: 0 };
/* v = [경도, 위도, 확대] 보는 곳. 조각은 가운데에서 너무 멀면 찌그러져 보이므로 가까운 곳에서 시작 */
/* v = [경도, 위도, 확대] 보는 곳, sp = 조각이 처음 놓이는 화면 자리(정답 자리와 먼 빈 곳, 가운데에서 너무 멀면 찌그러져 보임) */
const PANG_R = {
  sam: { k: 'sam', fix: ['afr'], v: [0, -12, 340], sp: [320, 390] },
  sam2: { k: 'sam', fix: ['afr', 'ant'], v: [10, -24, 310], sp: [330, 430] },
  afr: { k: 'afr', fix: ['sam'], v: [-2, -10, 320], sp: [320, 440] },
  ant: { k: 'ant', fix: ['afr', 'sam'], v: [16, -26, 305], sp: [880, 190] },
  ant2: { k: 'ant', fix: ['ind', 'aus'], v: [70, -28, 330], sp: [330, 430] },
  aus: { k: 'aus', fix: ['afr', 'ant'], v: [52, -27, 315], sp: [330, 440] },
  ind: { k: 'ind', fix: ['afr', 'ant', 'aus'], v: [52, -26, 320], sp: [880, 180] },
  nam: { k: 'nam', fix: ['eur', 'afr'], v: [-24, 30, 270], sp: [270, 420] }
};
const PANG_BTN = { go: { x: 868, y: 536, w: 214, h: 68 }, again: { x: 596, y: 536, w: 250, h: 68 }, next: { x: 868, y: 536, w: 214, h: 68 } };
const PANG_D = Math.PI / 180;
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="pangea"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="pangea"] .ghud,.gm[data-game="pangea"] .ghud *{font-size:30px!important}.gm[data-game="pangea"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="pangea"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="pangea"] .gnote{font-size:24px}.gm[data-game="pangea"] .gside .small{font-size:23px}' +
    '.gm[data-game="pangea"] .gb{min-height:68px;font-size:26px}.gm[data-game="pangea"].playing .ghow{display:none}' +
    '#sc-game[data-game="pangea"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="pangea"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PANG = { gate: true, id: 'pangea', title: '사라진 대륙 맞추기', link: '8차시 대륙의 옛 모습',
  how: '① 왼쪽 아래 조각을 끌어 옛 자리에 놓아요. ② 노란 손잡이로 돌려 방향을 맞춰요. ③ [여기야!]를 눌러요. 해안선 모양·화석·산맥이 이어지면 잘 맞은 거예요. 첫 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 자리와 방향이 가까울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 방향을 안 돌려서 틀렸어요. 다음에는 화석이 이어지는지 먼저 보고 손잡이를 돌릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, s, fill, col) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.stroke(); this.fit(s, b.x + b.w / 2, b.y + 45, b.w - 16, 32, col || '#fff', 900); },
  cover() {
    this.score = 0; this.cur = null; this.prac = false; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('사라진 대륙 맞추기', 550, 298, 660, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PANG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; PANG_STAT.pos = 0; PANG_STAT.rot = 0; PANG_STAT.n = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 조각을 끌고 손잡이로 돌려 봐요.' : '해안선과 화석이 이어지게 맞춰요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0 && !this.res.retry) { if (this.prac) { this.endPrac(); return false; } this.next(); } } }
      else if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 조각 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PANG._pracDone) return; PANG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    const C = window.CR8; this.round++; this.res = null; this.tries = 0; this.got = 0; this.drag = null; if (!C) return;
    if (this.prac) this.cur = PANG_R.sam;
    else {
      if (!this.bag.length) this.bag = ['ant', 'aus', 'nam', 'ind', 'afr', 'sam2', 'ant2', 'sam'].map((k, i) => [i < 4 ? Math.random() : 1 + Math.random(), k]).sort((a, b) => b[0] - a[0]).map((v) => v[1]);
      this.cur = PANG_R[this.bag.pop()];
      if (this.round > 1) msg('');
    }
    const c = this.cur; this.pr = C.laea(c.v[0], c.v[1], c.v[2], 620, 318);
    const t = C.pose(this.pr, c.k, C.fitQ(c.k)); this.tg = t;
    const off = (70 + Math.random() * 90) * (Math.random() < .5 ? -1 : 1) * PANG_D;
    this.pos = this.pr.inv(c.sp[0], c.sp[1]); this.th = t.th + off; this.setq();
  },
  setq() { this.q = window.CR8.place(this.pr, this.cur.k, this.pos, this.th); },
  knob() { return window.CR8.knobPos(this.pr, this.cur.k, this.q, this.th, 104, 1100, 619); },
  judge() {
    const C = window.CR8, dp = C.ang(this.pos, this.tg.p), da = C.dth(this.th, this.tg.th);
    let pts = dp <= 4 && da <= 12 ? 3 : dp <= 8 && da <= 22 ? 2 : dp <= 14 && da <= 36 ? 1 : 0;
    this.tries++;
    const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got);
    this.got += add; this.score += add;
    const retry = !this.prac && this.tries < 2 && pts < 3;
    if (!this.prac && !retry) { if (this.got > 0) this.hit++; if (pts < 3) { PANG_STAT.n++; if (dp > 8) PANG_STAT.pos++; else PANG_STAT.rot++; } }
    this.res = { pts, add, dp, da, retry };
    const why = dp > 8 ? (da > 22 ? '자리와 방향이 모두 달라요' : '방향은 좋아요. 자리를 더 가까이') : da > 22 ? '자리는 좋아요. 방향을 더 돌려요' : '거의 다 왔어요';
    if (pts === 3) msg('딱 맞았어요! +' + add + '점', 'ok'); else msg(why + (add ? ' (+' + add + '점)' : ''), pts ? 'ok' : 'no');
    this.pause = pts === 3 ? 1.8 : 3.2;
  },
  down(e) {
    if (this.done || !this.cur) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) {
      if (this.res.retry) { if (hit(PANG_BTN.again)) { this.res = null; msg('고쳐서 다시 눌러요.', ''); } else if (hit(PANG_BTN.next)) { if (this.got > 0) this.hit++; PANG_STAT.n++; if (this.res.dp > 8) PANG_STAT.pos++; else PANG_STAT.rot++; this.next(); msg(''); } }
      return;
    }
    if (hit(PANG_BTN.go)) { this.judge(); return; }
    const K = this.knob(); if (Math.hypot(p.x - K.x, p.y - K.y) < 46) { this.drag = { m: 'rot', cx: K.cx, cy: K.cy }; return; }
    const C = window.CR8, xy = this.pr.p(this.pos);
    if (C.hit(this.cur.k, this.q, this.pr, p.x, p.y) || Math.hypot(p.x - xy[0], p.y - xy[1]) < 60) this.drag = { m: 'move', dx: p.x - xy[0], dy: p.y - xy[1] };
  },
  move(e) {
    const d = this.drag; if (!d || this.res) return; const p = this.p(e);
    if (d.m === 'rot') this.th = Math.atan2(-(p.y - d.cy), p.x - d.cx) - Math.PI / 2;
    else this.pos = this.pr.inv(Math.max(30, Math.min(1070, p.x - d.dx)), Math.max(70, Math.min(600, p.y - d.dy)));
    this.setq();
  },
  up() { this.drag = null; },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    const C = window.CR8;
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '조각 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    if (!C) { cx.restore(); return; }
    C.sea(cx, 1100, 619);
    if (!this.cur) { const pr = C.gview(300, 560, 300); C.graticule(cx, pr); C.piece(cx, 'afr', C.fitQ('afr'), pr); C.piece(cx, 'sam', C.slerp(C.I, C.fitQ('sam'), .35), pr); C.piece(cx, 'aus', C.slerp(C.I, C.fitQ('aus'), .4), pr); cx.restore(); return; }
    const pr = this.pr, c = this.cur; C.graticule(cx, pr);
    const marks = (kk, q) => { C.fossils(cx, kk, q, pr, { size: 24 }); if (kk === 'nam' || kk === 'eur') C.mountains(cx, kk, q, pr, 15); };
    c.fix.forEach((f) => { C.piece(cx, f, C.fitQ(f), pr); });
    c.fix.forEach((f) => { marks(f, C.fitQ(f)); const xy = pr.p(C.qrot(C.fitQ(f), C.P[f].c)); if (xy[0] > 60 && xy[0] < 1040 && xy[1] > 70 && xy[1] < 520) C.name(cx, C.NAME[f], xy[0], xy[1] + 8, 26); });
    C.piece(cx, c.k, this.q, pr, { lift: !this.res, glow: '#ffd60a' }); marks(c.k, this.q);
    const xy = pr.p(this.pos); C.name(cx, C.NAME[c.k], xy[0], xy[1] + 8, 27);
    if (this.res && !this.res.retry) { cx.save(); cx.setLineDash([12, 9]); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); C.P[c.k].land.forEach((r) => { r.forEach((v, i) => { const a = pr.p(C.qrot(C.fitQ(c.k), v)); if (i) cx.lineTo(a[0], a[1]); else cx.moveTo(a[0], a[1]); }); cx.closePath(); }); cx.stroke(); cx.restore(); C.pill(cx, '노란 점선 = 옛 자리', 170, 596, '#ffd60a', 24); }
    if (!this.res) { C.knob(cx, this.knob()); this.box(PANG_BTN.go, '여기야!', '#0a84ff'); }
    else if (this.res.retry) { this.box(PANG_BTN.again, '한 번 더 (−1점)', '#0a84ff'); this.box(PANG_BTN.next, '다음 조각', '#2c2c2e'); }
    if (this.res) C.pill(cx, this.res.pts === 3 ? '딱 맞았어요! +' + this.res.add + '점' : this.res.pts ? '가까워요! +' + this.res.add + '점' : '조금 더!', 190, 96, this.res.pts ? '#7cf29a' : '#ffb4a8', 34);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pangea = function () {
  const S = PANG_STAT;
  if (S.rot && S.rot >= S.pos) return { weak: '방향 맞추기', hint: '해안선이 마주 보는 쪽을 먼저 정하고, 손잡이로 화석이 이어지게 돌려요.' };
  if (S.pos) return { weak: '자리 맞추기', hint: '같은 화석이 있는 곳, 이어지는 산맥이 만나는 곳을 먼저 찾아요.' };
  return { hint: '옛 자리를 모두 잘 찾았어요.' };
};
