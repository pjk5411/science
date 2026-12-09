/* ---------- 전기 6차시 저항의 연결 · 합성 저항 스피드 ----------
   저항 두세 개가 직렬 또는 병렬로 연결되어 있다. 전체 저항(합성 저항)을 구해 보기에서 고른다 (답은 모두 정수).
   40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 풀이는 답을 누른 뒤에만 보여 줌 */
const CONN_S = [[2, 3], [4, 6], [10, 20], [5, 5, 10], [3, 3, 3], [6, 12], [8, 2], [1, 4, 5]];
const CONN_P = [[6, 6], [4, 4], [10, 10], [3, 6], [6, 12], [12, 12], [20, 20], [30, 60], [6, 6, 6], [3, 3, 3], [4, 12], [12, 6, 4]];
const E6 = { gate: true, id: 'conn', n: 6, title: '합성 저항 스피드', link: '6차시 저항의 직렬연결과 병렬연결',
  how: '저항들이 직렬 또는 병렬로 연결되어 있어요. 연결 방법을 보고 전체 저항(합성 저항)이 몇 Ω인지 보기에서 눌러요. 40초 동안 계속돼요. 종이에 계산해도 좋아요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 도선의 저항은 무시해요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return [0, 1, 2, 3].map((i) => '<button class="gb" data-r="s' + i + '" style="min-width:110px">·</button>').join(''); },
  bind() { [0, 1, 2, 3].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  val(par, R) { return par ? 1 / R.reduce((a, r) => a + 1 / r, 0) : R.reduce((a, r) => a + r, 0); },
  next() { const par = Math.random() < .5, set = (par ? CONN_P : CONN_S)[Math.floor(Math.random() * (par ? CONN_P : CONN_S).length)], R = set.slice().sort(() => Math.random() - .5), ans = Math.round(this.val(par, R));
    const other = Math.round(this.val(!par, R)), pool = [other, Math.max.apply(null, R), Math.min.apply(null, R), ans + 1, Math.max(1, ans - 1), ans * 2, ans + 3].filter((x) => x !== ans && x > 0);
    const opts = [ans]; pool.sort(() => Math.random() - .5).forEach((x) => { if (opts.length < 4 && opts.indexOf(x) < 0) opts.push(x); }); let z = 1; while (opts.length < 4) { if (opts.indexOf(ans + z) < 0) opts.push(ans + z); z++; }
    opts.sort(() => Math.random() - .5); this.q = { par: par, R: R, ans: ans, opts: opts }; CTL.querySelectorAll('.gb').forEach((b, i) => { b.textContent = opts[i] + ' Ω'; }); },
  choose(i) { if (this.done || !this.q) return; const q = this.q, ok = q.opts[i] === q.ans; ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, t: performance.now(), txt: '방금 문제 → ' + (q.par ? '병렬: 1/R = ' + q.R.map((r) => '1/' + r).join(' + ') + ' → R = ' + q.ans + ' Ω' : '직렬: R = ' + q.R.join(' + ') + ' = ' + q.ans + ' Ω') }; this.next(); },
  box(x, y, r) { cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(x - 50, y - 26, 100, 52, 8); cx.fill(); cx.stroke(); text(r + ' Ω', x, y + 8, '#f5f5f7', 26, 'center'); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return; const q = this.q, n = q.R.length;
    cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4; cx.lineCap = 'round'; cx.fillStyle = '#FFD60A';
    if (!q.par) { const x0 = 140, x1 = 960, y = 250; cx.beginPath(); cx.moveTo(x0, y); cx.lineTo(x1, y); cx.stroke(); cx.beginPath(); cx.arc(x0, y, 8, 0, 6.2832); cx.fill(); cx.beginPath(); cx.arc(x1, y, 8, 0, 6.2832); cx.fill();
      q.R.forEach((r, i) => this.box(x0 + (i + 1) * (x1 - x0) / (n + 1), y, r)); }
    else { const xl = 260, xr = 840, ym = 250, gap = 90; cx.beginPath(); cx.moveTo(140, ym); cx.lineTo(xl, ym); cx.moveTo(xr, ym); cx.lineTo(960, ym);
      cx.moveTo(xl, ym - gap * (n - 1) / 2); cx.lineTo(xl, ym + gap * (n - 1) / 2); cx.moveTo(xr, ym - gap * (n - 1) / 2); cx.lineTo(xr, ym + gap * (n - 1) / 2); cx.stroke();
      [140, 960].forEach((x) => { cx.beginPath(); cx.arc(x, ym, 8, 0, 6.2832); cx.fill(); });
      q.R.forEach((r, i) => { const y = ym + (i - (n - 1) / 2) * gap; cx.beginPath(); cx.moveTo(xl, y); cx.lineTo(xr, y); cx.stroke(); this.box((xl + xr) / 2, y, r); }); }
    text(q.par ? '병렬 연결' : '직렬 연결', W / 2, 100, '#FFD60A', 30, 'center'); text('합성 저항은 몇 Ω일까?', W / 2, 400, '#f5f5f7', 34, 'center');
    if (this.fb && performance.now() - this.fb.t < 1700) { text(this.fb.ok ? '정답!' : '아쉬워요', W / 2, 462, this.fb.ok ? '#30D158' : '#FF6A3D', 28, 'center'); text(this.fb.txt, W / 2, 500, '#d6d6db', 22, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
