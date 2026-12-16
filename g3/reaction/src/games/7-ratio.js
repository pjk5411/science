/* ---------- 화학 반응 7차시 · 산소 추 맞추기 ----------
   문제 카드: 구리·마그네슘의 질량(또는 산화물의 질량)과 질량비(구리 : 산소 = 4 : 1, 마그네슘 : 산소 = 3 : 2).
   왼쪽 접시 = 결합하는 산소(가려 둔 주머니), 오른쪽 접시 = 학생이 끌어 올린 추(1 g, 0.5 g).
   [완성]을 누른 뒤에만 저울이 기운다. 수평이면 +1, 기울면 −1 · 60초
   점수를 얻으려면 질량비로 산소의 질량을 구해야 한다 (산소 질량과 화합물 질량을 헷갈리면 기운다).
   원자 모형·원자량은 쓰지 않는다(8차시). */
const RT_Q = [
  // [문제, 질량비, 산소 g]
  ['구리 4 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 1],
  ['구리 8 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 2],
  ['구리 6 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 1.5],
  ['구리 10 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 2.5],
  ['구리 14 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 3.5],
  ['산화 구리(Ⅱ) 5 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 1],
  ['산화 구리(Ⅱ) 10 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 2],
  ['산화 구리(Ⅱ) 7.5 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 1.5],
  ['산화 구리(Ⅱ) 15 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 3],
  ['마그네슘 3 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 2],
  ['마그네슘 6 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 4],
  ['마그네슘 1.5 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 1],
  ['마그네슘 4.5 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 3],
  ['산화 마그네슘 5 g 속에 들어 있는 산소는?', '마그네슘 : 산소 = 3 : 2', 2],
  ['산화 마그네슘 10 g 속에 들어 있는 산소는?', '마그네슘 : 산소 = 3 : 2', 4],
  ['산화 마그네슘 2.5 g 속에 들어 있는 산소는?', '마그네슘 : 산소 = 3 : 2', 1],
];
function RT_wt(x, y, m, k, a) {   // 추 한 개 (m = 1 또는 0.5)
  const w = (m === 1 ? 54 : 40) * k, h = (m === 1 ? 40 : 30) * k;
  cx.globalAlpha = a == null ? 1 : a;
  cx.fillStyle = m === 1 ? '#c9a227' : '#9fb7c9'; cx.beginPath(); cx.roundRect(x - w / 2, y - h, w, h, 8 * k); cx.fill();
  cx.fillStyle = m === 1 ? '#8a6d10' : '#5d7487'; cx.fillRect(x - 8 * k, y - h - 8 * k, 16 * k, 9 * k);
  text(m === 1 ? '1 g' : '0.5 g', x, y - h / 2 + 7 * k, '#111', Math.round((m === 1 ? 19 : 15) * k), 'center');
  cx.globalAlpha = 1;
}
const RATIOG = { gate: true, id: 'ratio', n: 7, title: '산소 추 맞추기', link: '7차시 일정 성분비 법칙',
  how: '문제 카드의 질량비로 결합하는 산소의 질량을 구해요. 아래의 1 g, 0.5 g 추를 끌어 오른쪽 접시에 올리고 [완성]을 눌러요. 그때 저울이 기울어요. 접시 위 추를 누르면 내려와요. 60초 동안 계속돼요.',
  note: '기록 기준: 수평이면 +1, 기울면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 산화 구리(Ⅱ) 문제에서는 구리와 산소를 더한 5칸 중 산소가 1칸이라고 생각했어요.',
  ui() { return '<button class="gb" data-r="rtok" style="min-width:200px">완성</button><button class="gb gh" data-r="rtclr">비우기</button>'; },
  bind() { CTL.querySelector('[data-r=rtok]').onclick = () => this.judge(); CTL.querySelector('[data-r=rtclr]').onclick = () => { if (this.pick < 0) this.pan = []; }; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.tilt = 0; this.aim = 0; this.hold = 0; this.pool = RT_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      this.tilt += (this.aim - this.tilt) * Math.min(1, dt * 6);
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '수평 ' + this.ok + '번 · 기욺 ' + this.no + '번'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.pan = []; this.pick = -1; this.aim = 0; this.hold = 0; this.dr = null; },
  sum() { return Math.round(this.pan.reduce((a, b) => a + b, 0) * 10) / 10; },
  judge() { if (this.done || !this.q || this.pick >= 0) return; if (!this.pan.length) { msg('추를 끌어 오른쪽 접시에 먼저 올려요', ''); return; }
    const a = this.q[2], s = this.sum(), good = Math.abs(a - s) < 1e-6; this.pick = 1;
    good ? this.ok++ : this.no++; this.aim = good ? 0 : (s > a ? .12 : -.12); this.hold = 1.8;
    msg(good ? '수평! 산소 ' + a + ' g이에요.' : '기울었어요. 산소는 ' + a + ' g이에요. (' + this.q[1] + ')', good ? 'ok' : 'no'); },
  geo() { const k = W / 1100, px = W / 2, py = H * .66, L = W * .26; return { k, px, py, L, src: [[W * .1, H * .93, 1], [W * .2, H * .93, .5]] }; },
  panPos(i, g) { const a = this.tilt, ex = g.px + g.L * Math.cos(a), ey = g.py + g.L * Math.sin(a), top = ey - 46 * g.k - 10 * g.k;
    const col = i % 5, row = Math.floor(i / 5); return [ex - 2 * 50 * g.k + col * 50 * g.k, top - row * 46 * g.k]; },
  down(e) { if (this.pick >= 0 || !this.q) return; const p = pt(e), g = this.geo();
    for (const s of g.src) if (Math.abs(p.x - s[0]) < 36 * g.k && p.y > s[1] - 56 * g.k && p.y < s[1] + 6 * g.k) { this.dr = { m: s[2], x: p.x, y: p.y }; return; }
    for (let i = this.pan.length - 1; i >= 0; i--) { const q = this.panPos(i, g); if (Math.abs(p.x - q[0]) < 26 * g.k && p.y > q[1] - 46 * g.k && p.y < q[1] + 4 * g.k) { this.pan.splice(i, 1); return; } } },
  move(e) { if (!this.dr) return; const p = pt(e); this.dr.x = p.x; this.dr.y = p.y; },
  up() { if (!this.dr) return; const g = this.geo(), ex = g.px + g.L; if (this.dr.x > ex - 150 * g.k && this.dr.x < ex + 150 * g.k && this.dr.y < g.py + 20 * g.k && this.pan.length < 15) this.pan.push(this.dr.m); this.dr = null; },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const g = this.geo(), k = g.k, px = g.px, py = g.py, L = g.L;
    // 문제 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .05, H * .125, W * .9, H * .17, 14); cx.fill();
    text(this.q[0], W / 2, H * .125 + 40 * k, '#fff', Math.round(28 * k), 'center');
    text(this.q[1], W / 2, H * .125 + 78 * k, '#FFD60A', Math.round(26 * k), 'center');
    // 받침대 (윗접시 저울)
    cx.fillStyle = '#5a5a5e'; cx.beginPath(); cx.moveTo(px - 26 * k, H * .93); cx.lineTo(px + 26 * k, H * .93); cx.lineTo(px + 8 * k, py); cx.lineTo(px - 8 * k, py); cx.closePath(); cx.fill();
    cx.fillRect(px - 140 * k, H * .93, 280 * k, 12 * k);
    const a = this.tilt, ca = Math.cos(a), sa = Math.sin(a);
    cx.save(); cx.translate(px, py); cx.rotate(a); cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(-L - 20 * k, -6 * k, 2 * L + 40 * k, 12 * k, 6 * k); cx.fill(); cx.restore();
    [-1, 1].forEach((sd) => { const ex = px + sd * L * ca, ey = py + sd * L * sa, top = ey - 46 * k, bw = W * .26;
      cx.fillStyle = '#9aa3ad'; cx.fillRect(ex - 5 * k, top, 10 * k, ey - top);
      cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(ex - bw / 2, top - 10 * k, bw, 12 * k, 6 * k); cx.fill();
      text(sd < 0 ? '결합하는 산소' : '내가 올린 추', ex, ey + 40 * k, '#d6d6db', Math.round(22 * k), 'center');
      if (sd < 0) { // 가려 둔 산소 주머니
        cx.fillStyle = '#7fd1ff'; cx.beginPath(); cx.moveTo(ex - 60 * k, top - 10 * k); cx.quadraticCurveTo(ex - 72 * k, top - 90 * k, ex - 18 * k, top - 104 * k); cx.lineTo(ex + 18 * k, top - 104 * k); cx.quadraticCurveTo(ex + 72 * k, top - 90 * k, ex + 60 * k, top - 10 * k); cx.closePath(); cx.fill();
        cx.fillStyle = '#4d8fb8'; cx.fillRect(ex - 22 * k, top - 116 * k, 44 * k, 14 * k);
        text(this.pick >= 0 ? '산소 ' + this.q[2] + ' g' : '산소 ? g', ex, top - 46 * k, '#0c1824', Math.round(24 * k), 'center'); }
    });
    this.pan.forEach((m, i) => { const q = this.panPos(i, g); RT_wt(q[0], q[1], m, k); });
    text('합 ' + this.sum() + ' g', px + L * ca, py + L * sa + 70 * k, '#FFD60A', Math.round(22 * k), 'center');
    cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(px, py, 7 * k, 0, 6.2832); cx.fill();
    if (this.pick >= 0 && Math.abs(this.aim) < 1e-6) text('수평', px, py - 26 * k, '#30d158', Math.round(26 * k), 'center');
    // 추 상자
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .03, H * .8, W * .25, H * .17, 12); cx.fill();
    g.src.forEach((s) => RT_wt(s[0], s[1], s[2], k));
    text('끌어 올려요', W * .155, H * .8 + 24 * k, '#a1a1a8', Math.round(18 * k), 'center');
    if (this.dr) RT_wt(this.dr.x, this.dr.y + 20 * k, this.dr.m, k, .9);
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '수평 <b>' + this.ok + '</b> · 기욺 <b>' + this.no + '</b>');
  } };
