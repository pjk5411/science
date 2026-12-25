/* ---------- 전기 1차시 마찰 전기 · 끌까? 밀까? ----------
   두 물체의 대전 상태가 주어진다 (전자를 얻음·잃음 또는 (+)·(−)). 다른 종류면 인력, 같은 종류면 척력.
   40초 동안 판정 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 어느 종류인지는 답을 누른 뒤에만 보여 줌 */
const FRIC_O = [['털가죽으로 문지른 에보나이트 막대', -1], ['에보나이트 막대로 문지른 털가죽', 1], ['명주로 문지른 유리막대', 1], ['유리막대로 문지른 명주', -1],
  ['전자를 얻은 풍선', -1], ['전자를 잃은 빨대', 1], ['(+)로 대전된 금속구', 1], ['(−)로 대전된 금속구', -1], ['전자를 잃은 털실', 1], ['전자를 얻은 플라스틱 자', -1]];
const E1 = { gate: true, id: 'fric', n: 1, title: '끌까? 밀까?', link: '1차시 마찰 전기',
  how: '두 물체가 가까이 있어요. 두 물체 사이에 작용하는 전기력이 끌어당기는 힘인지 밀어내는 힘인지 빠르게 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요.',
  ph: '예) 같은 종류의 전하는 서로 밀어내요. 다음에는 두 물체의 전하 종류부터 먼저 확인해 볼래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['끌어당겨요', '밀어내요'].map((n, i) => '<button class="gb" data-r="s' + i + '" style="min-width:170px">' + n + '</button>').join(''); },
  bind() { [0, 1].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { let a, b; do { a = FRIC_O[Math.floor(Math.random() * FRIC_O.length)]; b = FRIC_O[Math.floor(Math.random() * FRIC_O.length)]; } while (a === b || (this.q && this.q[0] === a && this.q[1] === b));
    this.q = [a, b]; this.ans = a[1] === b[1] ? 1 : 0; },
  choose(i) { if (this.done || !this.q) return; const ok = i === this.ans, s = (o) => (o[1] > 0 ? '(+)' : '(−)'); ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, t: performance.now(), txt: '방금 문제 → A ' + s(this.q[0]) + ' · B ' + s(this.q[1]) + ' → ' + (this.ans ? '같은 종류라 밀어내요' : '다른 종류라 끌어당겨요') }; this.next(); },
  wrap(t, x, y) { const sp = t.indexOf(' ', Math.floor(t.length / 2) - 3); if (t.length > 12 && sp > 0) { text(t.slice(0, sp), x, y, '#f5f5f7', 28, 'center'); text(t.slice(sp + 1), x, y + 36, '#f5f5f7', 28, 'center'); } else text(t, x, y + 18, '#f5f5f7', 28, 'center'); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    [[60, 'A'], [W - 460, 'B']].forEach((p, i) => { cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(p[0], 130, 400, 220, 26); cx.fill(); text(p[1], p[0] + 24, 172, '#FFD60A', 30);
      this.wrap(this.q[i][0], p[0] + 200, 236); });
    text('↔', W / 2, 262, '#a1a1a8', 54, 'center');
    if (this.fb && performance.now() - this.fb.t < 1300) { text(this.fb.ok ? '정답!' : '아쉬워요', W / 2, 420, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center'); text(this.fb.txt, W / 2, 462, '#d6d6db', 24, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 530, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 530, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
