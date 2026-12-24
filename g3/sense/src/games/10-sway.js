/* ---------- 자극과 반응 10차시 · 들쭉날쭉 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 혈당량 조절 · ● 체온 조절 · ■ 단원 정리, 마지막 한 방 ★ 피부 그림 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 se10-core.js(SE10). */
const BK10_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK10_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK10_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK10_BANK = {
  organ: [
    ['혈당량이 높아지면 분비가 느는 것은?', '인슐린', '글루카곤', '성장호르몬', '인슐린은 혈당량을 낮춰요.'],
    ['혈당량이 낮아지면 분비가 느는 것은?', '글루카곤', '인슐린', '타이록신', '글루카곤은 혈당량을 높여요.'],
    ['인슐린과 글루카곤을 분비하는 곳은?', '이자', '간', '갑상샘', '둘 다 이자에서 분비돼요.'],
    ['밥을 먹은 뒤 간에서 일어나는 일은?', '포도당을 글라이코젠으로 저장', '글라이코젠을 포도당으로 분해', '타이록신을 분비', '혈당량이 높을 때는 저장해요.'],
    ['오래 운동한 뒤 간에서 일어나는 일은?', '글라이코젠을 분해해 내보냄', '포도당을 더 많이 저장', '인슐린을 분비', '혈당량이 낮을 때는 내보내요.'],
    ['글루카곤이 주로 작용하는 곳은?', '간', '땀샘', '피부 혈관', '간이 포도당을 내보내요.']],
  step: [
    ['더울 때 피부 혈관은?', '확장한다', '수축한다', '막힌다', '열이 많이 나가요.'],
    ['추울 때 피부 혈관은?', '수축한다', '확장한다', '더 많아진다', '나가는 열이 줄어요.'],
    ['근육이 떨리면?', '열이 발생한다', '열 발생이 줄어든다', '땀이 늘어난다', '추울 때 열을 더 만들어요.'],
    ['더울 때 땀이 마르면?', '열을 빼앗아 간다', '열을 만들어 낸다', '혈당량이 높아진다', '땀이 마르며 열을 빼앗아 체온이 내려가요.'],
    ['타이록신이 촉진하는 것은?', '세포호흡', '땀 분비', '혈당 저장', '열이 발생해요.'],
    ['타이록신을 분비하는 곳은?', '갑상샘', '이자', '뇌하수체', '갑상샘에서 분비돼요.']],
  stuff: [
    ['몸의 상태를 일정하게 유지하는 성질은?', '항상성', '무조건반사', '평형감각', '신경계와 호르몬이 작용해요.'],
    ['호르몬이 이동하는 길은?', '혈액', '뉴런', '분비관', '혈액을 따라 온몸으로 가요.'],
    ['자극을 느끼고 판단하는 곳은?', '뇌', '감각기관', '근육', '감각기관은 받아들여요.'],
    ['뜨거운 것에 닿아 손을 떼는 반응은?', '무조건반사', '의식적 반응', '호르몬 작용', '대뇌의 판단을 거치지 않아요.'],
    ['몸의 기울어짐을 알게 하는 곳은?', '안뜰', '달팽이관', '고막', '귀의 평형감각이에요.'],
    ['체온 조절에 관여하는 뇌의 부분은?', '사이뇌', '소뇌', '중간뇌', '사이뇌(간뇌)예요.']],
  fin: [
    ['A~D 중 더울 때의 피부 모습은?', 'A', '', '', '혈관이 넓고 땀이 많아요.'],
    ['A~D 중 추울 때의 피부 모습은?', 'B', '', '', '혈관이 좁고 땀이 거의 없어요.'],
    ['A~D 중 열을 가장 많이 내보내는 것은?', 'A', '', '', '혈관이 넓고 땀이 나요.'],
    ['A~D 중 열이 가장 적게 나가는 것은?', 'B', '', '', '혈관이 좁고 땀이 거의 없어요.']]
};
/* A~D: [혈관 굵기, 땀] */
const BK10_SKIN = [[1, 1], [.04, 0], [1, 0], [.04, 1]];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="sway"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="sway"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const SWAY = { gate: true, id: 'sway', n: 10, title: '들쭉날쭉 대왕 물리치기', link: '10차시 일정하게 유지되는 몸',
  how: '반 전체가 몸을 들쭉날쭉하게 만드는 대왕과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 추울 때 혈관이 넓어진다고 골랐어요. 좁아져야 열이 덜 나가요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SWAY._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SWAY._hooked) { SWAY._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SWAY._lastHp) { SWAY._lastHp = h; SWAY._fresh = true; } }); }
    SWAY._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (SWAY._fresh) { SWAY._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '들쭉날쭉 대왕을 물리쳤어요!' : '들쭉날쭉 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SWAY._pracDone) return; SWAY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK10_KIND[(this.team + this.qn) % 3], bank = BK10_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 30 + i * 265, y: 268, w: 245, h: 322 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK10_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('들쭉날쭉 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { cx.save(); cx.translate(x, y + Math.sin(t * 2.2) * 4);
    const gr = cx.createLinearGradient(0, -50, 0, 50); gr.addColorStop(0, '#ffb347'); gr.addColorStop(1, '#8e3bb8'); cx.fillStyle = gr;
    cx.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, r = i % 2 ? 44 : 60 + Math.sin(t * 5 + i) * 6; cx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -6, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-14, 14].forEach((a) => { cx.beginPath(); cx.arc(a, -4, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-28, -22); cx.lineTo(-6, -14); cx.moveTo(28, -22); cx.lineTo(6, -14); cx.moveTo(-20, 22); cx.lineTo(-10, 14); cx.lineTo(0, 22); cx.lineTo(10, 14); cx.lineTo(20, 22); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK10_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '들쭉날쭉 대왕을 물리쳤어요!' : '들쭉날쭉 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK10_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK10_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK10_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const mk = q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '');
      if (q.kind === 'fin') { window.SE10.skin(cx, bt.x + 12, bt.y + 62, bt.w - 24, 244, this.t, { dil: BK10_SKIN[i][0], sweat: BK10_SKIN[i][1], heat: .6 }); text(mk, bt.x + bt.w / 2, bt.y + 46, '#fff', 40, 'center'); }
      else text(mk, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.sway = function () {
  const nm = { organ: '혈당량 조절', step: '체온 조절', stuff: '단원 정리', fin: '피부 그림 읽기' },
    tip = { organ: '높으면 인슐린(저장·흡수), 낮으면 글루카곤(간에서 내보냄)이에요.', step: '열을 내보내는 일과 만드는 일을 나누어 생각해요.', stuff: '감각기관·신경계·호르몬이 하는 일을 다시 연결해 봐요.', fin: '혈관이 넓을수록 열이 많이 나가요.' };
  let worst = null, wr = 0; Object.keys(BK10_STAT).forEach((k) => { const s = BK10_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '몸의 상태를 잘 지켜 냈어요.' };
};
