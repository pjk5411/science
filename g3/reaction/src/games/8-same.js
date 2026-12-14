/* ---------- 화학 반응 8차시 · 성분비 같을까? ----------
   두 시료를 입자 모형으로 보여 준다. 성분 원소의 질량비가 [같다] [다르다] 중 고르면 그때 질량 막대와 비가 나온다.
   맞으면 +1, 틀리면 −1 · 60초. 점수를 얻으려면 양(분자 수·알갱이 크기)이 아니라 물질의 종류(원자의 개수비)를 봐야 한다.
   혼합물(소금물·설탕물)은 섞은 양에 따라 비가 달라진다. 원자량 값은 쓰지 않고 비만 쓴다. 같은 원소는 늘 같은 크기·색·글자. */
const SG_EL = { H: [15, '#ffffff', '#b9c7d6', '#1d2a38'], O: [21, '#ff8a80', '#d93025', '#ffffff'], C: [19, '#9aa0a8', '#4a4f57', '#ffffff'],
  N: [19, '#9cc2ff', '#2f5fd0', '#ffffff'], Cu: [23, '#f6c39c', '#a4552a', '#ffffff'], Mg: [23, '#eef1f4', '#8e98a3', '#1d2a38'] };
const SG_GEO = {
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]], H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  CO: [['C', -14, 0], ['O', 15, 0]], CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  NH3: [['N', 0, 2], ['H', -24, 14], ['H', 24, 14], ['H', 0, -24]]
};
const SG_AM = { H: 1, C: 12, N: 14, O: 16, Cu: 64, Mg: 24 };
const SG_KO = { H: '수소', C: '탄소', N: '질소', O: '산소', Cu: '구리', Mg: '마그네슘' };
const SG_NM = { H2O: '물', H2O2: '과산화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', NH3: '암모니아', Cu: '산화 구리(Ⅱ)', Mg: '산화 마그네슘' };
// 시료: ['m', 화학식, 분자 수] · ['x', 금속, 한 변 칸 수] (규칙 배열 알갱이) · ['s', '소금'|'설탕', 녹인 입자 수, 물 분자 수]
const SG_Q = [
  [['m', 'H2O', 2], ['m', 'H2O', 6], 1, '같은 물이라 양이 달라도 수소 : 산소 = 1 : 8'],
  [['m', 'H2O', 3], ['m', 'H2O2', 3], 0, '수소 : 산소 개수비가 물은 2 : 1, 과산화 수소는 1 : 1로 달라요'],
  [['m', 'CO', 3], ['m', 'CO2', 3], 0, '탄소 : 산소 개수비가 일산화 탄소는 1 : 1, 이산화 탄소는 1 : 2로 달라요'],
  [['m', 'CO2', 1], ['m', 'CO2', 5], 1, '같은 이산화 탄소라 탄소 : 산소 = 3 : 8'],
  [['x', 'Cu', 2], ['x', 'Cu', 4], 1, '알갱이 크기와 상관없이 구리 : 산소 = 4 : 1'],
  [['s', '소금', 1, 6], ['s', '소금', 4, 6], 0, '소금물은 혼합물이라 섞은 양에 따라 달라요'],
  [['x', 'Mg', 4], ['x', 'Mg', 2], 1, '알갱이 크기와 상관없이 마그네슘 : 산소 = 3 : 2'],
  [['m', 'NH3', 2], ['m', 'NH3', 5], 1, '같은 암모니아라 질소 : 수소 = 14 : 3'],
  [['m', 'H2O2', 1], ['m', 'H2O2', 4], 1, '같은 과산화 수소라 수소 : 산소 = 1 : 16'],
  [['s', '설탕', 3, 6], ['s', '설탕', 1, 6], 0, '설탕물도 혼합물이라 섞은 양에 따라 달라요'],
  [['x', 'Cu', 4], ['x', 'Mg', 4], 0, '구리 : 산소 = 4 : 1, 마그네슘 : 산소 = 3 : 2로 달라요'],
  [['m', 'H2O', 4], ['m', 'NH3', 4], 0, '서로 다른 물질이라 성분 원소부터 달라요']
];
function SG_atom(x, y, el, s, lab) {
  const e = SG_EL[el], r = e[0] * s, g = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e[1]); g.addColorStop(1, e[2]);
  cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.3)'; cx.lineWidth = 1; cx.stroke();
  cx.fillStyle = e[3]; cx.font = '800 ' + Math.round(r * (el.length > 1 ? .78 : 1.05)) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(lab || el, x, y + 1); cx.textBaseline = 'alphabetic';
}
function SG_mol(f, x, y, s, a) { const ca = Math.cos(a || 0), sa = Math.sin(a || 0); SG_GEO[f].forEach((p) => SG_atom(x + (p[1] * ca - p[2] * sa) * s, y + (p[1] * sa + p[2] * ca) * s, p[0], s)); }
function SG_gcd(a, b) { return b ? SG_gcd(b, a % b) : a; }
/* 시료의 성분 질량 [[이름, 상대 질량, 색]] 과 비 글 */
function SG_mass(sp) {
  if (sp[0] === 's') { const so = sp[2], wa = sp[3] * 2; const g = SG_gcd(so, wa); return { b: [[sp[1], so, '#f4f6f8'], ['물', wa, '#78b4f0']], r: sp[1] + ' : 물 = ' + so / g + ' : ' + wa / g }; }
  let cnt = {};
  if (sp[0] === 'm') SG_GEO[sp[1]].forEach((p) => { cnt[p[0]] = (cnt[p[0]] || 0) + sp[2]; });
  else { const n = sp[2] * sp[2] / 2; cnt[sp[1]] = n; cnt.O = n; }
  const els = ['N', 'C', 'Cu', 'Mg', 'H', 'O'].filter((e) => cnt[e]);
  const m = els.map((e) => cnt[e] * SG_AM[e]), g = m.reduce((a, b) => SG_gcd(a, b));
  return { b: els.map((e, i) => [SG_KO[e], m[i], SG_EL[e][2]]), r: els.map((e) => SG_KO[e]).join(' : ') + ' = ' + m.map((v) => v / g).join(' : ') };
}
function SG_name(sp) { return sp[0] === 's' ? (sp[2] > 2 ? '진한 ' : '묽은 ') + sp[1] + '물' : sp[0] === 'x' ? (sp[2] > 2 ? '큰 ' : '작은 ') + SG_NM[sp[1]] + ' 알갱이' : SG_NM[sp[1]] + ' 분자 ' + sp[2] + '개'; }
const SAMEG = { gate: true, id: 'same', n: 8, title: '성분비 같을까?', link: '8차시 일정 성분비 법칙이 성립하는 까닭',
  how: '두 시료가 입자 모형으로 나와요. 두 시료에서 성분 원소의 질량비가 같은지 [같다] [다르다] 중 골라요. 고른 뒤에 질량 막대가 나와요. 양이 아니라 원자의 개수비를 보세요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 분자 수가 달라도 같은 물질이면 원자의 개수비가 같다는 걸 먼저 봤어요.',
  ui() { return ['같다', '다르다'].map((n, i) => '<button class="gb" data-r="sg' + i + '" style="width:100%;background:#2c2c2e;border:2px solid #48484a">' + n + '</button>').join(''); },
  bind() { [0, 1].forEach((i) => { CTL.querySelector('[data-r=sg' + i + ']').onclick = () => this.judge(i === 0 ? 1 : 0); }); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hold = 0; this.t = 0; this.pool = SG_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); const q = this.pool[this.k++ % this.pool.length]; this.q = Math.random() < .5 ? q : [q[1], q[0], q[2], q[3]]; this.pick = -1; this.hold = 0; },
  judge(v) { if (this.done || !this.q || this.pick >= 0) return; this.pick = v; const good = v === this.q[2];
    good ? this.ok++ : this.no++; this.hold = 2.2;
    msg((good ? '정답! ' : '아쉬워요. 답은 「' + (this.q[2] ? '같다' : '다르다') + '」. ') + this.q[3] + '.', good ? 'ok' : 'no'); },
  down() {}, move() {}, up() {},
  sample(sp, x, y, w, h, s) {   // 판 가운데 (x,y), 크기 w×h 안에 그린다
    const t = this.t;
    if (sp[0] === 'm') { const n = sp[2], cols = Math.min(3, n), rows = Math.ceil(n / cols);
      for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
        SG_mol(sp[1], x + (c - (inRow - 1) / 2) * w / 3.2, y + (r - (rows - 1) / 2) * h / 3, s, Math.sin(t * .8 + i) * .3); } }
    else if (sp[0] === 'x') { const k = sp[2], d = 46 * s;
      for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) SG_atom(x + (i - (k - 1) / 2) * d, y + (j - (k - 1) / 2) * d, (i + j) % 2 ? 'O' : sp[1], s * .95); }
    else { cx.fillStyle = 'rgba(120,180,240,.18)'; cx.beginPath(); cx.roundRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, 12); cx.fill();
      const N = sp[3] + sp[2];
      for (let i = 0; i < N; i++) { const a = i * 2.39996 + t * .25, rr = Math.sqrt((i + .5) / N) * Math.min(w, h) * .42, px = x + Math.cos(a) * rr * 1.25, py = y + Math.sin(a) * rr * .9;
        if (i % Math.ceil(N / sp[2]) === 0 && i / Math.ceil(N / sp[2]) < sp[2]) { const q = 15 * s; cx.fillStyle = sp[1] === '소금' ? '#f4f6f8' : '#ffe9a8'; cx.strokeStyle = sp[1] === '소금' ? '#9aa3ad' : '#c9a23a'; cx.lineWidth = 2;
          cx.beginPath(); if (sp[1] === '소금') cx.roundRect(px - q, py - q, 2 * q, 2 * q, 4); else for (let v = 0; v < 6; v++) { const b = v * Math.PI / 3 + Math.PI / 6; cx[v ? 'lineTo' : 'moveTo'](px + Math.cos(b) * q * 1.15, py + Math.sin(b) * q * 1.15); }
          cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = '#3a4048'; cx.font = '800 ' + Math.round(11 * s) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(sp[1], px, py + 1); cx.textBaseline = 'alphabetic'; }
        else SG_mol('H2O', px, py, s * .8, a); } }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, s = 1.05 * k, pw = W * .44, ph = H * .5, py = H * .2;
    text('두 시료에서 성분 원소의 질량비가 같을까?', W / 2, H * .15, '#fff', Math.round(26 * k), 'center');
    [[this.q[0], W * .04], [this.q[1], W * .52]].forEach((p) => {
      cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(p[1], py, pw, ph, 16); cx.fill();
      this.sample(p[0], p[1] + pw / 2, py + ph / 2 + 4 * k, pw, ph, s);
      text(SG_name(p[0]), p[1] + pw / 2, py + ph + 34 * k, '#d6d6db', Math.round(24 * k), 'center');
      if (this.pick >= 0) { const m = SG_mass(p[0]), tot = m.b.reduce((a, b) => a + b[1], 0); let bx = p[1] + 10 * k; const by = py + ph + 50 * k, bw = pw - 20 * k;
        m.b.forEach((b) => { const ww = bw * b[1] / tot; cx.fillStyle = b[2]; cx.beginPath(); cx.roundRect(bx, by, Math.max(2, ww - 3), 30 * k, 6); cx.fill();
          if (ww > 64 * k) text(b[0], bx + ww / 2, by + 22 * k, '#1d1d1f', Math.round(17 * k), 'center'); bx += ww; });
        text('질량비 ' + m.r, p[1] + pw / 2, by + 64 * k, '#ffd60a', Math.round(24 * k), 'center'); }
    });
    if (this.pick < 0) text('양이 아니라 원자의 개수비를 봐요', W / 2, py + ph + 80 * k, '#a1a1a8', Math.round(20 * k), 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 14, W - 120, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 14, (W - 120) * this.left / 60, 8);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
