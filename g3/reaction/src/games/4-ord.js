/* ---------- 화학 반응 4차시 · 분자 주문서 ----------
   계수까지 맞춘 반응식과 주문 한 줄(어느 한 물질의 분자 수, 고정)이 나온다.
   나머지 물질의 분자 수를 ▲▼로 맞춰 [주문 확인] → 계수의 비대로 맞으면 +1, 다르면 −1 · 60초
   남는 분자 없이 모두 반응하는 경우만 묻는다. 분자 모형은 고른 개수만큼 보여 줄 뿐, 정답은 미리 보여 주지 않는다. */
BAL_GEO.NH3 = [['N', 0, 2], ['H', -24, 14], ['H', 24, 14], ['H', 0, -24]];
const ORD_NM = { N2: '질소', H2: '수소', NH3: '암모니아', O2: '산소', H2O: '물', Cl2: '염소', HCl: '염화 수소', H2O2: '과산화 수소', CO: '일산화 탄소', CO2: '이산화 탄소' };
const ORD_Q = [
  // [반응물, 생성물, 계수]
  [['N2', 'H2'], ['NH3'], [1, 3, 2]],
  [['N2', 'H2'], ['NH3'], [1, 3, 2]],
  [['H2', 'O2'], ['H2O'], [2, 1, 2]],
  [['H2', 'Cl2'], ['HCl'], [1, 1, 2]],
  [['H2O2'], ['H2O', 'O2'], [2, 2, 1]],
  [['CO', 'O2'], ['CO2'], [2, 1, 2]],
  [['H2O'], ['H2', 'O2'], [2, 2, 1]],
];
const ORDG = { gate: true, id: 'ord', n: 4, title: '분자 주문서', link: '4차시 화학 반응식 (2)',
  how: '계수까지 맞춘 반응식과 주문 한 줄이 나와요. 주문에 적힌 물질의 분자 수는 고정이에요. 남는 분자 없이 모두 반응하도록 나머지 물질의 분자 수를 ▲▼로 맞추고 [주문 확인]을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 분자 수가 계수의 비대로 맞으면 +1, 다르면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 계수의 비를 먼저 쓰고, 주문한 분자 수가 계수의 몇 배인지 봤어요.',
  ui() { return '<button class="gb" data-r="ok" style="min-width:200px">주문 확인</button><button class="gb gh" data-r="clr">비우기</button>'; },
  bind() { CTL.querySelector('[data-r=ok]').onclick = () => this.judge(); CTL.querySelector('[data-r=clr]').onclick = () => { if (this.done || !this.q) return; this.v = this.v.map((x, i) => (i === this.g ? x : 0)); msg(''); this.draw(); }; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.t = 0; this.pool = ORD_Q.slice().sort(() => Math.random() - .5); this.i = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.i % this.pool.length === 0 && this.i) this.pool.sort(() => Math.random() - .5);
    let q, m, g; do { q = this.pool[this.i++ % this.pool.length]; const mx = Math.max(...q[2]) > 2 ? 2 : 3; m = Math.random() < .8 ? 2 + Math.floor(Math.random() * (mx - 1)) : 1; g = Math.floor(Math.random() * q[2].length); }
    while (this.q && this.q === q && this.g === g && this.m === m);
    this.q = q; this.m = m; this.g = g; this.f = q[0].concat(q[1]); this.v = this.f.map((f, i) => (i === g ? q[2][i] * m : 0)); },
  // 칸 자리 (1100×619 좌표)
  cols() { const n = this.f.length, cw = n === 3 ? 330 : 440; return this.f.map((f, i) => { const x = 550 + (i - (n - 1) / 2) * cw; return { f: f, x: x, box: [x - 140, 168, 280, 250], mi: [x - 136, 432, 76, 70], pl: [x + 60, 432, 76, 70] }; }); },
  hitR(p, r) { return p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; },
  loc(e) { const p = pt(e); return { x: p.x / (W / 1100), y: p.y / (H / 619) }; },
  down(e) { if (this.done || !this.q) return; const p = this.loc(e);
    this.cols().forEach((c, i) => { if (i === this.g) { if (this.hitR(p, c.mi) || this.hitR(p, c.pl)) msg('주문에 적힌 분자 수는 바꿀 수 없어요', 'no'); return; }
      if (this.hitR(p, c.pl)) { if (this.v[i] < 9) this.v[i]++; else msg('9개까지 고를 수 있어요', 'no'); }
      else if (this.hitR(p, c.mi) && this.v[i] > 0) this.v[i]--; });
    this.draw(); },
  move() {}, up() {},
  judge() { if (this.done || !this.q) return; const q = this.q, k = q[2], ans = k.map((x) => x * this.m);
    if (this.v.some((x) => x < 1)) { msg('모든 물질의 분자 수를 1개 이상 골라요', 'no'); return; }
    const line = this.f.map((f, i) => ORD_NM[f] + ' ' + ans[i]).join(' · ') + ' (계수의 비 ' + k.join(' : ') + ')';
    if (this.v.every((x, i) => x === ans[i])) { this.ok++; msg('정답! ' + line, 'ok'); }
    else { this.no++; msg('아쉬워요. 답: ' + line, 'no'); }
    this.next(); this.draw(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, f1 = Math.round(40 / k), f2 = Math.round(30 / k), f3 = Math.round(24 / k), q = this.q, cs = this.cols(), nl = q[0].length;
    cx.save(); cx.scale(k, H / 619);
    // 반응식 (계수까지)
    const parts = []; this.f.forEach((f, i) => { if (i === nl) parts.push('>'); else if (i) parts.push('+'); parts.push([f, q[2][i]]); });
    let w = 0; const pw = parts.map((p) => { const v = p === '+' ? f1 * 1.4 : p === '>' ? f1 * 2.2 : BAL_fmlW(p[0], f1) + (p[1] > 1 ? f1 * .62 : 0); w += v; return v; });
    let x = 550 - w / 2;
    parts.forEach((p, i) => { if (p === '+') text('+', x + pw[i] / 2, 74, '#fff', f1, 'center'); else if (p === '>') { const y = 74 - f1 * .32; cx.strokeStyle = cx.fillStyle = '#fff'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x + f1 * .4, y); cx.lineTo(x + pw[i] - f1 * .6, y); cx.stroke(); cx.beginPath(); cx.moveTo(x + pw[i] - f1 * .35, y); cx.lineTo(x + pw[i] - f1 * .75, y - 12); cx.lineTo(x + pw[i] - f1 * .75, y + 12); cx.fill(); }
      else { let xx = x; if (p[1] > 1) { text(String(p[1]), xx, 74, '#FFD60A', f1, 'left'); xx += f1 * .62; } BAL_fml(p[0], xx, 74, f1, '#fff', 'left'); } x += pw[i]; });
    // 주문 한 줄
    const gf = this.f[this.g], gn = ORD_NM[gf], gv = this.v[this.g];
    text(this.g < nl ? '주문: ' + gn + ' 분자 ' + gv + '개를 남김없이 반응시켜요' : '주문: ' + gn + ' 분자 ' + gv + '개가 필요해요', 550, 132, '#FFD60A', f2, 'center');
    cs.forEach((c, i) => { const r = c.box, lock = i === this.g;
      cx.fillStyle = lock ? '#2a2614' : '#1c1c1f'; cx.beginPath(); cx.roundRect(r[0], r[1], r[2], r[3], 20); cx.fill(); cx.strokeStyle = lock ? '#8a7420' : '#3a3a3c'; cx.lineWidth = lock ? 3 : 2; cx.stroke();
      text(i < nl ? '반응물' : '생성물', r[0] + 16, r[1] + f3 + 6, '#a1a1a8', f3, 'left'); if (lock) text('주문 고정', r[0] + r[2] - 16, r[1] + f3 + 6, '#FFD60A', f3, 'right');
      // 고른 개수만큼 분자 모형 (3개씩 3줄)
      const n = this.v[i]; for (let j = 0; j < n; j++) { const cc = j % 3, rw = Math.floor(j / 3); BAL_mol(c.f, c.x + (cc - 1) * 84, r[1] + 84 + rw * 64 + Math.sin(this.t * 2 + j + i) * 1.5, .8); }
      // 개수와 ▲▼
      text(ORD_NM[c.f], c.x, 462, '#fff', f3, 'center'); text(n + '개', c.x, 494, lock ? '#FFD60A' : '#fff', f2, 'center');
      [[c.mi, '▼'], [c.pl, '▲']].forEach((b) => { const rr = b[0]; cx.fillStyle = lock ? '#232326' : '#2c2c2e'; cx.beginPath(); cx.roundRect(rr[0], rr[1], rr[2], rr[3], 14); cx.fill(); cx.strokeStyle = lock ? '#333' : '#48484a'; cx.lineWidth = 2; cx.stroke(); text(b[1], rr[0] + rr[2] / 2, rr[1] + rr[3] / 2 + f3 * .38, lock ? '#555' : '#fff', f2, 'center'); });
    });
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 604, 980, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 604, 980 * this.left / 60, 10);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
