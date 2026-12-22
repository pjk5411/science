/* ---------- 지권의 변화 5차시 · 줄무늬 압축기 (손맛 조준: 누를 방향 돌려 맞추기) ----------
   왼쪽 「목표」 암석의 줄무늬를 보고, 오른쪽 압축기의 누름판을 끌어 돌려 누를 방향을 정한 뒤 [꾹 누르기].
   점토 속 알갱이가 눌린 방향에 수직으로 늘어서 줄무늬가 생기고, 목표와의 각도 차이로 점수(8° 이내 3점, 20° 이내 2점, 35° 이내 1점).
   사이사이에 「이 암석이 나오게 하려면 어떤 원래 암석을 넣을까?」 문제(맞으면 2점).
   60초, 맨 처음 두 문제는 연습. 4차시(확신 걸기)와 다른 방식. 그림에는 정답 방향을 미리 그리지 않음.
   과학 약속: 엽리는 누른 방향에 수직. 사암→규암, 석회암→대리암, 이암→편암→편마암, 화강암→편마암. 녹지 않음. */
const PG_STAT = { dir: 0, dirx: 0, rock: 0, rockx: 0 };
const PG_ANG = [0, 30, 45, 60, 90, 120, 135, 150];
const PG_ROCKS = [['sandstone', '사암'], ['limestone', '석회암'], ['mudstone', '이암'], ['granite', '화강암']];
const PG_Q = [
  { r: 'marble', n: '대리암', a: ['limestone'], why: '석회암이 열과 압력을 받으면 대리암이 돼요.' },
  { r: 'quartzite', n: '규암', a: ['sandstone'], why: '사암이 열과 압력을 받으면 규암이 돼요.' },
  { r: 'schist', n: '편암', a: ['mudstone'], why: '이암이 열과 압력을 받으면 편암이 돼요.' },
  { r: 'gneiss', n: '편마암', a: ['mudstone', 'granite'], why: '이암은 편암을 거쳐, 화강암은 높은 열·압력에서 편마암이 돼요.' }
];
const PG_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const PG_D = Math.PI / 180;
const PG_C = { x: 766, y: 334, r: 122 }, PG_BTN = { x: 636, y: 532, w: 260, h: 70 };
const PG_DOTS = (function () { const o = []; let n = 0; while (o.length < 22 && n < 900) { n++; const h = Math.sin(n * 127.1) * 43758.5453, h2 = Math.sin(n * 269.5 + 3.1) * 43758.5453, a = (h - Math.floor(h)) * 6.2832, q = Math.sqrt(h2 - Math.floor(h2)) * .84, x = Math.cos(a) * q, y = Math.sin(a) * q; if (o.every((p) => Math.hypot(p[0] - x, p[1] - y) > .27)) o.push([x, y]); } return o; })();
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="press"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="press"] .ghud,.gm[data-game="press"] .ghud *{font-size:30px!important}.gm[data-game="press"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="press"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="press"] .gnote{font-size:24px}.gm[data-game="press"] .gside .small{font-size:23px}' +
    '.gm[data-game="press"] .gb{min-height:68px;font-size:26px}.gm[data-game="press"].playing .ghow{display:none}' +
    '#sc-game[data-game="press"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="press"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PRG = { gate: true, id: 'press', title: '줄무늬 압축기', link: '5차시 변성암',
  how: '① 왼쪽 목표의 줄무늬 방향을 봐요. ② 누름판을 끌어 돌려 누를 방향을 정하고 [꾹 누르기]를 눌러요. 방향이 가까울수록 점수가 커요. ③ 중간에 「어떤 암석을 넣을까?」 문제도 나와요. 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 줄무늬와 같은 방향으로 눌렀다가 틀렸어요. 누른 방향에 수직으로 줄무늬가 생기니까 90° 돌려서 누를래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  opts() { return PG_ROCKS.map((r, i) => ({ x: 450 + (i % 2) * 318, y: 134 + (i / 2 | 0) * 238, w: 312, h: 232, i })); },
  cover() {
    this.score = 0; this.cur = null; this.st = 0; this.prac = false; this.round = 0; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.94)'; PG_RR(190, 200, 720, 220, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('줄무늬 압축기', 550, 300, 660, 64, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 376, 660, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(PG_STAT).forEach((k) => { PG_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.st = 0; this.drag = false; this.lastAng = -1; this.lastQ = -1;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 누름판을 끌어 돌려 봐요.' : '줄무늬가 나올 방향으로 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.run >= 0 && this.run < 1) { this.run = Math.min(1, this.run + raw / .8); if (this.run >= 1) this.judge(); }
      else if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PRG._pracDone) return; PRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.run = -1; this.pick = -1;
    const isQ = this.prac ? this.round === 2 : this.round % 3 === 0;
    if (isQ) { let i; do { i = Math.floor(Math.random() * PG_Q.length); } while (i === this.lastQ); this.lastQ = i; this.cur = { t: 'rock', q: PG_Q[i] }; }
    else {
      let a; do { a = PG_ANG[Math.floor(Math.random() * PG_ANG.length)]; } while (a === this.lastAng); this.lastAng = a;
      this.cur = { t: 'dir', ang: a };
      /* 누름판 처음 방향: 정답에서 35° 넘게 떨어진 곳 */
      let p; do { p = Math.random() * 180; } while (this.diff(p + 90, a) < 35); this.phi = p;
    }
  },
  diff(a, b) { let d = Math.abs(a - b) % 180; return d > 90 ? 180 - d : d; },
  judge() {
    const e = this.diff(this.phi + 90, this.cur.ang), pts = e <= 8 ? 3 : e <= 20 ? 2 : e <= 35 ? 1 : 0;
    this.res = { e, pts }; this.score += pts; if (!this.prac) { PG_STAT.dir++; if (pts < 2) PG_STAT.dirx++; if (pts) this.hit++; }
    msg((pts === 3 ? '딱 맞아요! ' : pts ? '가까워요! ' : '빗나갔어요. ') + (pts ? '+' + pts + '점' : '줄무늬는 누른 방향에 수직이에요'), pts >= 2 ? 'ok' : 'no'); this.pause = pts >= 2 ? 2.2 : 3.2;
  },
  choose(i) {
    const q = this.cur.q, good = q.a.indexOf(PG_ROCKS[i][0]) >= 0; this.res = { good }; this.pick = i;
    if (good) this.score += 2; if (!this.prac) { PG_STAT.rock++; if (!good) PG_STAT.rockx++; else this.hit++; }
    msg(good ? '맞아요! +2점' : '아쉬워요.', good ? 'ok' : 'no'); this.pause = good ? 2.4 : 3.6;
  },
  turn(p) { let a = Math.atan2(p.y - PG_C.y, p.x - PG_C.x) / PG_D; if (a < 0) a += 180; this.phi = a % 180; },
  down(e) {
    if (this.done || this.res || this.pause > 0 || this.run >= 0) return; const p = this.p(e);
    if (this.cur.t === 'rock') { for (const b of this.opts()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.choose(b.i); return; } return; }
    if (p.x > PG_BTN.x && p.x < PG_BTN.x + PG_BTN.w && p.y > PG_BTN.y && p.y < PG_BTN.y + PG_BTN.h) { this.run = 0; msg('꾹 누르는 중…', ''); return; }
    const d = Math.hypot(p.x - PG_C.x, p.y - PG_C.y); if (p.x > 446 && d < 240) { this.drag = true; this.turn(p); }
  },
  move(e) { if (this.drag && this.run < 0) this.turn(this.p(e)); },
  up() { this.drag = false; },
  press() {
    const C = PG_C, a = (this.phi || 0) * PG_D, u = this.run < 0 ? 0 : Math.min(1, this.run), s = 1 - .42 * u;
    /* 점토 원판: 누른 방향으로 s 배, 수직 방향으로 1/s 배 (넓이 그대로) */
    cx.save(); cx.translate(C.x, C.y); cx.rotate(a); cx.scale(s, 1 / s); cx.rotate(-a);
    const g = cx.createRadialGradient(-40, -46, 10, 0, 0, C.r * 1.1); g.addColorStop(0, '#eab178'); g.addColorStop(.7, '#cf8c50'); g.addColorStop(1, '#8c5a30');
    cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, C.r, 0, 6.2832); cx.fill();
    PG_DOTS.forEach((d, i) => { const x = d[0] * C.r, y = d[1] * C.r, gg = cx.createRadialGradient(x - 5, y - 6, 1, x, y, 15); gg.addColorStop(0, '#9db2dc'); gg.addColorStop(1, '#27407a'); cx.fillStyle = gg; cx.beginPath(); cx.arc(x, y, 12 + (i % 3) * 2, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(20,20,40,.5)'; cx.lineWidth = 1.5; cx.stroke(); });
    cx.restore();
    /* 누름판 두 개 */
    const half = C.r * s + 16;
    [-1, 1].forEach((side) => {
      cx.save(); cx.translate(C.x, C.y); cx.rotate(a); cx.translate(side * (half + 6), 0);
      const L = 210 / Math.max(.8, Math.sqrt(s)), wg = cx.createLinearGradient(-15, 0, 15, 0); wg.addColorStop(0, '#d9a46c'); wg.addColorStop(.5, '#a9713f'); wg.addColorStop(1, '#6d4524');
      cx.fillStyle = wg; PG_RR(-15, -L / 2, 30, L, 10); cx.fill(); cx.strokeStyle = 'rgba(40,22,8,.6)'; cx.lineWidth = 2; cx.stroke();
      cx.strokeStyle = 'rgba(70,40,16,.45)'; for (let q = -L / 2 + 18; q < L / 2 - 10; q += 26) { cx.beginPath(); cx.moveTo(-9, q); cx.quadraticCurveTo(0, q + 7, 9, q + 2); cx.stroke(); }
      cx.restore();
      if (u < 1) { const r1 = half + 64 - Math.sin(this.st * 4) * 5, r2 = half + 30; arrow(C.x + Math.cos(a) * r1 * side, C.y + Math.sin(a) * r1 * side, C.x + Math.cos(a) * r2 * side, C.y + Math.sin(a) * r2 * side, '#ffd60a', 8); }
    });
    if (this.res && this.cur.t === 'dir') {
      const line = (ang, col, dash, w) => { const t = ang * PG_D; cx.strokeStyle = col; cx.lineWidth = w; cx.setLineDash(dash); cx.beginPath(); cx.moveTo(C.x - Math.cos(t) * 176, C.y - Math.sin(t) * 176); cx.lineTo(C.x + Math.cos(t) * 176, C.y + Math.sin(t) * 176); cx.stroke(); cx.setLineDash([]); };
      line(this.phi + 90, '#ffffff', [], 8); line(this.cur.ang, '#7cf29a', [16, 12], 6);
      cx.fillStyle = 'rgba(6,10,16,.94)'; PG_RR(456, 132, 620, 48, 12); cx.fill(); this.fit('흰 선 = 내가 만든 줄무늬 · 점선 = 목표 (' + Math.round(this.res.e) + '° 차이)', 766, 165, 600, 25, '#fff', 800);
    }
  },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    if (still !== true) hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur, R = window.CR5;
    cx.fillStyle = '#1c1c1f'; PG_RR(16, 56, 1068, 66, 14); cx.fill();
    cx.fillStyle = '#14202f'; PG_RR(16, 130, 422, 480, 16); cx.fill(); PG_RR(446, 130, 638, 480, 16); cx.fill();
    if (!S || !R) { cx.restore(); return; }
    if (S.t === 'dir') {
      this.fit('목표와 같은 줄무늬가 생기게 눌러요', 550, 101, 1040, 36, '#ffd60a', 900);
      R.lens(cx, 227, 360, 168, 'gstripe', { rot: S.ang * PG_D, span: 1.15, seed: 6 }); R.ring(cx, 227, 360, 168);
      this.fit('목표 암석을 크게 본 모습', 227, 580, 390, 30, '#fff', 900);
      this.press();
      if (!this.res) { cx.fillStyle = this.run >= 0 ? '#3a4656' : '#0a84ff'; PG_RR(PG_BTN.x, PG_BTN.y, PG_BTN.w, PG_BTN.h, 18); cx.fill(); this.fit('꾹 누르기', PG_C.x, PG_BTN.y + 47, 240, 34, '#fff', 900);
        this.fit('끌어서', 512, 560, 120, 24, '#9fb4c8', 700); this.fit('돌려요', 512, 590, 120, 24, '#9fb4c8', 700); }
      else this.fit(this.res.pts ? '+' + this.res.pts + '점' : '0점', PG_C.x, 582, 300, 46, this.res.pts ? '#7cf29a' : '#ffb4a8', 900);
    } else {
      const q = S.q, res = this.res;
      this.fit(q.n + '이 나오려면 어떤 암석을 넣을까?', 550, 101, 1040, 36, '#ffd60a', 900);
      R.rock(cx, 227, 312, 160, q.r, { seed: q.r.length + 3 }); this.fit(q.n, 227, 476, 390, 40, '#fff', 900);
      if (res) { const words = q.why.split(' '); let a = '', L = []; cx.font = '800 26px "Pretendard Variable",Pretendard,sans-serif'; words.forEach((w) => { if (cx.measureText(a + w).width > 380 && a) { L.push(a.trim()); a = ''; } a += w + ' '; }); L.push(a.trim()); cx.fillStyle = res.good ? '#123c24' : '#481c20'; PG_RR(28, 500, 398, 100, 14); cx.fill(); L.forEach((s, i) => this.fit(s, 227, 560 + (i - (L.length - 1) / 2) * 31, 384, 26, '#fff', 800)); }
      this.opts().forEach((b) => {
        const ty = PG_ROCKS[b.i][0], right = res && q.a.indexOf(ty) >= 0, wrong = res && this.pick === b.i && !res.good;
        cx.fillStyle = right ? '#1f7a44' : wrong ? '#8a2f35' : '#2c2c2e'; PG_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ffb4a8' : '#64aaff'; cx.lineWidth = 3; cx.stroke();
        R.rock(cx, b.x + b.w / 2, b.y + 98, 82, ty, { shadow: false }); this.fit(PG_ROCKS[b.i][1], b.x + b.w / 2, b.y + 210, b.w - 20, 36, '#fff', 900);
        if (right) this.fit('정답', b.x + b.w - 40, b.y + 32, 66, 24, '#7cf29a', 900);
        if (wrong) this.fit('내 답', b.x + b.w - 40, b.y + 32, 66, 24, '#ffd2cc', 900);
      });
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.press = function () {
  const S = PG_STAT;
  if (S.dirx && S.dirx >= S.rockx) return { weak: '누른 방향과 줄무늬 방향', hint: '줄무늬는 누른 방향에 수직으로 생겨요. 목표 줄무늬에서 90° 돌린 방향으로 눌러요.' };
  if (S.rockx) return { weak: '원래 암석과 변성암 짝', hint: '사암→규암, 석회암→대리암, 이암→편암→편마암, 화강암→편마암이에요.' };
  return { hint: '방향과 짝 모두 잘 맞췄어요.' };
};
