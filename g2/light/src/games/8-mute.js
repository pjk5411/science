/* ---------- 빛과 파동 8차시 · 먹통 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 에너지·정보 나누기 · ● 어떤 파동 · ■ 되돌아온 시간으로 깊이 비교, 마지막 한 방 ★ 공기가 없는 곳에서도 전해지는 것.
   60초, 처음 세 문제는 연습 */
const MT_STAT = { sort: [0, 0], wave: [0, 0], echo: [0, 0], fin: [0, 0] };
const MT_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MT_KIND = ['sort', 'wave', 'echo'];
function MT_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  if (kind === 'sort') { const u = [['전자레인지로 음식 데우기', 0], ['초음파로 몸속 결석 부수기', 0], ['파도가 바위를 깎기', 0], ['지진파가 건물을 흔들기', 0], ['초음파로 뱃속 아기 살펴보기', 1], ['어군 탐지기로 물고기 찾기', 1], ['친구에게 말 전하기', 1], ['지진파로 땅속 알아보기', 1], ['휴대 전화로 문자 보내기', 1]][I(9)];
    return { kind, big: u[0], q: '무엇을 전달하는 것을 이용할까?', sub: '바꾸려는 것인지, 알리려는 것인지', opts: ['에너지', '정보'], ans: u[1], why: '데우고 부수고 흔드는 건 에너지, 알아내고 알리는 건 정보예요.', hint: '무언가를 바꾸나요, 알아내나요?' }; }
  if (kind === 'wave') { const u = [['전자레인지의 마이크로파', 1], ['휴대 전화의 전파', 1], ['손전등의 빛', 1], ['어군 탐지기의 초음파', 0], ['교실에서 듣는 선생님 목소리', 0], ['몸속 진단 장치의 초음파', 0], ['땅을 따라 건물에 온 흔들림', 2]][I(7)], names = ['소리', '전자기파', '지진파'], o = shuf([0, 1, 2]);
    return { kind, big: u[0], q: '어떤 파동일까?', sub: '무엇이 떨리며 오는 걸까?', opts: o.map((x) => names[x]), ans: o.indexOf(u[1]), why: '초음파는 소리, 마이크로파·전파·빛은 전자기파예요.', hint: '공기나 물의 떨림인지 먼저 생각해요.' }; }
  if (kind === 'echo') { const same = I(5) === 0; let a = 2 + I(5), b = 2 + I(5); while (b === a) b = 2 + I(5); if (same) b = a; const deep = I(2) === 0;
    return { kind, a, b, q: deep ? '더 깊은 곳은?' : '더 얕은 곳은?', sub: '신호가 되돌아오는 데 걸린 시간 (칸이 길수록 오래)', opts: ['가', '나', '같아요'], ans: a === b ? 2 : (a > b) === deep ? 0 : 1, why: '오래 걸릴수록 더 멀리 갔다 온 거예요.', hint: '시간 막대의 길이를 비교해요.' }; }
  const good = ['전등의 빛', '무전기의 전파'][I(2)], bad = shuf(['사람의 목소리', '손뼉 소리', '종소리']).slice(0, 2), o = shuf([good].concat(bad));
  return { kind: 'fin', q: '공기가 없는 곳에서도 전해지는 것은?', sub: '통 속의 공기를 모두 뺐어요', opts: o, ans: o.indexOf(good), why: '전자기파는 매질이 없어도 퍼져 나가요.', hint: '소리는 매질이 있어야 해요.' };
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="mute"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mute"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const MTG = { gate: true, id: 'mute', n: 8, title: '먹통 대왕 물리치기', link: '8차시 파동의 쓰임',
  how: '반 전체가 먹통 대왕과 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 초음파로 아기를 보는 것을 에너지라고 골라서 틀렸어요. 알아내려는 것은 정보라는 걸 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !MTG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !MTG._hooked) { MTG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== MTG._lastHp) { MTG._lastHp = h; MTG._fresh = true; } }); }
    MTG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (MTG._fresh) { MTG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 먹통 대왕을 물리쳤어요!' : '대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (MTG._pracDone) return; MTG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : MT_KIND[(this.team + this.qn) % 3];
    this.q = MT_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 108 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = MT_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('먹통 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  devil(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createLinearGradient(-40, -40, 40, 40); g.addColorStop(0, '#8d9ab5'); g.addColorStop(1, '#3b2f55'); cx.fillStyle = g; MT_RR(-44, -40, 88, 88, 26); cx.fill();
    cx.strokeStyle = '#8d9ab5'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(-20, -40); cx.lineTo(-34, -62); cx.moveTo(20, -40); cx.lineTo(34, -62); cx.stroke();
    cx.fillStyle = '#ffd60a'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 8, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-22, 24); for (let i = 1; i <= 6; i++) cx.lineTo(-22 + i * 7.4, i % 2 ? 16 : 28); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; MT_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 116); cx.scale(.62, .62); this.devil(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '먹통 대왕을 물리쳤어요!' : '먹통 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; MT_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { MT_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    text(q.q, 550, 204, '#fff', 34, 'center'); text(q.sub, 550, 248, '#ffd60a', 28, 'center');
    cx.fillStyle = '#16253a'; MT_RR(140, 268, 820, 196, 16); cx.fill();
    if (q.big) text(q.big, 550, 378, '#cfe0ff', 40, 'center');
    else if (q.kind === 'echo') [['가', q.a, 320], ['나', q.b, 396]].forEach((v) => { text(v[0], 200, v[2] + 14, '#fff', 38, 'center'); for (let i = 0; i < 7; i++) { cx.fillStyle = i < v[1] ? '#59c8ff' : 'rgba(255,255,255,.1)'; MT_RR(260 + i * 92, v[2] - 20, 84, 40, 8); cx.fill(); } });
    else { cx.strokeStyle = '#9fd3ff'; cx.lineWidth = 5; MT_RR(440, 290, 220, 160, 60); cx.stroke(); cx.fillStyle = '#566179'; MT_RR(512, 380, 76, 56, 10); cx.fill(); cx.beginPath(); cx.fillStyle = '#111a27'; cx.arc(550, 408, 18, 0, 6.2832); cx.fill(); cx.strokeStyle = '#9fd3ff'; cx.lineWidth = 16; cx.beginPath(); cx.moveTo(660, 370); cx.lineTo(730, 370); cx.stroke(); text('공기를 빼요', 810, 380, '#cfe0ff', 26, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; MT_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + 66, '#fff', 34, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mute = function () {
  const nm = { sort: '에너지와 정보 나누기', wave: '파동의 종류', echo: '되돌아온 시간', fin: '매질' },
    tip = { sort: '무언가를 바꾸면 에너지, 알아내거나 알리면 정보예요.', wave: '초음파는 소리, 전파·빛·마이크로파는 전자기파예요.', echo: '오래 걸릴수록 더 깊어요.', fin: '소리는 매질이 있어야 하고 전자기파는 없어도 돼요.' };
  let worst = null, wr = 0; Object.keys(MT_STAT).forEach((k) => { const s = MT_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '파동의 쓰임을 잘 연결했어요.' };
};
