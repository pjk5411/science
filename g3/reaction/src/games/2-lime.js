/* ---------- 화학 반응 2차시 · 석회수 탐정 ----------
   기포가 생기는 장면 카드가 나오면 두 가지를 고른다.
   ① 그 기포를 석회수에 통과시키면 흐려질까?  ② 기포 속 기체는 새로 생긴 물질일까?
   둘 다 맞으면 +1, 하나라도 틀리면 −1 · 60초 · 해설은 고른 뒤에만 */
const LIME_Q = [
  // [장면, 석회수 흐림?, 새로운 물질?, 해설, 그림 종류]
  ['탄산수소 나트륨에 식초를 떨어뜨렸다', 1, 1, '반응해 이산화 탄소가 새로 생겨요. 석회수가 흐려져요.', 'flask'],
  ['발포 바이타민을 물에 넣었다', 1, 1, '알약 속 물질이 물속에서 반응해 이산화 탄소가 새로 생겨요.', 'cup'],
  ['달걀 껍데기에 식초를 부었다', 1, 1, '껍데기 성분이 식초와 반응해 이산화 탄소가 새로 생겨요.', 'cup'],
  ['사이다 병을 열자 기포가 올라온다', 1, 0, '녹아 있던 이산화 탄소가 빠져나온 것이라 새로 생긴 물질은 아니에요. 석회수는 흐려져요.', 'bottle'],
  ['마그네슘 리본에 묽은 염산을 떨어뜨렸다', 0, 1, '수소 기체가 새로 생겨요. 이산화 탄소가 아니라 석회수는 그대로예요.', 'tube'],
  ['감자 조각에 과산화 수소수를 떨어뜨렸다', 0, 1, '산소 기체가 새로 생겨요. 석회수는 그대로예요.', 'tube'],
  ['냄비 속 물이 끓으며 기포가 생긴다', 0, 0, '기포는 수증기예요. 물의 상태만 변해서 새로운 물질이 아니고, 석회수도 그대로예요.', 'pot'],
];
const LIMEG = { gate: true, id: 'lime', n: 2, title: '석회수 탐정', link: '2차시 새로운 물질의 생성',
  how: '기포가 생기는 장면이 나와요. 그 기포를 석회수에 통과시키면 흐려질지, 기포 속 기체가 새로 생긴 물질인지 두 가지를 모두 골라요. 60초 동안 계속돼요.',
  note: '기록 기준: 두 가지를 모두 맞히면 +1, 하나라도 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 사이다처럼 녹아 있던 기체가 나오는 경우를 더 잘 구분해 볼래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.t = 0; this.pool = LIME_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() {
    if (this.k % this.pool.length === 0 && this.k) this.pool.sort(() => Math.random() - .5);
    this.q = this.pool[this.k++ % this.pool.length]; this.a = [null, null];
    const row = (i, label, o) => '<div class="grow" style="flex-wrap:wrap"><div style="width:100%;font-weight:700">' + label + '</div>' +
      o.map((x, j) => '<button class="gb" data-r="a' + i + j + '" style="flex:1;background:#2c2c2e;border:2px solid #48484a">' + x + '</button>').join('') + '</div>';
    CTL.innerHTML = row(0, '① 석회수에 통과시키면?', ['뿌옇게 흐려진다', '변화 없다']) + row(1, '② 기포 속 기체는?', ['새로 생긴 물질', '원래 있던 물질']);
    [0, 1].forEach((i) => [0, 1].forEach((j) => { CTL.querySelector('[data-r=a' + i + j + ']').onclick = () => this.choose(i, j); }));
    msg(this.fb, this.good ? 'ok' : 'no');
  },
  choose(i, j) { if (this.done) return; this.a[i] = j;
    [0, 1].forEach((jj) => { const b = CTL.querySelector('[data-r=a' + i + jj + ']'); b.style.background = jj === j ? '#0A84FF' : '#2c2c2e'; b.style.borderColor = jj === j ? '#64aaff' : '#48484a'; });
    if (this.a[0] != null && this.a[1] != null) this.judge(); },
  judge() { const q = this.q, good = (this.a[0] === 0) === !!q[1] && (this.a[1] === 0) === !!q[2];
    good ? this.ok++ : this.no++; this.good = good;
    this.fb = (good ? '정답! ' : '아쉬워요. ') + '「' + q[0] + '」 석회수 ' + (q[1] ? '흐려짐' : '그대로') + ' · ' + (q[2] ? '새로운 물질' : '새로운 물질 아님') + ' · ' + q[3]; this.next(); },
  bub(x, y, w, h, n) { for (let i = 0; i < n; i++) { const s = Math.sin(i * 127.1) * 43758.5, r1 = s - Math.floor(s), p = (this.t * (.4 + r1 * .5) + r1 * 3) % 1;
    cx.strokeStyle = 'rgba(255,255,255,' + (.9 - p * .5) + ')'; cx.lineWidth = 2; cx.beginPath(); cx.arc(x + r1 * w + Math.sin(this.t * 3 + i) * 5 * p, y - p * h, 3 + r1 * 4, 0, 6.2832); cx.stroke(); } },
  pic(kind, x, y) {
    cx.save(); cx.lineWidth = 4; cx.strokeStyle = 'rgba(225,240,255,.9)';
    if (kind === 'flask') { cx.fillStyle = 'rgba(236,214,150,.45)'; cx.beginPath(); cx.moveTo(x - 20, y - 60); cx.lineTo(x - 70, y + 40); cx.lineTo(x + 70, y + 40); cx.lineTo(x + 20, y - 60); cx.closePath(); cx.fill();
      cx.beginPath(); cx.moveTo(x - 20, y - 110); cx.lineTo(x - 20, y - 60); cx.lineTo(x - 80, y + 50); cx.lineTo(x + 80, y + 50); cx.lineTo(x + 20, y - 60); cx.lineTo(x + 20, y - 110); cx.stroke(); this.bub(x - 50, y + 36, 100, 90, 14); }
    else if (kind === 'cup') { cx.fillStyle = 'rgba(170,215,255,.35)'; cx.fillRect(x - 62, y - 50, 124, 96); cx.beginPath(); cx.moveTo(x - 70, y - 90); cx.lineTo(x - 62, y + 50); cx.lineTo(x + 62, y + 50); cx.lineTo(x + 70, y - 90); cx.stroke();
      cx.fillStyle = '#f2efe6'; cx.beginPath(); cx.ellipse(x, y + 38, 34, 9, 0, 0, 6.2832); cx.fill(); this.bub(x - 32, y + 34, 64, 84, 16); }
    else if (kind === 'bottle') { cx.fillStyle = 'rgba(160,230,190,.35)'; cx.fillRect(x - 40, y - 40, 80, 90); cx.beginPath(); cx.moveTo(x - 14, y - 120); cx.lineTo(x - 14, y - 80); cx.lineTo(x - 42, y - 50); cx.lineTo(x - 42, y + 50); cx.lineTo(x + 42, y + 50); cx.lineTo(x + 42, y - 50); cx.lineTo(x + 14, y - 80); cx.lineTo(x + 14, y - 120); cx.stroke(); this.bub(x - 34, y + 44, 68, 160, 18); }
    else if (kind === 'tube') { cx.fillStyle = 'rgba(200,225,255,.35)'; cx.fillRect(x - 26, y - 30, 52, 70); cx.beginPath(); cx.moveTo(x - 30, y - 110); cx.lineTo(x - 30, y + 30); cx.arc(x, y + 30, 30, Math.PI, 0, true); cx.lineTo(x + 30, y - 110); cx.stroke();
      cx.fillStyle = '#c9ccd2'; cx.fillRect(x - 16, y + 26, 32, 12); this.bub(x - 20, y + 26, 40, 60, 10); }
    else { cx.fillStyle = 'rgba(170,215,255,.4)'; cx.fillRect(x - 90, y - 20, 180, 60); cx.strokeStyle = '#8b929c'; cx.beginPath(); cx.moveTo(x - 96, y - 50); cx.lineTo(x - 96, y + 46); cx.lineTo(x + 96, y + 46); cx.lineTo(x + 96, y - 50); cx.stroke();
      for (let i = 0; i < 6; i++) { cx.fillStyle = 'rgba(70,140,255,.9)'; cx.beginPath(); cx.moveTo(x - 60 + i * 24, y + 80); cx.quadraticCurveTo(x - 54 + i * 24, y + 56 - Math.sin(this.t * 9 + i) * 6, x - 48 + i * 24, y + 80); cx.fill(); } this.bub(x - 80, y + 40, 160, 60, 18); }
    cx.restore(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    // 그림은 1100×619 좌표로 그리고 무대 크기(글자 키운 차시는 960×540)에 맞춰 줄인다. 글자는 화면에서 40px·32px 이 되게.
    const k = W / 1100, BW = 1100, f1 = Math.round(40 / k), f2 = Math.round(32 / k);
    cx.save(); cx.scale(k, H / 619);
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(40, 60, BW - 80, 460, 24); cx.fill();
    this.pic(this.q[4], 250, 300);
    const t = this.q[0], sp = t.indexOf(' ', Math.floor(t.length / 2) - 2);
    if (t.length > 12 && sp > 0) { text(t.slice(0, sp), 710, 244, '#fff', f1, 'center'); text(t.slice(sp + 1), 710, 244 + f1 * 1.3, '#fff', f1, 'center'); }
    else text(t, 710, 274, '#fff', f1, 'center');
    text('기포를 석회수에 통과시킨다면?', 710, 410, '#FFD60A', f2, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, BW - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (BW - 120) * this.left / 60, 16);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
