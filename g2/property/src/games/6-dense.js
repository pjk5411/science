/* ---------- 물질의 특성 6차시 · 밀도 딱 중간! (손맛 조준) ----------
   비커마다 섞인 고체 두 가지와 밀도(범위)가 나옴. 액체는 물(1.00 g/mL)에서 시작.
   「소금 넣기」 단추를 꾹 누르면 액체의 밀도가 올라가고, 「에탄올 붓기」 단추를 꾹 누르면 내려감(누를수록 빨라짐). 물 그대로가 좋으면 「이대로 저어요」.
   손을 떼면 저어 본 뒤 고체마다 액체보다 밀도가 작으면 뜨고 크면 가라앉음 → 두 고체가 나뉘었는지 보임.
   점수(한 비커): 액체의 밀도가 두 고체 밀도 사이(만들 수 있는 범위 안)의 가운데 절반이면 5점 · 사이면 3점 · 아니면 0점.
   5점이 아니면 결과를 보고 새 비커로 한 번 더(두 번째는 −1점), 둘 중 높은 점수. 맨 처음 한 비커는 연습, 본 게임 여섯 비커(최고 30점).
   핵심 관계: 고체를 녹이지 않으면서 밀도가 두 고체의 중간인 액체에 넣어야 나뉜다. 밀도 띠(정답 구간)는 손을 뗀 뒤에만 보임.
   밀도는 지도서 보충 표(PP·PS·PET·HDPE·LDPE)와 예시값(달걀·톱밥·모래). 소금물은 약 1.21까지(포화), 에탄올 섞은 물은 약 0.86까지 만듦.
   4차시 보스전·5차시 사건 추리와 다른 방식. 2차시 손맛 조준과는 이웃 차시가 아님. */
