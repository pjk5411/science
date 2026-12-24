/* ---------- 자극과 반응 7차시 · 신호 먹구름 몰아내기 (반 협동 보스전) ----------
   ▲ 신경계의 구성 · ● 뇌와 척수의 일 · ■ 신호의 길, 마지막 한 방 ★ 뇌 그림의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 se7-core.js(SE7). */
const BK7_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK7_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK7_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK7_BANK = {
  organ: [
    ['중추신경계를 이루는 것은?', '뇌와 척수', '감각신경과 운동신경', '뇌와 감각기관', '뇌와 척수가 중추신경계예요.'],
    ['말초신경계를 이루는 것은?', '감각신경과 운동신경', '뇌와 척수', '대뇌와 소뇌', '온몸에 퍼져 있는 신경이에요.'],
    ['척수를 감싸 보호하는 뼈는?', '척추', '머리뼈', '갈비뼈', '척수는 척추 속에 들어 있어요.'],
    ['뇌를 둘러싸 보호하는 것은?', '머리뼈', '척추', '갈비뼈', '뇌는 머리뼈 속에 있어요.'],
    ['뇌와 몸에 뻗은 신경 사이의 통로는?', '척수', '소뇌', '중간뇌', '척수는 신호가 전달되는 통로예요.'],
    ['자극을 느끼고 판단하는 신경계는?', '중추신경계', '말초신경계', '감각기관', '뇌와 척수가 맡아요.']],
  step: [
    ['몸의 자세와 균형을 유지하는 곳은?', '소뇌', '대뇌', '숨골', '소뇌는 근육 운동도 조절해요.'],
    ['기억·판단 같은 정신 활동을 하는 곳은?', '대뇌', '소뇌', '척수', '대뇌가 맡아요.'],
    ['체온을 일정하게 유지하게 하는 곳은?', '사이뇌', '중간뇌', '소뇌', '사이뇌(간뇌)예요.'],
    ['동공의 크기를 조절하는 곳은?', '중간뇌', '사이뇌', '숨골', '중간뇌(중뇌)예요.'],
    ['심장박동과 호흡운동을 조절하는 곳은?', '숨골', '대뇌', '소뇌', '숨골(연수)이에요.'],
    ['기침과 재채기를 조절하는 곳은?', '숨골', '중간뇌', '사이뇌', '숨골(연수)이에요.']],
  stuff: [
    ['감각기관의 자극을 중추로 전달하는 것은?', '감각신경', '운동신경', '척추', '감각신경이에요.'],
    ['중추의 신호를 근육으로 보내는 것은?', '운동신경', '감각신경', '감각기관', '운동신경이에요.'],
    ['손에 닿은 것을 알아차리는 곳은?', '뇌', '손의 피부', '팔의 근육', '피부의 자극이 뇌로 전달돼요.'],
    ['팔의 감각신경이 끊기면?', '닿아도 느끼지 못한다', '손만 움직이지 않는다', '눈이 안 보인다', '자극이 뇌로 가지 못해요.'],
    ['팔의 운동신경만 끊기면?', '느끼지만 손을 못 움직인다', '느끼지 못한다', '심장이 멈춘다', '명령이 근육으로 가지 못해요.'],
    ['눈의 자극이 뇌로 갈 때 척수를?', '지나지 않는다', '꼭 지나간다', '두 번 지난다', '눈의 신호는 바로 뇌로 가요.']],
  fin: [
    ['A~D 중 기억과 판단을 맡는 곳은?', 'A', '', '', '대뇌예요.'],
    ['A~D 중 체온 조절에 관여하는 곳은?', 'B', '', '', '사이뇌예요.'],
    ['A~D 중 몸의 균형을 유지하는 곳은?', 'C', '', '', '소뇌예요.'],
    ['A~D 중 심장박동을 조절하는 곳은?', 'D', '', '', '숨골이에요.'],
    ['A~D 중 호흡운동을 조절하는 곳은?', 'D', '', '', '숨골이에요.']]
};
const BK7_AT = { A: ['cer'], B: ['dien'], C: ['cbl'], D: ['med'] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="noise"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="noise"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const NOISE = { gate: true, id: 'noise', n: 7, title: '신호 먹구름 몰아내기', link: '7차시 자극을 전달하는 신경계 (2)',
  how: '반 전체가 신호를 가로막는 먹구름과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 균형을 대뇌라고 골랐어요. 자세와 균형은 소뇌가 맡아요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !NOISE._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !NOISE._hooked) { NOISE._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== NOISE._lastHp) { NOISE._lastHp = h; NOISE._fresh = true; } }); }
    NOISE._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (NOISE._fresh) { NOISE._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '신호 먹구름을 몰아냈어요!' : '신호 먹구름 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (NOISE._pracDone) return; NOISE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK7_KIND[(this.team + this.qn) % 3], bank = BK7_BANK[kind];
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
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK7_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('신호 먹구름을 몰아냈어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.2) * 4; cx.save(); cx.translate(x + wob, y);
    const g = cx.createLinearGradient(0, -50, 0, 34); g.addColorStop(0, '#aab4cc'); g.addColorStop(1, '#454b66'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-52, 30); cx.bezierCurveTo(-78, 26, -70, -14, -42, -10); cx.bezierCurveTo(-42, -52, 14, -60, 24, -24); cx.bezierCurveTo(50, -44, 74, -12, 56, 4); cx.bezierCurveTo(78, 16, 66, 34, 46, 32); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-18, 14].forEach((a) => { cx.beginPath(); cx.arc(a, 0, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, 2, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-30, -16); cx.lineTo(-8, -9); cx.moveTo(26, -16); cx.lineTo(4, -9); cx.stroke();
    cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(-4, 34); cx.lineTo(-14, 46); cx.lineTo(0, 46); cx.lineTo(-10, 60); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK7_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '신호 먹구름을 몰아냈어요!' : '신호 먹구름' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK7_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK7_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      window.SE7.brainSec(cx, 262, 376, .62, { nohead: false });
      Object.keys(BK7_AT).forEach((k) => { const a = window.SE7.anchor(262, 376, .62, BK7_AT[k][0]); cx.fillStyle = 'rgba(8,12,20,.95)'; cx.beginPath(); cx.arc(a[0], a[1], 20, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(k, a[0], a[1] + 10, '#fff', 28, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK7_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.noise = function () {
  const nm = { organ: '신경계의 구성', step: '뇌와 척수가 하는 일', stuff: '신호의 길', fin: '그림 읽기' },
    tip = { organ: '중추신경계는 뇌와 척수, 말초신경계는 온몸에 퍼진 신경이에요.', step: '겪어 본 일과 연결해요. 균형은 소뇌, 심장은 숨골처럼요.', stuff: '감각신경은 중추로, 운동신경은 중추에서 몸으로 전달해요.', fin: '앞쪽 위의 큰 부분이 대뇌, 뒤 아래가 소뇌예요.' };
  let worst = null, wr = 0; Object.keys(BK7_STAT).forEach((k) => { const s = BK7_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '신호의 길을 잘 지켰어요.' };
};
