/* ---------- 전기 6차시 저항의 연결 · 직렬·병렬 스피드 ----------
   같은 전구 두세 개를 직렬 또는 병렬로 연결한 회로 그림이 나온다. 그림을 보고 전류·전압·밝기가 어떤지 고른다.
   합성 저항 계산과 혼합 연결은 다루지 않는다 (지도서 유의점).
   40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 연결 이름과 까닭은 답을 누른 뒤에만 보여 줌 */
const CN = { xl: 200, xr: 900, yb: 400, ys: 190 };
const E6 = { gate: true, id: 'conn', n: 6, title: '직렬·병렬 스피드', link: '6차시 저항의 직렬연결과 병렬연결',
  how: '같은 전구를 연결한 회로가 나와요. 그림에서 전류가 흐르는 길을 보고 알맞은 답을 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 전구는 모두 같고, 도선의 저항은 무시해요.',
  ph: '예) 직렬은 전류가 지나는 길이 하나예요. 다음에는 길이 갈라지는지부터 확인하고 답할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return [0, 1, 2].map((i) => '<button class="gb" data-r="s' + i + '" style="width:100%">·</button>').join(''); },
  bind() { [0, 1, 2].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); this.labels(); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(type) {
    const par = Math.random() < .5, n = Math.random() < .5 ? 2 : 3, V = this.pick([6, 12]), names = ['A', 'B', 'C'].slice(0, n), x = this.pick(names);
    const q = { type: type, par: par, n: n, V: V, pts: [], gone: null };
    const way = par ? '병렬연결' : '직렬연결';
    if (type === 'cur') {
      const L = { x: 330, y: CN.yb, main: true }, R = { x: 770, y: CN.yb, main: true };
      let two;
      if (!par) { const M = { x: n === 2 ? 550 : 462, y: CN.ys }; two = this.pick([[L, R], [L, M], [M, R]]); }
      else { const ys = this.ys(n), b = (i) => ({ x: 330, y: ys[i] }); two = this.pick([[L, R], [L, b(0)], [R, b(0)], [L, b(n - 1)], [b(0), b(n - 1)]]); }
      if (Math.random() < .5) two = [two[1], two[0]];
      q.pts = two; q.text = '가 지점과 나 지점에 흐르는 전류의 세기는?'; q.opts = ['가가 더 세다', '나가 더 세다', '같다'];
      const m0 = !!two[0].main, m1 = !!two[1].main;
      q.ans = !par || m0 === m1 ? 2 : m0 ? 0 : 1;
      q.why = !par ? '길이 하나라 전류는 어디서나 같아요' : m0 === m1 ? (m0 ? '갈라지기 전과 합쳐진 뒤의 전류는 같아요' : '같은 전구라 갈래마다 전류가 같아요') : '갈라지기 전 전류는 갈래 전류를 모두 더한 값이에요';
    } else if (type === 'volt') {
      q.text = '전구 ' + x + '에 걸리는 전압은?'; const o = [V, V / 2, V / 3]; q.opts = o.map((v) => v + ' V'); q.ans = par ? 0 : n === 2 ? 1 : 2;
      q.why = par ? '각 전구가 전원과 바로 이어져 전원 전압이 그대로 걸려요' : '같은 전구 ' + n + '개에 전압이 똑같이 나뉘어 걸려요';
    } else if (type === 'num') {
      q.opts = ['0.2 A', '0.4 A', '0.6 A'];
      if (par) { q.pts = [{ x: 330, y: CN.yb, main: true }]; q.text = '전구마다 0.2 A가 흐른다. 가 지점의 전류는?'; q.ans = n - 1; q.why = '갈래마다 흐르는 전류를 모두 더해요'; }
      else { q.pts = [{ x: 330, y: CN.yb }, { x: 770, y: CN.yb }]; q.text = '가 지점의 전류가 0.2 A이다. 나 지점의 전류는?'; q.ans = 0; q.why = '길이 하나라 전류는 어디서나 같아요'; }
    } else if (type === 'remove') {
      q.gone = x; q.text = '전구 ' + x + '를 빼면 남은 전구는?'; q.opts = ['모두 꺼진다', '밝기가 그대로이다', '더 밝아진다']; q.ans = par ? 1 : 0;
      q.why = par ? '다른 갈래는 그대로 이어져 있어요' : '하나뿐인 길이 끊겨요';
    } else if (type === 'add') {
      q.text = '지금과 같은 방법으로 전구를 하나 더 연결하면 A의 밝기는?'; q.opts = ['어두워진다', '그대로이다', '밝아진다']; q.ans = par ? 1 : 0;
      q.why = par ? 'A에 걸리는 전압이 그대로예요' : 'A에 걸리는 전압이 줄어요';
    } else {
      q.pts = [{ x: 330, y: CN.yb, main: true }]; q.text = '지금과 같은 방법으로 전구를 하나 더 연결하면 가의 전류는?'; q.opts = ['줄어든다', '그대로이다', '늘어난다']; q.ans = par ? 2 : 0;
      q.why = par ? '갈래가 늘어 전체 전류가 늘어요' : '한 줄에 전구가 늘면 전류가 흐르기 더 어려워져요';
    }
    q.why = way + ' · ' + q.why;
    return q;
  },
  labels() { if (!this.q) return; CTL.querySelectorAll('.gb').forEach((b, i) => { b.textContent = this.q.opts[i]; }); },
  next() { const types = ['cur', 'cur', 'volt', 'num', 'remove', 'add', 'total'], prev = this.q && this.q.type; let t; do { t = this.pick(types); } while (t === prev); this.q = this.make(t); this.labels(); },
  choose(i) { if (this.done || !this.q) return; const ok = i === this.q.ans; ok ? this.ok++ : this.no++; this.fb = { ok: ok, txt: this.q.why, a: this.q.opts[this.q.ans] }; this.next(); },
  ys(n) { return n === 2 ? [180, 290] : [150, 230, 310]; },
  wire(a) { cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); a.forEach((p, i) => (i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]))); cx.stroke(); },
  dot(x, y) { cx.fillStyle = '#d0d4da'; cx.beginPath(); cx.arc(x, y, 7, 0, 6.2832); cx.fill(); },
  bulb(x, y) { cx.fillStyle = '#3b4048'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y, 27, 0, 6.2832); cx.fill(); cx.stroke(); cx.strokeStyle = '#8a8f98'; cx.beginPath(); cx.moveTo(x - 12, y + 11); cx.lineTo(x - 4, y - 7); cx.lineTo(x + 4, y + 7); cx.lineTo(x + 12, y - 11); cx.stroke(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return; const q = this.q, names = ['A', 'B', 'C'];
    const { xl, xr, yb, ys } = CN;
    if (!q.par) {
      this.wire([[xl, yb], [xl, ys], [xr, ys], [xr, yb], [xl, yb]]);
      const xs = q.n === 2 ? [400, 700] : [375, 550, 725];
      xs.forEach((x, i) => { this.bulb(x, ys); text(names[i], x, ys - 40, '#f5f5f7', 26, 'center'); });
    } else {
      const y = this.ys(q.n), top = y[0];
      this.wire([[xl, top], [xl, yb], [xr, yb], [xr, top]]);
      y.forEach((v, i) => { this.wire([[xl, v], [xr, v]]); this.bulb(550, v); text(names[i], 602, v - 12, '#f5f5f7', 26, 'center'); });
      y.slice(1).forEach((v) => { this.dot(xl, v); this.dot(xr, v); });
    }
    // 전지: 볼록한 돌기가 있는 오른쪽이 (+)
    cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(510, yb - 22, 80, 44, 6); cx.fill(); cx.stroke();
    cx.fillStyle = '#d0d4da'; cx.fillRect(590, yb - 9, 9, 18);
    text('+', 572, yb + 8, '#FF6A3D', 24, 'center'); text('−', 528, yb + 8, '#64D2FF', 24, 'center'); text(q.V + ' V', 550, yb + 50, '#f5f5f7', 24, 'center');
    q.pts.forEach((p, i) => { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(p.x, p.y, 17, 0, 6.2832); cx.fill(); text(['가', '나'][i], p.x, p.y + 7, '#000', 20, 'center'); });
    text(q.text, W / 2, 90, '#f5f5f7', 28, 'center');
    if (this.fb) { text((this.fb.ok ? '정답!' : '아쉬워요') + '  방금 문제의 답: ' + this.fb.a, W / 2, 488, this.fb.ok ? '#30D158' : '#FF6A3D', 24, 'center'); text(this.fb.txt, W / 2, 524, '#d6d6db', 22, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