const DE_STAT = { dir: 0, band: 0, over: 0, near: 0 };
const DE_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const DE_HS = (i) => { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); };
const DE_MIN = 0.86, DE_MAX = 1.21, DE_G0 = 0.85, DE_G1 = 1.25;
const DE_POOL = [
  { a: { n: 'PP', f: '폴리프로필렌', lo: .90, hi: .92, col: '#ffd166' }, b: { n: 'PS', f: '폴리스타이렌', lo: 1.05, hi: 1.07, col: '#9fd3ff' } },
  { a: { n: 'PS', f: '폴리스타이렌', lo: 1.05, hi: 1.07, col: '#9fd3ff' }, b: { n: 'PET', f: '페트', lo: 1.38, hi: 1.40, col: '#ff9f80' } },
  { a: { n: 'LDPE', f: '저밀도 폴리에틸렌', lo: .91, hi: .93, col: '#c3a5ff' }, b: { n: 'HDPE', f: '고밀도 폴리에틸렌', lo: .95, hi: .97, col: '#7cf29a' } },
  { a: { n: '톱밥', f: '나무 가루', lo: .40, hi: .60, col: '#d9b36a' }, b: { n: '모래', f: '모래 알갱이', lo: 2.5, hi: 2.7, col: '#b89b7a' } },
  { a: { n: 'PP', f: '폴리프로필렌', lo: .90, hi: .92, col: '#ffd166' }, b: { n: 'HDPE', f: '고밀도 폴리에틸렌', lo: .95, hi: .97, col: '#7cf29a' } },
  { a: { n: '오래된 달걀', f: '예시값', lo: 1.02, hi: 1.04, col: '#f1dcc0' }, b: { n: '신선한 달걀', f: '예시값', lo: 1.08, hi: 1.09, col: '#ffe8c8' } }
];
const DE_PRAC = { a: { n: '오래된 달걀', f: '예시값', lo: 1.02, hi: 1.04, col: '#f1dcc0' }, b: { n: '신선한 달걀', f: '예시값', lo: 1.08, hi: 1.09, col: '#ffe8c8' } };
const DE_BTN = [{ x: 870, y: 70, w: 218, h: 184, k: 'up' }, { x: 870, y: 266, w: 218, h: 184, k: 'dn' }, { x: 870, y: 462, w: 218, h: 104, k: 'keep' }];
const DEG = { gate: true, id: 'dense', n: 6, title: '밀도 딱 중간!', link: '6차시 밀도·용해도 차를 이용한 분리',
  how: '비커마다 섞인 고체 두 가지와 밀도가 나와요. 액체는 물(1.00)에서 시작해요. 「소금 넣기」를 꾹 누르면 액체의 밀도가 커지고, 「에탄올 붓기」를 꾹 누르면 작아져요(누를수록 빨라져요). 손을 떼면 저어서 하나는 뜨고 하나는 가라앉는지 봐요. 두 고체 밀도의 딱 중간이면 5점! 물 그대로가 좋으면 「이대로 저어요」를 눌러요. 맨 처음 한 비커는 연습이에요.',
  note: '기록 기준: 여섯 비커에서 모은 점수예요(최고 30점). 높을수록 위예요. 고체를 녹이지 않는 액체만 써요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 신선한 달걀이 무거우니까 소금을 많이 넣었다가 둘 다 떠 버렸어요. 다음엔 두 달걀 밀도의 가운데 숫자를 먼저 정하고 손을 뗄래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !DEG._pracDone;
    if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else Object.keys(DE_STAT).forEach((k) => { DE_STAT[k] = 0; });
    this.seq = this.prac ? [DE_PRAC] : DE_POOL.slice().sort(() => Math.random() - .5); this.N = this.seq.length; this.r = 0; this.five = 0; this.score = 0; this.t = 0; this.done = false; this.newRound();
    msg(this.prac ? '연습이에요(기록 없음). 두 달걀 밀도의 가운데를 노려요.' : '두 고체 밀도의 가운데 숫자를 먼저 정해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.phase === 'aim' && this.hold) { this.ht += dt; const v = (.015 + .055 * this.ht) * dt; this.rho = this.hold === 'up' ? Math.min(DE_MAX, this.rho + v) : Math.max(DE_MIN, this.rho - v); this.pourT += dt; }
      if (this.phase === 'mix') { this.anim += dt / 1.2; if (this.anim >= 1) { this.anim = 1; this.phase = 'settle'; this.anim2 = 0; } }
      else if (this.phase === 'settle') { this.anim2 += dt / 1.1; if (this.anim2 >= 1) { this.anim2 = 1; this.judge(); } }
      else if (this.phase === 'next') { this.wait += dt; if (this.wait > 2.8) { if (this.r >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '여섯 비커 · 한 번에 5점 ' + this.five + '번'); return false; } this.newRound(); } }
      this.draw(); });
  },
  endPrac() { if (DEG._pracDone) return; DEG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newRound() {
    const c = this.seq[this.r++]; this.cur = c;
    const L = Math.max(c.a.hi, DE_MIN), Hh = Math.min(c.b.lo, DE_MAX); c.L = L; c.Hh = Hh; c.mid = (L + Hh) / 2;
    c.pcs = []; for (let i = 0; i < 12; i++) { const s = i % 2 ? c.b : c.a, h = DE_HS(i * 7 + this.r * 3); c.pcs.push({ heavy: i % 2 === 1, d: s.lo + (s.hi - s.lo) * h, x: DE_HS(i * 13 + this.r) - .5, y0: DE_HS(i * 5 + this.r * 9), rot: h * 6 }); }
    this.shot = 0; this.best = 0; this.newBeaker();
  },
  newBeaker() { this.rho = 1.0; this.hold = null; this.ht = 0; this.pourT = 0; this.used = null; this.phase = 'aim'; this.anim = 0; this.anim2 = 0; this.wait = 0; this.res = null; },
  pts(r) { const c = this.cur; if (!(r > c.a.hi && r < c.b.lo)) return 0; return Math.abs(r - c.mid) <= (c.Hh - c.L) / 4 ? 5 : 3; },
  release() { if (this.phase !== 'aim' || !this.hold) return; this.used = this.hold; this.hold = null; this.phase = 'mix'; this.anim = 0; this.shot++; },
  keep() { if (this.phase !== 'aim') return; this.used = 'keep'; this.phase = 'mix'; this.anim = 0; this.shot++; },
  judge() {
    const c = this.cur, r = this.rho, p = this.pts(r), got = this.shot === 1 ? p : Math.max(this.best, p - 1);
    this.best = Math.max(this.best, got);
    const lightUp = c.pcs.filter((q) => !q.heavy && q.d < r).length, heavyUp = c.pcs.filter((q) => q.heavy && q.d < r).length;
    let why = '';
    if (p === 0) {
      const needUp = c.mid > 1.0 + .005, needDn = c.mid < 1.0 - .005;
      if ((needUp && this.used === 'dn') || (needDn && this.used === 'up')) { why = '반대로 갔어요. 가운데 밀도가 물(1.00)보다 ' + (needUp ? '크면 소금' : '작으면 에탄올') + '이에요.'; if (!this.prac) DE_STAT.dir++; }
      else if ((r >= c.a.lo && r <= c.a.hi) || (r >= c.b.lo && r <= c.b.hi)) { why = '액체 밀도가 한 고체의 밀도 범위 안이라 그 고체가 일부만 떠요.'; if (!this.prac) DE_STAT.band++; }
      else if (r >= c.b.lo) { why = '너무 커서 두 고체가 모두 떴어요.'; if (!this.prac) DE_STAT.over++; }
      else { why = '너무 작아서 두 고체가 모두 가라앉았어요.'; if (!this.prac) DE_STAT.over++; }
    } else if (p === 3) { why = '나뉘었지만 한쪽 밀도에 가까워요. 가운데를 노려요.'; if (!this.prac) DE_STAT.near++; }
    this.res = { p, r, lightUp, heavyUp };
    if (p === 5 || this.shot >= 2) {
      if (!this.prac) { this.score += this.best; if (p === 5 && this.shot === 1) this.five++; }
      msg((this.prac ? '' : '+' + this.best + '점 · ') + (p === 5 ? (this.shot === 1 ? '딱 중간! 깔끔하게 나뉘었어요.' : '나뉘었어요!') : why), p === 5 ? 'ok' : this.best >= 3 ? '' : 'no');
      this.phase = 'next'; this.wait = 0;
    } else { msg(p + '점 · ' + why + ' 새 비커로 한 번 더(두 번째는 −1점).', p >= 3 ? '' : 'no'); this.phase = 'retry'; }
  },
  down(e) { if (this.done) return; const q = this.p(e);
    DE_BTN.forEach((b) => { if (q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h) {
      if (this.phase === 'retry') { this.newBeaker(); msg('새 비커(물 1.00)예요. 다시 맞춰 봐요.', ''); return; }
      if (this.phase !== 'aim') return;
      if (b.k === 'keep') this.keep(); else { this.hold = b.k; this.ht = 0; } } }); },
  move() {},
  up() { if (this.hold) this.release(); },
  GY(v) { return 560 - (Math.max(DE_G0, Math.min(DE_G1, v)) - DE_G0) / (DE_G1 - DE_G0) * 470; },
  piece(q, x, y) { const s = q.heavy ? this.cur.b : this.cur.a; cx.save(); cx.translate(x, y); cx.rotate(q.rot); cx.fillStyle = s.col; cx.strokeStyle = '#0b1220'; cx.lineWidth = 1.6; cx.beginPath(); if (q.heavy) cx.rect(-10, -10, 20, 20); else cx.arc(0, 0, 11, 0, 6.283); cx.fill(); cx.stroke(); cx.restore(); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    const c = this.cur; if (!c) { cx.restore(); return; }
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.r + '</b>번째 비커 / 6 · 점수 <b>' + this.score + '</b>', this.shot ? (this.shot + '번째') : '');
    /* ---- 왼쪽: 섞인 고체 카드 ---- */
    cx.fillStyle = '#1c1c1f'; DE_RR(12, 48, 420, 560, 16); cx.fill();
    text('섞인 고체 두 가지', 30, 86, '#c7c7cc', 21, 'left');
    [[c.a, false, 108], [c.b, true, 248]].forEach(([s, hv, y]) => { cx.fillStyle = '#26262a'; DE_RR(28, y, 388, 124, 14); cx.fill();
      this.piece({ heavy: hv, rot: 0 }, 66, y + 44); text(s.n, 96, y + 54, s.col, 30, 'left'); text('(' + s.f + ')', 96, y + 86, '#aeaeb2', 18, 'left');
      text('밀도 ' + (s.lo >= 2 ? s.lo.toFixed(1) + '~' + s.hi.toFixed(1) : s.lo.toFixed(2) + '~' + s.hi.toFixed(2)), 404, y + 112, '#fff', 24, 'right'); });
    text('두 고체를 나눌 액체를 만들어요.', 30, 418, '#fff', 22, 'left'); text('고체는 소금물·에탄올에 녹지 않아요.', 30, 450, '#aeaeb2', 18, 'left');
    if (this.res && (this.phase === 'next' || this.phase === 'retry')) { const r = this.res, ok = r.p > 0; cx.fillStyle = ok ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; DE_RR(28, 476, 388, 118, 14); cx.fill();
      text('액체 밀도 ' + r.r.toFixed(3), 44, 512, '#ffd166', 24, 'left'); text('뜬 것: ● ' + r.lightUp + '/6 · ■ ' + r.heavyUp + '/6', 44, 548, '#fff', 21, 'left');
      text(r.p + '점' + (ok ? (r.p === 5 ? ' · 딱 중간!' : ' · 나뉨') : ' · 섞여 있어요'), 44, 582, ok ? '#7cf29a' : '#ff8a80', 22, 'left'); }
    /* ---- 가운데: 비커 ---- */
    const bx = 600, by = 560, bw = 250, bh = 380, top = by - 300, salt = this.rho > 1.0005, eth = this.rho < .9995;
    cx.fillStyle = salt ? 'rgba(130,185,240,' + (.3 + (this.rho - 1) * 2) + ')' : eth ? 'rgba(170,220,235,.34)' : 'rgba(120,180,240,.3)'; cx.fillRect(bx - bw / 2 + 3, top, bw - 6, by - top - 2); cx.fillStyle = 'rgba(210,240,255,.85)'; cx.fillRect(bx - bw / 2 + 3, top, bw - 6, 3);
    if (this.hold) { const yy0 = top - 140; for (let j = 0; j < 12; j++) { const yy = yy0 + ((this.t * 2.4 + j / 12) % 1) * 140; cx.fillStyle = this.hold === 'up' ? '#f2f5f8' : 'rgba(200,235,250,.9)'; if (this.hold === 'up') cx.fillRect(bx - 4 + Math.sin(j * 3) * 10, yy, 5, 4); else cx.fillRect(bx - 3, yy, 6, 10); } }
    const settleU = this.phase === 'settle' ? this.anim2 : (this.phase === 'next' || this.phase === 'retry') ? 1 : 0;
    c.pcs.forEach((q, i) => { const x = bx + q.x * (bw - 50), mixY = top + 30 + q.y0 * (by - top - 60) + Math.sin(this.t * 3 + i) * (this.phase === 'mix' ? 22 : 3);
      const fl = q.d < this.rho, endY = fl ? top + 8 + (i % 3) * 4 : by - 14 - Math.floor(DE_HS(i * 3) * 3) * 12; this.piece(q, x, mixY + (endY - mixY) * settleU); });
    if (this.phase === 'mix') for (let j = 0; j < 3; j++) { const a = this.t * 6 + j * 2.1; cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(bx, top + 60 + j * 70, 90 - j * 10, 10, 0, a, a + 2.6); cx.stroke(); }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx - bw / 2 - 10, by - bh - 6); cx.lineTo(bx - bw / 2, by - bh + 6); cx.lineTo(bx - bw / 2, by); cx.lineTo(bx + bw / 2, by); cx.lineTo(bx + bw / 2, by - bh); cx.stroke();
    text(salt ? '소금물' : eth ? '물 + 에탄올' : '물', bx, by + 34, '#9fd3ff', 22, 'center');
    /* ---- 밀도계 ---- */
    const gx = 780; cx.fillStyle = '#121a28'; DE_RR(gx - 34, 70, 82, 510, 12); cx.fill();
    if (this.res && (this.phase === 'next' || this.phase === 'retry')) {
      [[c.a, '#ffd166'], [c.b, '#9fd3ff']].forEach(([s]) => { if (s.hi < DE_G0 || s.lo > DE_G1) return; cx.fillStyle = 'rgba(255,140,120,.45)'; cx.fillRect(gx - 14, this.GY(s.hi), 28, this.GY(s.lo) - this.GY(s.hi) + 2); });
      cx.fillStyle = 'rgba(52,199,89,.35)'; cx.fillRect(gx - 14, this.GY(c.Hh), 28, this.GY(c.L) - this.GY(c.Hh)); cx.fillStyle = 'rgba(52,199,89,.75)'; const qq = (c.Hh - c.L) / 4; cx.fillRect(gx - 14, this.GY(c.mid + qq), 28, this.GY(c.mid - qq) - this.GY(c.mid + qq)); }
    for (let v = DE_G0; v <= DE_G1 + 1e-6; v += .05) { const y = this.GY(v); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx - 14, y); cx.lineTo(gx + 2, y); cx.stroke(); text(v.toFixed(2), gx + 8, y + 6, '#e5e5ea', 16, 'left'); }
    for (let v = DE_G0; v <= DE_G1 + 1e-6; v += .01) { const y = this.GY(v); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(gx - 14, y); cx.lineTo(gx - 6, y); cx.stroke(); }
    const ny = this.GY(this.rho); cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(gx - 30, ny - 9); cx.lineTo(gx - 14, ny); cx.lineTo(gx - 30, ny + 9); cx.closePath(); cx.fill(); cx.fillStyle = '#ffd60a'; cx.fillRect(gx - 14, ny - 1.5, 30, 3);
    text('액체 밀도', gx + 6, 62, '#c7c7cc', 16, 'center'); text(this.rho.toFixed(2), gx + 6, 604, '#ffd60a', 22, 'center');
    /* ---- 오른쪽: 단추 ---- */
    DE_BTN.forEach((b) => { const act = this.phase === 'aim', on = this.hold === b.k;
      cx.fillStyle = this.phase === 'retry' ? '#5e5ce6' : !act ? '#2c2c2e' : on ? '#0060df' : b.k === 'keep' ? '#3a3a3c' : '#0A84FF'; DE_RR(b.x, b.y, b.w, b.h, 20); cx.fill();
      const cxm = b.x + b.w / 2;
      if (this.phase === 'retry') { if (b.k === 'up') { text('눌러서', cxm, b.y + 80, '#fff', 26, 'center'); text('새 비커로', cxm, b.y + 118, '#fff', 26, 'center'); } return; }
      if (b.k === 'up') { text('꾹 눌러', cxm, b.y + 62, '#fff', 24, 'center'); text('소금 넣기', cxm, b.y + 104, '#fff', 30, 'center'); text('밀도 ↑', cxm, b.y + 146, 'rgba(255,255,255,.85)', 22, 'center'); }
      else if (b.k === 'dn') { text('꾹 눌러', cxm, b.y + 62, '#fff', 24, 'center'); text('에탄올 붓기', cxm, b.y + 104, '#fff', 30, 'center'); text('밀도 ↓', cxm, b.y + 146, 'rgba(255,255,255,.85)', 22, 'center'); }
      else { text('이대로 저어요', cxm, b.y + 50, '#fff', 26, 'center'); text('(물 1.00 그대로)', cxm, b.y + 82, 'rgba(255,255,255,.75)', 17, 'center'); } });
    if (this.phase === 'mix' || this.phase === 'settle') text('저어 보는 중…', 979, 600, '#ffd60a', 22, 'center');
    else if (this.phase === 'next') text(this.r >= this.N ? '끝!' : '다음 비커로…', 979, 600, '#c7c7cc', 22, 'center');
    cx.restore();
  }
};
/* 결과 카드: 방향을 거꾸로 했는지, 한 고체의 밀도 범위 안에 멈췄는지, 지나쳤는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.dense = function () {
  if (DE_STAT.dir) return { weak: '방향 고르기', hint: '가운데 밀도가 물(1.00)보다 크면 소금을 넣고, 작으면 에탄올을 부어요.' };
  if (DE_STAT.band) return { weak: '밀도 범위 안에 멈춤', hint: '액체 밀도가 한 고체의 밀도 범위 안이면 그 고체가 일부만 떠요. 두 범위 사이의 빈칸을 노려요.' };
  if (DE_STAT.over) return { weak: '지나침', hint: '두 고체 밀도의 가운데 숫자를 먼저 정하고, 바늘이 그 숫자에 오기 조금 전에 손을 떼요(누를수록 빨라져요).' };
  if (DE_STAT.near) return { weak: '한쪽에 가까움', hint: '나뉘었지만 한쪽 밀도에 가까웠어요. 가운데에 맞추면 조각마다 밀도가 조금 달라도 깔끔하게 나뉘어요.' };
  return { hint: '모두 딱 중간! 섞이지 않는 두 액체는 어떻게 나눌까요?' };
};
