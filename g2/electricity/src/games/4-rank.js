/* ---------- 전기 4차시 전류·전압·저항 · 전류 순위 ----------
   전지(같은 종류) n개를 직렬로, 같은 전구 m개를 직렬로 연결한 회로 세 개. 전류의 세기는 전압÷저항 ∝ n÷m.
   5단계 · 전류가 센 회로부터 차례로 누른다 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위)
   전지 수·전구 수의 숫자는 처음부터 그림으로 보이지만, 전류의 상대 크기는 맞힌 뒤에만 보여 줌 */
const RANK_C = [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]];
const E4 = { gate: true, id: 'rank', n: 4, title: '전류 순위 맞히기', link: '4차시 전류·전압·저항 사이의 관계',
  how: '같은 전지와 같은 전구로 만든 회로 세 개가 있어요. 전류가 센 회로부터 1 → 2 → 3 차례로 눌러요. 전지가 많으면 전압이, 전구가 많으면 저항이 커져요.',
  note: '기록 기준: 5단계를 모두 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 전구의 저항은 모두 같고 일정하다고 생각해요.',
  ph: '예) 전지가 많으면 전압이 커지고 전구가 많으면 저항이 커져요. 다음에는 둘을 같이 비교해 볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return '<button class="gb gh" data-r="undo">다시 고르기</button><button class="gb" data-r="next" style="display:none">다음 단계 →</button>'; },
  bind() { CTL.querySelector('[data-r=undo]').onclick = () => { if (!this.lock) { this.pk = []; this.draw(); } }; CTL.querySelector('[data-r=next]').onclick = () => this.advance(); },
  init() { this.r = 0; this.t = 0; this.pen = 0; this.newRound(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (!this.lock) this.t += dt; this.draw(); }); },
  newRound() { let c; do { const pool = RANK_C.slice().sort(() => Math.random() - .5); c = []; pool.forEach((p) => { if (c.length < 3 && !c.some((q) => q[0] * p[1] === q[1] * p[0])) c.push(p); }); } while (c.length < 3);
    this.C = c; this.pk = []; this.reveal = false; this.lock = false; CTL.querySelector('[data-r=next]').style.display = 'none'; msg(''); },
  geo(i) { const w = (W - 80) / 3; return { x: 20 + i * (w + 20), y: 104, w: w, h: H - 214 }; },
  down(e) { if (this.lock || this.done) return; const q = pt(e);
    for (let i = 0; i < 3; i++) { const g = this.geo(i); if (q.x > g.x && q.x < g.x + g.w && q.y > g.y && q.y < g.y + g.h && this.pk.indexOf(i) < 0) { this.pk.push(i); break; } }
    if (this.pk.length === 3) this.check(); this.draw(); },
  cur(i) { return this.C[i][0] / this.C[i][1]; },
  check() { const ok = this.pk.every((i, k) => k === 0 || this.cur(this.pk[k - 1]) > this.cur(i));
    if (!ok) { this.pen += 5; msg('틀렸어요! 5초가 더해져요. 전압과 저항을 다시 생각해 보세요.', 'no'); this.lock = true; setTimeout(() => { this.pk = []; this.lock = false; }, 1100); return; }
    this.reveal = true; this.lock = true; msg((this.r + 1) + '단계 정답! 전류 = 전압 ÷ 저항 이에요. 「다음 단계」를 눌러요.', 'ok');
    const nb = CTL.querySelector('[data-r=next]'); nb.style.display = ''; nb.textContent = this.r + 1 >= 5 ? '결과 보기' : '다음 단계 →'; },
  advance() { this.r++; if (this.r >= 5) { this.done = true; this.draw(); finish(Math.round((this.t + this.pen) * 10) / 10, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); this.draw(); },
  battery(x, y, s) { cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(x - 13 * s, y - 24 * s, 26 * s, 48 * s, 5 * s); cx.fill(); cx.stroke(); cx.fillStyle = '#d0d4da'; cx.fillRect(x - 5 * s, y - 30 * s, 10 * s, 6 * s); },
  bulb(x, y, s) { cx.fillStyle = '#3b4048'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y, 20 * s, 0, 6.2832); cx.fill(); cx.stroke(); cx.strokeStyle = '#8a8f98'; cx.beginPath(); cx.moveTo(x - 9 * s, y + 8 * s); cx.lineTo(x - 3 * s, y - 5 * s); cx.lineTo(x + 3 * s, y + 5 * s); cx.lineTo(x + 9 * s, y - 8 * s); cx.stroke(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.C) return;
    this.C.forEach((c, i) => { const g = this.geo(i), k = this.pk.indexOf(i); cx.fillStyle = '#0d2236'; cx.fillRect(g.x, g.y, g.w, g.h); cx.strokeStyle = k >= 0 ? '#FFD60A' : '#3a4a5a'; cx.lineWidth = k >= 0 ? 5 : 3; cx.strokeRect(g.x, g.y, g.w, g.h);
      const cxm = g.x + g.w / 2, bw = g.w - 60, lx = cxm - bw / 2, rx = cxm + bw / 2, ty = g.y + 80, by2 = g.y + g.h - 50;
      cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(lx, ty); cx.lineTo(lx, by2); cx.lineTo(rx, by2); cx.lineTo(rx, ty); cx.lineTo(lx, ty); cx.stroke();
      cx.fillStyle = '#0d2236'; cx.fillRect(lx - 20, ty + 22, 40, c[0] * 56 + 8); for (let j = 0; j < c[0]; j++) this.battery(lx, ty + 50 + j * 56, 1);
      cx.fillStyle = '#0d2236'; cx.fillRect(rx - 24, ty + 22, 48, c[1] * 54 + 8); for (let j = 0; j < c[1]; j++) this.bulb(rx, ty + 50 + j * 54, 1);
      text(String.fromCharCode(65 + i), g.x + 14, g.y - 14, '#a1a1a8', 22); text('전지 ' + c[0] + '개 · 전구 ' + c[1] + '개', cxm, g.y + 40, '#f5f5f7', 22, 'center');
      if (k >= 0) { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(g.x + g.w - 30, g.y - 26, 20, 0, 6.2832); cx.fill(); text(String(k + 1), g.x + g.w - 30, g.y - 18, '#000', 22, 'center'); }
      if (this.reveal) text('전압 ' + c[0] + ' ÷ 저항 ' + c[1] + ' = 전류 ' + (Math.round(c[0] / c[1] * 100) / 100), cxm, g.y + g.h + 34, '#FFD60A', 21, 'center'); });
    if (!this.reveal) text('전류가 센 회로부터 1 → 2 → 3 차례로 눌러요', W / 2, H - 22, '#a1a1a8', 18, 'center');
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5단계</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };
