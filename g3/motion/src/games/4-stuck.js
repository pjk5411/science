/* ---------- 운동과 에너지 4차시 · 멈춤 괴물 움직이기 (반 협동 보스전) ----------
   ▲ 일을 했을까 · ● 일의 양 · ■ 일과 에너지, 마지막 한 방 ★ A~D 그림 고르기. 60초, 처음 세 문제는 연습. (3차시 사건 추리와 다른 방식)
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다.
   과학 약속: 「어느 힘이 한 일」인지 밝혀 묻는다. 수직이면 0, 이동한 거리가 0이면 0. */
const WK_STAT = { zero: [0, 0], calc: [0, 0], energy: [0, 0], fin: [0, 0] };
const WK_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const WK_KIND = ['zero', 'calc', 'energy'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const WK_BANK = {
  zero: [
    ['벽을 밀었지만 움직이지 않았다. 미는 힘이 벽에 한 일은?', '0이다: 이동한 거리가 0', '0이다: 힘이 0', '일을 했다', '이동한 거리가 0이면 일의 양도 0이에요.'],
    ['상자를 든 채 옆으로 걸었다. 드는 힘이 상자에 한 일은?', '0이다: 힘과 이동 방향이 수직', '일을 했다', '0이다: 힘이 0', '드는 힘은 위, 이동은 수평이에요.'],
    ['수레를 밀어 앞으로 이동했다. 미는 힘이 수레에 한 일은?', '일을 했다', '0이다: 힘과 이동 방향이 수직', '0이다: 이동한 거리가 0', '미는 방향으로 이동했어요.'],
    ['역기를 든 채 가만히 있다. 드는 힘이 역기에 한 일은?', '0이다: 이동한 거리가 0', '일을 했다', '0이다: 힘이 0', '힘은 있지만 이동하지 않았어요.'],
    ['마찰 없는 얼음판의 일정한 속력 운동. 이동 방향의 힘이 한 일은?', '0이다: 이동 방향의 힘이 0', '일을 했다', '0이다: 이동한 거리가 0', '이동 방향으로 작용하는 힘이 없어요.'],
    ['크레인이 상자를 위로 옮겼다. 크레인의 힘이 상자에 한 일은?', '일을 했다', '0이다: 힘과 이동 방향이 수직', '0이다: 힘이 0', '힘의 방향(위)으로 이동했어요.']],
  calc: [
    ['10 N의 힘으로 밀어 힘의 방향으로 3 m 이동했다. 일의 양은?', '30 J', '13 J', '3 J', '10 N × 3 m = 30 J이에요.'],
    ['무게 20 N인 상자를 일정한 속력으로 2 m 들어 올린 일의 양은?', '40 J', '10 J', '22 J', '20 N × 2 m = 40 J이에요.'],
    ['무게 8 N인 물체를 일정한 속력으로 0.5 m 들어 올린 일의 양은?', '4 J', '16 J', '8 J', '8 N × 0.5 m = 4 J이에요.'],
    ['30 N의 힘으로 밀었지만 움직이지 않았다. 미는 힘이 한 일은?', '0 J', '30 J', '60 J', '이동한 거리가 0이에요.'],
    ['20 N의 힘이 한 일이 60 J이다. 힘의 방향으로 이동한 거리는?', '3 m', '40 m', '80 m', '20 N × 3 m = 60 J이에요.'],
    ['15 N의 힘으로 상자를 든 채 옆으로 4 m 갔다. 드는 힘의 일은?', '0 J', '60 J', '19 J', '힘의 방향으로는 이동하지 않았어요.']],
  energy: [
    ['일을 할 수 있는 능력을 무엇이라고 할까?', '에너지', '힘', '속력', '에너지는 일을 할 수 있는 능력이에요.'],
    ['추를 들어 올리는 일을 하면 추의 에너지는?', '증가한다', '감소한다', '변하지 않는다', '일을 받은 만큼 증가해요.'],
    ['추가 떨어지며 말뚝을 박을 때, 추의 에너지는?', '일로 전환된다', '새로 만들어진다', '무게로 바뀐다', '추가 말뚝에 일을 해요.'],
    ['에너지의 단위는?', 'J (줄)', 'N (뉴턴)', 'kg (킬로그램)', '에너지와 일은 단위가 같아요.'],
    ['같은 추를 더 높은 곳에서 놓으면 말뚝은?', '더 깊이 박힌다', '더 얕게 박힌다', '똑같이 박힌다', '들어 올린 일이 더 많아요.'],
    ['같은 높이에서 더 무거운 추를 놓으면 말뚝은?', '더 깊이 박힌다', '더 얕게 박힌다', '똑같이 박힌다', '들어 올린 일이 더 많아요.']],
  fin: [
    ['A~D 중 힘이 한 일의 양이 가장 많은 것은?', 'C', '', '', 'C는 4 N × 2 m = 8 J이에요.'],
    ['A~D 중 힘과 이동 방향이 수직이어서 일이 0인 것은?', 'B', '', '', '드는 힘은 위, 이동은 옆이에요.'],
    ['A~D 중 이동한 거리가 0이어서 일이 0인 것은?', 'D', '', '', 'D는 가만히 있어요.'],
    ['A~D 중 힘이 한 일의 양이 6 J인 것은?', 'A', '', '', 'A는 2 N × 3 m = 6 J이에요.']]
};
/* 마지막 한 방 그림: [글자, 힘의 크기, 힘의 방향, 이동한 거리, 이동 방향] */
const WK_PIC = [['A', '2 N', 'up', '3 m', 'up'], ['B', '10 N', 'up', '5 m', 'right'], ['C', '4 N', 'right', '2 m', 'right'], ['D', '50 N', 'up', '0 m', null]];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="stuck"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="stuck"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const STUCK = { gate: true, id: 'stuck', title: '멈춤 괴물 움직이기', link: '4차시 물체에 한 일',
  how: '반 전체가 멈춤 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 상자를 들고 옆으로 가면 일이라고 골랐어요. 힘과 이동 방향이 수직이라 0이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !STUCK._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !STUCK._hooked) { STUCK._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== STUCK._lastHp) { STUCK._lastHp = h; STUCK._fresh = true; } }); }
    STUCK._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (STUCK._fresh) { STUCK._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 멈춤 괴물을 물리쳤어요!' : '멈춤 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (STUCK._pracDone) return; STUCK._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : WK_KIND[(this.team + this.qn) % 3], bank = WK_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 30 + (i % 2) * 530, y: 262 + Math.floor(i / 2) * 170, w: 510, h: 160 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  pic(d, b) { const [, f, fd, m, md] = d, x = b.x + 190, y = b.y + 112;
    const ar = (x1, y1, x2, y2, col, dash) => { const a = Math.atan2(y2 - y1, x2 - x1); cx.strokeStyle = col; cx.lineWidth = 7; cx.setLineDash(dash || []); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2 - Math.cos(a) * 14, y2 - Math.sin(a) * 14); cx.stroke(); cx.setLineDash([]); cx.fillStyle = col; cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - Math.cos(a - .45) * 20, y2 - Math.sin(a - .45) * 20); cx.lineTo(x2 - Math.cos(a + .45) * 20, y2 - Math.sin(a + .45) * 20); cx.fill(); };
    cx.fillStyle = '#c58a4a'; WK_RR(x, y - 16, 62, 44, 6); cx.fill(); cx.strokeStyle = '#6b451f'; cx.lineWidth = 3; cx.stroke();
    if (fd === 'up') { ar(x + 31, y - 16, x + 31, y - 84, '#ffd60a'); text('힘 ' + f, x + 14, y - 58, '#ffd60a', 28, 'right'); }
    else { ar(x + 62, y + 6, x + 140, y + 6, '#ffd60a'); text('힘 ' + f, x + 100, y - 14, '#ffd60a', 28, 'center'); }
    if (md === 'up') { ar(x + 100, y + 26, x + 100, y - 70, '#64d2ff', [12, 8]); text(m + ' 이동', x + 118, y - 14, '#64d2ff', 28, 'left'); }
    else if (md === 'right' && fd === 'up') { ar(x + 76, y + 6, x + 180, y + 6, '#64d2ff', [12, 8]); text(m + ' 이동', x + 190, y + 16, '#64d2ff', 28, 'left'); }
    else if (md === 'right') { ar(x, y - 60, x + 130, y - 60, '#64d2ff', [12, 8]); text(m + ' 이동', x + 144, y - 50, '#64d2ff', 28, 'left'); }
    else text('가만히 있음', x + 84, y + 12, '#64d2ff', 28, 'left'); },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = WK_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('멈춤 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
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
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; WK_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '멈춤 괴물을 물리쳤어요!' : '멈춤 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; WK_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { WK_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; WK_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { this.pic(WK_PIC[i], bt); text(q.opts[i] + mark, bt.x + 40, bt.y + 46, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 38, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 608, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 608, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.stuck = function () {
  const nm = { zero: '일을 했는지 구별하기', calc: '일의 양 구하기', energy: '일과 에너지', fin: '그림에서 일의 양 알기' },
    tip = { zero: '힘, 이동한 거리, 두 방향을 차례로 확인해요.', calc: '일의 양 = 힘의 크기 × 힘의 방향으로 이동한 거리예요.', energy: '일을 받으면 에너지가 증가해요. 그 에너지로 다시 일을 할 수 있어요.', fin: '힘의 방향과 이동 방향을 먼저 비교해요.' };
  let worst = null, wr = 0; Object.keys(WK_STAT).forEach((k) => { const s = WK_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '힘의 방향과 이동 방향을 잘 확인했어요.' };
};
