/* ---------- 물질의 구성 4차시 · 원자 조립 조준 (손맛 조준: 단추를 꾹 눌러 양성자·전자를 넣고 손을 떼어 멈춤) ----------
   주문(원소 이름 / 원자핵의 전하 / 전자 수)에 맞는 원자를 만듦. 핵심 관계: 원소 = 양성자 수, 원자는 양성자 수 = 전자 수.
   알갱이는 5개씩 줄지어 들어가 세어 볼 수 있고, 숫자는 [완성] 뒤에만 보임. 다시 누르면 그 알갱이는 처음부터.
   어긋난 개수 합이 0 이면 5점 · 1 이면 3점 · 2 면 1점. 5점이 아니면 한 번 더(−1점). 60초, 첫 주문은 연습. 그림 도구는 el4-core.js(EL4) */
const AT_STAT = { name: 0, charge: 0, elec: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="atomaim"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="atomaim"] .ghud,.gm[data-game="atomaim"] .ghud *{font-size:30px!important}.gm[data-game="atomaim"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="atomaim"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="atomaim"] .gnote{font-size:24px}.gm[data-game="atomaim"] .gside .small{font-size:23px}' +
    '.gm[data-game="atomaim"] .gb{min-height:68px;font-size:26px}.gm[data-game="atomaim"].playing .ghow{display:none}' +
    '#sc-game[data-game="atomaim"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="atomaim"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const AT_EL = ['', '수소', '헬륨', '리튬', '베릴륨', '붕소', '탄소', '질소', '산소', '플루오린', '네온'];
