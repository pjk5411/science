/* ---------- 화학 반응 3차시 · 남는 원자 없이! ----------
   화학식만 적힌 반응식이 하나씩 나온다. 분자 모형을 끌어(또는 눌러) 반응 전·후 접시에 담아
   원소마다 양쪽 원자 수가 같아지면 [완성!] → +1, 다르면 −1 · 60초
   분자 단위로만 담을 수 있어 첨자는 바꿀 수 없다. 담는 동안 원자 수는 보여 주지 않는다(직접 세기). */
const BAL_Q = [
  // [반응물, 생성물, 가장 간단한 계수]
  [['H2', 'O2'], ['H2O'], [2, 1, 2]],
  [['H2', 'Cl2'], ['HCl'], [1, 1, 2]],
  [['CO', 'O2'], ['CO2'], [2, 1, 2]],
  [['H2O2'], ['H2O', 'O2'], [2, 2, 1]],
  [['H2O'], ['H2', 'O2'], [2, 2, 1]],
  [['N2', 'O2'], ['NO'], [1, 1, 2]],
  [['O2'], ['O3'], [3, 2]],
  [['NO', 'O2'], ['NO2'], [2, 1, 2]],
];
const BAL_EL = { H: [15, '#ffffff', '#b9c7d6', '#1d2a38', '수소'], O: [21, '#ff8a80', '#d93025', '#ffffff', '산소'], C: [19, '#9aa0a8', '#4a4f57', '#ffffff', '탄소'], N: [19, '#9cc2ff', '#2f5fd0', '#ffffff', '질소'], Cl: [24, '#d4f5a8', '#4f9a2a', '#14300a', '염소'] };
const BAL_GEO = {
  H2: [['H', -11, 0], ['H', 11, 0]], O2: [['O', -16, 0], ['O', 16, 0]], N2: [['N', -14, 0], ['N', 14, 0]], Cl2: [['Cl', -18, 0], ['Cl', 18, 0]],
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]], H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  HCl: [['Cl', 10, 0], ['H', -20, 0]], CO: [['C', -14, 0], ['O', 15, 0]], CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  NO: [['N', -14, 0], ['O', 15, 0]], NO2: [['N', 0, -7], ['O', -26, 10], ['O', 26, 10]], O3: [['O', 0, -11], ['O', -28, 9], ['O', 28, 9]],
};
const BAL_toks = (f) => { const o = [], re = /([A-Z][a-z]?)(\d*)/g; let m; while ((m = re.exec(f))) o.push([m[1], m[2] ? +m[2] : 1, m[2]]); return o; };
const BAL_sub = (f) => f.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
const BAL_eqTxt = (L, R, k) => L.map((f, i) => (k[i] > 1 ? k[i] : '') + BAL_sub(f)).join(' + ') + ' → ' + R.map((f, i) => (k[L.length + i] > 1 ? k[L.length + i] : '') + BAL_sub(f)).join(' + ');
function BAL_atom(x, y, el, s) {
  const e = BAL_EL[el], r = e[0] * s, g = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e[1]); g.addColorStop(1, e[2]);
  cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.25)'; cx.lineWidth = 1; cx.stroke();
  cx.fillStyle = e[3]; cx.font = '800 ' + Math.round(r * (el.length > 1 ? .8 : 1.05)) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(el, x, y + 1); cx.textBaseline = 'alphabetic';
}
function BAL_mol(f, x, y, s) { BAL_GEO[f].forEach((p) => BAL_atom(x + p[1] * s, y + p[2] * s, p[0], s)); }
function BAL_fml(f, x, y, px, col, al) {
  const t = BAL_toks(f); let w = 0;
  t.forEach((q) => { cx.font = '800 ' + px + 'px system-ui'; w += cx.measureText(q[0]).width; if (q[2]) { cx.font = '800 ' + Math.round(px * .62) + 'px system-ui'; w += cx.measureText(q[2]).width + 1; } });
  x = al === 'left' ? x : x - w / 2; cx.fillStyle = col; cx.textAlign = 'left';
  t.forEach((q) => { cx.font = '800 ' + px + 'px system-ui'; cx.fillText(q[0], x, y); x += cx.measureText(q[0]).width; if (q[2]) { cx.font = '800 ' + Math.round(px * .62) + 'px system-ui'; cx.fillText(q[2], x + .5, y + px * .2); x += cx.measureText(q[2]).width + 1; } });
  return w;
}
const BALG = { gate: true, id: 'bal', n: 3, title: '남는 원자 없이!', link: '3차시 화학 반응식',
  how: '반응식이 화학식만으로 나와요. 아래 분자 모형을 끌거나 눌러 반응 전·후 접시에 담고, 담긴 분자를 누르면 하나씩 빠져요. 원소마다 양쪽 원자 수가 같아졌다고 생각하면 [완성!]을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 남는 원자 없이 맞으면 +1, 다르면 −1이에요. 분자째로만 담을 수 있어서 화학식(첨자)은 바꿀 수 없어요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 산소 원자처럼 양쪽에 다 있는 원자를 먼저 세어 볼래요.',
  ui() { return '<button class="gb" data-r="ok" style="min-width:180px">완성!</button><button class="gb gh" data-r="clr">비우기</button>'; },
  bind() { CTL.querySelector('[data-r=ok]').onclick = () => this.judge(); CTL.querySelector('[data-r=clr]').onclick = () => { if (this.done) return; this.k = this.k.map(() => 0); msg(''); this.draw(); }; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.t = 0; this.drag = null; this.pool = BAL_Q.slice().sort(() => Math.random() - .5); this.i = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.i % this.pool.length === 0 && this.i) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.i++ % this.pool.length]; this.k = this.q[0].concat(this.q[1]).map(() => 0); },
  // 접시와 꺼내는 곳의 자리 (1100×619 좌표)
  cols() { const q = this.q, out = [], P = [[40, 150, 490, 290], [570, 150, 490, 290]];
    [q[0], q[1]].forEach((side, s) => side.forEach((f, j) => { const p = P[s], cw = p[2] / side.length, x = p[0] + cw * (j + .5); out.push({ f: f, s: s, x: x, cw: cw, plate: [p[0] + cw * j, p[1], cw, p[3]], src: [x - Math.min(110, cw / 2 - 10), 452, Math.min(220, cw - 20), 140] }); }));
    return out; },
  hitR(p, r) { return p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; },
  loc(e) { const p = pt(e), k = W / 1100; return { x: p.x / k, y: p.y / (H / 619) }; },
  down(e) { if (this.done || !this.q) return; const p = this.loc(e), cs = this.cols();
    for (let i = 0; i < cs.length; i++) { if (this.hitR(p, cs[i].src)) { this.drag = { i: i, x: p.x, y: p.y, sx: p.x, sy: p.y }; this.draw(); return; } }
    for (let i = 0; i < cs.length; i++) { if (this.hitR(p, cs[i].plate) && this.k[i] > 0) { this.k[i]--; this.draw(); return; } } },
  move(e) { if (!this.drag) return; const p = this.loc(e); this.drag.x = p.x; this.drag.y = p.y; this.draw(); },
  up() { const d = this.drag; if (!d) return; this.drag = null; const cs = this.cols(), c = cs[d.i], tap = Math.hypot(d.x - d.sx, d.y - d.sy) < 14;
    if (tap || this.hitR(d, [c.s ? 570 : 40, 150, 490, 290])) { if (this.k[d.i] < 6) this.k[d.i]++; else msg('한 칸에 6개까지 담을 수 있어요', 'no'); }
    else if (this.hitR(d, [c.s ? 40 : 570, 150, 490, 290])) msg((c.s ? '생성물' : '반응물') + '은 ' + (c.s ? '오른쪽' : '왼쪽') + ' 접시에 담아요', 'no');
    this.draw(); },
  judge() { if (this.done || !this.q) return; const q = this.q, n = q[0].length, cnt = [{}, {}];
    if (this.k.some((v) => v < 1)) { msg('모든 물질을 한 개 이상 담아요', 'no'); return; }
    q[0].concat(q[1]).forEach((f, i) => BAL_toks(f).forEach((t) => { const o = cnt[i < n ? 0 : 1]; o[t[0]] = (o[t[0]] || 0) + t[1] * this.k[i]; }));
    const els = Object.keys(cnt[0]), bad = els.filter((e) => cnt[0][e] !== cnt[1][e]), best = BAL_eqTxt(q[0], q[1], q[2]);
    if (!bad.length) { this.ok++; const g = this.k.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; });
      msg('정답! ' + BAL_eqTxt(q[0], q[1], this.k) + (g > 1 ? ' · 가장 간단한 정수로는 ' + best : ''), 'ok'); }
    else { this.no++; const e = bad[0]; msg('아쉬워요. ' + BAL_EL[e][4] + ' 원자(' + e + ')가 반응 전 ' + cnt[0][e] + '개, 반응 후 ' + (cnt[1][e] || 0) + '개예요. 답: ' + best, 'no'); }
    this.next(); this.draw(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, f1 = Math.round(40 / k), f2 = Math.round(30 / k), f3 = Math.round(24 / k), q = this.q, cs = this.cols();
    cx.save(); cx.scale(k, H / 619);
    // 반응식 (화학식만)
    const parts = []; q[0].forEach((f, i) => { if (i) parts.push('+'); parts.push(f); }); parts.push('>'); q[1].forEach((f, i) => { if (i) parts.push('+'); parts.push(f); });
    let w = 0; const pw = parts.map((p) => { const v = p === '+' ? f1 * 1.4 : p === '>' ? f1 * 2.2 : BAL_fmlW(p, f1); w += v; return v; });
    let x = 550 - w / 2;
    parts.forEach((p, i) => { if (p === '+') text('+', x + pw[i] / 2, 112, '#fff', f1, 'center'); else if (p === '>') { const y = 112 - f1 * .32; cx.strokeStyle = cx.fillStyle = '#fff'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x + f1 * .4, y); cx.lineTo(x + pw[i] - f1 * .6, y); cx.stroke(); cx.beginPath(); cx.moveTo(x + pw[i] - f1 * .35, y); cx.lineTo(x + pw[i] - f1 * .75, y - 12); cx.lineTo(x + pw[i] - f1 * .75, y + 12); cx.fill(); } else BAL_fml(p, x, 112, f1, '#FFD60A', 'left'); x += pw[i]; });
    // 접시
    [[40, '반응 전'], [570, '반응 후']].forEach((p) => { cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(p[0], 150, 490, 290, 22); cx.fill(); cx.strokeStyle = '#3a3a3c'; cx.lineWidth = 2; cx.stroke(); text(p[1], p[0] + 18, 150 + f3 + 8, '#a1a1a8', f3, 'left'); });
    cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(552, 286); cx.lineTo(540, 276); cx.lineTo(540, 296); cx.fill();
    cs.forEach((c, i) => {
      const s = c.cw > 300 ? .9 : .78, sp = c.cw > 300 ? 74 : 58;
      for (let j = 0; j < this.k[i]; j++) { const col = j % 2, row = Math.floor(j / 2); BAL_mol(c.f, c.x + (col ? sp : -sp) * (this.k[i] === 1 && !col ? 0 : 1), 222 + row * 72 + Math.sin(this.t * 2 + j + i) * 2, s); }
      if (i > 0 && c.s === cs[i - 1].s) { cx.strokeStyle = '#3a3a3c'; cx.setLineDash([6, 6]); cx.beginPath(); cx.moveTo(c.plate[0], 190); cx.lineTo(c.plate[0], 430); cx.stroke(); cx.setLineDash([]); }
      // 꺼내는 곳
      const r = c.src; cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(r[0], r[1], r[2], r[3], 16); cx.fill(); cx.strokeStyle = '#48484a'; cx.lineWidth = 2; cx.stroke();
      BAL_mol(c.f, c.x, r[1] + 46, .9); BAL_fml(c.f, c.x, r[1] + 120, f2, '#fff');
    });
    if (this.drag) { cx.globalAlpha = .85; BAL_mol(cs[this.drag.i].f, this.drag.x, this.drag.y, .9); cx.globalAlpha = 1; }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 604, 980, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 604, 980 * this.left / 60, 10);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
function BAL_fmlW(f, px) { let w = 0; BAL_toks(f).forEach((q) => { cx.font = '800 ' + px + 'px system-ui'; w += cx.measureText(q[0]).width; if (q[2]) { cx.font = '800 ' + Math.round(px * .62) + 'px system-ui'; w += cx.measureText(q[2]).width + 1; } }); return w; }
