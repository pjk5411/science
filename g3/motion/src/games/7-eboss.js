/* ---------- 운동과 에너지 7차시 · 마찰 괴물 물리치기 (반 협동 보스전) ----------
   ▲ 에너지 전환 · ● 에너지 구하기 · ■ 보존과 마찰, 마지막 한 방 ★ 롤러코스터의 A~D 고르기. 60초, 처음 세 문제는 연습. (6차시 확신 걸기와 다른 방식)
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다.
   과학 약속: 역학적 에너지 보존은 마찰·공기 저항이 없을 때. 가장 높은 곳에서도 중력은 작용한다. */
const EB_STAT = { turn: [0, 0], sum: [0, 0], law: [0, 0], fin: [0, 0] };
const EB_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const EB_KIND = ['turn', 'sum', 'law'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const EB_BANK = {
  turn: [
    ['위로 던진 공이 올라갈 때 에너지 전환은?', '운동 → 위치 에너지', '위치 → 운동 에너지', '전환되지 않는다', '속력이 느려지고 높이가 높아져요.'],
    ['위로 던진 공이 내려올 때 에너지 전환은?', '위치 → 운동 에너지', '운동 → 위치 에너지', '전환되지 않는다', '높이가 낮아지고 속력이 빨라져요.'],
    ['그네가 가장 낮은 곳으로 내려갈 때 증가하는 것은?', '운동 에너지', '위치 에너지', '역학적 에너지', '속력이 빨라지니 운동 에너지가 증가해요.'],
    ['롤러코스터가 언덕을 올라갈 때 감소하는 것은?', '운동 에너지', '위치 에너지', '질량', '속력이 느려지니 운동 에너지가 감소해요.'],
    ['공을 위로 던졌다. 가장 높은 곳에서 0인 것은?', '운동 에너지', '위치 에너지', '중력', '속력이 0이에요. 중력은 계속 작용해요.'],
    ['자유 낙하 하는 동안 위치 에너지는?', '감소한다', '증가한다', '일정하다', '높이가 낮아져요.']],
  sum: [
    ['역학적 에너지 50 J, 위치 에너지 20 J이다. 운동 에너지는?', '30 J', '70 J', '50 J', '50 − 20 = 30 J이에요.'],
    ['위치 에너지 15 J, 운동 에너지 25 J이다. 역학적 에너지는?', '40 J', '10 J', '25 J', '15 + 25 = 40 J이에요.'],
    ['처음 위치 에너지 80 J인 공을 놓았다. 바닥에 닿기 직전 운동 에너지는?', '80 J', '40 J', '0 J', '마찰이 없으면 모두 운동 에너지로 전환돼요.'],
    ['처음 운동 에너지 60 J로 던졌다. 가장 높은 곳의 위치 에너지는?', '60 J', '30 J', '0 J', '운동 에너지가 모두 위치 에너지로 전환돼요.'],
    ['위치 에너지가 30 J 감소했다. 운동 에너지의 변화는?', '30 J 증가', '30 J 감소', '변화 없음', '줄어든 만큼 늘어나요.'],
    ['10 m에서 놓은 공이 5 m를 지난다. 위치 : 운동 에너지는?', '1 : 1', '2 : 1', '1 : 2', '절반이 운동 에너지로 전환됐어요.']],
  law: [
    ['역학적 에너지가 보존되는 조건은?', '마찰·공기 저항이 없을 때', '마찰이 있을 때', '항상', '마찰과 공기 저항이 없어야 해요.'],
    ['마찰이 있는 빗면에서 미끄러질 때 역학적 에너지는?', '감소한다', '증가한다', '일정하다', '일부가 열에너지 등으로 전환돼요.'],
    ['마찰로 줄어든 역학적 에너지는?', '열에너지 등으로 전환된다', '사라진다', '질량이 된다', '에너지는 없어지지 않아요.'],
    ['마찰 없는 진자를 5 cm 높이에서 놓았다. 반대편 최고 높이는?', '5 cm', '10 cm', '2.5 cm', '역학적 에너지가 보존돼요.'],
    ['실제 진자를 놓으면 반대편에서는?', '조금 낮게 올라간다', '더 높게 올라간다', '똑같이 올라간다', '공기 저항과 마찰이 있어요.'],
    ['자유 낙하 실험값이 조금 다를 때 알맞은 태도는?', '오차의 원인을 분석한다', '값을 고쳐 적는다', '실험을 버린다', '공기 저항, 측정 오차를 살펴봐요.']],
  fin: [
    ['A에서 가만히 출발(마찰 없음). 운동 에너지가 가장 큰 곳은?', 'B', '', '', '가장 낮은 B에서 속력이 가장 빨라요.'],
    ['기준면은 B의 높이. 위치 에너지가 0인 곳은?', 'B', '', '', 'B는 기준면에 있어요.'],
    ['A에서 가만히 출발(마찰 없음). 반대편에서 속력이 0이 되는 곳은?', 'D', '', '', 'D는 A와 높이가 같아요.'],
    ['A에서 출발(마찰 없음). 두 에너지가 모두 0이 아닌 곳은?', 'C', '', '', 'C는 높이도 있고 속력도 있어요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="eboss"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="eboss"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const EBOSS = { gate: true, id: 'eboss', title: '마찰 괴물 물리치기', link: '7차시 역학적 에너지의 전환과 보존',
  how: '반 전체가 마찰 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 올라갈 때 위치 에너지가 감소한다고 골랐어요. 높이가 높아지면 위치 에너지가 증가해요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !EBOSS._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !EBOSS._hooked) { EBOSS._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== EBOSS._lastHp) { EBOSS._lastHp = h; EBOSS._fresh = true; } }); }
    EBOSS._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (EBOSS._fresh) { EBOSS._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 마찰 괴물을 물리쳤어요!' : '마찰 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (EBOSS._pracDone) return; EBOSS._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : EB_KIND[(this.team + this.qn) % 3], bank = EB_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 70 + i * 250, y: 510, w: 210, h: 84 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  pic() { const P = [[150, 290], [400, 470], [610, 375], [760, 450], [950, 290]];
    cx.strokeStyle = '#e4ecf8'; cx.lineWidth = 8; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = (a[0] + b[0]) / 2; cx.bezierCurveTo(m, a[1], m, b[1], b[0], b[1]); } cx.stroke();
    cx.setLineDash([10, 8]); cx.strokeStyle = 'rgba(255,255,255,.4)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(190, 290); cx.lineTo(910, 290); cx.moveTo(430, 470); cx.lineTo(1000, 470); cx.stroke(); cx.setLineDash([]);
    [['A', 0, -42, 12], ['B', 1, 0, -26], ['C', 2, 0, -26], ['D', 4, 42, 12]].forEach((a) => { const p = P[a[1]]; cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(p[0], p[1], 14, 0, 6.2832); cx.fill(); text(a[0], p[0] + a[2], p[1] + a[3], '#fff', 38, 'center'); }); },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = EB_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('마찰 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { cx.save(); cx.translate(x, y + Math.sin(t * 2.4) * 3);
    const g = cx.createRadialGradient(-16, -20, 4, 0, 0, 62); g.addColorStop(0, '#c9d2de'); g.addColorStop(1, '#4b5568'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-56, 36); cx.lineTo(-48, -16); cx.lineTo(-18, -44); cx.lineTo(26, -40); cx.lineTo(52, -10); cx.lineTo(58, 36); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -6, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(-20, 20); cx.quadraticCurveTo(0, 12 + Math.sin(t * 5) * 4, 20, 20); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; EB_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '마찰 괴물을 물리쳤어요!' : '마찰 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; EB_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { EB_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') this.pic();
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; EB_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 38, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 608, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 608, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.eboss = function () {
  const nm = { turn: '에너지 전환의 방향', sum: '에너지 구하기', law: '보존과 마찰', fin: '롤러코스터에서 에너지 비교' },
    tip = { turn: '높이와 속력이 어떻게 변하는지 먼저 확인해요.', sum: '마찰이 없으면 위치 에너지 + 운동 에너지가 일정해요.', law: '마찰이 있으면 일부가 열에너지 등으로 전환돼요.', fin: '가장 낮은 곳에서 속력이 가장 빨라요.' };
  let worst = null, wr = 0; Object.keys(EB_STAT).forEach((k) => { const s = EB_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '에너지의 전환 방향을 잘 읽었어요.' };
};
