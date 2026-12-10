/* ---------- 전기 8차시 코일 주위의 자기장 · 나침반 방향 맞히기 스피드 ----------
   코일에 흐르는 전류 방향과 나침반 위치가 주어지면, 나침반 바늘의 N극이 가리키는 방향을 맞힌다.
   40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 보기 네 개 중 하나를 누른다 · 정답은 누른 뒤에만 알려 줌
   자기장 방향은 코일 축 방향 쌍극자 모형으로 정한다 (위: 전류 방향과 반대, 오른쪽: 전류 방향과 같음). */
const E8 = { gate: true, id: 'compass', n: 8, title: '나침반 방향 맞히기 스피드', link: '8차시 코일 주위의 자기장',
  how: '코일에 흐르는 전류 방향(화살표)과 나침반 위치가 나와요. 나침반 바늘의 N극이 가리키는 방향을 보기에서 눌러요. 40초 동안 계속돼요. 전류 방향을 모르면 맞힐 수 없어요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 코일 주위 자기장의 모양은 막대자석 주위와 비슷해요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['왼쪽', '오른쪽', '위쪽', '아래쪽'].map((s, i) => '<button class="gb" data-r="s' + i + '" style="min-width:110px">' + s + '</button>').join(''); },
  bind() { ['왼쪽', '오른쪽', '위쪽', '아래쪽'].forEach((s, i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() {
    const dir = Math.random() < .5 ? 1 : -1;
    const pos = ['위쪽', '오른쪽', '아래쪽', '왼쪽'][Math.floor(Math.random() * 4)];
    /* 쌍극자 모형: 위·아래에서는 자기장 방향이 전류 방향과 반대, 오른쪽·왼쪽에서는 전류 방향과 같음 */
    const ans = (pos === '위쪽' || pos === '아래쪽') ? (dir > 0 ? '왼쪽' : '오른쪽') : (dir > 0 ? '오른쪽' : '왼쪽');
    const opts = ['왼쪽', '오른쪽', '위쪽', '아래쪽'];
    opts.sort(() => Math.random() - .5);
    this.q = { dir: dir, pos: pos, ans: ans, opts: opts };
  },
  choose(i) { if (this.done || !this.q) return; const q = this.q, ok = q.opts[i] === q.ans; ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, t: performance.now(), txt: '코일 ' + q.pos + '에서는 자기장 방향이 ' + (q.dir > 0 ? '전류 방향과 반대' : '전류 방향과 같음') + '이므로 N극은 ' + q.ans + '을(를) 가리켜요' }; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return; const q = this.q;
    /* 코일 */
    cx.fillStyle = '#8a6d3b'; cx.beginPath(); cx.roundRect(W / 2 - 110, H / 2 - 70, 220, 140, 18); cx.fill();
    cx.strokeStyle = '#e8d5a8'; cx.lineWidth = 3; cx.stroke();
    for (let li = 0; li < 5; li++) { const lx = W / 2 - 84 + li * 42; cx.beginPath(); cx.ellipse(lx, H / 2, 9, 70, 0, 0, 6.2832); cx.strokeStyle = '#5d4a1e'; cx.lineWidth = 5; cx.stroke(); }
    text('코일', W / 2, H / 2 + 100, '#E6EDF5', 24, 'center');
    /* 전류 방향 화살표 */
    const ay = H / 2 - 110;
    arrow(W / 2 - 160, ay, W / 2 + 160, ay, q.dir > 0 ? '#FF6A3D' : '#3FA9FF', 8);
    text(q.dir > 0 ? '전류 → 오른쪽' : '전류 → 왼쪽', W / 2, ay - 24, '#FFD60A', 28, 'center');
    /* 나침반 위치 */
    const P = { '위쪽': [W / 2, H / 2 - 190], '오른쪽': [W / 2 + 260, H / 2], '아래쪽': [W / 2, H / 2 + 190], '왼쪽': [W / 2 - 260, H / 2] };
    const p = P[q.pos];
    cx.beginPath(); cx.arc(p[0], p[1], 44, 0, 6.2832); cx.fillStyle = '#e9eef4'; cx.fill(); cx.strokeStyle = '#8fa3b8'; cx.lineWidth = 3; cx.stroke();
    text('?', p[0], p[1] + 10, '#5d6a78', 34, 'center');
    text('나침반은 코일 ' + q.pos + '에 있어요', W / 2, 96, '#f5f5f7', 34, 'center');
    text('바늘의 N극은 어느 쪽을 가리킬까?', W - 100, H / 2, '#FFD60A', 30, 'right');
    if (this.fb && performance.now() - this.fb.t < 1500) { text(this.fb.ok ? '정답!' : '아쉬워요', W / 2, 430, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center'); text(this.fb.txt, W / 2, 472, '#d6d6db', 22, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 540, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 540, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
