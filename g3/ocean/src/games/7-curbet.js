/* ---------- 수권과 해수의 순환 7차시 · 해류 확신 걸기 (확신 걸기) ----------
   문제가 하나씩 나옴. 먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 6차시 사건 추리와 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 맨 처음 세 문제는 연습(기록 없음).
   문제 네 가지 (모두 이 차시의 핵심 관계를 써야 맞힘):
   ① 바람 → 해류: 북태평양의 한 위도 띠에 부는 바람(무역풍·편서풍)을 보고 그 띠의 해류가 흐르는 쪽
   ② 이어진 순환: 북태평양 아열대 순환 네 해류 중 하나가 「?」일 때 그 해류가 흐르는 쪽(시계 방향으로 이어짐)
   ③ 난류·한류: 가상의 바다에서 바닷가를 따라 저위도 → 고위도(난류) 또는 고위도 → 저위도(한류)로 흐르는 해류
   ④ 만약 바람이 바뀐다면: 저위도·중위도 바람 방향이 서로 반대일 때 바닷물이 도는 방향(7차시 북태평양 바람 실험과 같은 약속)
   답하기 전에는 해류 화살표·이름표의 정답 단서를 그리지 않음. 난류·한류는 색과 함께 글자·선 무늬로 구분. 해안선은 실제 모양(OC7). */
const CB_STAT = { wind: 0, windx: 0, ring: 0, ringx: 0, kind: 0, kindx: 0, rev: 0, revx: 0, b3: 0, b3x: 0 };
const CB_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const CB_AR = (x1, y1, x2, y2, col, w) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(bx, by); cx.stroke(); cx.lineCap = 'butt'; cx.fillStyle = col; cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(bx - uy * hw, by + ux * hw); cx.lineTo(bx + uy * hw, by - ux * hw); cx.closePath(); cx.fill(); };
const CB_TAG = (s, x, y, col, px) => { cx.font = '700 ' + px + 'px system-ui'; const w = cx.measureText(s).width + 20; cx.fillStyle = 'rgba(12,14,20,.85)'; CB_RR(x - w / 2, y - px * 1.05, w, px * 1.55, 9); cx.fill(); text(s, x, y, col, px, 'center'); };
/* 네 해류: 흐르는 쪽(답할 말) · ? 자리 (경도·위도) */
const CB_CUR = [{ n: '북적도 해류', a: '서쪽으로', b: '동쪽으로', q: [190, 13] }, { n: '쿠로시오 해류', a: '북쪽으로', b: '남쪽으로', q: [131, 24] },
  { n: '북태평양 해류', a: '동쪽으로', b: '서쪽으로', q: [190, 42] }, { n: '캘리포니아 해류', a: '남쪽으로', b: '북쪽으로', q: [232, 30] }];
