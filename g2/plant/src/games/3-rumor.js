/* ---------- 식물과 에너지 3차시 · 헛소문 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 드나드는 기체 · ● 호흡하는 곳과 때 · ■ 양분과 에너지, 마지막 한 방 ★ 옳은 말 가려내기. 60초, 처음 세 문제는 연습.
   화면의 보기는 옳은 것 하나와 흔한 헛소문 두 개. 답하기 전에는 정답 표시가 없다. */
const RU_STAT = { gas: [0, 0], where: [0, 0], energy: [0, 0], fin: [0, 0] };
const RU_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const RU_KIND = ['gas', 'where', 'energy'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const RU_BANK = {
  gas: [
    ['어두운 상자 속 시금칫잎, 산소의 양은?', '줄어들어요', '늘어나요', '그대로예요', '호흡에 산소를 써요.'],
    ['어두운 상자 속 시금칫잎, 이산화 탄소의 양은?', '늘어나요', '줄어들어요', '그대로예요', '호흡하면 이산화 탄소가 나와요.'],
    ['삶은 콩만 든 용기, 산소의 양은?', '그대로예요', '빠르게 줄어요', '늘어나요', '삶은 콩의 세포는 살아 있지 않아요.'],
    ['싹 트는 콩이 든 봉지의 공기를 석회수에 넣으면?', '뿌옇게 흐려져요', '그대로 맑아요', '파랗게 변해요', '이산화 탄소가 많이 들어 있어요.'],
    ['식물이 호흡할 때 받아들여 쓰는 기체는?', '산소', '이산화 탄소', '수소', '산소로 양분을 분해해요.'],
    ['식물이 호흡할 때 내보내는 기체는?', '이산화 탄소', '산소', '수소', '양분이 분해되어 나와요.']],
  where: [
    ['식물의 호흡이 일어나는 곳은?', '살아 있는 모든 세포', '잎의 세포만', '엽록체가 있는 세포만', '모든 살아 있는 세포에 에너지가 필요해요.'],
    ['식물이 호흡하는 때는?', '낮에도 밤에도', '밤에만', '광합성을 안 할 때만', '살아 있는 동안 늘 호흡해요.'],
    ['다음 가운데 호흡하는 것은?', '흙 속의 뿌리', '삶은 감자', '플라스틱 모형 잎', '살아 있는 뿌리 세포는 호흡해요.'],
    ['다음 가운데 호흡하는 것은?', '피어 있는 꽃', '삶은 콩', '마른 나무 의자', '살아 있는 꽃의 세포는 호흡해요.'],
    ['햇빛 밝은 낮의 잎은?', '광합성도 호흡도 해요', '광합성만 해요', '호흡만 해요', '낮에도 호흡은 멈추지 않아요.'],
    ['겨울에 잎이 다 진 나무는?', '살아 있어 호흡해요', '호흡을 완전히 멈춰요', '광합성만 해요', '줄기와 뿌리의 살아 있는 세포가 호흡해요.']],
  energy: [
    ['호흡에서 분해되는 것은?', '포도당 같은 양분', '빛', '산소 알갱이만', '양분을 분해해 에너지를 얻어요.'],
    ['식물이 호흡을 하는 까닭은?', '에너지를 얻으려고', '양분을 만들려고', '빛을 저장하려고', '얻은 에너지로 생명활동을 해요.'],
    ['싹 트는 콩의 보온병이 따뜻해진 까닭은?', '호흡에서 열이 나와서', '보온병이 열을 만들어서', '광합성을 해서', '얻은 에너지의 일부가 열로 나가요.'],
    ['호흡이 주로 일어나는 세포 속 장소는?', '마이토콘드리아', '엽록체', '세포벽', '마이토콘드리아에서 주로 일어나요.'],
    ['호흡으로 얻은 에너지를 쓰는 일은?', '싹 틔우고 자라기', '빛을 만들기', '산소를 저장하기', '자라는 데 에너지가 들어요.'],
    ['식물이 호흡에 쓰는 양분은 어디에서 올까?', '광합성으로 만든 것', '흙에서 빨아들인 것', '공기에서 바로 온 것', '식물은 광합성으로 양분을 만들어요.']],
  fin: [
    ['옳은 말은?', '뿌리도 낮과 밤 호흡해요', '뿌리는 호흡하지 않아요', '식물은 밤에만 호흡해요', '살아 있는 세포는 늘 호흡해요.'],
    ['옳은 말은?', '낮에도 잎은 호흡해요', '낮에는 호흡을 쉬어요', '호흡하면 양분이 생겨요', '낮에는 광합성이 더 활발할 뿐이에요.'],
    ['옳은 말은?', '호흡은 양분을 분해해요', '호흡은 빛이 필요해요', '잎에서만 호흡해요', '호흡은 빛이 없어도 일어나요.'],
    ['옳은 말은?', '호흡에 산소를 써요', '호흡하면 산소가 나와요', '삶은 콩도 호흡해요', '산소를 쓰고 이산화 탄소를 내보내요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="rumor"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="rumor"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const RUMOR = { gate: true, id: 'rumor', n: 3, title: '헛소문 대왕 물리치기', link: '3차시 식물의 호흡',
  how: '반 전체가 식물의 숨에 대해 헛소문을 퍼뜨리는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 낮에는 호흡을 안 한다고 골랐어요. 뿌리와 꽃까지 살아 있는 세포는 늘 호흡한다는 걸 먼저 떠올릴게요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !RUMOR._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !RUMOR._hooked) { RUMOR._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== RUMOR._lastHp) { RUMOR._lastHp = h; RUMOR._fresh = true; } }); }
    RUMOR._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (RUMOR._fresh) { RUMOR._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 헛소문 대왕을 물리쳤어요!' : '헛소문 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (RUMOR._pracDone) return; RUMOR._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : RU_KIND[(this.team + this.qn) % 3], bank = RU_BANK[kind];
    const n = Math.floor(this.qn / 3); let i = (this.seed + this.round * 7 + this.team * 2 + n + this.qn * (kind === 'fin' ? 1 : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i], opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 3; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = RU_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('헛소문 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#ffc58a'); g.addColorStop(1, '#a8451f'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; RU_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '헛소문 대왕을 물리쳤어요!' : '헛소문 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; RU_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { RU_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < 3; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; RU_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + 59, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rumor = function () {
  const nm = { gas: '드나드는 기체', where: '호흡하는 곳과 때', energy: '양분과 에너지', fin: '옳은 말 가려내기' },
    tip = { gas: '산소를 쓰고 이산화 탄소를 내보내요.', where: '살아 있는 모든 세포에서 낮에도 밤에도 일어나요.', energy: '양분을 분해해 에너지를 얻고, 일부는 열이 돼요.', fin: '언제, 어디서, 무엇이 드나드는지 하나씩 따져요.' };
  let worst = null, wr = 0; Object.keys(RU_STAT).forEach((k) => { const s = RU_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '헛소문에 속지 않았어요.' };
};
