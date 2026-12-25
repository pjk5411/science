/* ---------- 별과 우주 4차시 · 색깔 먹보를 물리쳐라 (반 협동 보스전) ----------
   ▲ 별 견주기 · ● 색과 온도 · ■ 바른 생각, 마지막 한 방 ★ A~D 별 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 별에는 색 이름을 함께 쓴다.
   만든 사람: jaeverse 과학 박재국 */
const HG4_STAT = { pair: [0, 0], name: [0, 0], idea: [0, 0], fin: [0, 0] };
const HG4_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const HG4_KIND = ['pair', 'name', 'idea'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const HG4_BANK = {
  pair: [
    ['표면 온도가 더 높은 별은?', '청색 별', '적색 별', '황색 별', '청색 쪽일수록 높아요.'],
    ['표면 온도가 더 낮은 별은?', '적색 별', '백색 별', '청백색 별', '적색 쪽일수록 낮아요.'],
    ['태양(황색)보다 표면 온도가 높은 별은?', '백색 시리우스', '적색 베텔게우스', '주황색 알데바란', '백색은 황색보다 높아요.'],
    ['태양(황색)보다 표면 온도가 낮은 별은?', '주황색 알데바란', '청백색 리겔', '백색 시리우스', '주황색은 황색보다 낮아요.'],
    ['리겔(청백색)과 베텔게우스(적색) 가운데 겉이 더 뜨거운 별은?', '리겔', '베텔게우스', '둘이 같다', '청백색이 적색보다 높아요.'],
    ['황백색 별과 청백색 별 가운데 온도가 높은 것은?', '청백색 별', '황백색 별', '둘이 같다', '청백색이 더 높아요.']],
  name: [
    ['표면 온도가 아주 높은 별의 색은?', '청색', '적색', '주황색', '아주 뜨거우면 청색이에요.'],
    ['표면 온도가 낮은 별의 색은?', '적색', '청색', '백색', '낮으면 적색 쪽이에요.'],
    ['표면 온도가 약 5,500 ℃인 태양의 색 이름은?', '황색', '청색', '적색', '태양은 황색 별이에요.'],
    ['온도가 낮은 것부터 바른 순서는?', '적색 · 황색 · 백색', '백색 · 황색 · 적색', '황색 · 적색 · 백색', '적색이 가장 낮아요.'],
    ['적색과 백색 사이의 온도에 알맞은 색은?', '황색', '청색', '청백색', '적색 다음 주황색, 황색이에요.'],
    ['달군 쇠가 더 뜨거워지면?', '붉은색에서 노란색 쪽으로', '노란색에서 붉은색 쪽으로', '색은 그대로', '온도가 높아지면 색이 바뀌어요.']],
  idea: [
    ['별의 색이 서로 다른 가장 큰 까닭은?', '표면 온도가 달라서', '거리가 달라서', '보는 시각이 달라서', '색은 표면 온도와 관계있어요.'],
    ['별의 색으로 비교할 수 있는 것은?', '표면 온도', '별까지의 거리', '연주 시차', '색은 온도를 알려 줘요.'],
    ['파란색 별에 대해 옳은 것은?', '겉이 아주 뜨겁다', '얼음처럼 차갑다', '언제나 가장 가깝다', '느낌과 반대예요.'],
    ['붉은색 별에 대해 옳은 것은?', '별 가운데 표면 온도가 낮은 편이다', '별 가운데 가장 뜨겁다', '빛을 내지 않는다', '낮아도 수천 ℃예요.'],
    ['밝게 보이는 적색 별과 어두운 청색 별, 겉이 더 뜨거운 것은?', '청색 별', '적색 별', '밝기만으로 정한다', '온도는 색으로 비교해요.'],
    ['색이 온도로 정해지지 않는 것은?', '햇빛을 반사하는 행성', '달군 쇠', '스스로 빛나는 별', '행성은 반사한 색이에요.']],
  fin: [
    ['A~D 가운데 표면 온도가 가장 높은 별은?', 'C', '', '', '청색 별이에요.'],
    ['A~D 가운데 표면 온도가 가장 낮은 별은?', 'B', '', '', '적색 별이에요.'],
    ['A~D 가운데 태양과 색 이름이 같은 별은?', 'A', '', '', '태양은 황색이에요.'],
    ['A~D 가운데 두 번째로 온도가 높은 별은?', 'D', '', '', '청색 다음이 백색이에요.']]
};
/* A 황색 · B 적색 · C 청색 · D 백색 */
const HG4_STARS = [['A', '황색', '#ffd93b'], ['B', '적색', '#ff5a3c'], ['C', '청색', '#5b93ff'], ['D', '백색', '#ffffff']];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="hungry"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hungry"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const HUNGRY = { gate: true, id: 'hungry', n: 4, title: '색깔 먹보를 물리쳐라', link: '4차시 별의 색이 알려 주는 것',
  how: '반 전체가 별빛의 색을 삼키는 먹보와 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 파란색 별이 차갑다고 골랐어요. 별은 청색 쪽일수록 표면 온도가 높아요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !HUNGRY._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !HUNGRY._hooked) { HUNGRY._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== HUNGRY._lastHp) { HUNGRY._lastHp = h; HUNGRY._fresh = true; } }); }
    HUNGRY._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (HUNGRY._fresh) { HUNGRY._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 색깔 먹보를 물리쳤어요!' : '색깔 먹보 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (HUNGRY._pracDone) return; HUNGRY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : HG4_KIND[(this.team + this.qn) % 3], bank = HG4_BANK[kind];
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
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = HG4_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('색깔 먹보를 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 60); g.addColorStop(0, '#9aa3b5'); g.addColorStop(1, '#3a4054'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-50, 40); cx.bezierCurveTo(-66, -20, -36, -50, -26, -44); cx.lineTo(-30, -62); cx.lineTo(-10, -48); cx.bezierCurveTo(6, -54, 24, -48, 30, -40); cx.lineTo(46, -58); cx.lineTo(44, -30); cx.bezierCurveTo(62, -6, 62, 24, 46, 40); cx.quadraticCurveTo(34, 30, 22, 44); cx.quadraticCurveTo(8, 32, -4, 46); cx.quadraticCurveTo(-18, 32, -30, 46); cx.quadraticCurveTo(-40, 32, -50, 40); cx.fill();
    cx.fillStyle = '#fff'; [-18, 16].forEach((a) => { cx.beginPath(); cx.ellipse(a, -18, 11, 9, 0, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -16, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 12, 26, 9 + Math.abs(Math.sin(t * 5)) * 7, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#fff'; [-16, -4, 8, 20].forEach((a) => { cx.beginPath(); cx.moveTo(a - 6, 5); cx.lineTo(a, 14); cx.lineTo(a + 2, 5); cx.fill(); }); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; HG4_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '색깔 먹보를 물리쳤어요!' : '색깔 먹보' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; HG4_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { HG4_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      HG4_STARS.forEach((v, i) => { const x = 130 + (i % 2) * 230, y = 345 + Math.floor(i / 2) * 150;
        const gr = cx.createRadialGradient(x, y, 0, x, y, 78); gr.addColorStop(0, v[2]); gr.addColorStop(.38, v[2]); gr.addColorStop(.4, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(x - 80, y - 80, 160, 160);
        text(v[0], x, y + 13, '#111', 38, 'center'); text(v[1], x, y + 66, '#fff', 32, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; HG4_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hungry = function () {
  const nm = { pair: '두 별의 온도 비교하기', name: '색과 온도 순서', idea: '색으로 알 수 있는 것', fin: '네 별 비교하기' },
    tip = { pair: '적색 → 주황색 → 황색 → 황백색 → 백색 → 청백색 → 청색 순으로 높아요.', name: '낮으면 적색, 높으면 청색이에요.', idea: '색은 표면 온도를 알려 주고, 거리나 밝기는 알려 주지 않아요.', fin: '색 이름을 읽고 순서에 놓아 봐요.' };
  let worst = null, wr = 0; Object.keys(HG4_STAT).forEach((k) => { const s = HG4_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '별의 색과 온도를 잘 지켜냈어요.' };
};