const CB_PX = 16, CB_PY = 58, CB_PW = 608, CB_PH = 400;
let CB_MAP = null;
const cbMap = () => { if (!CB_MAP && window.OC7) CB_MAP = OC7.Map(CB_PX, CB_PY + 44, CB_PW, 112, 254, 0, 60); return CB_MAP; };
const CBG = { gate: true, id: 'curbet', n: 7, title: '해류 확신 걸기', link: '7차시 해류가 생기는 까닭과 북태평양 아열대 순환',
  how: '바다 지도를 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 그다음 해류가 흐르는 쪽이나 해류의 성질을 골라요. 맨 처음 세 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 바람이 계속 부는 쪽으로 해류가 생기고, 해류들은 이어져 돌아요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 쿠로시오 다음 해류가 헷갈려서 확신 1만 걸었어요. 다음엔 시계 방향으로 이어지는 순서를 먼저 떠올리고 확신 3을 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { const q = this.q; if (!q) return []; return [{ x: 650, y: 290, w: 426, h: 100, v: 0, t: q.o[0] }, { x: 650, y: 408, w: 426, h: 100, v: 1, t: q.o[1] }]; },
  init() {
    this.prac = !CBG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(CB_STAT).forEach((k) => { CB_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.lastK = ''; this.bagR = []; this.bagK = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '바람과 이어진 순환을 떠올려요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '문제'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CBG._pracDone) return; CBG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  mix(q, good, bad) { const sw = Math.random() < .5; q.o = sw ? [bad, good] : [good, bad]; q.a = sw ? 1 : 0; return q; },
  next() {
    const ks = ['wind', 'ring', 'kind', 'rev'];
    let k = this.prac ? ['wind', 'ring', 'kind'][this.round % 3] : ks.filter((x) => x !== this.lastK)[Math.floor(Math.random() * 3)];
    let q;
    if (k === 'wind') { const hi = Math.random() < .5; q = this.mix({ k, hi, lat: hi ? 45 : 15 }, hi ? '동쪽으로 흘러요' : '서쪽으로 흘러요', hi ? '서쪽으로 흘러요' : '동쪽으로 흘러요');
      q.why = hi ? '중위도에는 편서풍이 서쪽에서 동쪽으로 계속 불어 바닷물도 동쪽으로 흘러요(북태평양 해류).' : '저위도에는 무역풍이 동쪽에서 서쪽으로 계속 불어 바닷물도 서쪽으로 흘러요(북적도 해류).'; }
    else if (k === 'ring') { if (!this.bagR.length) this.bagR = [0, 1, 2, 3].sort(() => Math.random() - .5); const i = this.bagR.pop(), c = CB_CUR[i];
      q = this.mix({ k, i }, c.a, c.b); q.why = c.n + '는 ' + c.a + ' 흘러요. 네 해류가 이어져 시계 방향으로 돌아요.'; }
    else if (k === 'kind') { if (!this.bagK.length) this.bagK = [0, 1, 2, 3].sort(() => Math.random() - .5); const v = this.bagK.pop(), up = v % 2 === 0, west = v < 2;
      q = this.mix({ k, up, west }, up ? '난류예요' : '한류예요', up ? '한류예요' : '난류예요');
      q.why = up ? '저위도에서 고위도로 흐르며 따뜻한 물을 나르니 난류예요.' : '고위도에서 저위도로 흐르며 차가운 물을 나르니 한류예요.'; }
    else { const cw = Math.random() < .5; q = this.mix({ k, cw }, cw ? '시계 방향' : '시계 반대 방향', cw ? '시계 반대 방향' : '시계 방향');
      q.why = cw ? '저위도 바다는 서쪽으로, 중위도 바다는 동쪽으로 밀리고 육지에 막혀 이어지니 시계 방향이에요.' : '저위도 바다는 동쪽으로, 중위도 바다는 서쪽으로 밀리고 육지에 막혀 이어지니 시계 반대 방향이에요.'; }
    this.q = q; this.lastK = k; this.res = null; this.conf = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; CB_STAT[q.k]++; if (!good) CB_STAT[q.k + 'x']++; if (c === 3) { CB_STAT.b3++; if (!good) CB_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  /* 북태평양 바탕 (실제 해안선) */
  pac() {
    const m = cbMap(); cx.fillStyle = '#1f5f9e'; cx.fillRect(CB_PX, CB_PY, CB_PW, CB_PH);
    if (!m) return null; m.land(cx); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.setLineDash([8, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(CB_PX, m.py(30)); cx.lineTo(CB_PX + CB_PW, m.py(30)); cx.stroke(); cx.setLineDash([]);
    text('30°N', CB_PX + 6, m.py(30) - 6, 'rgba(255,255,255,.7)', 15, 'left'); text('0°', CB_PX + 6, m.py(0) - 6, 'rgba(255,255,255,.7)', 15, 'left');
    return m;
  },
  windBand(m, lat, dir, lab) { const y = m.py(lat); for (let i = 0; i < 4; i++) { const o = ((this.t * .4 + i / 4) % 1), X = CB_PX + 90 + o * (CB_PW - 180), x = dir > 0 ? X : CB_PX + CB_PW - (X - CB_PX); cx.globalAlpha = 1 - Math.abs(o - .5) * 1.6; CB_AR(x - dir * 34, y, x + dir * 34, y, '#fff', 5); } cx.globalAlpha = 1; if (lab) CB_TAG(lab, CB_PX + CB_PW / 2 + 40, y - 22, '#ffd60a', 19); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res;
    cx.save(); CB_RR(CB_PX, CB_PY, CB_PW, CB_PH, 14); cx.clip();
    if (q.k === 'kind') { /* 가상의 바다: 위가 고위도, 한쪽 바닷가를 따라 흐르는 해류 */
      cx.fillStyle = '#1f5f9e'; cx.fillRect(CB_PX, CB_PY, CB_PW, CB_PH);
      const lx = q.west ? CB_PX : CB_PX + CB_PW - 130; cx.fillStyle = '#7a8f5a'; cx.beginPath(); cx.moveTo(lx, CB_PY); for (let yy = CB_PY; yy <= CB_PY + CB_PH; yy += 20) cx.lineTo(lx + (q.west ? 100 : 30) + Math.sin(yy * .05) * 14, yy); cx.lineTo(lx + (q.west ? 0 : 130), CB_PY + CB_PH); cx.lineTo(lx + (q.west ? 0 : 130), CB_PY); cx.closePath(); cx.fill();
      ['고위도 (북쪽)', '저위도 (남쪽)'].forEach((s, i) => text(s, CB_PX + CB_PW / 2, i ? CB_PY + CB_PH - 16 : CB_PY + 30, 'rgba(255,255,255,.8)', 20, 'center'));
      const X = q.west ? CB_PX + 170 : CB_PX + CB_PW - 200, y0 = q.up ? CB_PY + CB_PH - 60 : CB_PY + 70, y1 = q.up ? CB_PY + 70 : CB_PY + CB_PH - 60;
      cx.save(); cx.setLineDash([16, 10]); cx.lineDashOffset = -this.t * 34 * (1); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 9; cx.beginPath(); cx.moveTo(X, y0); cx.quadraticCurveTo(X + (q.west ? 30 : -30), (y0 + y1) / 2, X, y1); cx.stroke(); cx.restore(); CB_AR(X, y1 + (q.up ? 50 : -50), X, y1, '#ffd60a', 9);
      text('가상의 바다 (북반구)', CB_PX + CB_PW / 2, CB_PY + 64, '#fff', 20, 'center');
      if (R) CB_TAG(q.up ? '난류 · 따뜻한 물을 고위도로' : '한류 · 차가운 물을 저위도로', CB_PX + CB_PW / 2, CB_PY + CB_PH / 2, q.up ? '#ffb3ab' : '#bfe6ff', 22);
    } else {
      const m = this.pac();
      if (m) {
        if (q.k === 'wind') { this.windBand(m, q.lat, q.hi ? 1 : -1, q.hi ? '편서풍' : '무역풍'); if (R) OC7.drawCur(cx, m, OC7.CUR[q.hi ? 2 : 0], this.t, { col: '#ffd60a', lw: 6 }); }
        else if (q.k === 'ring') { OC7.CUR.forEach((cu, i) => { if (i !== q.i || R) OC7.drawCur(cx, m, cu, this.t, { col: i === q.i ? '#ffd60a' : '#ffffff', lw: 5 }); });
          const c = CB_CUR[q.i]; CB_TAG(R ? c.n : c.n + ' ?', m.px(c.q[0]), m.py(c.q[1]), '#ffd60a', 19); }
        else { this.windBand(m, 15, q.cw ? -1 : 1, '저위도 바람'); this.windBand(m, 45, q.cw ? 1 : -1, '중위도 바람'); text('만약 바람이 이렇게 분다면?', CB_PX + CB_PW / 2, CB_PY + 30, '#fff', 20, 'center');
          if (R) { const cxm = m.px(185), cym = m.py(30); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); if (q.cw) cx.arc(cxm, cym, 70, -2.6, 1.9); else cx.arc(cxm, cym, 70, 2.6, -1.9, true); cx.stroke();
            const a = q.cw ? 1.9 : -1.9, d = q.cw ? -.3 : .3; CB_AR(cxm + 70 * Math.cos(a + d), cym + 70 * Math.sin(a + d), cxm + 70 * Math.cos(a), cym + 70 * Math.sin(a), '#ffd60a', 5); } }
      } else text('지도를 불러오는 중', CB_PX + CB_PW / 2, CB_PY + CB_PH / 2, '#fff', 22, 'center');
    }
    cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; CB_RR(16, 468, CB_PW, 136, 14); cx.fill();
    if (!R) { const ask = q.k === 'wind' ? (q.hi ? '중위도에 편서풍이 계속 불어요.' : '저위도에 무역풍이 계속 불어요.') + ' 이 띠의 해류는 어느 쪽으로 흐를까?' : q.k === 'ring' ? '북태평양 아열대 순환에서 「?」 해류는 어느 쪽으로 흐를까?' : q.k === 'kind' ? '바닷가를 따라 흐르는 이 해류는 난류일까, 한류일까?' : '바닷물은 크게 어느 방향으로 돌까? (육지가 막아 이어져요)';
      this.wrap(ask, 36, 512, 572, 26, '#fff', 36); }
    else { const g = R.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; CB_RR(16, 468, CB_PW, 136, 14); cx.fill();
      text(g ? '○ 맞았어요' : '✕ 아쉬워요', 36, 504, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(q.why, 36, 542, 572, 22, '#e5e5ea', 30); }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; CB_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    text(q.k === 'kind' ? '② 이 해류는?' : q.k === 'rev' ? '② 도는 방향은?' : '② 흐르는 쪽은?', 650, 270, '#c7c7cc', 22, 'left');
    this.btns().forEach((b, i) => { const dim = !this.conf || R; cx.fillStyle = dim ? '#3a3a3c' : (i ? '#5e5ce6' : '#0A84FF'); CB_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + 62, dim ? '#aeaeb2' : '#fff', b.t.length > 10 ? 30 : 34, 'center'); });
    if (!R) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 552, '#8e8e93', 20, 'center');
    else text(this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점', 863, 560, R.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.curbet = function () {
  const r = (k) => CB_STAT[k] ? CB_STAT[k + 'x'] / CB_STAT[k] : 0;
  if (!CB_STAT.windx && !CB_STAT.ringx && !CB_STAT.kindx && !CB_STAT.revx) return { hint: CB_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('wind'), r('ring'), r('kind'), r('rev'));
  if (mx === r('ring')) return { weak: '이어진 순환', hint: '북적도 해류(서쪽) → 쿠로시오 해류(북쪽) → 북태평양 해류(동쪽) → 캘리포니아 해류(남쪽), 시계 방향으로 이어져요.' };
  if (mx === r('kind')) return { weak: '난류와 한류', hint: '저위도에서 고위도로 흐르면 따뜻한 물을 나르는 난류, 고위도에서 저위도로 흐르면 차가운 물을 나르는 한류예요.' };
  if (mx === r('rev')) return { weak: '바람이 바뀐다면', hint: '저위도 띠와 중위도 띠가 각각 어느 쪽으로 밀리는지 먼저 정하고, 육지에 막혀 이어지는 모양을 그려 봐요.' };
  return { weak: '바람과 해류', hint: '무역풍은 동쪽에서 서쪽으로, 편서풍은 서쪽에서 동쪽으로 불어요. 계속 부는 바람 쪽으로 바닷물이 흘러요.' };
};
