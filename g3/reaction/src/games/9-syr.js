/* ---------- 화학 반응 9차시 · 주사기 딱 맞추기 ----------
   반응식 카드(물질마다 기체·고체·액체 표시)와 고정된 주사기 하나가 나온다.
   다른 반응물 주사기의 밀대를 끌어 남는 기체 없이 반응할 부피를 맞추고 [완성]을 누른다 (10 mL씩).
   함정 카드: 기체가 아닌 물질이 있는 반응 → [부피 규칙 없음]이 정답.
   맞으면 +1, 틀리면 −1 · 60초. 점수를 얻으려면 계수비 = 부피비(모두 기체일 때만)를 써야 한다.
   온도·압력은 일정, 물이 생기는 반응은 100 ℃보다 높게 해서 수증기로 본다. */
const SY_Q = [
  // [반응식 [계수, 화학식, 상태]…, 고정 물질 번호, 고정 부피, 묻는 물질 번호, 함정?]
  [[[2, 'H2', '기체'], [1, 'O2', '기체'], [2, 'H2O', '기체']], 0, 40, 1],
  [[[2, 'H2', '기체'], [1, 'O2', '기체'], [2, 'H2O', '기체']], 1, 30, 0],
  [[[2, 'H2', '기체'], [1, 'O2', '기체'], [2, 'H2O', '기체']], 0, 80, 1],
  [[[1, 'N2', '기체'], [3, 'H2', '기체'], [2, 'NH3', '기체']], 0, 20, 1],
  [[[1, 'N2', '기체'], [3, 'H2', '기체'], [2, 'NH3', '기체']], 1, 90, 0],
  [[[1, 'N2', '기체'], [3, 'H2', '기체'], [2, 'NH3', '기체']], 0, 10, 1],
  [[[1, 'H2', '기체'], [1, 'Cl2', '기체'], [2, 'HCl', '기체']], 1, 50, 0],
  [[[1, 'H2', '기체'], [1, 'Cl2', '기체'], [2, 'HCl', '기체']], 0, 20, 1],
  [[[2, 'CO', '기체'], [1, 'O2', '기체'], [2, 'CO2', '기체']], 0, 60, 1],
  [[[1, 'N2', '기체'], [1, 'O2', '기체'], [2, 'NO', '기체']], 0, 40, 1],
  [[[2, 'NO', '기체'], [1, 'O2', '기체'], [2, 'NO2', '기체']], 0, 40, 1],
  [[[1, 'CH4', '기체'], [2, 'O2', '기체'], [1, 'CO2', '기체'], [2, 'H2O', '기체']], 0, 30, 1],
  [[[2, 'Mg', '고체'], [1, 'O2', '기체'], [2, 'MgO', '고체']], 1, 30, 0, 1],
  [[[2, 'Cu', '고체'], [1, 'O2', '기체'], [2, 'CuO', '고체']], 1, 20, 0, 1],
  [[[1, 'C', '고체'], [1, 'O2', '기체'], [1, 'CO2', '기체']], 1, 40, 0, 1],
  [[[1, 'Fe', '고체'], [1, 'S', '고체'], [1, 'FeS', '고체']], 0, 10, 1, 1],
];
const SY_NM = { H2: '수소', O2: '산소', H2O: '수증기', N2: '질소', NH3: '암모니아', Cl2: '염소', HCl: '염화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', NO: '일산화 질소', NO2: '이산화 질소', CH4: '메테인', Mg: '마그네슘', MgO: '산화 마그네슘', Cu: '구리', CuO: '산화 구리(Ⅱ)', C: '탄소', Fe: '철', S: '황', FeS: '황화 철' };
const SY_NR = (q) => q[0].length - 1 - (q[0].length === 4 ? 1 : 0); // 반응물 수 (메테인 연소만 생성물 2개)
function SY_syr(x1, y, k, v, name, lock, hot, solid) {  // 가로 주사기, 끝(x1)이 오른쪽. 1 mL = 3k px, 밀대 손잡이는 몸통 뒤로 나와요
  const S = 3 * k, L = 100 * S, x0 = x1 - L, head = x1 - v * S, R = L + 16 * k;
  cx.fillStyle = 'rgba(160,200,230,.10)'; cx.strokeStyle = 'rgba(200,225,245,.8)'; cx.lineWidth = 2;
  cx.beginPath(); cx.roundRect(x0 - 6 * k, y - 26 * k, L + 6 * k, 52 * k, 8 * k); cx.fill(); cx.stroke();
  cx.fillStyle = 'rgba(200,225,245,.8)'; cx.fillRect(x1, y - 6 * k, 26 * k, 12 * k);
  for (let m = 0; m <= 100; m += 10) { const xx = x1 - m * S; cx.fillStyle = 'rgba(220,235,250,.8)'; cx.fillRect(xx - 1, y - 26 * k, 2, (m % 20 ? 8 : 14) * k); if (m % 20 === 0) text(String(m), xx, y - 32 * k, '#c8d4e0', Math.round(21 * k), 'center'); }
  if (v > 0) { cx.fillStyle = solid ? 'rgba(230,220,200,.35)' : 'rgba(127,209,255,.22)'; cx.fillRect(head + 4 * k, y - 22 * k, x1 - head - 6 * k, 44 * k); }
  cx.fillStyle = '#8e98a3'; cx.fillRect(head - 5 * k, y - 24 * k, 10 * k, 48 * k);
  cx.fillStyle = '#b5bec8'; cx.fillRect(head - R, y - 5 * k, R - 4 * k, 10 * k);
  cx.fillStyle = lock ? '#6b7480' : hot ? '#FFD60A' : '#d3d9e0'; cx.beginPath(); cx.roundRect(head - R - 16 * k, y - 32 * k, 16 * k, 64 * k, 5 * k); cx.fill();
  text(lock ? '고정' : '↔ 끌기', head - R - 8 * k, y + 58 * k, lock ? '#a1a1a8' : '#FFD60A', Math.round(25 * k), 'center');
  text(name, x0 - 6 * k, y - 62 * k, '#fff', Math.round(27 * k), 'left');
  text(v + ' mL', x1 + 12 * k, y + 62 * k, '#fff', Math.round(32 * k), 'center');
}
const SYRG = { gate: true, id: 'syr', n: 9, title: '주사기 딱 맞추기', link: '9차시 기체 반응 법칙',
  how: '반응식과 고정된 주사기 하나가 나와요. 남는 것 없이 반응하도록 아래 주사기의 밀대(↔)를 끌어 부피를 맞추고 [완성]을 눌러요. 반응식에 기체가 아닌 물질이 있으면 [부피 규칙 없음]을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞으면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 마그네슘이 고체인 걸 못 보고 계수비로 부피를 맞췄어요. 다음엔 상태부터 볼래요.',
  ui() { return '<button class="gb" data-r="syok" style="min-width:160px">완성</button><button class="gb gh" data-r="syno">부피 규칙 없음</button>'; },
  bind() { CTL.querySelector('[data-r=syok]').onclick = () => this.judge(false); CTL.querySelector('[data-r=syno]').onclick = () => this.judge(true); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hold = 0; this.pool = SY_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      if (this.pick) { this.ft = Math.min(1, this.ft + dt / .7); }
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞음 ' + this.ok + '번 · 틀림 ' + this.no + '번'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.v = 0; this.pick = 0; this.ft = 0; this.dr = null; this.res = ''; this.hold = 0; },
  ans() { const q = this.q, cg = q[0][q[1]][0], ca = q[0][q[3]][0]; return q[2] / cg * ca; },
  judge(none) { if (this.done || !this.q || this.pick) return; const q = this.q, trap = !!q[4];
    if (!none && !trap && this.v === 0) { msg('밀대를 끌어 부피를 먼저 맞춰요', ''); return; }
    let good, why;
    if (trap) { good = none; const s = q[0].filter((t) => t[2] !== '기체').map((t) => SY_NM[t[1]] + '(' + t[2] + ')').join(', ');
      why = (good ? '맞아요! ' : '') + '기체가 아닌 물질: ' + s + '. 부피의 정수비를 쓸 수 없어요.'; this.res = '부피 규칙 없음'; }
    else if (none) { good = false; why = '모두 기체라 부피 규칙을 쓸 수 있어요. 필요한 양은 ' + this.ans() + ' mL예요.'; this.res = SY_NM[q[0][q[3]][1]] + ' ' + this.ans() + ' mL가 필요'; }
    else { const cg = q[0][q[1]][0], ca = q[0][q[3]][0], gN = Math.min(q[2] / cg, this.v / ca), lg = q[2] - gN * cg, la = this.v - gN * ca;
      good = Math.abs(lg) < 1e-6 && Math.abs(la) < 1e-6;
      this.res = good ? '남는 기체 없음' : (lg > 1e-6 ? SY_NM[q[0][q[1]][1]] + ' ' + Math.round(lg) + ' mL 남음' : SY_NM[q[0][q[3]][1]] + ' ' + Math.round(la) + ' mL 남음');
      why = good ? '딱 맞아요! ' + SY_NM[q[0][q[1]][1]] + ' : ' + SY_NM[q[0][q[3]][1]] + ' = ' + cg + ' : ' + ca + ' (계수비 = 부피비)' : this.res + '. 필요한 양은 ' + this.ans() + ' mL예요.'; }
    good ? this.ok++ : this.no++; this.pick = good ? 1 : -1; this.ft = 0; this.hold = 1.9; msg(why, good ? 'ok' : 'no'); },
  geo() { const k = W / 1100; return { k, x1: W * .64, y1: H * .52, y2: H * .78, fx: W * .87, fy: H * .65 }; },
  down(e) { if (this.pick || !this.q) return; const p = pt(e), g = this.geo(), head = g.x1 - this.v * 4 * g.k;
    if (p.x > head - 360 * g.k && p.x < head + 14 * g.k && Math.abs(p.y - g.y2) < 44 * g.k) this.dr = { off: p.x - head }; },
  move(e) { if (!this.dr) return; const p = pt(e), g = this.geo(), head = Math.max(g.x1 - 300 * g.k, Math.min(g.x1, p.x - this.dr.off)); this.v = Math.round((g.x1 - head) / (3 * g.k) / 10) * 10; },
  up() { this.dr = null; },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const q = this.q, g = this.geo(), k = g.k;
    // 반응식 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .04, H * .08, W * .92, H * .27, 14); cx.fill();
    const px = Math.round(34 * k), nr = SY_NR(q), parts = [];
    q[0].forEach((t, i) => { if (i) parts.push(i === nr ? '→' : '+'); parts.push(t); });
    let w = 0; const pw = (p) => { if (typeof p === 'string') return px * (p === '→' ? 2 : 1.4); cx.font = '800 ' + px + 'px system-ui'; return (p[0] > 1 ? cx.measureText(String(p[0])).width + 2 : 0) + BAL_fmlW(p[1], px); };
    parts.forEach((p) => { w += pw(p); });
    let x = W / 2 - w / 2; const ey = H * .08 + 52 * k;
    parts.forEach((p) => { const ww = pw(p);
      if (p === '+') text('+', x + ww / 2, ey, '#fff', px, 'center');
      else if (p === '→') arrow(x + px * .3, ey - px * .32, x + ww - px * .3, ey - px * .32, '#fff', Math.max(3, px * .1));
      else { let xx = x; if (p[0] > 1) { cx.font = '800 ' + px + 'px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'left'; cx.fillText(String(p[0]), xx, ey); xx += cx.measureText(String(p[0])).width + 2; }
        BAL_fml(p[1], xx, ey, px, '#fff', 'left');
        const m = x + ww / 2, gas = p[2] === '기체'; cx.fillStyle = gas ? 'rgba(127,209,255,.18)' : 'rgba(255,179,138,.22)'; cx.strokeStyle = gas ? 'rgba(127,209,255,.7)' : 'rgba(255,179,138,.8)'; cx.lineWidth = 2;
        cx.beginPath(); cx.roundRect(m - 32 * k, ey + 12 * k, 64 * k, 26 * k, 6 * k); cx.fill(); cx.stroke(); text(p[2], m, ey + 31 * k, '#fff', Math.round(16 * k), 'center'); }
      x += ww; });
    const G = q[0][q[1]], A = q[0][q[3]];
    text(SY_NM[G[1]] + ' ' + q[2] + ' mL가 남김없이 반응하려면 ' + SY_NM[A[1]] + '는 몇 mL?', W / 2, H * .08 + 126 * k, '#FFD60A', Math.round(25 * k), 'center');
    text('온도·압력 일정' + (q[0].some((t) => t[1] === 'H2O') ? ' · 물은 100 ℃보다 높아 수증기' : ''), W / 2, H * .08 + 152 * k, '#a1a1a8', Math.round(20 * k), 'center');
    // 반응 용기와 관
    cx.strokeStyle = 'rgba(200,225,245,.55)'; cx.lineWidth = 6 * k; cx.beginPath(); cx.moveTo(g.x1 + 26 * k, g.y1); cx.lineTo(g.fx - 75 * k, g.y1); cx.lineTo(g.fx - 75 * k, g.fy); cx.moveTo(g.x1 + 26 * k, g.y2); cx.lineTo(g.fx - 75 * k, g.y2); cx.lineTo(g.fx - 75 * k, g.fy); cx.lineTo(g.fx - 54 * k, g.fy); cx.stroke();
    cx.fillStyle = 'rgba(160,200,230,.08)'; cx.strokeStyle = 'rgba(200,225,245,.8)'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(g.fx - 75 * k, g.fy - 70 * k, 150 * k, 140 * k, 14 * k); cx.fill(); cx.stroke();
    text('반응 용기', g.fx, g.fy + 98 * k, '#a1a1a8', Math.round(22 * k), 'center');
    if (this.pick) { const a = this.ft; cx.globalAlpha = a; cx.fillStyle = this.pick > 0 ? 'rgba(48,209,88,.25)' : 'rgba(255,69,58,.25)'; cx.beginPath(); cx.roundRect(g.fx - 71 * k, g.fy - 66 * k, 142 * k, 132 * k, 12 * k); cx.fill();
      text(this.pick > 0 ? '✓' : '✗', g.fx, g.fy - 4 * k, this.pick > 0 ? '#30d158' : '#FF453A', Math.round(48 * k), 'center');
      const rs = this.res, cut = rs.indexOf(' ', 4) > 0 && rs.length > 7 ? rs.lastIndexOf(' ') : -1;
      if (cut > 0) { text(rs.slice(0, cut), g.fx, g.fy + 30 * k, '#fff', Math.round(18 * k), 'center'); text(rs.slice(cut + 1), g.fx, g.fy + 54 * k, '#fff', Math.round(18 * k), 'center'); }
      else text(rs, g.fx, g.fy + 38 * k, '#fff', Math.round(18 * k), 'center');
      cx.globalAlpha = 1; }
    // 주사기 두 개
    const gv = this.pick ? Math.round(q[2] * (1 - this.ft)) : q[2], av = this.pick && this.pick > 0 && !q[4] ? Math.round(this.v * (1 - this.ft)) : this.v;
    SY_syr(g.x1, g.y1, k, gv, SY_NM[G[1]] + ' (' + G[2] + ')', true, false, G[2] !== '기체');
    SY_syr(g.x1, g.y2, k, av, SY_NM[A[1]] + ' (' + A[2] + ')', false, !!this.dr, A[2] !== '기체');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞음 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
