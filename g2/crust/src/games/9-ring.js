/* ---------- 지권의 변화 9차시 · 지진 감시단 (확신 걸기) ----------
   지도에 표시한 자리를 보고 먼저 1·2·3칸을 걸고 답을 누름. 두 가지 문제:
   ㉮ 판의 경계(선)만 보임 → 이 둘레에서 큰 지진이 잦았을까?  ㉯ 지진·화산(점)만 보임 → 판의 경계가 지나갈까?
   답하면 가려져 있던 실제 기록이 나타남. 맞으면 건 만큼 오르고, 틀리면 (건 수 − 1)칸 내려감(0 아래로는 안 감).
   60초, 처음 두 문제는 연습. 8차시(손맛 조준)와 다른 방식. 지도·자료는 cr9-core.js(CR9).
   과학 약속: 둘레 500 km, 2007~2016년 규모 5.5 이상. 애매한 자리(경계에서 조금 떨어진 곳)는 문제로 내지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
const RING_STAT = { a: 0, ax: 0, b: 0, bx: 0 };
/* t: 'a' 선 보고 지진 맞히기 / 'b' 점 보고 선 맞히기. p: [경도, 위도], y: 첫 번째 답(예)이 맞는가 */
const RING_Q = [
  { t: 'a', p: [140, 37], y: true, why: '일본은 여러 판이 만나는 경계에 있어요.' },
  { t: 'a', p: [-71, -30], y: true, why: '칠레 앞바다에 판의 경계가 지나가요.' },
  { t: 'a', p: [97, 1], y: true, why: '인도네시아 수마트라 옆은 판의 경계예요.' },
  { t: 'a', p: [-172, 52], y: true, why: '알류샨 열도를 따라 판의 경계가 있어요.' },
  { t: 'a', p: [-100, 17], y: true, why: '멕시코 남쪽 바닷가에 판의 경계가 있어요.' },
  { t: 'a', p: [125, 12], y: true, why: '필리핀 둘레는 판의 경계예요.' },
  { t: 'a', p: [-50, -12], y: false, why: '브라질 안쪽은 판의 경계에서 아주 멀어요.' },
  { t: 'a', p: [122, -26], y: false, why: '오스트레일리아 서쪽은 판의 안쪽이에요.' },
  { t: 'a', p: [-100, 55], y: false, why: '캐나다 가운데는 판의 안쪽이에요.' },
  { t: 'a', p: [95, 62], y: false, why: '시베리아 안쪽은 판의 경계에서 멀어요.' },
  { t: 'a', p: [45, 57], y: false, why: '러시아 서쪽 평원은 판의 안쪽이에요.' },
  { t: 'b', p: [142, 38], y: true, why: '점이 띠처럼 이어지는 곳에 경계가 있어요.' },
  { t: 'b', p: [-71, -22], y: true, why: '남아메리카 서쪽 바닷가를 따라 경계가 있어요.' },
  { t: 'b', p: [-178, -22], y: true, why: '지진이 아주 잦은 띠, 판의 경계예요.' },
  { t: 'b', p: [-14, -20], y: true, why: '점이 드문 편이지만 대서양 가운데로 이어져요.' },
  { t: 'b', p: [100, -2], y: true, why: '점과 화산이 줄지어 있는 곳이 경계예요.' },
  { t: 'b', p: [-50, -12], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' },
  { t: 'b', p: [95, 62], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' },
  { t: 'b', p: [-100, 55], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' },
  { t: 'b', p: [122, -26], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' }
];
const RING_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const RING_V = { x: 14, y: 58, w: 760, h: 548 }, RING_SPAN = 34;   /* 보이는 범위: 가운데에서 좌우 34° */
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="ring"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="ring"] .ghud,.gm[data-game="ring"] .ghud *{font-size:30px!important}.gm[data-game="ring"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="ring"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="ring"] .gnote{font-size:24px}.gm[data-game="ring"] .gside .small{font-size:23px}' +
    '.gm[data-game="ring"] .gb{min-height:68px;font-size:26px}.gm[data-game="ring"].playing .ghow{display:none}' +
    '#sc-game[data-game="ring"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="ring"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RINGG = { gate: true, id: 'ring', title: '지진 감시단', link: '9차시 흔들리는 땅의 지도',
  how: '① 오른쪽에서 몇 칸을 걸지 먼저 정해요. ② 답을 눌러요. 맞으면 건 만큼 오르고, 틀리면 1칸 걸기는 그대로, 2칸은 1칸, 3칸은 2칸 내려가요. 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 올라간 칸이에요. 지진은 2007~2016년 규모 5.5 이상, 둘레는 500 km예요.',
  better: 'high', fmt: (v) => v + '칸',
  ph: '예) 선이 먼 곳인데 지진이 잦다고 3칸을 걸었어요. 다음에는 경계선까지의 거리를 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  bets() { return [0, 1, 2].map((i) => ({ x: 792 + i * 100, y: 228, w: 92, h: 76, n: i + 1 })); },
  ans() { return [0, 1].map((i) => ({ x: 792, y: 326 + i * 90, w: 292, h: 78, i })); },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 13 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  lines(s, mw, px, wt) { cx.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; if (cx.measureText(s).width <= mw) return [s]; const w = s.split(' '); let a = '', out = []; w.forEach((t) => { if (cx.measureText(a + (a ? ' ' : '') + t).width > mw && a) { out.push(a); a = t; } else a += (a ? ' ' : '') + t; }); out.push(a); return out; },
  cover() {
    this.cur = null; this.h = 0; this.bet = 0; this.res = null; this.left = 60; this.round = 0; this.st = 0; this.prac = false;
    const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    cx.fillStyle = 'rgba(18,28,46,.95)'; RING_RR(190, 190, 720, 220, 24); cx.fill(); cx.strokeStyle = '#7df9ff'; cx.lineWidth = 3; cx.stroke();
    this.fit('지진 감시단', 550, 290, 660, 64, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 366, 660, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RINGG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(RING_STAT).forEach((k) => { RING_STAT[k] = 0; }); }
    this.h = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bet = 0; this.res = null; this.bag = []; this.last = -1; this.st = 0; this.rt = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 몇 칸을 걸지 먼저 눌러요.' : '확신이 클수록 많이 걸어요. 틀리면 내려가요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.res) this.rt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.h, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RINGG._pracDone) return; RINGG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = RING_Q.map((s, i) => i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 16;
    this.cur = RING_Q[k]; this.last = k; this.res = null; this.bet = 0; this.rt = 0; this.round++; this.base = null;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    for (const b of this.bets()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.bet = b.n; msg(b.n + '칸을 걸었어요. 이제 답을 눌러요.', ''); return; }
    for (const b of this.ans()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.answer(b.i); return; }
  },
  answer(i) {
    if (!this.bet) { msg('먼저 몇 칸을 걸지 눌러요.', 'no'); return; }
    const S = this.cur, good = (i === 0) === S.y, c = this.bet, gain = good ? c : -Math.min(this.h, c - 1);
    this.res = { good, gain, pick: i }; this.h += gain;
    if (!this.prac) { if (good) this.hit++; RING_STAT[S.t]++; if (!good) RING_STAT[S.t + 'x']++; }
    msg((good ? '정답! ' : '아쉬워요. ') + (gain > 0 ? gain + '칸 올라가요' : gain < 0 ? (-gain) + '칸 내려가요' : '제자리예요'), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 4.2;
  },
  /* 가운데가 S.p 인 지역 지도 */
  view() {
    const S = this.cur, V = RING_V, lo0 = S.p[0], la0 = S.p[1], s = V.w / (2 * RING_SPAN), cs = Math.max(.55, Math.cos(la0 * Math.PI / 180));
    const sx = s, sy = s / cs, cxm = V.x + V.w / 2, cym = V.y + V.h / 2;
    const d = (lo) => { let a = lo - lo0; while (a >= 180) a -= 360; while (a < -180) a += 360; return a; };
    return { sx, sy, d, cxm, cym, la0, cs, p: (lo, la) => [cxm + d(lo) * sx, cym - (la - la0) * sy] };
  },
  drawMap() {
    const C = window.CR9, S = this.cur, V = RING_V, v = this.view(), show = !!this.res;
    cx.save(); RING_RR(V.x, V.y, V.w, V.h, 16); cx.clip(); cx.fillStyle = '#123a60'; cx.fillRect(V.x, V.y, V.w, V.h);
    cx.fillStyle = '#5b6f57'; cx.strokeStyle = '#c3d3b4'; cx.lineWidth = 1.6; cx.lineJoin = 'round';
    window.CRW.LAND.forEach((ring) => {
      let prev = null; const pts = []; let near = false;
      for (let i = 0; i < ring.length; i++) { let a = v.d(ring[i][0]); if (prev != null) { while (a - prev > 180) a -= 360; while (prev - a > 180) a += 360; } prev = a; pts.push([v.cxm + a * v.sx, v.cym - (ring[i][1] - v.la0) * v.sy]); if (Math.abs(a) < 60 && Math.abs(ring[i][1] - v.la0) < 45) near = true; }
      if (!near) return; cx.beginPath(); pts.forEach((q, i) => (i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]))); cx.closePath(); cx.fill(); cx.stroke();
    });
    const lines = () => { cx.lineCap = 'round'; [[8, '#04101f'], [4.5, '#7df9ff']].forEach((w) => { cx.strokeStyle = w[1]; cx.lineWidth = w[0]; cx.beginPath(); C.B.forEach((l) => { let pv = null; l.forEach((q) => { const p = v.p(q[0], q[1]); if (pv && Math.abs(p[0] - pv[0]) < V.w) cx.lineTo(p[0], p[1]); else cx.moveTo(p[0], p[1]); pv = p; }); }); cx.stroke(); }); };
    const dots = (frac) => {
      cx.fillStyle = C.QC; cx.globalAlpha = .85; cx.beginPath(); const n = Math.round(C.Q.length * frac);
      for (let i = 0; i < n; i++) { const q = C.Q[i]; if (Math.abs(q[1] - v.la0) > 40) continue; const p = v.p(q[0], q[1]); if (p[0] < V.x || p[0] > V.x + V.w || p[1] < V.y || p[1] > V.y + V.h) continue; cx.moveTo(p[0] + 4, p[1]); cx.arc(p[0], p[1], 4, 0, 6.2832); } cx.fill(); cx.globalAlpha = 1;
      cx.fillStyle = C.VC; cx.strokeStyle = '#3a2600'; cx.lineWidth = 1; cx.beginPath(); C.V.forEach((q, i) => { if (i > C.V.length * frac || Math.abs(q[1] - v.la0) > 40) return; const p = v.p(q[0], q[1]); if (p[0] < V.x || p[0] > V.x + V.w) return; C.tri(cx, p[0], p[1], 6); }); cx.fill(); cx.stroke();
    };
    const reveal = Math.min(1, this.rt / 1.1);
    if (S.t === 'a') { lines(); if (show) dots(reveal); }
    else { dots(1); if (show) { cx.save(); cx.globalAlpha = reveal; lines(); cx.restore(); } }
    /* 표시한 자리: 둘레 500 km */
    const rx = 500 / (111.2 * v.cs) * v.sx, ry = 500 / 111.2 * v.sy, pu = 1 + .04 * Math.sin(this.st * 5);
    cx.strokeStyle = '#04101f'; cx.lineWidth = 9; cx.beginPath(); cx.ellipse(v.cxm, v.cym, rx * pu, ry * pu, 0, 0, 6.2832); cx.stroke(); cx.strokeStyle = '#fff'; cx.lineWidth = 4.5; cx.stroke();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(v.cxm, v.cym, 6, 0, 6.2832); cx.fill();
    cx.restore();
    const tagw = (s, y, col) => { cx.font = '900 25px "Pretendard Variable",Pretendard,sans-serif'; const w = cx.measureText(s).width + 28; cx.fillStyle = 'rgba(8,12,20,.9)'; RING_RR(V.x + 12, y, w, 42, 12); cx.fill(); cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(s, V.x + 26, y + 30); };
    tagw(S.t === 'a' ? (show ? '선 = 판의 경계 · 점 = 지진·화산' : '선 = 판의 경계') : (show ? '점 = 지진·화산 · 선 = 판의 경계' : '● 지진 · ▲ 화산'), V.y + 12, '#fff');
    if (show) { const k = C.count(S.p[0], S.p[1], 500); tagw('동그라미 안: 지진 ' + k.q + '번 · 화산 ' + k.v + '곳', V.y + V.h - 56, '#ffd60a'); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · <b>' + this.h + '</b>칸', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur, res = this.res;
    if (S && window.CR9 && window.CRW) {
      this.drawMap();
      const qs = S.t === 'a' ? ['동그라미 안에서', '큰 지진이 잦았을까?'] : ['동그라미 안으로', '판의 경계가 지나갈까?'];
      cx.fillStyle = '#1c1c1f'; RING_RR(792, 58, 292, 116, 14); cx.fill(); qs.forEach((s, i) => this.fit(s, 938, 106 + i * 44, 272, 30, '#ffd60a', 900));
      this.fit('몇 칸을 걸까?', 938, 210, 280, 26, '#c9d6e4', 800);
      this.bets().forEach((b) => { const on = this.bet === b.n; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; RING_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = on ? '#fff' : '#64aaff'; cx.lineWidth = 3; cx.stroke(); this.fit(b.n + '칸', b.x + b.w / 2, b.y + 49, b.w - 10, 32, on ? '#1b1404' : '#fff', 900); });
      const opt = S.t === 'a' ? ['잦았다', '거의 없었다'] : ['지나간다', '안 지나간다'];
      this.ans().forEach((b) => {
        const right = res && (b.i === 0) === S.y, wrong = res && res.pick === b.i && !res.good;
        cx.fillStyle = right ? '#1f7a44' : wrong ? '#8a2f35' : '#2c2c2e'; RING_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ffb4a8' : this.bet ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
        this.fit(opt[b.i], b.x + b.w / 2, b.y + 50, b.w - 30, 32, '#fff', 900);
      });
      if (res) { cx.fillStyle = res.good ? '#123c24' : '#481c20'; RING_RR(792, 506, 292, 100, 14); cx.fill(); const L = this.lines(S.why, 268, 24, 800).slice(0, 3); L.forEach((s, i) => this.fit(s, 938, 556 - (L.length - 1) * 15 + i * 31, 272, 24, '#fff', 800)); }
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.ring = function () {
  const a = RING_STAT.ax, b = RING_STAT.bx;
  if (!a && !b) return null;
  return a >= b ? { weak: '선을 보고 지진이 잦은 곳 찾기', hint: '판의 경계선에서 가까우면 잦고, 멀면 드물어요.' } : { weak: '점을 보고 판의 경계 찾기', hint: '지진과 화산 점이 띠처럼 이어지는 곳을 따라가 봐요.' };
};
