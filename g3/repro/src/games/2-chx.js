/* ---------- 생식과 유전 2차시 · 염색체 짝 수사대 (사건 추리: 증거를 적게 열수록 높은 점수) ----------
   핵심 관계: 상동염색체는 크기와 모양이 같고, 같은 자리에 같은 생김새를 결정하는 유전자가 있다. 유전정보는 다를 수 있다.
   증거 1·2·3·4장 → 4·3·2·1점, 증거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 연습 2문제. 그림은 rp2-core.js(RP2) */
const CH_STAT = { guess: 0, look: 0, info: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="chx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="chx"] .ghud,.gm[data-game="chx"] .ghud *{font-size:30px!important}.gm[data-game="chx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="chx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="chx"] .gnote{font-size:24px}.gm[data-game="chx"] .gside .small{font-size:23px}' +
    '.gm[data-game="chx"] .gb{min-height:68px;font-size:26px}.gm[data-game="chx"].playing .ghow{display:none}' +
    '#sc-game[data-game="chx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="chx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const CH_TR = { '몸 색': ['갈색', '검은'], '날개 모양': ['긴', '흔적'], '눈 색': ['갈색', '주홍'], '털 모양': ['곧은', '굽은'] };
const CH_EV = ['길이', '잘록한 곳', '유전자 자리', '유전정보'];
const chPick = (a) => a[Math.random() * a.length | 0];
const chShuf = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
/* 염색체 = {len 0~2, cen 0~1, tr:[위 생김새, 아래 생김새], al:[0|1,0|1]} */
function chMake() {
  const names = Object.keys(CH_TR);
  const X = { len: Math.random() * 3 | 0, cen: Math.random() * 2 | 0, tr: chShuf(names).slice(0, 2), al: [Math.random() * 2 | 0, Math.random() * 2 | 0] };
  const copy = () => ({ len: X.len, cen: X.cen, tr: X.tr.slice(), al: X.al.slice() });
  const ans = copy(); const flip = Math.random() * 2 | 0; ans.al[flip] = 1 - ans.al[flip];   /* 짝: 유전정보는 다를 수 있음 */
  const change = (o, k) => {
    if (k === 0) o.len = (o.len + 1 + (Math.random() * 2 | 0)) % 3;
    else if (k === 1) o.cen = 1 - o.cen;
    else { const rest = names.filter((n) => X.tr.indexOf(n) < 0); o.tr[Math.random() * 2 | 0] = chPick(rest); }
  };
  const kinds = chShuf([0, 1, 2]);
  const many = Math.random() < .5;   /* 두 가지가 다른 후보가 섞이면 증거 2장으로 풀리는 판 */
  const D = [0, 1, 2].map((i) => { const o = copy(); change(o, kinds[i]); if (many && i > 0) change(o, kinds[0]); if (i && Math.random() < .5) o.al = ans.al.slice(); return o; });
  const list = chShuf([ans].concat(D));
  return { X, list, a: list.indexOf(ans) };
}
function chFits(q, open) {
  return q.list.map((o) => (!open[0] || o.len === q.X.len) && (!open[1] || o.cen === q.X.cen) && (!open[2] || (o.tr[0] === q.X.tr[0] && o.tr[1] === q.X.tr[1])));
}
const CH_LEN = [150, 188, 226], CH_CEN = [.5, .28];
const CHX = { gate: true, id: 'chx', title: '염색체 짝 수사대', link: '2차시 염색체와 유전자',
  how: '① 가려진 염색체 X의 증거 카드를 필요한 만큼만 열어요. ② X의 상동염색체를 A~D에서 골라요. 증거를 적게 열고 맞히면 4·3·2·1점, 틀리면 −1점이에요.',
  note: '가상의 생물 염색체 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 유전정보가 똑같은 것을 골랐는데, 크기와 모양, 유전자 자리를 먼저 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 3; cx.stroke(); } },
  EVB: [0, 1, 2, 3].map((i) => ({ x: 14, y: 96 + i * 130, w: 292, h: 120 })),
  CAND: [0, 1, 2, 3].map((i) => ({ x: 322 + i * 193, y: 96, w: 185, h: 510 })),
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.RP2; if (S) { S.pairArt(cx, 130, 320, 0, S.VIOLET, 1.3); S.pairArt(cx, 970, 320, 1, S.VIOLET, 1.3); }
    this.fit('염색체 짝 수사대', 550, 260, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 360, 640, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !CHX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; CH_STAT.guess = 0; CH_STAT.look = 0; CH_STAT.info = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열어 봐요.' : '증거를 열고, 짝을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '찾은 짝 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CHX._pracDone) return; CHX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.cur = chMake(); this.open = [false, false, false, false]; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (inb(this.EVB[i])) { if (!this.open[i]) { this.open[i] = true; msg(CH_EV[i] + ' 증거를 열었어요.'); } this.draw(); return; }
    for (let i = 0; i < 4; i++) if (inb(this.CAND[i])) {
      const n = this.open.filter(Boolean).length;
      if (!n) { msg('증거를 한 장 이상 열어요!', 'no'); return; }
      const ok = i === this.cur.a, sure = chFits(this.cur, this.open).filter(Boolean).length === 1;
      const add = ok ? (sure ? 5 - n : 1) : -1;
      if (!this.prac) { this.score += add; if (ok) { this.hit++; if (!sure) CH_STAT.guess++; if (this.open[3]) CH_STAT.info++; } else CH_STAT.look++; }
      this.res = { ok, sure, pick: i }; this.pause = 2.8;
      msg((ok ? (sure ? '맞았어요 ' : '맞았지만 증거가 모자랐어요 ') : '아쉬워요 ') + (add >= 0 ? '+' : '−') + Math.abs(add) + '점', ok ? 'ok' : 'no'); this.draw(); return;
    }
  },
  evidence(i, b) {
    const S = window.RP2, X = this.cur.X, on = this.open[i];
    this.box(b.x, b.y, b.w, b.h, on ? '#1b3450' : '#243449', on ? '#4cc9f0' : '#ffd60a', on ? 3 : 2);
    this.fit(CH_EV[i], b.x + 74, b.y + 34, 132, 28, '#9fd3ff', 900);
    if (!on) { this.fit('눌러서 열기', b.x + b.w / 2, b.y + 86, b.w - 20, 30, '#ffd60a'); return; }
    const mx = b.x + 214;
    if (i === 0) { const h = CH_LEN[X.len] * .44; cx.strokeStyle = '#fff'; cx.lineWidth = 4; const y0 = b.y + 60 - h / 2; [[mx, y0, mx, y0 + h], [mx - 14, y0, mx + 14, y0], [mx - 14, y0 + h, mx + 14, y0 + h]].forEach((v) => { cx.beginPath(); cx.moveTo(v[0], v[1]); cx.lineTo(v[2], v[3]); cx.stroke(); }); this.fit(['짧은 편', '중간', '긴 편'][X.len], b.x + 76, b.y + 86, 130, 32); }
    if (i === 1) { this.fit(['가운데', '위쪽'][X.cen], b.x + 76, b.y + 86, 130, 32); S.chrom(cx, mx, b.y + 10, { len: 100, w: 22, cen: CH_CEN[X.cen] }); }
    if (i === 2) X.tr.forEach((t, j) => this.fit((j ? '아래: ' : '위: ') + t, b.x + b.w / 2, b.y + 70 + j * 36, b.w - 20, 28));
    if (i === 3) X.tr.forEach((t, j) => this.fit(CH_TR[t][X.al[j]] + ' (' + t + ')', b.x + b.w / 2, b.y + 70 + j * 36, b.w - 20, 28));
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const q = this.cur, r = this.res, S = window.RP2; if (!S || !q) { cx.restore(); return; }
    this.fit('가려진 염색체 X의 상동염색체는?', 550, 80, 1060, 34, '#ffd60a', 900);
    this.EVB.forEach((b, i) => this.evidence(i, b));
    this.CAND.forEach((b, i) => {
      const o = q.list[i], good = r && i === q.a, bad = r && i === r.pick && !r.ok;
      this.box(b.x, b.y, b.w, b.h, good ? '#163f26' : bad ? '#4a2020' : '#14263a', good ? '#30d158' : bad ? '#ff6b6b' : '#3b5572', good || bad ? 5 : 2);
      this.fit('ABCD'[i] + (good ? ' ✓' : ''), b.x + b.w / 2, b.y + 44, b.w - 16, 40, '#fff', 900);
      const len = CH_LEN[o.len], top = b.y + 66 + (226 - len) / 2;
      S.chrom(cx, b.x + b.w / 2, top, { len: len, w: 36, cen: CH_CEN[o.cen], bands: [{ u: .16, h: .08, col: S.GC[0] }, { u: .8, h: .08, col: S.GC[1] }] });
      o.tr.forEach((t, j) => { const y = b.y + 312 + j * 96; this.box(b.x + 8, y, b.w - 16, 88, '#0c1824', S.GC[j], 3); this.fit((j ? '아래 · ' : '위 · ') + t, b.x + b.w / 2, y + 34, b.w - 30, 24, S.GC[j]); this.fit(CH_TR[t][o.al[j]] + ' 유전자', b.x + b.w / 2, y + 70, b.w - 30, 28); });
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.chx = function () {
  const S = CH_STAT;
  if (!S.guess && !S.look && !S.info) return { hint: '크기와 모양, 유전자 자리를 잘 비교했어요.' };
  if (S.look >= S.guess && S.look >= S.info) return { weak: '상동염색체 찾기', hint: '상동염색체는 크기와 모양이 같고, 같은 자리에 같은 생김새를 결정하는 유전자가 있어요.' };
  if (S.guess >= S.info) return { weak: '증거 확인하기', hint: '후보가 하나만 남는지 확인한 뒤 골라요.' };
  return { weak: '유전정보 증거', hint: '상동염색체의 유전정보는 서로 다를 수 있어서, 짝을 찾는 데에는 크기·모양·유전자 자리를 먼저 봐요.' };
};
