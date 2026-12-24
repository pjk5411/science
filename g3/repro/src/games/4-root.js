/* ---------- 생식과 유전 4차시 · 흐림 괴물 물리치기 (반 협동 보스전) ----------
   ▲ 표본 만드는 차례 · ● 그 과정의 까닭 · ■ 관찰한 세포 해석, 마지막 한 방 ★ 사진 네 장에서 단계 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 rp4-core.js(RP4).
   만든 사람: jaeverse 과학 박재국 */
const BK4R_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK4R_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK4R_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] · fin 의 옳은 답은 단계 번호(1 전기 2 중기 3 후기 4 말기) */
const BK4R_BANK = {
  organ: [
    ['뿌리 끝을 잘라 가장 먼저 담그는 것은?', '에탄올 + 아세트산', '묽은 염산', '아세트산 카민 용액', '먼저 세포의 활동을 멈춰요(고정).'],
    ['고정한 뿌리 조각을 다음에 담그는 것은?', '묽은 염산', '아세트산 카민 용액', '증류수만', '연하게 만들어요(해리).'],
    ['해리한 뿌리 조각을 씻는 것은?', '증류수', '에탄올 + 아세트산', '아세트산 카민 용액', '증류수로 염산을 씻어요.'],
    ['끝부분에 색을 입히는 용액은?', '아세트산 카민 용액', '묽은 염산', '증류수', '핵과 염색체가 붉게 염색돼요.'],
    ['염색한 뿌리 조각을 잘게 찢는 도구는?', '해부 침', '칼', '고무 달린 연필', '해부 침으로 찢어요(분리).'],
    ['덮개 유리를 덮은 뒤에 하는 일은?', '두드리고 눌러 주기', '염산에 담그기', '해부 침으로 찢기', '세포를 한 겹으로 펴요(압착).']],
  step: [
    ['에탄올과 아세트산에 담그는 까닭은?', '세포의 모습을 유지하려고', '색을 입히려고', '분열을 빠르게 하려고', '세포의 활동이 멈춰요.'],
    ['묽은 염산에 담가 데우는 까닭은?', '뿌리를 연하게 하려고', '핵을 붉게 하려고', '세포를 더 크게 하려고', '세포가 잘 분리돼요.'],
    ['아세트산 카민 용액을 떨어뜨리는 까닭은?', '핵과 염색체를 잘 보려고', '세포를 연하게 하려고', '유리를 깨끗이 하려고', '붉게 염색돼요.'],
    ['해부 침으로 잘게 찢는 까닭은?', '세포를 흩어 놓으려고', '염색체를 자르려고', '세포 수를 늘리려고', '뭉친 조각을 떼어 놓아요.'],
    ['거름종이로 감싸 누르는 까닭은?', '세포를 한 겹으로 펴려고', '분열을 멈추려고', '색을 지우려고', '여분의 용액도 없애요.'],
    ['양파 뿌리 끝을 쓰는 까닭은?', '체세포분열이 활발해서', '세포가 하나뿐이어서', '염색체가 없어서', '분열 중인 세포를 찾을 수 있어요.']],
  stuff: [
    ['시야에서 가장 많이 보이는 세포는?', '분열 전의 세포', '중기의 세포', '후기의 세포', '분열하지 않는 시간이 훨씬 길어요.'],
    ['표본의 세포를 10분 동안 보면?', '모습이 그대로이다', '다음 단계로 바뀐다', '둘로 나누어진다', '고정한 세포는 활동이 멈췄어요.'],
    ['분열 과정의 순서를 알아내는 방법은?', '여러 세포를 차례로 놓기', '한 세포를 오래 보기', '세포 크기순으로 놓기', '단계가 다른 세포를 모아요.'],
    ['염색체가 세포 가운데에 배열된 세포는?', '중기', '전기', '후기', '중기의 특징이에요.'],
    ['염색분체가 양쪽 끝으로 이동하면?', '후기', '중기', '말기', '후기의 특징이에요.'],
    ['세포 가운데에 세포판이 생기는 것은?', '식물 세포', '동물 세포', '분열 전의 세포', '양파는 식물이에요.']],
  fin: [
    ['염색체가 가운데에 배열된 세포는?', 2, '', '', '중기예요.'],
    ['염색분체가 분리되어 이동하는 세포는?', 3, '', '', '후기예요.'],
    ['세포 가운데에 세포판이 생기는 세포는?', 4, '', '', '말기예요.'],
    ['핵막이 사라지고 염색체가 나타난 세포는?', 1, '', '', '전기예요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="root"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="root"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const ROOTG = { gate: true, id: 'root', n: 4, title: '흐림 괴물 물리치기', link: '4차시 체세포분열 관찰',
  how: '반 전체가 현미경 시야를 흐리게 하는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 묽은 염산을 색 입히는 것으로 골랐어요. 염산은 뿌리를 연하게 해요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !ROOTG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !ROOTG._hooked) { ROOTG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== ROOTG._lastHp) { ROOTG._lastHp = h; ROOTG._fresh = true; } }); }
    ROOTG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (ROOTG._fresh) { ROOTG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '흐림 괴물을 몰아냈어요!' : '흐림 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (ROOTG._pracDone) return; ROOTG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK4R_KIND[(this.team + this.qn) % 3], bank = BK4R_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { const want = a[1], sts = [1, 2, 3, 4].sort(() => Math.random() - .5); this.q = { kind, q: a[0], right: a[1], sts, opts: ['A', 'B', 'C', 'D'], ans: sts.indexOf(want), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 40 + i * 260, y: 290, w: 240, h: 300 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK4R_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('흐림 괴물을 몰아냈어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.2) * 4; cx.save(); cx.translate(x + wob, y);
    const g = cx.createRadialGradient(-10, -14, 6, 0, 0, 62); g.addColorStop(0, '#d5dde8'); g.addColorStop(1, '#66718c'); cx.fillStyle = g;
    cx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, r = 50 + Math.sin(a * 6 + t * 3) * 7; const X = Math.cos(a) * r, Y = Math.sin(a) * r * .9; if (i) cx.lineTo(X, Y); else cx.moveTo(X, Y); } cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -4, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-14, 18].forEach((a) => { cx.beginPath(); cx.arc(a, -2, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-28, -20); cx.lineTo(-6, -13); cx.moveTo(30, -20); cx.lineTo(8, -13); cx.stroke(); cx.beginPath(); cx.arc(0, 26, 12, 3.6, 5.8); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK4R_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '흐림 괴물을 몰아냈어요!' : '흐림 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK4R_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK4R_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK4R_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = showOk ? 5 : 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { window.RP4.cell(cx, bt.x + bt.w / 2, bt.y + 122, 210, 210, q.sts[i], q.sts[i] * 19 + 3); text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + 278, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.root = function () {
  const nm = { organ: '표본 만드는 차례', step: '과정의 까닭', stuff: '관찰 결과 해석', fin: '사진 속 단계' },
    tip = { organ: '고정 → 해리 → 염색 → 분리 → 압착이에요.', step: '고정은 모습 유지, 해리는 연하게, 압착은 한 겹이에요.', stuff: '고정한 세포는 바뀌지 않아서 여러 세포를 모아 차례로 놓아요.', fin: '염색체가 어디에 있는지 살펴요.' };
  let worst = null, wr = 0; Object.keys(BK4R_STAT).forEach((k) => { const s = BK4R_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '과정과 까닭을 잘 알고 있어요.' };
};
