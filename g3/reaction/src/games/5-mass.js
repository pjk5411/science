/* ---------- 화학 반응 5차시 · 저울은 어떻게 될까? ----------
   실험 카드를 「같다」 / 「줄어든다」 칸으로 끌어 놓는다. 모든 실험은 저울 위에서 한다고 약속한다.
   맞으면 +1, 틀리면 −1 · 60초 · 까닭은 고른 뒤에만 보여 준다.
   늘어나는 경우(강철 솜 연소 등)는 6차시 내용이라 넣지 않는다. */
const MASS_Q = [
  // [실험, 0 같다 / 1 줄어든다, 까닭]
  ['뚜껑을 닫은 병 속에서 달걀 껍데기와 묽은 염산이 반응했다', 0, '생긴 기체가 병 밖으로 나가지 못해요'],
  ['뚜껑을 연 병 속에서 달걀 껍데기와 묽은 염산이 반응했다', 1, '생긴 기체가 병 밖으로 빠져나가요'],
  ['아이오딘화 칼륨과 질산 은 수용액을 섞어 노란 앙금이 생겼다', 0, '앙금이 생겨도 빠져나간 물질이 없어요'],
  ['염화 칼슘과 탄산 나트륨 수용액을 섞어 흰 앙금이 생겼다', 0, '앙금이 생겨도 빠져나간 물질이 없어요'],
  ['수산화 나트륨 용액과 묽은 염산을 섞어 붉은색이 무색이 되었다', 0, '색이 변해도 빠져나간 물질이 없어요'],
  ['열린 곳에서 종이를 태웠다', 1, '생긴 기체가 공기 중으로 날아가요'],
  ['뚜껑을 연 컵의 물에 발포 비타민을 넣었다', 1, '생긴 기체가 공기 중으로 빠져나가요'],
  ['뚜껑을 닫은 병의 물에 발포 비타민을 넣었다', 0, '생긴 기체가 병 안에 갇혀 있어요'],
  ['뚜껑을 연 비커에서 마그네슘과 묽은 염산이 반응했다', 1, '생긴 수소 기체가 빠져나가요'],
  ['뚜껑을 닫은 병 속 얼음이 모두 녹았다', 0, '상태만 변했고 빠져나간 물질이 없어요'],
  ['물이 든 비커에 설탕을 넣어 모두 녹였다', 0, '설탕은 녹아도 물속에 그대로 있어요'],
  ['탄산음료 병의 뚜껑을 열어 두었다', 1, '녹아 있던 기체가 빠져나가요'],
  ['뚜껑 없는 그릇에 담아 둔 물이 증발했다', 1, '수증기가 공기 중으로 날아가요'],
];
const MASSG = { gate: true, id: 'mass', n: 5, title: '저울은 어떻게 될까?', link: '5차시 화학 반응에서 보존되는 질량',
  how: '모든 실험은 전자저울 위에서 해요. 반응 뒤 저울 숫자가 어떻게 될지 생각해 실험 카드를 「같다」 또는 「줄어든다」 칸으로 끌어 놓아요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 기체가 생기는지, 그 기체가 병 밖으로 나갈 수 있는지 먼저 봤어요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = MASS_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  home() { return { x: W / 2, y: H * .33 }; },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.drag = null; const h = this.home(); this.cx0 = h.x; this.cy0 = h.y; msg(this.fb, this.good ? 'ok' : 'no'); },
  bin(p) { if (p.y < H * .58) return -1; return p.x < W / 2 ? 0 : 1; },
  down(e) { if (this.done) return; const p = pt(e); if (Math.abs(p.x - this.cx0) < W * .3 && Math.abs(p.y - this.cy0) < H * .17) this.drag = { dx: this.cx0 - p.x, dy: this.cy0 - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.cx0 = p.x + this.drag.dx; this.cy0 = p.y + this.drag.dy; },
  up() { if (!this.drag) return; this.drag = null; const b = this.bin({ x: this.cx0, y: this.cy0 + H * .06 });
    if (b < 0) { const h = this.home(); this.cx0 = h.x; this.cy0 = h.y; return; }
    const good = b === this.q[1], nm = ['같다', '줄어든다'][this.q[1]];
    good ? this.ok++ : this.no++; this.good = good;
    this.fb = (good ? '정답! ' : '아쉬워요. 답은 「' + nm + '」. ') + this.q[2] + '.';
    this.next(); },
  wrap(t, size, maxW) { cx.font = '600 ' + size + 'px system-ui'; const words = t.split(' '), lines = []; let cur = '';
    words.forEach((w) => { const s = cur ? cur + ' ' + w : w; if (cx.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; }); if (cur) lines.push(cur); return lines; },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const by = H * .6, bh = H * .25, bw = W / 2 - 32, hov = this.drag ? this.bin({ x: this.cx0, y: this.cy0 + H * .06 }) : -1;
    ['같다', '줄어든다'].forEach((n, i) => { const x = i * W / 2 + 16, on = hov === i;
      cx.fillStyle = on ? '#1d3a5c' : '#1c1c1f'; cx.beginPath(); cx.roundRect(x, by, bw, bh, 20); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
      text('저울 숫자가', x + bw / 2, by + bh * .38, '#a1a1a8', 24, 'center'); text(n, x + bw / 2, by + bh * .38 + 46, '#fff', 40, 'center');
      // 작은 저울 그림
      const sx = x + bw / 2, sy = by + bh - 26; cx.fillStyle = '#3a3a3c'; cx.fillRect(sx - 60, sy - 6, 120, 10); cx.fillRect(sx - 44, sy + 4, 88, 14);
    });
    const w = Math.min(W * .62, 620), size = 30, lines = this.wrap(this.q[0], size, w - 40), h = 40 + lines.length * (size + 10);
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.roundRect(this.cx0 - w / 2, this.cy0 - h / 2, w, h, 22); cx.fill();
    lines.forEach((l, i) => text(l, this.cx0, this.cy0 - h / 2 + 20 + size + i * (size + 10) - 4, '#1d1d1f', size, 'center'));
    if (!this.drag && this.cy0 < by) text('카드를 끌어 아래 칸에 놓아요', W / 2, this.cy0 + h / 2 + 34, '#a1a1a8', 22, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 22, W - 120, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 22, (W - 120) * this.left / 60, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