const ATOMG = { gate: true, id: 'atomaim', title: '원자 조립 조준', link: '4차시 원자의 구조',
  how: '① 주문을 읽어요. ② [양성자] 단추를 꾹 눌러 넣고 알맞은 때 손을 떼요. ③ [전자]도 똑같이 넣어요. ④ [완성]을 눌러요. 첫 주문은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 주문과 똑같이 만들수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 전자 수를 주문의 양성자 수와 다르게 넣었어요. 원자는 두 수가 같으니 먼저 양성자 수부터 정할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 3; cx.stroke(); },
  holdB(i) { return { x: 20 + i * 374, y: 420, w: 360, h: 112 }; },
  goBtn() { return { x: 768, y: 420, w: 312, h: 112 }; },
  nextBtns() { return [{ x: 768, y: 420, w: 312, h: 54 }, { x: 768, y: 480, w: 312, h: 54 }]; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, '#08101a', '#ffd60a'); this.fit('원자 조립 조준', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !ATOMG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in AT_STAT) AT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.lastZ = 0; this.next(); msg(this.prac ? '연습이에요(기록 없음). 단추를 꾹 눌러 봐요.' : '주문을 읽고 꾹 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.hold >= 0) { this.t += dt; const rate = Math.min(6, 2.2 + this.t * 1.1); this.acc += dt * rate; while (this.acc >= 1 && this.v[this.hold] < 12) { this.acc -= 1; this.v[this.hold]++; } }
      if (this.res && this.res.wait > 0) { this.res.wait -= dt; if (this.res.wait <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac && !this.res) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '완성한 원자 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (ATOMG._pracDone) return; ATOMG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = -1; this.v = [0, 0]; this.tries = 0; this.got = 0;
    let z; do { z = 2 + Math.floor(Math.random() * 9); } while (z === this.lastZ);
    if (this.prac) z = 3; this.lastZ = z; this.z = z;
    this.kind = this.prac ? 'name' : ['name', 'charge', 'elec'][(this.round + Math.floor(Math.random() * 2)) % 3];
  },
  order() { const z = this.z; return this.kind === 'name' ? AT_EL[z] + ' 원자를 만들어 주세요' : this.kind === 'charge' ? '원자핵의 전하가 +' + z + '인 원자' : '전자가 ' + z + '개인 원자'; },
  judge() {
    if (!this.v[0] && !this.v[1]) { msg('먼저 단추를 꾹 눌러 알갱이를 넣어요.', 'no'); return; }
    const d = Math.abs(this.v[0] - this.z) + Math.abs(this.v[1] - this.z), pts = d === 0 ? 5 : d === 1 ? 3 : d === 2 ? 1 : 0;
    this.tries++; const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got); this.got += add;
    const retry = !this.prac && this.tries < 2 && pts < 5;
    if (!this.prac) { this.score += add; if (!retry) { if (this.got) this.hit++; } if (pts < 5) AT_STAT[this.kind]++; }
    this.res = { pts, add, retry, wait: retry ? 0 : pts === 5 ? 2.4 : 4 };
    msg(pts === 5 ? AT_EL[this.z] + ' 원자 완성! +' + add + '점' : (pts ? '아깝다 +' + add + '점. ' : '') + '양성자 수 = 전자 수 = ' + this.z, pts === 5 ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.z) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) { if (this.res.retry) { const [a, b] = this.nextBtns(); if (hit(a)) { this.res = null; msg('다시 넣어요.', ''); } else if (hit(b)) { if (this.got) this.hit++; this.next(); msg(''); } } return; }
    for (let i = 0; i < 2; i++) if (hit(this.holdB(i))) { this.hold = i; this.t = 0; this.acc = .7; this.v[i] = 0; return; }
    if (hit(this.goBtn())) this.judge();
  },
  up() { this.hold = -1; },
  draw() {
    const k = this.k(), A = window.EL4; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.z || !A) { cx.restore(); return; }
    this.box({ x: 150, y: 58, w: 800, h: 74 }, '#22344c', '#ffd60a'); this.fit('주문 : ' + this.order(), 550, 108, 770, 40, '#ffd60a', 900);
    for (let i = 0; i < 2; i++) {
      const x = 20 + i * 550;
      this.box({ x, y: 146, w: 510, h: 260 }, 'rgba(255,255,255,.05)', i ? '#4aa8ee' : '#e8735f');
      this.fit((i ? '전자 (−)' : '양성자 (+) · 원자핵') + (this.res ? '  ' + this.v[i] + '개' : ''), x + 255, 184, 480, 30, i ? '#9fd3ff' : '#ff9d8f', 900);
      for (let j = 0; j < this.v[i]; j++) { const col = j % 5, row = Math.floor(j / 5); A.bead(cx, i ? 'e' : 'p', x + 121 + col * 67, 224 + row * 58, i ? 22 : 26); }
      if (this.res && this.v[i] !== this.z) this.fit('주문은 ' + this.z + '개', x + 255, 398, 480, 26, '#ffd60a', 900);
    }
    for (let i = 0; i < 2; i++) { const b = this.holdB(i); this.box(b, this.hold === i ? '#3a4d70' : '#1d2a40', i ? '#4aa8ee' : '#e8735f'); this.fit(i ? '전자 넣기' : '양성자 넣기', b.x + b.w / 2, b.y + 52, b.w - 16, 38, this.res ? '#77808e' : '#fff', 900); this.fit('꾹 누르기', b.x + b.w / 2, b.y + 92, b.w - 16, 26, '#cfe0ff', 700); }
    if (!this.res) { this.box(this.goBtn(), '#0a84ff'); this.fit('완성!', 924, 491, 280, 42, '#fff', 900); }
    else if (this.res.retry) this.nextBtns().forEach((b, i) => { this.box(b, i ? '#2c2c2e' : '#0a84ff'); this.fit(i ? '다음 주문' : '한 번 더 (−1점)', b.x + b.w / 2, b.y + 38, b.w - 16, 28, '#fff', 900); });
    else { this.box(this.goBtn(), this.res.pts === 5 ? '#1f7a44' : '#5a3030'); this.fit(this.res.pts === 5 ? '완성! +' + this.res.add : AT_EL[this.z] + ' 원자는', 924, 468, 290, 34, '#fff', 900); this.fit(this.res.pts === 5 ? AT_EL[this.z] + ' 원자' : '+' + this.z + ' 와 −' + this.z, 924, 512, 290, 32, '#fff', 800); }
    this.fit('양성자 수 표', 550, 562, 300, 24, 'rgba(255,255,255,.65)', 800);
    for (let z = 2; z <= 10; z++) this.fit(AT_EL[z] + ' ' + z, 70 + (z - 2) * 120, 601, 116, 26, '#cfe0ff', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.atomaim = function () {
  const S = AT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '원자를 정확하게 조립했어요.' };
  return { name: { weak: '원소와 양성자 수 잇기', hint: '아래 표에서 원소의 양성자 수를 먼저 찾아요. 전자도 같은 수예요.' }, charge: { weak: '원자핵의 전하', hint: '양성자 하나가 +1이에요. 원자핵이 +6이면 양성자 6개, 전자 6개예요.' }, elec: { weak: '전자 수에서 양성자 수 찾기', hint: '원자는 전기적으로 중성이라 양성자 수와 전자 수가 같아요.' } }[top];
};
