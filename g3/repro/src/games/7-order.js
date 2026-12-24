/* ---------- 생식과 유전 7차시 · 순서 도둑 잡기 (반 협동 보스전) ----------
   ▲ 과정의 순서 · ● 난할의 특징 · ■ 장소와 시기, 마지막 한 방 ★ 난할 모습 그림 네 장에서 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 rp7-core.js(RP7).
   만든 사람: jaeverse 과학 박재국 */
const CLV_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const CLV_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const CLV_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] · fin 은 [묻는 말, 옳은 그림, 틀린 그림 셋, 까닭] */
const CLV_BANK = {
  organ: [
    ['수정 다음에 일어나는 일은?', '난할', '착상', '출산', '수정란은 곧 분열을 시작해요.'],
    ['난할을 거듭한 다음에 일어나는 일은?', '착상', '수정', '출산', '자궁 안쪽 벽에 파묻혀요.'],
    ['착상한 다음에 만들어지는 것은?', '태반', '난자', '정자', '태반과 탯줄로 연결돼요.'],
    ['태반이 만들어진 뒤의 과정은?', '기관이 생기고 태어남', '수정', '착상', '체세포분열을 반복해요.'],
    ['발생에서 가장 먼저 있는 것은?', '수정란', '태아', '태반', '정자와 난자가 결합해 생겨요.'],
    ['세포가 조직을 만든 다음에 생기는 것은?', '기관', '수정란', '생식세포', '세포 → 조직 → 기관이에요.']],
  step: [
    ['난할이 진행될수록 세포 수는?', '늘어난다', '줄어든다', '그대로이다', '분열할 때마다 늘어나요.'],
    ['난할이 진행될수록 세포 하나의 크기는?', '작아진다', '커진다', '그대로이다', '커지는 시기가 거의 없어요.'],
    ['난할이 일어나는 동안 전체 크기는?', '거의 그대로이다', '두 배씩 커진다', '절반씩 작아진다', '수정란과 거의 같아요.'],
    ['난할은 어떤 분열일까?', '체세포분열', '감수분열', '분열이 아니다', '염색체 수가 그대로예요.'],
    ['사람 수정란의 염색체 수는?', '46개', '23개', '92개', '23개 + 23개예요.'],
    ['8세포 때 세포 하나의 염색체 수는?', '46개', '23개', '368개', '체세포분열이에요.']],
  stuff: [
    ['수정이 일어나는 곳은?', '수란관', '자궁', '난소', '수란관에서 정자를 만나요.'],
    ['착상이 일어나는 곳은?', '자궁 안쪽 벽', '난소', '수란관', '자궁 안쪽 벽에 파묻혀요.'],
    ['착상이 일어나는 때는?', '수정 후 약 1주일', '수정하는 순간', '태어나기 직전', '수정과 착상은 다른 때예요.'],
    ['대부분의 기관이 만들어지는 때는?', '수정 후 약 8주', '수정 후 약 1주일', '수정 후 약 38주', '이때부터 태아라고 해요.'],
    ['태어나는 때는 수정 후 약 며칠?', '266일', '8일', '56일', '약 38주예요.'],
    ['태아에서 모체로 가는 것은?', '이산화 탄소와 노폐물', '산소', '영양소', '태반을 통해 주고받아요.']],
  fin: [
    ['수정란이 3번 난할한 모습은?', 'c8', 'b8', 'c4', 'c1', '8개이고 전체 크기는 거의 같아요.'],
    ['수정란이 2번 난할한 모습은?', 'c4', 'b4', 'c2', 'c8', '4개이고 전체 크기는 거의 같아요.'],
    ['수정란이 1번 난할한 모습은?', 'c2', 'b2', 'c4', 'c1', '2개이고 세포 하나는 작아져요.'],
    ['난할을 가장 많이 한 모습은?', 'c8', 'c2', 'c4', 'c1', '세포 수가 많고 하나는 작아요.']]
};
/* 그림: c1·c2·c4·c8 = 난할(전체 크기 그대로), b2·b4·b8 = 세포가 작아지지 않은 틀린 모습 */
const CLV_PIC = (x, y, key) => { const K = window.RP7, n = +key.slice(1), R = 40;
  if (key[0] === 'c') { K.cleave(cx, x, y, 66, Math.log2(n)); return; }
  const G = { 2: [[-1, 0], [1, 0]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 8: [[-2, -1.75], [0, -1.75], [2, -1.75], [-1, 0], [1, 0], [-2, 1.75], [0, 1.75], [2, 1.75]] };
  const r = n === 8 ? 31 : n === 4 ? 46 : 56; K.zona(cx, x, y, n === 8 ? 106 : 104);   /* 덩어리가 커진 모습(막도 함께 그림) */
  G[n].forEach((p) => K.ball(cx, x + p[0] * r, y + p[1] * r, r)); };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="cleave"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="cleave"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const CLVG = { gate: true, id: 'cleave', n: 7, title: '순서 도둑 잡기', link: '7차시 수정란이 개체가 되는 과정',
  how: '반 전체가 과정의 순서를 뒤섞는 순서 도둑과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 난할하면 덩어리가 커진다고 골랐어요. 전체 크기는 거의 같고 세포 하나가 작아져요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !CLVG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !CLVG._hooked) { CLVG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== CLVG._lastHp) { CLVG._lastHp = h; CLVG._fresh = true; } }); }
    CLVG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (CLVG._fresh) { CLVG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '순서 도둑을 잡았어요!' : '순서 도둑 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (CLVG._pracDone) return; CLVG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : CLV_KIND[(this.team + this.qn) % 3], bank = CLV_BANK[kind];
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
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = CLV_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('순서 도둑을 잡았어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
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
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; CLV_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '순서 도둑을 잡았어요!' : '순서 도둑' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; CLV_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { CLV_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; CLV_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = showOk ? 5 : 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { CLV_PIC(bt.x + bt.w / 2, bt.y + 128, q.pics[i]); text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + 278, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.cleave = function () {
  const nm = { organ: '과정의 순서', step: '난할의 특징', stuff: '장소와 시기', fin: '난할 모습 그림' },
    tip = { organ: '수정 → 난할 → 착상 → 태반 → 출산이에요.', step: '세포 수는 늘고, 세포 하나는 작아지고, 전체 크기는 거의 같아요.', stuff: '수정은 수란관, 착상은 자궁 안쪽 벽에서 일어나요.', fin: '세포 수와 전체 크기를 함께 살펴요.' };
  let worst = null, wr = 0; Object.keys(CLV_STAT).forEach((k) => { const s = CLV_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '과정과 특징을 잘 알고 있어요.' };
};
