/* ---------- 동물과 에너지 9차시 · 노폐물 괴물 몰아내기 (반 협동 보스전) ----------
   ▲ 기관 · ● 세 과정 · ■ 물질의 길, 마지막 한 방 ★ 모식도의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 an9-core.js(AN9). */
const BK9_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK9_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK9_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK9_BANK = {
  organ: [
    ['오줌을 만드는 기관은?', '콩팥', '방광', '간', '콩팥의 네프론에서 만들어요.'],
    ['오줌을 모아 두는 곳은?', '방광', '콩팥', '요도', '방광에 모였다가 나가요.'],
    ['콩팥에서 방광으로 가는 길은?', '오줌관', '요도', '세뇨관', '오줌관을 지나 방광에 모여요.'],
    ['방광에서 몸 밖으로 나가는 길은?', '요도', '오줌관', '큰창자', '요도를 통해 나가요.'],
    ['암모니아를 요소로 바꾸는 곳은?', '간', '콩팥', '방광', '간에서 만들고 콩팥이 내보내요.'],
    ['콩팥이 있는 곳은?', '허리의 등 쪽', '가슴의 앞쪽', '배꼽 바로 앞', '좌우에 한 개씩, 등 쪽에 있어요.']],
  step: [
    ['토리에서 보먼주머니로 걸러지는 것은?', '여과', '재흡수', '분비', '작은 물질이 걸러지는 것이 여과예요.'],
    ['세뇨관에서 모세혈관으로 가는 것은?', '재흡수', '여과', '분비', '필요한 것이 되돌아가요.'],
    ['모세혈관에서 세뇨관으로 가는 것은?', '분비', '여과', '재흡수', '남은 노폐물을 더 내보내요.'],
    ['네프론을 이루지 않는 것은?', '방광', '토리', '세뇨관', '토리·보먼주머니·세뇨관이 네프론이에요.'],
    ['토리를 감싸는 주머니는?', '보먼주머니', '콩팥깔때기', '방광', '토리를 컵처럼 감싸요.'],
    ['실뭉치처럼 뭉친 모세혈관은?', '토리', '세뇨관', '오줌관', '토리에서 여과가 일어나요.']],
  stuff: [
    ['건강할 때 토리에서 빠져나가지 않는 것은?', '단백질', '포도당', '요소', '단백질과 혈구는 커서 남아요.'],
    ['여과되었다가 모두 재흡수되는 것은?', '포도당', '요소', '단백질', '아미노산도 모두 돌아가요.'],
    ['여과된 물은 세뇨관에서?', '대부분 재흡수된다', '모두 오줌이 된다', '요소로 바뀐다', '약 99 %가 되돌아가요.'],
    ['오줌에서 혈액보다 훨씬 진해진 것은?', '요소', '단백질', '포도당', '물이 되돌아가 요소가 진해져요.'],
    ['건강한 사람의 오줌에 거의 없는 것은?', '포도당', '물', '요소', '모두 재흡수되기 때문이에요.'],
    ['여과된 요소는 세뇨관에서?', '일부만 재흡수된다', '모두 재흡수된다', '단백질이 된다', '남은 요소는 오줌으로 나가요.']],
  fin: [
    ['A~D 중 여과된 액체가 처음 모이는 곳은?', 'B', '', '', '보먼주머니예요.'],
    ['A~D 중 모세혈관이 뭉친 곳은?', 'A', '', '', '토리예요.'],
    ['A~D 중 재흡수한 물질이 들어가는 곳은?', 'D', '', '', '세뇨관 둘레의 모세혈관이에요.'],
    ['A~D 중 분비한 물질이 들어가는 곳은?', 'C', '', '', '세뇨관이에요.'],
    ['A~D 중 오줌이 될 액체가 지나는 긴 관은?', 'C', '', '', '세뇨관이에요.']]
};
const BK9_AT = { A: [250, 300], B: [250, 430], C: [700, 540], D: [700, 377] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="toxin"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="toxin"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const TOXIN = { gate: true, id: 'toxin', n: 9, title: '노폐물 괴물 몰아내기', link: '9차시 오줌이 만들어지는 길',
  how: '반 전체가 몸에 노폐물을 쌓으려는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 포도당은 안 걸러진다고 골랐어요. 작아서 걸러지지만 세뇨관에서 모두 재흡수돼요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !TOXIN._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !TOXIN._hooked) { TOXIN._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== TOXIN._lastHp) { TOXIN._lastHp = h; TOXIN._fresh = true; } }); }
    TOXIN._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (TOXIN._fresh) { TOXIN._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 노폐물 괴물을 물리쳤어요!' : '노폐물 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (TOXIN._pracDone) return; TOXIN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK9_KIND[(this.team + this.qn) % 3], bank = BK9_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 520 + (i % 2) * 280, y: 300 + Math.floor(i / 2) * 140, w: 260, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK9_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('노폐물 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#ffb3c0'); g.addColorStop(1, '#8f2f55'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK9_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '노폐물 괴물을 물리쳤어요!' : '노폐물 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK9_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK9_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      cx.save(); cx.translate(16, 250); cx.scale(.44, .44); cx.beginPath(); cx.rect(0, 0, 1120, 745); cx.clip(); AN9.neph(cx, { t: this.t }); cx.restore();
      Object.keys(BK9_AT).forEach((k) => { const x = 16 + BK9_AT[k][0] * .44, y = 250 + BK9_AT[k][1] * .44; cx.fillStyle = 'rgba(8,12,20,.95)'; cx.beginPath(); cx.arc(x, y, 22, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(k, x, y + 11, '#fff', 30, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK9_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.toxin = function () {
  const nm = { organ: '기관의 이름', step: '여과·재흡수·분비', stuff: '물질의 길', fin: '모식도 읽기' },
    tip = { organ: '콩팥 → 오줌관 → 방광 → 요도 차례로 떠올려요.', step: '어디에서 어디로 옮겨 가는지 방향을 비교해요.', stuff: '먼저 크기(여과), 그다음 몸에 필요한지(재흡수)를 확인해요.', fin: '실뭉치(토리)를 감싼 컵이 보먼주머니, 이어진 관이 세뇨관이에요.' };
  let worst = null, wr = 0; Object.keys(BK9_STAT).forEach((k) => { const s = BK9_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '오줌이 만들어지는 길을 잘 지켰어요.' };
};
