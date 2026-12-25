/* ---------- 생물의 구성과 다양성 8차시 · 생물 지킴이 (반 협동 보스전, 단원 마무리) ----------
   반 전체가 생물의 살 곳을 삼키는 「회색 먹보」와 싸운다. 문제 세 갈래를 모둠마다 다른 차례로 푼다.
   ① 그림 보고 감소 원인 고르기 ② 원인에 알맞은 노력 고르기 ③ 단원 전체 옳은 것 고르기.
   보스 체력이 「마지막 한 방」 아래면 실천을 누가 하는지 고르는 문제.
   개인 기록 = 60초 동안 맞힌 점수(마지막 한 방 2점). 처음 세 문제는 연습. 7차시 손맛 조준과 다름. */
const KP_STAT = { cause: [0, 0], fix: [0, 0], unit: [0, 0], fin: [0, 0] };
const KP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const KP_KIND = ['cause', 'fix', 'unit'];
const KP_UNIT = [['세포에 대해 옳은 것은?', '생물을 이루는 기본 단위예요', '식물에만 있어요'], ['동물의 몸에 있는 단계는?', '기관계', '조직계'], ['변이에 대해 옳은 것은?', '같은 종류 안에서 나타나는 차이예요', '다른 종류끼리의 차이예요'], ['같은 종이라고 할 수 있는 것은?', '번식 능력이 있는 자손을 낳아요', '생김새가 닮았어요'], ['세균이 속하는 계는?', '원핵생물계', '균계'], ['버섯이 속하는 계는?', '균계', '식물계'], ['생태계평형이 잘 유지되는 곳은?', '생물 종류가 많은 곳', '생물 종류가 적은 곳'], ['생물다양성을 지키면 좋은 점은?', '식량과 약의 재료를 얻어요', '생물 사이의 관계가 사라져요']];
const KP_ACT = [['야생 생물 캐 오지 않기', 0], ['반려 외래종 버리지 않기', 0], ['국립공원 지정하기', 1], ['생태통로 설치하기', 1], ['생물다양성협약 맺기', 2], ['람사르 협약 맺기', 2]];
function KP_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = window.LF8.CAUSE;
  if (kind === 'cause' || kind === 'fix') {
    const k = I(4), others = shuf([0, 1, 2, 3].filter((v) => v !== k)).slice(0, 2), ids = shuf([k].concat(others));
    if (kind === 'cause') return { kind, k, q: C[k].what, sub: '생물다양성이 줄어드는 원인은?', opts: ids.map((v) => C[v].nm), ans: ids.indexOf(k), why: C[k].nm + '의 예예요.', hint: '그림에서 무엇이 달라졌는지 봐요.' };
    return { kind, k, q: C[k].nm, sub: '가장 알맞은 노력은?', opts: ids.map((v) => C[v].fix), ans: ids.indexOf(k), why: C[k].done + '.', hint: '원인을 직접 줄이는 것을 골라요.' };
  }
  if (kind === 'unit') { const u = KP_UNIT[I(KP_UNIT.length)], sw = I(2); return { kind, q: u[0], sub: '단원 정리', opts: sw ? [u[2], u[1]] : [u[1], u[2]], ans: sw ? 1 : 0, why: u[1] + '.', hint: '단원에서 해 본 실험을 떠올려 봐요.' }; }
  const a = KP_ACT[I(KP_ACT.length)];
  return { kind: 'fin', q: '「' + a[0] + '」', sub: '주로 누가 하는 실천일까요?', opts: ['개인', '사회·국가', '국제'], ans: a[1], why: '개인, 사회·국가, 국제가 함께해야 해요.', hint: '나 혼자 할 수 있는 일인지 생각해 봐요.' };
}
const KPG = { gate: true, id: 'keeper', n: 8, title: '생물 지킴이', link: '8차시 보전 방법과 단원 정리',
  how: '반 전체가 서식지를 삼키는 회색 먹보와 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 외래종 문제인데 온실 기체 줄이기를 골랐어요. 다음에는 원인을 직접 줄이는 방법인지 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !KPG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !KPG._hooked) { KPG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== KPG._lastHp) { KPG._lastHp = h; KPG._fresh = true; } }); }
    KPG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (KPG._fresh) { KPG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 회색 먹보를 물리쳤어요!' : '먹보 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (KPG._pracDone) return; KPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : KP_KIND[(this.team + this.qn) % 3];
    this.q = KP_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 112 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = KP_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('회색 먹보를 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  eater(x, y, t) { const w = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + w);
    cx.fillStyle = '#8b929c'; cx.beginPath(); cx.moveTo(-46, 30); cx.bezierCurveTo(-58, -6, -40, -30, -26, -24); cx.bezierCurveTo(-22, -48, 14, -50, 22, -28); cx.bezierCurveTo(46, -36, 60, 0, 46, 30); cx.bezierCurveTo(24, 42, -26, 42, -46, 30); cx.fill();
    cx.fillStyle = '#fff'; [-14, 16].forEach((a) => { cx.beginPath(); cx.ellipse(a, -12, 9, 8, 0, 0, 6.2832); cx.fill(); }); cx.fillStyle = '#1c1c1e'; [-13, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -10, 4, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#2b1216'; cx.beginPath(); cx.moveTo(-24, 8); cx.bezierCurveTo(-8, 30, 12, 30, 28, 8); cx.bezierCurveTo(10, 16, -8, 16, -24, 8); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q || !window.LF8) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; KP_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 114); cx.scale(.74, .74); this.eater(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '회색 먹보를 물리쳤어요!' : '회색 먹보' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; KP_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { KP_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    if (q.kind === 'cause' || q.kind === 'fix') { cx.save(); cx.translate(60, 188); window.LF8.scene(cx, q.k, 396, 270, this.t, false); cx.restore(); text(q.sub, 780, 260, '#ffd60a', 32, 'center');
      const words = q.q.split(' '), lines = ['']; cx.font = '800 32px Pretendard Variable, Pretendard, system-ui'; words.forEach((w) => { const t2 = (lines[lines.length - 1] + ' ' + w).trim(); if (cx.measureText(t2).width > 540 && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t2; });
      lines.forEach((s, i) => text(s, 780, 340 + i * 48, '#fff', 32, 'center')); }
    else { text(q.sub, 550, 250, '#ffd60a', 30, 'center'); text(q.q, 550, 340, '#fff', 40, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; KP_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const label = q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''); let px = 32; cx.font = '800 32px Pretendard Variable, Pretendard, system-ui'; while (px > 18 && cx.measureText(label).width * px / 32 > bt.w - 24) px -= 2;
      text(label, bt.x + bt.w / 2, bt.y + 68, '#fff', px, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.keeper = function () {
  const nm = { cause: '감소 원인 구별하기', fix: '원인에 맞는 노력 고르기', unit: '단원 개념', fin: '실천의 주체' },
    tip = { cause: '무엇이 달라져서 살기 어려워졌는지 봐요.', fix: '원인을 직접 줄이는 방법인지 확인해 봐요.', unit: '틀린 내용의 차시를 다시 열어 봐요.', fin: '혼자 할 수 있는지, 법이나 나라 사이 약속이 필요한지 생각해요.' };
  let worst = null, wr = 0; Object.keys(KP_STAT).forEach((k) => { const s = KP_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '원인을 알면 알맞은 노력이 보여요.' };
};
