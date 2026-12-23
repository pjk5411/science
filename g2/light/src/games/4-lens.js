/* ---------- 빛과 파동 4차시 · 요술 거울 대소동 (반 협동 보스전) ----------
   ▲ 모양 → 이름 · ● 보이는 상 → 거울·렌즈 · ■ 쓰임새 → 거울·렌즈, 마지막 한 방 ★ 가까이·멀리 두 모습으로 짝 찾기.
   60초, 처음 세 문제는 연습. 그림 도구는 lt4-core.js(LT4) */
const LN_STAT = { shape: [0, 0], img: [0, 0], use: [0, 0], fin: [0, 0] };
const LN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const LN_KIND = ['shape', 'img', 'use'];
function LN_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NM = { pm: '평면거울', cm: '볼록 거울', vm: '오목 거울', cl: '볼록 렌즈', vl: '오목 렌즈' };
  const make = (good, pool) => { const o = shuf([good].concat(shuf(pool.filter((k) => k !== good)).slice(0, 2))); return { opts: o.map((k) => NM[k]), ans: o.indexOf(good) }; };
  if (kind === 'shape') { const k = Object.keys(NM)[I(5)]; return Object.assign({ kind, k, q: '옆에서 자른 모양이에요', sub: '무엇일까? (빛은 왼쪽에서, 빗금은 뒷면)', why: '거울은 빛을 받는 면, 렌즈는 가운데 두께를 봐요.', hint: '빗금이 있으면 거울, 투명하면 렌즈예요.' }, make(k, k === 'cl' || k === 'vl' ? ['cl', 'vl', 'cm', 'vm'] : ['pm', 'cm', 'vm', 'cl'])); }
  if (kind === 'img') { const c = [['cm', 440, '거울', '멀리 놓았더니'], ['vm', 60, '거울', '아주 가까이 놓았더니'], ['vm', 440, '거울', '멀리 놓았더니'], ['cl', 60, '렌즈', '아주 가까이 놓았더니'], ['cl', 440, '렌즈', '멀리 놓았더니'], ['vl', 440, '렌즈', '멀리 놓았더니']][I(6)], k = c[0];
    const pool = c[2] === '거울' ? ['pm', 'cm', 'vm'] : ['cl', 'vl'];
    const o = c[2] === '거울' ? shuf(['pm', 'cm', 'vm']) : shuf(['cl', 'vl']);
    return { kind, k, u: c[1], q: '양초를 ' + c[3] + ' 이렇게 보여요', sub: '어느 ' + c[2] + '일까? (점선은 실제 크기)', opts: o.map((x) => NM[x]), ans: o.indexOf(k), why: '볼록 거울·오목 렌즈는 늘 작고 바로, 오목 거울·볼록 렌즈는 거리에 따라 달라요.', hint: '바로 섰는지, 크기가 어떤지 차례로 봐요.' }; }
  if (kind === 'use') { const u = [['cm', '굽은 길의 안전 거울'], ['pm', '전신 거울'], ['vm', '치과에서 이를 크게 보는 거울'], ['cl', '작은 글씨를 키워 보는 확대경'], ['vl', '근시용 안경'], ['cm', '자동차 옆 거울'], ['cl', '현미경의 렌즈']][I(7)], k = u[0];
    return Object.assign({ kind, q: '이것에는 무엇이 쓰일까?', sub: '넓게 볼까, 크게 볼까, 그대로 볼까?', use: u[1], why: '넓게 보면 볼록 거울, 가까이 크게 보면 오목 거울·볼록 렌즈예요.', hint: '넓게 보려는지, 크게 보려는지 생각해요.' }, make(k, k === 'cl' || k === 'vl' ? ['cl', 'vl', 'cm', 'pm'] : ['pm', 'cm', 'vm', 'vl'])); }
  const moving = I(2) === 0, good = moving ? '오목 거울, 볼록 렌즈' : '볼록 거울, 오목 렌즈', opts = shuf(['오목 거울, 볼록 렌즈', '볼록 거울, 오목 렌즈', '오목 거울, 오목 렌즈']);
  return { kind: 'fin', moving, q: moving ? '가까이선 크고 바로, 멀리선 거꾸로' : '가까이서도 멀리서도 작고 바로', sub: '이런 상이 보이는 것끼리 고르면?', opts, ans: opts.indexOf(good), why: '실험 기록처럼 두 무리로 나뉘어요.', hint: '돋보기와 근시 안경을 떠올려 봐요.' };
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="lens"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="lens"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const LNG = { gate: true, id: 'lens', n: 4, title: '요술 거울 대소동', link: '4차시 거울과 렌즈',
  how: '반 전체가 요술 거울 대왕과 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 볼록 렌즈는 늘 크게 보인다고 생각해서 틀렸어요. 멀리 있는 것은 거꾸로 보인다는 걸 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !LNG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !LNG._hooked) { LNG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== LNG._lastHp) { LNG._lastHp = h; LNG._fresh = true; } }); }
    LNG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (LNG._fresh) { LNG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 요술 거울 대왕을 물리쳤어요!' : '대마왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (LNG._pracDone) return; LNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : LN_KIND[(this.team + this.qn) % 3];
    this.q = LN_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 108 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = LN_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('요술 거울 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  devil(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    cx.fillStyle = '#c9a46a'; cx.beginPath(); cx.ellipse(0, -6, 44, 54, 0, 0, 6.2832); cx.fill(); cx.fillRect(-9, 44, 18, 20);
    const g = cx.createLinearGradient(-30, -50, 30, 40); g.addColorStop(0, '#cfe8ff'); g.addColorStop(1, '#6e4bb0'); cx.fillStyle = g; cx.beginPath(); cx.ellipse(0, -6, 35, 45, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(-23, -30); cx.lineTo(-6, -22); cx.moveTo(23, -30); cx.lineTo(6, -22); cx.moveTo(-14, 12); cx.quadraticCurveTo(0, 24, 14, 12); cx.stroke(); cx.restore(); },
  /* 둥근 틀 안에 보이는 모습: m>0 바로, m<0 거꾸로, 크기는 |m| × 실제 양초(높이 104) */
  round1(x, y, R, col, m) { const h = 104 * Math.abs(m); cx.save(); cx.beginPath(); cx.arc(x, y, R, 0, 6.2832); cx.fillStyle = '#1d3552'; cx.fill(); cx.clip(); cx.translate(x, y); if (m < 0) cx.scale(1, -1); window.LT3.candle(cx, 0, h / 2, h, true); cx.restore(); cx.strokeStyle = col; cx.lineWidth = 10; cx.beginPath(); cx.arc(x, y, R, 0, 6.2832); cx.stroke(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q, L = window.LT4; if (!q || !L) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; LN_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 114); cx.scale(.66, .66); this.devil(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '요술 거울 대왕을 물리쳤어요!' : '요술 거울 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; LN_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { LN_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    text(q.q, 550, 204, '#fff', 34, 'center'); text(q.sub, 550, 248, '#ffd60a', 28, 'center');
    cx.fillStyle = '#16253a'; LN_RR(140, 268, 820, 196, 16); cx.fill();
    if (q.kind === 'shape') L.prof(cx, q.k, 550, 366, 168);
    else if (q.kind === 'img') { const near = q.u < 200, sz = (m) => Math.sign(m) * Math.max(.46, Math.min(1.5, Math.abs(m)));
      this.round1(400, 366, 94, q.k === 'cl' || q.k === 'vl' ? '#d6efff' : '#c9a46a', near ? sz(1.3) : sz(q.k === 'cm' || q.k === 'vl' ? .45 : -.55));
      cx.save(); cx.setLineDash([9, 8]); cx.strokeStyle = 'rgba(255,255,255,.65)'; cx.lineWidth = 3; cx.strokeRect(640, 310, 56, 112); cx.restore(); window.LT3.candle(cx, 668, 418, 104, true, .45); text('실제 크기', 668, 452, '#cfe0ff', 22, 'center'); }
    else if (q.kind === 'use') text(q.use, 550, 378, '#cfe0ff', 40, 'center');
    else { this.round1(330, 352, 76, '#8fa4c2', q.moving ? 1.15 : .62); this.round1(770, 352, 76, '#8fa4c2', q.moving ? -.55 : .46);
      text('가까이', 330, 456, '#cfe0ff', 24, 'center'); text('멀리', 770, 456, '#cfe0ff', 24, 'center'); text('▶', 550, 364, '#cfe0ff', 40, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; LN_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + 66, '#fff', q.kind === 'fin' ? 27 : 34, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.lens = function () {
  const nm = { shape: '모양으로 나누기', img: '상을 보고 알아내기', use: '쓰임새', fin: '가까이·멀리 비교' },
    tip = { shape: '빗금(거울)인지 투명(렌즈)인지 먼저, 다음에 가운데 모양을 봐요.', img: '바로·거꾸로를 먼저, 다음에 크기를 봐요.', use: '넓게 볼지 크게 볼지 생각해요.', fin: '볼록 거울·오목 렌즈와 오목 거울·볼록 렌즈, 두 무리로 기억해요.' };
  let worst = null, wr = 0; Object.keys(LN_STAT).forEach((k) => { const s = LN_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '모양과 상의 특징을 잘 연결했어요.' };
};
