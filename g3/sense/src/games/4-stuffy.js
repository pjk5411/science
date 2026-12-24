/* ---------- 자극과 반응 4차시 · 코막힘 대마왕 물리치기 (반 협동 보스전) ----------
   ▲ 혀와 코의 구조 · ● 전달 과정 · ■ 어느 감각, 마지막 한 방 ★ 그림의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 se4-core.js(SE4). */
const BK4_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK4_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK4_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK4_BANK = {
  organ: [
    ['맛세포가 모여 있는 곳은?', '맛봉오리', '후각상피', '미각신경', '혀의 돌기에 있는 맛봉오리예요.'],
    ['후각세포가 있는 곳은?', '후각상피', '맛봉오리', '입천장', '콧속 윗부분의 후각상피예요.'],
    ['후각상피가 있는 곳은?', '콧속 윗부분', '콧구멍 바로 앞', '혀의 옆면', '기체가 지나는 콧속 위쪽에 있어요.'],
    ['후각상피를 덮고 있는 것은?', '점액', '침', '혈액', '기체 물질이 점액에 녹아요.'],
    ['혀의 맛봉오리가 있는 곳은?', '혀의 돌기', '콧속 윗부분', '후각신경', '돌기에 맛봉오리가 있어요.'],
    ['맛세포의 자극을 뇌로 전달하는 것은?', '미각신경', '후각신경', '점액', '미각신경을 거쳐 뇌로 가요.']],
  step: [
    ['혀에서 자극이 되는 것은?', '침에 녹은 물질', '빛', '소리의 진동', '녹은 물질이 맛세포를 자극해요.'],
    ['코에서 자극이 되는 것은?', '기체 물질', '고체 물질 덩어리', '빛', '기체 물질이 점액에 녹아요.'],
    ['각설탕의 단맛을 느끼려면 먼저?', '침에 녹아야 한다', '기체가 되어야 한다', '뇌에 닿아야 한다', '녹아야 맛세포에 닿아요.'],
    ['후각세포 다음에 자극이 가는 곳은?', '후각신경', '미각신경', '맛봉오리', '후각세포 → 후각신경 → 뇌예요.'],
    ['맛과 냄새를 마지막에 알아차리는 곳은?', '뇌', '혀', '코', '감각기관의 자극이 뇌로 가요.'],
    ['음식 맛을 느낄 때 함께 작용하는 것은?', '미각과 후각', '시각과 청각', '후각과 청각', '뇌가 두 자극을 종합해요.']],
  stuff: [
    ['다음 중 미각인 것은?', '감칠맛', '매운맛', '떫은맛', '미각은 단맛·신맛·짠맛·쓴맛·감칠맛이에요.'],
    ['다음 중 피부감각인 것은?', '매운맛', '쓴맛', '신맛', '매운맛은 통점이 자극을 받아요.'],
    ['귤 냄새를 알아차리는 감각은?', '후각', '미각', '청각', '기체 물질을 코에서 받아들여요.'],
    ['코를 막고도 느낄 수 있는 것은?', '짠맛', '빵 굽는 냄새', '꽃향기', '맛은 혀에서 받아들여요.'],
    ['코감기 때 잘 안 되는 감각은?', '후각', '시각', '평형감각', '기체가 후각세포에 잘 닿지 못해요.'],
    ['같은 냄새를 오래 맡으면?', '잘 못 느끼게 된다', '점점 진해진다', '맛으로 바뀐다', '후각세포가 쉽게 피로해져요.']],
  fin: [
    ['A~D 중 맛봉오리가 있는 곳은?', 'C', '', '', '혀예요.'],
    ['A~D 중 후각상피가 있는 곳은?', 'B', '', '', '콧속 윗부분이에요.'],
    ['A~D 중 자극을 종합해 알아차리는 곳은?', 'A', '', '', '뇌예요.'],
    ['A~D 중 미각 자극이 지나가는 신경은?', 'D', '', '', '혀에서 뇌로 가는 미각신경이에요.'],
    ['A~D 중 점액에 기체가 녹는 곳은?', 'B', '', '', '후각상피를 덮은 점액이에요.']]
};
const BK4_AT = { A: [548, 150], B: [405, 282], C: [390, 530], D: [668, 440] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="stuffy"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="stuffy"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const STUFFY = { gate: true, id: 'stuffy', n: 4, title: '코막힘 대마왕 물리치기', link: '4차시 미각과 후각',
  how: '반 전체가 냄새 길을 막으려는 대마왕과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 매운맛을 미각이라고 골랐어요. 통점이 받아들이는 피부감각이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !STUFFY._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !STUFFY._hooked) { STUFFY._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== STUFFY._lastHp) { STUFFY._lastHp = h; STUFFY._fresh = true; } }); }
    STUFFY._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (STUFFY._fresh) { STUFFY._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 코막힘 대마왕을 물리쳤어요!' : '코막힘 대마왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (STUFFY._pracDone) return; STUFFY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK4_KIND[(this.team + this.qn) % 3], bank = BK4_BANK[kind];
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
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK4_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('코막힘 대마왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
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
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK4_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '코막힘 대마왕을 물리쳤어요!' : '코막힘 대마왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK4_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK4_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      cx.save(); cx.translate(70, 252); cx.scale(.46, .46); cx.translate(-100, 0); window.SE4.head(cx, 0, 0, 1, {}); cx.restore();
      Object.keys(BK4_AT).forEach((k) => { const x = 24 + BK4_AT[k][0] * .46, y = 252 + BK4_AT[k][1] * .46; cx.fillStyle = 'rgba(8,12,20,.95)'; cx.beginPath(); cx.arc(x, y, 22, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(k, x, y + 11, '#fff', 30, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK4_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.stuffy = function () {
  const nm = { organ: '혀와 코의 구조', step: '전달 과정', stuff: '어떤 감각인지 가리기', fin: '그림 읽기' },
    tip = { organ: '혀는 맛봉오리의 맛세포, 코는 후각상피의 후각세포예요.', step: '녹은 물질 → 감각세포 → 신경 → 뇌의 차례를 떠올려요.', stuff: '미각은 다섯 가지, 매운맛·떫은맛은 피부감각이에요.', fin: '콧속 윗부분이 후각상피, 혀에서 뇌로 가는 것이 미각신경이에요.' };
  let worst = null, wr = 0; Object.keys(BK4_STAT).forEach((k) => { const s = BK4_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '맛과 냄새의 길을 잘 지켰어요.' };
};
