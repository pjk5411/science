
/* ---------- 열 4차시 열 이동 분류왕 ----------
   40초 동안 생활 속 상황을 전도·대류·복사로 분류 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) */
const SORT_Q = [
  ['뜨거운 국에 담근 금속 숟가락 손잡이가 뜨거워진다', 0], ['프라이팬 바닥만 가열해도 팬 전체가 뜨거워진다', 0], ['전기장판 위에 누우면 등이 따뜻하다', 0],
  ['겨울에 철봉을 잡으면 손이 금방 차가워진다', 0], ['감자에 쇠젓가락을 꽂으면 빨리 익는다', 0], ['찜질방 뜨거운 바닥에 앉으면 엉덩이가 따뜻하다', 0],
  ['냄비 아래만 가열해도 물 전체가 끓는다', 1], ['난방기를 켜면 방 전체 공기가 따뜻해진다', 1], ['에어컨 바람에 방 전체가 시원해진다', 1],
  ['라면 국물 위의 파가 냄비 속에서 빙글빙글 돈다', 1], ['따뜻한 공기가 위로 올라가 열기구가 뜬다', 1], ['지붕 환기구로 더운 공기가 빠져나간다', 1],
  ['난로 앞에 서면 닿지 않아도 따뜻하다', 2], ['햇볕이 드는 곳이 그늘보다 따뜻하다', 2], ['태양의 열이 우주를 건너 지구로 온다', 2],
  ['열화상 카메라로 사람의 체온을 잰다', 2], ['모닥불 앞을 친구가 가리면 덜 따뜻하다', 2], ['토스터 안의 빨간 열선이 빵을 굽는다', 2]];
const H4 = { gate: true, id: 'sort', n: 4, title: '열 이동 분류왕', link: '4차시 대류와 복사',
  how: '생활 속 상황이 하나씩 나와요. 열이 주로 어떤 방식으로 이동하는지 전도·대류·복사 중 하나를 빠르게 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요.',
  ph: '예) 공기나 물이 움직이며 열을 옮기면 대류로 골랐어요. 헷갈리면 물질이 직접 움직이는지부터 확인할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['전도', '대류', '복사'].map((n, i) => '<button class="gb" data-r="s' + i + '" style="min-width:120px">' + n + '</button>').join(''); },
  bind() { [0, 1, 2].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.pick(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.deck = []; this.next(); this.fb = null; let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const v = this.ok - this.no; finish(v, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (!this.deck.length) { this.deck = SORT_Q.slice().sort(() => Math.random() - .5); } this.q = this.deck.pop(); },
  pick(i) { if (this.done || !this.q) return; const ok = this.q[1] === i; ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, a: ['전도', '대류', '복사'][this.q[1]], t: performance.now() }; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(60, 140, W - 120, 220, 26); cx.fill();
    const words = this.q[0]; const mid = Math.ceil(words.length / 2), sp = words.lastIndexOf(' ', mid + 4);
    if (words.length > 18 && sp > 0) { text(words.slice(0, sp), W / 2, 238, '#f5f5f7', 36, 'center'); text(words.slice(sp + 1), W / 2, 292, '#f5f5f7', 36, 'center'); }
    else text(words, W / 2, 265, '#f5f5f7', 36, 'center');
    if (this.fb && performance.now() - this.fb.t < 900) text(this.fb.ok ? '정답!' : '아쉬워요 · 답은 ' + this.fb.a, W / 2, 430, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 500, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 500, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
