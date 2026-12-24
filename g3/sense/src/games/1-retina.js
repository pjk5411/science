/* ---------- 자극과 반응 1차시 · 망막 과녁 맞히기 (손맛 조준: 꾹 눌러 고양이를 옮기고 알맞은 곳에서 손을 뗌) ----------
   핵심 관계: 물체의 위치와 상의 위치는 반대쪽이다. 상이 맹점에 맺히면 안 보이고, 황반에 맺히면 또렷하다.
   눈은 ★만 본다. 떼기 전에는 빛의 길과 상이 보이지 않는다. 오차 1.5° 안 3점, 4° 안 1점, 3점이 아니면 한 번 더(−1).
   60초, 연습 2문제. 그림은 se1-core.js(SE1.eyeTop) */
const RE_STAT = { left: 0, right: 0, spot: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="retina"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="retina"] .ghud,.gm[data-game="retina"] .ghud *{font-size:30px!important}.gm[data-game="retina"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="retina"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="retina"] .gnote{font-size:24px}.gm[data-game="retina"] .gside .small{font-size:23px}' +
    '.gm[data-game="retina"] .gb{min-height:68px;font-size:26px}.gm[data-game="retina"].playing .ghow{display:none}' +
    '#sc-game[data-game="retina"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="retina"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RETINA = { gate: true, id: 'retina', title: '망막 과녁 맞히기', link: '1차시 눈과 보는 과정',
  how: '눈은 ★만 보고 있어요. 「◀」「▶」를 꾹 눌러 고양이를 옮기고, 맞는 곳에서 손을 떼요. 아주 가까우면 3점, 가까우면 1점. 3점이 아니면 한 번 더 해요.',
  note: '위에서 본 왼쪽 눈 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 노란 점이 눈의 오른쪽에 있으면 고양이는 왼쪽에 두어야 했어요. 빛이 눈 안에서 엇갈리니까요.',
  E: { cx: 360, cy: 445, R: 140 }, CARD: 96,
  L: { x: 730, y: 400, w: 165, h: 150 }, Rb: { x: 908, y: 400, w: 165, h: 150 },
  D() { return this.E.cy - .42 * this.E.R - this.CARD; },
  xOf(th) { return this.E.cx + this.D() * Math.tan(th * Math.PI / 180); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.SE1) window.SE1.eyeTop(cx, 260, 350, 170, { nerve: .45 });
    this.box({ x: 480, y: 190, w: 580, h: 230 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('망막 과녁 맞히기', 770, 296, 540, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 770, 370, 540, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RETINA._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; RE_STAT.left = 0; RE_STAT.right = 0; RE_STAT.spot = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = 0; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '과녁을 읽고 옮겨요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; msg('한 번 더! 조금만 옮겨 봐요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else {
        if (this.hold) { this.held += dt; this.th = Math.max(-32, Math.min(32, this.th + this.hold * dt * Math.min(16, 4 + this.held * 8))); }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 과녁 ' + this.hit + '개'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (RETINA._pracDone) return; RETINA._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 과녁: blind = 안 보이게, fovea = 황반, mark = 망막의 노란 점 (phi > 0 이면 점이 화면 왼쪽 → 고양이는 오른쪽) */
  next() {
    this.round++; this.res = null; this.hold = 0; this.try = 1;
    let kind, phi = 0;
    if (this.prac) { kind = this.round === 1 ? 'mark' : 'blind'; phi = -20; }
    else {
      const pool = [['blind'], ['fovea'], ['mark', 24], ['mark', -24], ['mark', 10], ['mark', -9], ['mark', 18], ['mark', -20]];
      if (!this.bag.length) { this.bag = pool.slice().sort(() => Math.random() - .5); }
      const q = this.bag.pop(); kind = q[0]; phi = q[1] || 0;
    }
    this.kind = kind; this.phi = phi;
    this.goal = kind === 'blind' ? -15 : kind === 'fovea' ? 0 : phi;
    do { this.th = Math.round(Math.random() * 56 - 28); } while (Math.abs(this.th - this.goal) < 11);
  },
  judge() {
    const err = Math.abs(this.th - this.goal), base = err <= 1.6 ? 3 : err <= 4 ? 1 : 0;
    const add = this.try === 1 ? base : Math.max(0, base - 1);
    const retry = base < 3 && this.try === 1;
    if (!this.prac && !retry) { this.score += add; if (base) this.hit++; }
    if (!this.prac && !base) { if (this.kind !== 'mark') RE_STAT.spot++; else if (this.goal < 0) RE_STAT.left++; else RE_STAT.right++; }
    if (retry) this.try = 2;
    this.res = { base, add, retry }; this.pause = base === 3 ? 1.6 : 2.4;
    const way = this.th > this.goal ? '왼쪽' : '오른쪽';
    msg(base === 3 ? '명중! +' + add + '점' : retry ? '상이 과녁에서 벗어났어요. 빛의 길을 보고 다시!' : base ? '가까워요 +' + add + '점' : '빗나갔어요. 고양이가 더 ' + way + '에 있어야 했어요.', base ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e);
    const inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (inb(this.L)) { this.hold = -1; this.held = 0; msg(''); } else if (inb(this.Rb)) { this.hold = 1; this.held = 0; msg(''); }
  },
  up() { if (this.hold && !this.done && !this.res) { this.hold = 0; this.judge(); } },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '과녁 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.SE1; if (!S || this.goal == null) { cx.restore(); return; }
    const E = this.E, r = this.res;
    this.box({ x: 24, y: 58, w: 672, h: 82 }, '#fff', 0);
    this.fit('★', E.cx, this.CARD + 16, 60, 46, '#111', 900);
    const G = S.eyeTop(cx, E.cx, E.cy, E.R, { nerve: .45 });
    const x = this.xOf(this.th);
    /* 과녁 표시: 망막 위의 점 (답한 뒤가 아니어도 보이는 것은 '상을 맺힐 곳'뿐) */
    if (this.kind === 'mark') { const q = G.W(G.hit(G.N[0] - this.D(), -this.D() * Math.tan(this.phi * Math.PI / 180))); S.dot(cx, q[0], q[1], 13 + 2 * Math.sin(this.t * 6), '#ffd60a'); cx.strokeStyle = '#111'; cx.lineWidth = 3; cx.stroke(); }
    if (r) {
      const I = G.W(G.hit(G.N[0] - this.D(), -(x - E.cx)));
      [-18, 0, 18].forEach((h) => { cx.strokeStyle = 'rgba(255,226,122,.9)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, this.CARD + 6); cx.lineTo(E.cx + h, E.cy - E.R * 1.04); cx.lineTo(I[0], I[1]); cx.stroke(); });
      S.dot(cx, I[0], I[1], 9, r.base ? '#7cf29a' : '#ff6b6b');
    }
    S.cat(cx, x, this.CARD, .46);
    const gq = { blind: ['고양이가', '안 보이게!'], fovea: ['상이 황반에', '맺히게!'], mark: ['상이 노란 점에', '맺히게!'] }[this.kind];
    this.box({ x: 730, y: 160, w: 343, h: 210 }, '#1c2d45', '#ffd60a', 3);
    this.fit(gq[0], 901, 240, 320, 46, '#fff', 900); this.fit(gq[1], 901, 312, 320, 46, '#ffd60a', 900);
    [[this.L, '◀', -1], [this.Rb, '▶', 1]].forEach((v) => { this.box(v[0], this.hold === v[2] ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(v[1], v[0].x + v[0].w / 2, v[0].y + 98, 140, 70, '#fff', 900); });
    this.fit(this.try === 2 && !r ? '두 번째 · 1점 깎여요' : '누르다가 떼면 판정', 901, 594, 340, 28, '#cfe0ff', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.retina = function () {
  const S = RE_STAT;
  if (!S.left && !S.right && !S.spot) return { hint: '상이 반대쪽에 맺히는 것을 잘 썼어요.' };
  return S.spot >= S.left + S.right ? { weak: '맹점과 황반의 위치', hint: '맹점은 황반에서 코 쪽으로 조금 떨어진 곳, 신경이 나가는 곳이에요.' } : { weak: '상이 맺히는 쪽', hint: '왼쪽에 있는 물체의 상은 눈의 오른쪽에 맺혀요. 빛의 길이 엇갈려요.' };
};
