/* ---------- 물질의 구성 7차시 · 전자 먹보를 잡아라 (반 협동 보스전) ----------
   ▲ 알갱이 구별 · ● 전자를 잃고 얻으면 · ■ 기호에서 전자 수, 마지막 한 방 ★ 모형을 기호로. 양성자·전자 수를 보여 주므로 외우기 게임이 아니다.
   이온 자료·전하는 el7-core.js 의 EL7.IONS 에서 계산. 60초, 처음 세 문제는 연습. */
const EA_STAT = { kind: [0, 0], move: [0, 0], read: [0, 0], fin: [0, 0] };
const EA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const EA_KIND = ['kind', 'move', 'read'];
function EA_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const make = (good, bad) => { const o = shuf([good].concat(bad)); return { opts: o, ans: o.indexOf(good) }; };
  const K = window.EL7, keys = ['Li', 'O', 'F', 'Na', 'Mg', 'Cl'], k = keys[I(6)], v = K.IONS[k], q = K.charge(k), n = Math.abs(q);
  if (kind === 'kind') {
    const G = [['원자가 하나씩 따로 있는 물질은?', ['헬륨', '네온', '아르곤'], ['산소', '물', '염화 나트륨', '이산화 탄소']],
      ['분자로 이루어진 물질은?', ['산소', '물', '오존', '이산화 탄소'], ['헬륨', '아르곤', '염화 나트륨', '염화 칼슘']],
      ['이온으로 이루어진 물질은?', ['염화 나트륨', '염화 칼슘', '탄산 칼슘'], ['헬륨', '산소', '물', '이산화 탄소']]][I(3)];
    const bad = shuf(G[2].slice()).slice(0, 2);
    return Object.assign({ kind, q: G[0], sub: '알갱이의 모습을 떠올려요', why: '원자, 분자, 이온을 구별해요.', hint: '원자가 붙어 있는지, 전하를 띠는지 떠올려요.' }, make(G[1][I(G[1].length)], bad));
  }
  if (kind === 'move') {
    return Object.assign({ kind, q: v.atom + ' 원자가 전자 ' + n + '개를 ' + (q > 0 ? '잃으면?' : '얻으면?'), sub: '전자는 (−)전하를 띠어요', big: v.atom + ' 원자  ·  양성자 ' + v.p + '개, 전자 ' + v.p + '개',
      why: q > 0 ? '전자를 잃으면 (+)전하를 띠어요.' : '전자를 얻으면 (−)전하를 띠어요.', hint: '(−)를 잃었나요, 얻었나요? 몇 개인가요?' }, make([k, q], [[k, -q], [k, q > 0 ? (n === 1 ? 2 : 1) : (n === 1 ? -2 : -1)]]));
  }
  if (kind === 'read') {
    return Object.assign({ kind, q: '이 이온의 전자는 몇 개일까?', sub: '원자일 때 전자는 ' + v.p + '개였어요', ion: [k, q], why: (q > 0 ? '전자를 ' + n + '개 잃어서 ' : '전자를 ' + n + '개 얻어서 ') + v.e + '개예요.', hint: '(+)는 전자를 잃은 것, (−)는 얻은 것이에요.' },
      make(v.e + '개', [(v.p + q) + '개', v.p + '개']));
  }
  return Object.assign({ kind: 'fin', q: '이 모형을 기호로 나타내면?', sub: '', model: [v.p, v.e], why: '전자 수와 양성자 수의 차이가 전하예요.', hint: '원자핵의 (+) 수와 전자 수를 견줘요.' },
    make([k, q], [[k, -q], [k, q > 0 ? (n === 1 ? 2 : 1) : (n === 1 ? -2 : -1)]]));
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="eat"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="eat"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const EATG = { gate: true, id: 'eat', n: 7, title: '전자 먹보를 잡아라', link: '7차시 알갱이와 전하',
  how: '반 전체가 전자를 훔치는 전자 먹보와 싸워요. 알갱이의 모습과 전자 수를 따져 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 전자를 잃으면 (−)라고 눌렀어요. 잃는 것이 (−)라서 (+)가 남는다고 먼저 생각할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !EATG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !EATG._hooked) { EATG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== EATG._lastHp) { EATG._lastHp = h; EATG._fresh = true; } }); }
    EATG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (EATG._fresh) { EATG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 전자 먹보을 물리쳤어요!' : '전자 먹보 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (EATG._pracDone) return; EATG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : EA_KIND[(this.team + this.qn) % 3];
    let q, n = 0; do { q = EA_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0) + n * 977); n++; } while (kind !== 'fin' && this.q && q.q + q.opts[q.ans] === this.q.q + this.q.opts[this.q.ans] && n < 8);
    this.q = q; this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length; if (this.q.kind === 'kind') return { x: 140, y: 318 + i * 94, w: 820, h: 82 }; const w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 424, w, h: 150 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = EA_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('전자 먹보을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-12, -16, 4, 0, 0, 56); g.addColorStop(0, '#ffd3a1'); g.addColorStop(1, '#c2541b'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, 50, 0, 6.2832); cx.fill();
    cx.fillStyle = '#3a1206'; const m = 14 + Math.sin(t * 5) * 7; cx.beginPath(); cx.ellipse(0, 18, 26, m, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#fff'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -16, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 5, 0, 6.2832); cx.fill(); });
    [0, 1, 2].forEach((i) => { const p = (t * .5 + i / 3) % 1; window.EL4.bead(cx, 'e', (i - 1) * 40 * (1 - p) + 70 * (1 - p), 18 - 20 * (1 - p) * (i - 1), 9); }); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; EA_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 112); cx.scale(.62, .62); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '전자 먹보을 물리쳤어요!' : '전자 먹보' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; EA_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { EA_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    const list = q.kind === 'kind', K = window.EL7;
    text(q.q, 550, list ? 228 : 206, '#fff', 36, 'center');
    if (q.sub) text(q.sub, 550, list ? 280 : 250, '#ffd60a', 28, 'center');
    if (q.big) { cx.fillStyle = '#16253a'; EA_RR(140, 290, 820, 106, 16); cx.fill(); text(q.big, 550, 355, '#cfe0ff', 36, 'center'); }
    if (q.ion) { cx.fillStyle = '#16253a'; EA_RR(360, 276, 380, 132, 16); cx.fill(); K.ionText(cx, 550, 374, q.ion[0], q.ion[1], 84, '#fff'); }
    if (q.model) { K.particle(cx, 390, 312, q.model[0], q.model[1], 100, this.t); text('양성자 ' + q.model[0] + '개', 530, 296, '#ff9d8f', 32, 'left'); text('전자 ' + q.model[1] + '개', 530, 352, '#9fd3ff', 32, 'left'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, o = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; EA_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      if (Array.isArray(o)) K.ionText(cx, bt.x + bt.w / 2, bt.y + 102, o[0], o[1], 68, '#fff'); else text(o, bt.x + bt.w / 2, bt.y + (list ? 54 : 100), '#fff', list ? 36 : 60, 'center');
      if (this.fb && this.fb.ok && i === q.ans) text('✓', bt.x + bt.w - 46, bt.y + (list ? 54 : 48), '#30d158', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.eat = function () {
  const nm = { kind: '알갱이 구별', move: '전자를 잃고 얻기', read: '기호에서 전자 수 읽기', fin: '모형을 기호로' },
    tip = { kind: '원자가 붙어 있는지, 전하를 띠는지 떠올려요.', move: '전자를 잃으면 (+), 얻으면 (−)예요.', read: '(+)는 그만큼 전자가 줄고, (−)는 늘어요.', fin: '양성자 수와 전자 수의 차이를 세어요.' };
  let worst = null, wr = 0; Object.keys(EA_STAT).forEach((k) => { const s = EA_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '전자가 오가는 것을 잘 따졌어요.' };
};
