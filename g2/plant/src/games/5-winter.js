/* ---------- 식물과 에너지 5차시 · 굶주림 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 옮기기 · ● 쓰기 · ■ 저장, 마지막 한 방 ★ 단원 전체. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. */
const HU_STAT = { move: [0, 0], use: [0, 0], store: [0, 0], fin: [0, 0] };
const HU_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const HU_KIND = ['move', 'use', 'store'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const HU_BANK = {
  move: [
    ['낮에 많은 식물의 잎에 잠시 저장되는 것은?', '녹말', '지방', '산소', '포도당이 녹말로 바뀌어 잠시 저장돼요.'],
    ['주로 밤에 옮겨 갈 때의 모습은?', '설탕', '녹말', '이산화 탄소', '물에 잘 녹는 설탕으로 바뀌어요.'],
    ['잎에서 만든 양분이 지나가는 통로는?', '체관', '물관', '기공', '양분은 체관을 따라 옮겨 가요.'],
    ['녹말을 그대로 옮기기 어려운 까닭은?', '물에 잘 녹지 않아서', '색이 없어서', '기체라서', '녹말은 물에 잘 녹지 않아요.'],
    ['아이오딘 반응이 가장 진한 잎은?', '맑은 날 저녁의 잎', '이른 아침의 잎', '이틀 동안 어둠에 둔 잎', '낮 동안 만든 녹말이 쌓여 있어요.'],
    ['잎에서 옮겨 간 양분이 닿는 곳은?', '뿌리·열매 등 여러 곳', '잎에만', '흙 속에만', '위아래 여러 기관으로 가요.']],
  use: [
    ['호흡으로 양분을 분해해 얻는 것은?', '생명활동에 쓸 에너지', '빛', '무기 양분', '양분을 분해해 에너지를 얻어요.'],
    ['싹이 자란 양파가 쭈글해진 까닭은?', '저장한 양분을 써서', '광합성을 많이 해서', '햇빛에 녹아서', '저장한 양분을 에너지와 재료로 썼어요.'],
    ['땅속의 씨가 싹틀 때 쓰는 양분은?', '씨에 저장한 양분', '흙 속의 햇빛', '공기 속의 녹말', '씨에 저장해 둔 양분을 써요.'],
    ['양분이 몸을 만드는 데 쓰인 예는?', '새잎과 줄기가 자란다', '아침에 해가 뜬다', '빗물이 흙에 스민다', '양분은 몸을 이루는 성분이 돼요.'],
    ['뿌리 세포가 호흡에 쓰는 양분은?', '잎에서 옮겨 온 것', '흙에서 빨아들인 포도당', '뿌리가 광합성한 것', '잎에서 만들어 체관으로 와요.']],
  store: [
    ['뿌리에 녹말을 주로 저장하는 것은?', '고구마', '감자', '양파', '고구마는 뿌리, 감자는 줄기예요.'],
    ['줄기에 녹말을 주로 저장하는 것은?', '감자', '고구마', '땅콩', '감자는 줄기에 저장해요.'],
    ['씨에 지방을 주로 저장하는 것은?', '땅콩', '사탕수수', '감자', '땅콩과 깨는 지방을 저장해요.'],
    ['줄기에 설탕을 저장하는 것은?', '사탕수수', '콩', '포도', '사탕수수 줄기에서 설탕을 얻어요.'],
    ['씨에 단백질을 많이 저장하는 것은?', '콩', '양파', '포도', '콩은 단백질이 많아요.'],
    ['비늘잎에 양분을 저장하는 것은?', '양파', '감자', '깨', '양파의 겹겹은 잎이에요.']],
  fin: [
    ['옳은 말은?', '남은 양분은 저장해요', '저장만 하고 쓰지 않아요', '양분은 모두 흙에서 와요', '만들고, 쓰고, 남으면 저장해요.'],
    ['옳은 말은?', '낮에도 잎은 호흡해요', '낮에는 호흡을 쉬어요', '밤에도 광합성만 해요', '호흡은 늘 일어나요.'],
    ['옳은 말은?', '광합성에 빛이 필요해요', '광합성에 산소를 써요', '광합성은 뿌리에서만 해요', '빛에너지를 흡수해 양분을 만들어요.'],
    ['옳은 말은?', '양분은 체관으로 가요', '양분은 물관으로만 가요', '양분은 잎에만 있어요', '체관은 양분이 지나가는 통로예요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="hunger"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hunger"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const HUNGER = { gate: true, id: 'hunger', n: 5, title: '굶주림 대왕 물리치기', link: '5차시 양분의 저장과 이용',
  how: '반 전체가 식물의 양분 창고를 노리는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 감자를 뿌리라고 골랐어요. 눈이 있는 감자는 줄기, 고구마는 뿌리라고 나눠 기억할게요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !HUNGER._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !HUNGER._hooked) { HUNGER._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== HUNGER._lastHp) { HUNGER._lastHp = h; HUNGER._fresh = true; } }); }
    HUNGER._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (HUNGER._fresh) { HUNGER._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 굶주림 대왕을 물리쳤어요!' : '굶주림 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (HUNGER._pracDone) return; HUNGER._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : HU_KIND[(this.team + this.qn) % 3], bank = HU_BANK[kind];
    const n = Math.floor(this.qn / 3); let i = (this.seed + this.round * 7 + this.team * 2 + n + this.qn * (kind === 'fin' ? 1 : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i], opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 3; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = HU_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('굶주림 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#c9b6ff'); g.addColorStop(1, '#4a3a8f'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; HU_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '굶주림 대왕을 물리쳤어요!' : '굶주림 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; HU_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { HU_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < 3; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; HU_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + 59, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hunger = function () {
  const nm = { move: '양분 옮기기', use: '양분 쓰기', store: '양분 저장', fin: '단원 전체' },
    tip = { move: '낮의 녹말이 설탕으로 바뀌어 체관으로 가요.', use: '호흡의 에너지원이 되고, 몸을 만들어요.', store: '뿌리·줄기·잎·열매·씨와 저장 물질을 함께 떠올려요.', fin: '만들기, 호흡, 옮기기를 차례로 생각해요.' };
  let worst = null, wr = 0; Object.keys(HU_STAT).forEach((k) => { const s = HU_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '양분 창고를 잘 지켰어요.' };
};
