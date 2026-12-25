/* ---------- 생식과 유전 10차시 · 뒤죽박죽 유전 괴물 (반 협동 보스전) ----------
   ▲ 생식세포 · ● 자손의 모습 · ■ 유전 원리, 마지막 한 방 ★ 유전자형에 맞는 동물 그림 네 장에서 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 rp10-core.js(RP10).
   만든 사람: jaeverse 과학 박재국 */
const MX_STAT = { gam: [0, 0], kid: [0, 0], rule: [0, 0], fin: [0, 0] };
const MX_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MX_KIND = ['gam', 'kid', 'rule'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] · fin 은 [묻는 말, 옳은 그림, 틀린 그림 셋, 까닭] */
const MX_BANK = {
  gam: [
    ['RrYy 완두의 생식세포가 될 수 있는 것은?', 'Ry', 'Rr', 'Yy', '모양 유전자 하나와 색 유전자 하나예요.'],
    ['RrYy 완두가 만드는 생식세포는 몇 가지?', '4가지', '2가지', '16가지', 'RY, Ry, rY, ry예요.'],
    ['rrYy 완두가 만드는 생식세포는?', 'rY, ry', 'rr, Yy', 'RY, ry', 'r은 꼭 들어가고 Y 또는 y가 함께 가요.'],
    ['RRYy 완두가 만드는 생식세포는?', 'RY, Ry', 'RR, Yy', 'RY, ry', 'R은 꼭 들어가고 Y 또는 y가 함께 가요.'],
    ['LlBB인 동물의 생식세포는?', 'LB, lB', 'Ll, BB', 'LW, lB', '쌍마다 하나씩 들어가요.'],
    ['llWW인 동물의 생식세포는 몇 가지?', '1가지', '2가지', '4가지', 'lW 한 가지예요.']],
  kid: [
    ['LlWB인 동물의 모습은?', '긴 털, 검은 반점', '긴 털, 흰색', '짧은 털, 검은 반점', 'L이 있으면 긴 털, WB는 검은 반점이에요.'],
    ['llWW인 동물의 모습은?', '짧은 털, 흰색', '긴 털, 흰색', '짧은 털, 검은색', 'll은 짧은 털, WW는 흰색이에요.'],
    ['생식세포 LW와 lB가 수정한 자손은?', 'LlWB', 'LLWB', 'llWW', '하나씩 물려받아 쌍을 이뤄요.'],
    ['llWW × llBB의 자손의 모습은?', '짧은 털, 검은 반점', '짧은 털, 흰색', '짧은 털, 검은색', '자손은 모두 llWB예요.'],
    ['rrYy인 완두씨의 모습은?', '주름지고 노란색', '둥글고 노란색', '주름지고 초록색', 'rr은 주름진, Y가 있으면 노란색이에요.'],
    ['Rryy인 완두씨의 모습은?', '둥글고 초록색', '둥글고 노란색', '주름지고 초록색', 'R이 있으면 둥근, yy는 초록색이에요.']],
  rule: [
    ['두 형질의 유전자 쌍이 서로 영향 없이 나뉘는 원리는?', '독립의 법칙', '우열의 원리', '분리의 법칙', '두 쌍이 각각 따로 분리돼요.'],
    ['쌍인 대립유전자가 서로 다른 생식세포로 가는 원리는?', '분리의 법칙', '독립의 법칙', '우열의 원리', '한 생식세포에는 하나만 가요.'],
    ['털 색 대립유전자 W와 B의 관계는?', '우열 관계가 없다', 'W가 우성이다', 'B가 우성이다', 'WB는 검은 반점이에요.'],
    ['RrYy끼리 교배한 자손의 둥근 것 : 주름진 것은?', '약 3 : 1', '약 9 : 1', '약 1 : 1', '모양만 따로 세면 3 : 1이에요.'],
    ['나무 막대를 하나씩 뽑는 것은 무엇을 나타낼까?', '생식세포에 담기', '수정', 'DNA 복제', '대립유전자가 하나씩 들어가요.'],
    ['뽑은 막대끼리 짝짓는 것은 무엇을 나타낼까?', '수정', '감수분열', '체세포분열', '생식세포 두 개가 만나요.']],
  fin: [
    ['llWB인 동물은?', 'sM', 'LM', 'sW', 'sB', '짧은 털에 검은 반점이에요.'],
    ['LlWW인 동물은?', 'LW', 'sW', 'LM', 'LB', '긴 털에 흰색이에요.'],
    ['LLBB인 동물은?', 'LB', 'sB', 'LM', 'LW', '긴 털에 검은색이에요.'],
    ['llBB인 동물은?', 'sB', 'LB', 'sM', 'sW', '짧은 털에 검은색이에요.']]
};
/* 그림: 첫 글자 = 털 길이(L 긴 털 · s 짧은 털), 둘째 = 털 색(W 흰색 · M 검은 반점 · B 검은색) */
const MX_PIC = (x, y, key) => { window.RP10.pet(cx, x, y + 6, .84, key[0], key[1]); };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="mixm"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mixm"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const MXG = { gate: true, id: 'mixm', n: 10, title: '뒤죽박죽 유전 괴물', link: '10차시 멘델의 유전 원리 (2)',
  how: '반 전체가 유전자를 뒤죽박죽 섞으려는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 생식세포에 Rr이 들어간다고 골랐어요. 모양 유전자 하나와 색 유전자 하나가 들어가요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !MXG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !MXG._hooked) { MXG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== MXG._lastHp) { MXG._lastHp = h; MXG._fresh = true; } }); }
    MXG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (MXG._fresh) { MXG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '유전 괴물을 물리쳤어요!' : '유전 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (MXG._pracDone) return; MXG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : MX_KIND[(this.team + this.qn) % 3], bank = MX_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { const pics = [a[1], a[2], a[3], a[4]]; for (let j = 3; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = pics[j]; pics[j] = pics[k]; pics[k] = t; }
      this.q = { kind, q: a[0], right: a[1], pics, opts: ['A', 'B', 'C', 'D'], ans: pics.indexOf(a[1]), why: a[5] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 40 + i * 260, y: 290, w: 240, h: 300 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = MX_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('유전 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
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
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; MX_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '유전 괴물을 물리쳤어요!' : '유전 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; MX_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { MX_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; MX_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = showOk ? 5 : 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { MX_PIC(bt.x + bt.w / 2, bt.y + 128, q.pics[i]); text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + 278, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mixm = function () {
  const nm = { gam: '생식세포', kid: '자손의 모습', rule: '유전 원리', fin: '동물 그림' },
    tip = { gam: '생식세포에는 쌍마다 하나씩 들어가요.', kid: '두 형질을 하나씩 따로 확인해 봐요.', rule: '분리는 한 쌍 안에서, 독립은 두 쌍 사이에서의 이야기예요.', fin: '털 길이를 먼저, 털 색을 다음에 살펴요.' };
  let worst = null, wr = 0; Object.keys(MX_STAT).forEach((k) => { const s = MX_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '두 가지 형질을 잘 생각해 보았어요.' };
};
