/* ---------- 별과 우주 8차시 · 깜깜 안개 대왕 물리치기 (반 협동 보스전, 단원 마지막) ----------
   ▲ 누구를 보낼까 · ● 생활과 영향 · ■ 단원 정리, 마지막 한 방 ★ A~D 그림 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다.
   만든 사람: jaeverse 과학 박재국 */
const FG8_STAT = { send: [0, 0], life: [0, 0], unit: [0, 0], fin: [0, 0] };
const FG8_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const FG8_KIND = ['send', 'life', 'unit'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const FG8_BANK = {
  send: [
    ['화성의 돌을 옮겨 다니며 조사하려면?', '탐사 차', '우주 망원경', '날씨 위성', '탐사 차는 땅 위를 다녀요.'],
    ['아주 먼 은하의 빛을 공기 밖에서 모으려면?', '우주 망원경', '탐사 차', '땅의 쌍안경', '우주 망원경은 대기 밖에서 봐요.'],
    ['지구의 태풍을 계속 지켜보려면?', '지구 둘레의 인공위성', '달 위의 탐사 차', '화성 탐사선', '지구를 내려다보는 위성이 알맞아요.'],
    ['달까지 날아가 달 둘레를 돌며 살피려면?', '달 탐사선(궤도선)', '땅의 천체 망원경', '우주 정거장', '달 궤도선은 달 둘레를 돌아요.'],
    ['사람이 우주에 오래 머물며 실험하려면?', '우주 정거장', '우주 망원경', '탐사 차', '우주 정거장에는 사람이 머물러요.'],
    ['처음으로 우주에 올린 인공위성은?', '스푸트니크 1호', '아폴로 11호', '다누리', '1957년의 스푸트니크 1호예요.']],
  life: [
    ['휴대전화 지도가 위치를 알 때 받는 것은?', '위성의 신호', '별의 빛', '달의 빛', '위성 여러 대의 신호를 받아요.'],
    ['일기 예보의 구름 사진을 보내 주는 것은?', '날씨 위성', '우주 망원경', '탐사 차', '날씨 위성이 지구를 내려다봐요.'],
    ['우주를 알아보는 일의 의의는?', '우주와 지구를 더 잘 이해한다', '우주를 모두 알아냈다', '지구와는 관계가 없다', '지구를 이해하는 데도 도움이 돼요.'],
    ['우주용 기술이 생활에 쓰인 예는?', '휴대전화의 작은 사진 센서', '연필심', '나무 젓가락', '우주용 작은 사진기 기술이 옮겨 왔어요.'],
    ['우주 쓰레기가 문제인 까닭은?', '일하는 위성과 부딪힐 수 있어서', '별빛을 만들어 내서', '우주를 팽창시켜서', '빠르게 돌고 있어 부딪히면 위험해요.'],
    ['국제 우주 정거장은 어떻게 운영될까?', '여러 나라가 협력해서', '한 사람이 혼자서', '사람 없이 버려진 채', '15개 나라가 참여해요.']],
  unit: [
    ['가까운 별일수록 연주 시차는?', '크다', '작다', '모두 같다', '거리에 반비례해요.'],
    ['별의 실제 밝기를 비교하는 것은?', '절대 등급', '겉보기 등급', '보는 시각', '10 pc에 세운 밝기예요.'],
    ['표면 온도가 가장 높은 별의 색은?', '청색', '적색', '주황색', '청색 쪽일수록 높아요.'],
    ['태양계가 있는 곳은?', '우리은하의 중심에서 떨어진 곳', '우리은하의 한가운데', '우리은하의 바깥', '중심에서 약 8500 pc 떨어져 있어요.'],
    ['기체와 티끌이 모여 구름처럼 보이는 것은?', '성운', '성단', '행성', '성단은 별의 무리예요.'],
    ['팽창하는 우주에서 먼 은하들은?', '서로 멀어진다', '한 곳으로 모인다', '거리가 그대로다', '우주 공간이 넓어져요.']],
  fin: [
    ['A~D 가운데 다른 천체의 땅 위를 다니는 것은?', 'C', '', '', '탐사 차예요.'],
    ['A~D 가운데 지구 둘레를 돌며 지구를 살피는 것은?', 'B', '', '', '인공위성이에요.'],
    ['A~D 가운데 대기 밖에서 먼 천체를 보는 것은?', 'A', '', '', '우주 망원경이에요.'],
    ['A~D 가운데 사람이 오래 머무는 곳은?', 'D', '', '', '우주 정거장이에요.']]
};
/* A 우주 망원경 · B 인공위성 · C 탐사 차 · D 우주 정거장 */
const FG8_PIC = [['A', 'tele'], ['B', 'sat'], ['C', 'rover'], ['D', 'iss']];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="fog"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="fog"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const FOG = { gate: true, id: 'fog', n: 8, title: '깜깜 안개 대왕 물리치기', link: '8차시 우주로 보낸 눈과 손',
  how: '반 전체가 별과 우주를 가리는 안개 대왕과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 우주 망원경이 별 옆까지 간다고 생각했는데, 대기 밖에서 관측하는 것이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !FOG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !FOG._hooked) { FOG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== FOG._lastHp) { FOG._lastHp = h; FOG._fresh = true; } }); }
    FOG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (FOG._fresh) { FOG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 안개 대왕을 물리쳤어요!' : '안개 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (FOG._pracDone) return; FOG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : FG8_KIND[(this.team + this.qn) % 3], bank = FG8_BANK[kind];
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
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = FG8_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('안개 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 60); g.addColorStop(0, '#7b7f9c'); g.addColorStop(1, '#232640'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-50, 40); cx.bezierCurveTo(-66, -20, -36, -50, -26, -44); cx.lineTo(-30, -62); cx.lineTo(-10, -48); cx.bezierCurveTo(6, -54, 24, -48, 30, -40); cx.lineTo(46, -58); cx.lineTo(44, -30); cx.bezierCurveTo(62, -6, 62, 24, 46, 40); cx.quadraticCurveTo(34, 30, 22, 44); cx.quadraticCurveTo(8, 32, -4, 46); cx.quadraticCurveTo(-18, 32, -30, 46); cx.quadraticCurveTo(-40, 32, -50, 40); cx.fill();
    cx.fillStyle = '#fff'; [-18, 16].forEach((a) => { cx.beginPath(); cx.ellipse(a, -18, 11, 9, 0, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -16, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 12, 26, 9 + Math.abs(Math.sin(t * 5)) * 7, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#fff'; [-16, -4, 8, 20].forEach((a) => { cx.beginPath(); cx.moveTo(a - 6, 5); cx.lineTo(a, 14); cx.lineTo(a + 2, 5); cx.fill(); }); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; FG8_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '안개 대왕을 물리쳤어요!' : '깜깜 안개 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; FG8_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { FG8_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      FG8_PIC.forEach((v, i) => { const x = 140 + (i % 2) * 230, y = 345 + Math.floor(i / 2) * 150;
        cx.fillStyle = 'rgba(40,62,100,.7)'; FG8_RR(x - 105, y - 68, 210, 136, 16); cx.fill();
        if (window.SR8) SR8.machine(cx, v[1], x + 16, y, .9, this.t);
        text(v[0], x - 82, y - 30, '#ffd60a', 36, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; FG8_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fog = function () {
  const nm = { send: '알맞은 방법 고르기', life: '생활과 영향', unit: '단원 정리', fin: '그림에서 고르기' },
    tip = { send: '어디에 있는 도구인지(지구 둘레, 대기 밖, 다른 천체의 둘레와 땅)부터 떠올려요.', life: '위성이 보내 주는 것과 기술이 옮겨 온 것을 나눠 봐요.', unit: '연주 시차, 등급, 색, 우리은하, 팽창을 한 줄씩 말해 봐요.', fin: '땅 위를 다니면 탐사 차, 지구 둘레를 돌면 인공위성이에요.' };
  let worst = null, wr = 0; Object.keys(FG8_STAT).forEach((k) => { const s = FG8_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '별과 우주를 잘 지켜냈어요.' };
};
