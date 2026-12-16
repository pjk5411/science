/* ---------- 전기 3차시 전류와 전압 · 불이 켜질까? ----------
   전지·전구·스위치가 들어 있는 회로가 나온다. 전류가 흐를 수 있는 닫힌 회로인지 판단해 「켜져요 / 안 켜져요」.
   40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 전구의 불빛은 답을 누른 뒤에만 보여 줌 */
const CIR = { x0: 250, y0: 150, x1: 850, y1: 400 };
const E3 = { gate: true, id: 'circuit', n: 3, title: '불이 켜질까?', link: '3차시 전류와 전압',
  how: '전지, 전구, 스위치를 도선으로 이은 회로가 나와요. 전구에 불이 켜질지 안 켜질지 빠르게 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 전지·전구·도선은 모두 멀쩡하다고 생각해요.',
  ph: '예) 전지에서 나온 길이 끊기면 불이 안 켜져요. 다음에는 회로가 한 바퀴 이어졌는지부터 확인할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['켜져요', '안 켜져요'].map((n, i) => '<button class="gb" data-r="s' + i + '" style="min-width:170px">' + n + '</button>').join(''); },
  bind() { [0, 1].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { const r = Math.random(), prev = this.q && this.q.kind; let kind = r < .34 ? 'ok' : r < .58 ? 'sw' : r < .84 ? 'gap' : 'nob';
    if (kind === prev && Math.random() < .5) kind = 'ok';
    this.q = { kind: kind, gap: Math.floor(Math.random() * 6), flip: Math.random() < .5 }; this.lit = kind === 'ok'; this.t0 = performance.now(); this.rev = null; },
  choose(i) { if (this.done || !this.q) return; const ok = (i === 0) === this.lit; ok ? this.ok++ : this.no++;
    const why = { ok: '끊김 없는 닫힌 회로라 전류가 흘러요', sw: '스위치가 열려 있어 회로가 끊겼어요', gap: '도선이 끊겨 전류가 흐를 수 없어요', nob: '전지가 없어 전류를 흐르게 할 전압이 없어요' }[this.q.kind];
    this.fb = { ok: ok, t: performance.now(), txt: why, q: this.q }; this.next(); },
  circuit(q, ox, oy, k, reveal) {
    const w = (CIR.x1 - CIR.x0), h = (CIR.y1 - CIR.y0), X = (x) => ox + (x - CIR.x0) * k, Y = (y) => oy + (y - CIR.y0) * k;
    const segs = [[CIR.x0, CIR.y0, CIR.x0 + w * .5 - 30, CIR.y0], [CIR.x0 + w * .5 + 30, CIR.y0, CIR.x1, CIR.y0], [CIR.x1, CIR.y0, CIR.x1, CIR.y0 + h * .35], [CIR.x1, CIR.y0 + h * .65, CIR.x1, CIR.y1],
      [CIR.x1, CIR.y1, CIR.x0, CIR.y1], [CIR.x0, CIR.y1, CIR.x0, CIR.y0 + h * .65], [CIR.x0, CIR.y0 + h * .35, CIR.x0, CIR.y0]];
    const gapAt = q.kind === 'gap' ? [0, 1, 3, 4, 5, 6][q.gap] : -1;
    cx.lineCap = 'round'; cx.lineWidth = 6 * k; cx.strokeStyle = '#d0d4da';
    segs.forEach((s, i) => { if (i === gapAt) { const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2, dx = (s[2] - s[0]) / 2, dy = (s[3] - s[1]) / 2, f = .12;
      cx.beginPath(); cx.moveTo(X(s[0]), Y(s[1])); cx.lineTo(X(mx - dx * f), Y(my - dy * f)); cx.stroke(); cx.beginPath(); cx.moveTo(X(mx + dx * f), Y(my + dy * f)); cx.lineTo(X(s[2]), Y(s[3])); cx.stroke(); }
      else { cx.beginPath(); cx.moveTo(X(s[0]), Y(s[1])); cx.lineTo(X(s[2]), Y(s[3])); cx.stroke(); } });
    // 전구 (위쪽 가운데)
    const bx = X(CIR.x0 + w * .5), by = Y(CIR.y0), on = reveal && q.kind === 'ok';
    if (on) { const g = cx.createRadialGradient(bx, by, 4, bx, by, 80 * k); g.addColorStop(0, 'rgba(255,214,10,.75)'); g.addColorStop(1, 'rgba(255,214,10,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(bx, by, 80 * k, 0, 6.2832); cx.fill(); }
    cx.fillStyle = on ? '#FFE680' : '#3b4048'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4 * k; cx.beginPath(); cx.arc(bx, by, 30 * k, 0, 6.2832); cx.fill(); cx.stroke();
    cx.strokeStyle = on ? '#fff' : '#8a8f98'; cx.lineWidth = 3 * k; cx.beginPath(); cx.moveTo(bx - 14 * k, by + 12 * k); cx.lineTo(bx - 6 * k, by - 6 * k); cx.lineTo(bx + 6 * k, by + 6 * k); cx.lineTo(bx + 14 * k, by - 12 * k); cx.stroke();
    // 스위치 (오른쪽 가운데)
    const sx = X(CIR.x1), sy = Y(CIR.y0 + h * .5), open = q.kind === 'sw';
    cx.fillStyle = '#FFD60A'; [-1, 1].forEach((s) => { cx.beginPath(); cx.arc(sx, sy + s * 34 * k, 6 * k, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#FFD60A'; cx.lineWidth = 5 * k; cx.beginPath(); cx.moveTo(sx, sy + 34 * k); cx.lineTo(open ? sx + 30 * k : sx, open ? sy - 24 * k : sy - 34 * k); cx.stroke();
    // 전지 (왼쪽 가운데, 볼록한 쪽이 +) — 전지가 없으면 도선만
    const ax = X(CIR.x0), ay = Y(CIR.y0 + h * .5);
    if (q.kind === 'nob') { cx.strokeStyle = '#d0d4da'; cx.lineWidth = 6 * k; cx.beginPath(); cx.moveTo(ax, Y(CIR.y0 + h * .35)); cx.lineTo(ax, Y(CIR.y0 + h * .65)); cx.stroke(); }
    else { const up = q.flip ? 1 : -1; cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3 * k; cx.beginPath(); cx.roundRect(ax - 22 * k, ay - 40 * k, 44 * k, 80 * k, 6 * k); cx.fill(); cx.stroke();
      cx.fillStyle = '#d0d4da'; cx.fillRect(ax - 8 * k, up > 0 ? ay + 40 * k : ay - 48 * k, 16 * k, 8 * k); cx.fillStyle = '#FF6A3D'; cx.font = '700 ' + 18 * k + 'px system-ui'; cx.textAlign = 'center'; cx.fillText('+', ax, up > 0 ? ay + 30 * k : ay - 20 * k); cx.fillStyle = '#64D2FF'; cx.fillText('−', ax, up > 0 ? ay - 20 * k : ay + 30 * k); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    this.circuit(this.q, 200, 200, 1, false);
    if (this.fb && performance.now() - this.fb.t < 1400) { const f = this.fb; this.circuit(f.q, 790, 74, .4, true); text(f.ok ? '정답!' : '아쉬워요', 910, 198, f.ok ? '#30D158' : '#FF6A3D', 26, 'center'); text('방금 회로 → ' + f.txt, W / 2, 490, '#d6d6db', 24, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 530, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 530, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
