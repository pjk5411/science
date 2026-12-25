/* ---------- 생물의 구성과 다양성 4차시 · 똑같아 대마왕 (반 협동 보스전) ----------
   반 전체가 모두를 똑같이 만들려는 「똑같아 대마왕」과 싸운다. 문제 세 갈래를 모둠마다 다른 차례로 돌아가며 푼다.
   ① 변이 가려내기 ② 땅 색을 보고 여러 세대 뒤 많아질 털색 추리 ③ 두 곳의 생물다양성 비교.
   보스 체력이 「마지막 한 방」 아래로 내려가면 병이 도는 밭 문제(변이 + 다양성)가 나온다.
   개인 기록 = 60초 동안 맞힌 점수(마지막 한 방 2점). 처음 세 문제는 연습.
   1차시 사건 추리 · 2차시 확신 걸기 · 3차시 손맛 조준과 다른 방식. */
const SS_STAT = { var: [0, 0], sel: [0, 0], div: [0, 0], fin: [0, 0] };
const SS_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const SS_KIND = ['var', 'sel', 'div'];
const SS_VAR = [['같은 바지락끼리 껍데기 무늬가 달라요', 1, ['c', 1], ['c', 3]], ['바지락과 호랑이의 생김새가 달라요', 0, ['c', 0], ['t', 0]], ['같은 호랑이끼리 눈 위 줄무늬가 달라요', 1, ['t', 0], ['t', 2]], ['호랑이와 토끼의 생김새가 달라요', 0, ['t', 1], ['r', 1]], ['같은 토끼끼리 털색이 달라요', 1, ['r', 0], ['r', 2]], ['토끼와 바지락의 생김새가 달라요', 0, ['r', 1], ['c', 5]], ['같은 바지락끼리 껍데기 색이 달라요', 1, ['c', 4], ['c', 0]], ['바나나와 토끼의 생김새가 달라요', 0, ['p', 0], ['r', 2]]];
function SS_PIC(o, x, y) { const L = window.LF4, k = o[0], v = o[1]; if (k === 'c') L.clam(cx, x, y, 1.5, v, 0); else if (k === 't') L.tiger(cx, x, y, 1.15, v); else if (k === 'r') L.rabbit(cx, x, y + 6, 2.3, v, false); else L.plant(cx, x, y + 4, 2.4, v, 0); }
function SS_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  if (kind === 'var') { const v = SS_VAR[I(SS_VAR.length)]; return { kind, q: v[0], sub: '이 차이는 무엇일까?', pics: [v[2], v[3]], opts: ['변이예요', '종류가 다른 차이예요'], ans: v[1] ? 0 : 1, why: v[1] ? '같은 종류 안에서 나타난 차이는 변이예요.' : '서로 다른 종류끼리의 차이는 변이가 아니에요.', hint: '두 생물이 같은 종류인지 먼저 봐요.' }; }
  if (kind === 'sel') { const dark = I(2) === 0, st = shuf([0, 0, 0, 1, 1, 1, 2, 2, 2]);
    return { kind, q: (dark ? '검은 흙' : '밝은 모래') + ' 땅에서 여러 세대 뒤', sub: '가장 많아질 털색은?', land: dark, pop: st, opts: ['밝은 색', '중간 색', '어두운 색'], ans: dark ? 2 : 0, why: '땅 색과 비슷해 눈에 덜 띄는 토끼가 더 살아남아 자손을 남겨요.', hint: '어떤 색이 천적 눈에 덜 띌까요?' }; }
  if (kind === 'div') { const P = [[[5, 5, 5, 5], [17, 1, 1, 1]], [[4, 4, 4, 4, 4], [10, 10]], [[7, 7, 6], [18, 1, 1]], [[5, 5, 5, 5], [7, 7, 6]], [[10, 10], [19, 1]]][I(5)], sw = I(2);
    const g = sw ? [P[1], P[0]] : [P[0], P[1]];
    return { kind, q: '식물 20그루를 조사했어요', sub: '종류의 다양함이 더 높은 곳은?', g, opts: ['「가」 지역', '「나」 지역'], ans: sw ? 1 : 0, why: '종류가 많고 고르게 살수록 다양성이 높아요.', hint: '종류 수를 세고, 한 종류에 몰려 있는지 봐요.' }; }
  const n = 2 + I(2), opts = shuf(['A 한 품종만 심은 밭', 'A·B·C·D를 섞어 심은 밭']);
  return { kind: 'fin', q: 'A 품종이 약한 병이 돌아요', sub: (n === 2 ? '대부분을 잃을 위험이 큰 밭은?' : '살아남는 그루가 있을 밭은?'), opts, ans: opts.indexOf(n === 2 ? 'A 한 품종만 심은 밭' : 'A·B·C·D를 섞어 심은 밭'), why: '특징이 여러 가지면 병이 돌아도 견디는 것이 남을 수 있어요.', hint: '병에 견디는 차이가 있는 밭은 어느 쪽일까요?' };
}
const SSG = { gate: true, id: 'samesame', n: 4, title: '똑같아 대마왕', link: '4차시 변이와 생물다양성',
  how: '반 전체가 똑같아 대마왕과 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 토끼가 색을 바꾼다고 생각해서 틀렸어요. 눈에 덜 띄는 토끼가 더 살아남는 거라는 걸 먼저 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SSG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SSG._hooked) { SSG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SSG._lastHp) { SSG._lastHp = h; SSG._fresh = true; } }); }
    SSG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (SSG._fresh) { SSG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 똑같아 대마왕을 물리쳤어요!' : '대마왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SSG._pracDone) return; SSG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : SS_KIND[(this.team + this.qn) % 3];
    this.q = SS_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 108 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = SS_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('똑같아 대마왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  devil(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    cx.fillStyle = '#8f5cc2'; cx.beginPath(); cx.moveTo(-40, 6); cx.bezierCurveTo(-46, -28, -22, -40, -18, -38); cx.lineTo(-30, -62); cx.lineTo(-6, -44); cx.bezierCurveTo(-2, -46, 2, -46, 6, -44); cx.lineTo(30, -62); cx.lineTo(18, -38); cx.bezierCurveTo(22, -40, 46, -28, 40, 6); cx.bezierCurveTo(36, 40, -36, 40, -40, 6); cx.fill();
    cx.fillStyle = '#fff'; [-14, 14].forEach((a) => { cx.beginPath(); cx.ellipse(a, -10, 9, 7, 0, 0, 6.2832); cx.fill(); }); cx.fillStyle = '#1c1c1e'; [-14, 14].forEach((a) => { cx.beginPath(); cx.arc(a, -9, 3.5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(-24, -24); cx.lineTo(-6, -17); cx.moveTo(24, -24); cx.lineTo(6, -17); cx.moveTo(-14, 14); cx.quadraticCurveTo(0, 6, 14, 14); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q || !window.LF4) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; SS_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 120); cx.scale(.74, .74); this.devil(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '똑같아 대마왕을 물리쳤어요!' : '똑같아 대마왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; SS_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { SS_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    text(q.q, 550, 204, '#fff', 34, 'center'); text(q.sub, 550, 246, '#ffd60a', 30, 'center');
    const L = window.LF4;
    if (q.kind === 'sel') { cx.fillStyle = q.land ? '#4a3628' : '#e3d1a8'; SS_RR(140, 268, 820, 200, 16); cx.fill(); q.pop.forEach((v, i) => L.rabbit(cx, 200 + i * 88, 336 + (i % 2) * 76, 1.05, v, i % 3 === 0)); }
    else if (q.kind === 'div') { const COL = ['#ff8f8a', '#ffffff', '#b98cff', '#7cc8ff', '#ffd60a'], MK = ['●', '▲', '■', '◆', '★'];
      q.g.forEach((arr, k2) => { const x0 = k2 ? 558 : 16; cx.fillStyle = '#1f3a29'; SS_RR(x0, 268, 526, 200, 16); cx.fill(); text(k2 ? '「나」' : '「가」', x0 + 16, 298, '#fff', 24, 'left'); let n = 0;
        arr.forEach((c2, v) => { for (let j = 0; j < c2; j++, n++) text(MK[v], x0 + 40 + (n % 10) * 49, 368 + Math.floor(n / 10) * 66, COL[v], 38, 'center'); }); }); }
    else if (q.kind === 'fin') { [0, 1].forEach((k2) => { const mixed = q.opts[k2].indexOf('섞어') >= 0, x0 = k2 ? 558 : 16; cx.fillStyle = '#4d3b2a'; SS_RR(x0, 268, 526, 200, 16); cx.fill(); for (let i = 0; i < 4; i++) { const v = mixed ? i : 0; L.plant(cx, x0 + 80 + i * 122, 362, 1.35, v, 0); text('ABCD'[v], x0 + 80 + i * 122, 452, '#fff', 24, 'center'); } }); }
    else { [0, 1].forEach((k2) => { const x0 = k2 ? 558 : 16; cx.fillStyle = '#8a7a64'; SS_RR(x0, 268, 526, 200, 16); cx.fill(); SS_PIC(q.pics[k2], x0 + 263, 368); }); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; SS_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + 66, '#fff', q.kind === 'fin' ? 30 : 34, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.samesame = function () {
  const nm = { var: '변이 구별하기', sel: '살아남는 쪽 추리', div: '생물다양성 비교', fin: '변이와 다양성 함께 생각하기' },
    tip = { var: '같은 종류 안의 차이인지 먼저 봐요.', sel: '땅 색과 비슷해 눈에 덜 띄는 쪽이 더 살아남아 자손을 남겨요.', div: '종류 수와 고르게 사는지를 함께 봐요.', fin: '특징이 여러 가지면 견디는 것이 남을 수 있어요.' };
  let worst = null, wr = 0; Object.keys(SS_STAT).forEach((k) => { const s = SS_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '같은 종류 안의 차이가 다양할수록 환경이 바뀌어도 살아남는 것이 있어요.' };
};
