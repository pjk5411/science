/* ---------- 전기 5차시 옴의 법칙 · 옴의 법칙 스피드 ----------
   V = I × R 로 전류·전압·저항 중 모르는 값을 구한다 (정수 답). 40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위)
   보기 네 개 중 하나를 누른다 · 정답은 누른 뒤에만 알려 줌 */
const E5 = { gate: true, id: 'ohm', n: 5, title: '옴의 법칙 스피드', link: '5차시 옴의 법칙과 도체·부도체·반도체',
  how: '전압(V), 전류(A), 저항(Ω) 중 두 값이 주어져요. 옴의 법칙으로 나머지 한 값을 구해 보기에서 눌러요. 40초 동안 계속돼요. 종이에 계산해도 좋아요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 도선의 저항은 무시하고 저항 하나만 생각해요.',
  ph: '예) 전압은 전류와 저항을 곱해서 구해요. 다음에는 구할 값이 무엇인지 먼저 정하고 계산할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return [0, 1, 2, 3].map((i) => '<button class="gb" data-r="s' + i + '" style="min-width:110px">·</button>').join(''); },
  bind() { [0, 1, 2, 3].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { const R = [2, 3, 4, 5, 6, 8, 10][Math.floor(Math.random() * 7)], I = 1 + Math.floor(Math.random() * 5), V = I * R, kind = ['I', 'V', 'R'][Math.floor(Math.random() * 3)];
    const ans = kind === 'I' ? I : kind === 'V' ? V : R, pool = [I, V, R, I + 1, Math.max(1, ans - 1), ans + 2, ans * 2, V + R, Math.max(1, R - 1)].filter((x) => x !== ans && x > 0);
    const opts = [ans]; pool.sort(() => Math.random() - .5).forEach((x) => { if (opts.length < 4 && opts.indexOf(x) < 0) opts.push(x); }); let z = 1; while (opts.length < 4) { if (opts.indexOf(ans + z) < 0) opts.push(ans + z); z++; }
    opts.sort(() => Math.random() - .5); this.q = { I: I, V: V, R: R, kind: kind, ans: ans, opts: opts };
    const u = { I: ' A', V: ' V', R: ' Ω' }; this.u = u; CTL.querySelectorAll('.gb').forEach((b, i) => { b.textContent = opts[i] + u[kind]; }); },
  choose(i) { if (this.done || !this.q) return; const q = this.q, ok = q.opts[i] === q.ans; ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, t: performance.now(), txt: '방금 문제 → V = I × R 이므로 ' + (q.kind === 'I' ? 'I = ' + q.V + ' ÷ ' + q.R + ' = ' + q.I + ' A' : q.kind === 'V' ? 'V = ' + q.I + ' × ' + q.R + ' = ' + q.V + ' V' : 'R = ' + q.V + ' ÷ ' + q.I + ' = ' + q.R + ' Ω') }; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return; const q = this.q, S = (k, v) => (q.kind === k ? '?' : v);
    cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(60, 120, W - 120, 240, 26); cx.fill();
    text('전압 ' + S('V', q.V + ' V'), 120, 200, '#f5f5f7', 40); text('전류 ' + S('I', q.I + ' A'), 120, 262, '#f5f5f7', 40); text('저항 ' + S('R', q.R + ' Ω'), 120, 324, '#f5f5f7', 40);
    text({ I: '전류는 몇 A일까?', V: '전압은 몇 V일까?', R: '저항은 몇 Ω일까?' }[q.kind], W - 100, 262, '#FFD60A', 38, 'right');
    if (this.fb && performance.now() - this.fb.t < 1500) { text(this.fb.ok ? '정답!' : '아쉬워요', W / 2, 430, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center'); text(this.fb.txt, W / 2, 472, '#d6d6db', 24, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 540, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 540, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
