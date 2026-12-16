/* ---------- 화학 반응 6차시 · 원자 저울 ----------
   양팔 저울 왼쪽 접시 = 반응 전, 오른쪽 접시 = 반응 뒤 저울 위에 남은 것. 원자 모형으로만 보여 준다.
   [왼쪽이 무겁다] [같다] [오른쪽이 무겁다] 중 고르면 그때 저울이 기운다. 맞으면 +1, 틀리면 −1 · 60초
   점수를 얻으려면 접시 위 원자의 종류와 수를 세어야 한다 (빠져나간 원자, 공기에서 결합한 원자).
   원자의 질량 값과 생긴 물질의 화학식은 쓰지 않는다. 같은 원소는 늘 같은 크기·색·글자. */
const AS_EL = { H: [15, '#ffffff', '#b9c7d6', '#1d2a38'], O: [21, '#ff8a80', '#d93025', '#ffffff'], C: [19, '#9aa0a8', '#4a4f57', '#ffffff'],
  Fe: [21, '#d7b49a', '#7a5236', '#ffffff'], Mg: [22, '#eef1f4', '#9aa3ad', '#1d2a38'] };
const AS_GEO = {
  H2: [['H', -11, 0], ['H', 11, 0]], O2: [['O', -16, 0], ['O', 16, 0]],
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]], H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  CO: [['C', -14, 0], ['O', 15, 0]], CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  CH4: [['H', -23, -17], ['H', 23, -17], ['H', -23, 17], ['H', 23, 17], ['C', 0, 0]],
  C: [['C', 0, 0]], Fe: [['Fe', 0, 0]], Mg: [['Mg', 0, 0]],
  FeO: [['Fe', -16, 0], ['O', 20, 0]], MgO: [['Mg', -17, 0], ['O', 20, 0]],
  S: []   // 설탕 입자: 육각형으로 따로 그림
};
const AS_Q = [
  // [어디서 · 무엇이, 반응 전(왼쪽 접시), 반응 뒤 저울 위(오른쪽 접시), 0 왼쪽 / 1 같다 / 2 오른쪽, 까닭]
  ['닫힌 상자 속에서 메테인이 탔다', ['CH4', 'O2', 'O2'], ['CO2', 'H2O', 'H2O'], 1, '원자의 배열만 바뀌고 종류와 수가 같아요'],
  ['닫힌 병 속에서 수소가 탔다', ['H2', 'H2', 'O2'], ['H2O', 'H2O'], 1, '수소 원자 4개, 산소 원자 2개 그대로예요'],
  ['열린 그릇에서 과산화 수소가 분해되었다', ['H2O2', 'H2O2'], ['H2O', 'H2O'], 0, '생긴 산소 분자가 공기 중으로 빠져나갔어요'],
  ['공기 중에서 강철 솜을 태웠다', ['Fe', 'Fe'], ['FeO', 'FeO'], 2, '공기 중 산소 원자가 철 원자와 결합했어요'],
  ['마개로 막은 병째 강철 솜을 태웠다', ['Fe', 'Fe', 'O2'], ['FeO', 'FeO'], 1, '병 속 산소 원자가 결합해 종류와 수가 같아요'],
  ['물에 설탕을 넣어 모두 녹였다', ['S', 'H2O', 'H2O'], ['H2O', 'S', 'H2O'], 1, '설탕 입자가 흩어질 뿐 수가 그대로예요'],
  ['공기 중에서 숯을 태웠다', ['C', 'C'], [], 0, '탄소 원자가 이산화 탄소가 되어 날아갔어요'],
  ['뚜껑 없는 그릇의 물이 증발했다', ['H2O', 'H2O', 'H2O'], ['H2O'], 0, '물 분자가 수증기가 되어 날아갔어요'],
  ['공기 중에서 마그네슘 리본을 태웠다', ['Mg', 'Mg'], ['MgO', 'MgO'], 2, '공기 중 산소 원자가 마그네슘 원자와 결합했어요'],
  ['닫힌 병 속에서 일산화 탄소가 탔다', ['CO', 'CO', 'O2'], ['CO2', 'CO2'], 1, '탄소 원자 2개, 산소 원자 4개 그대로예요'],
  ['탄산음료 병 뚜껑을 열어 두었다', ['H2O', 'H2O', 'CO2'], ['H2O', 'H2O'], 0, '녹아 있던 이산화 탄소가 빠져나갔어요'],
  ['탄산음료 병 뚜껑을 닫아 두었다', ['H2O', 'H2O', 'CO2'], ['H2O', 'H2O', 'CO2'], 1, '이산화 탄소가 병 안에 그대로 있어요'],
];
const AS_NM = ['왼쪽이 무겁다', '같다', '오른쪽이 무겁다'];
function AS_atom(x, y, el, s) {
  const e = AS_EL[el], r = e[0] * s, g = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e[1]); g.addColorStop(1, e[2]);
  cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.3)'; cx.lineWidth = 1; cx.stroke();
  cx.fillStyle = e[3]; cx.font = '800 ' + Math.round(r * (el.length > 1 ? .78 : 1.05)) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(el, x, y + 1); cx.textBaseline = 'alphabetic';
}
function AS_sugar(x, y, s) {
  const r = 24 * s; cx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; cx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } cx.closePath();
  cx.fillStyle = '#ffe9a8'; cx.fill(); cx.strokeStyle = '#c9a23a'; cx.lineWidth = 2; cx.stroke();
  cx.fillStyle = '#5a4300'; cx.font = '800 ' + Math.round(14 * s) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('설탕', x, y + 1); cx.textBaseline = 'alphabetic';
}
function AS_mol(f, x, y, s) { if (f === 'S') { AS_sugar(x, y, s); return; } AS_GEO[f].forEach((p) => AS_atom(x + p[1] * s, y + p[2] * s, p[0], s)); }
function AS_wid(f) { if (f === 'S') return 52; let a = 0; AS_GEO[f].forEach((p) => { a = Math.max(a, Math.abs(p[1]) + AS_EL[p[0]][0]); }); return a * 2; }
const ASCALEG = { gate: true, id: 'ascale', n: 6, title: '원자 저울', link: '6차시 화학 반응에서 보존되는 질량 (2)',
  how: '양팔 저울 왼쪽 접시에는 반응 전, 오른쪽 접시에는 반응 뒤 저울 위에 남은 원자가 놓여요. 원자의 종류와 수를 세어 [왼쪽이 무겁다] [같다] [오른쪽이 무겁다] 중 골라요. 고른 뒤에 저울이 기울어요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 접시마다 원소별로 원자 수를 세어 보고, 빠져나간 원자가 있는지 먼저 봤어요.',
  ui() { return AS_NM.map((n, i) => '<button class="gb" data-r="as' + i + '" style="width:100%;background:#2c2c2e;border:2px solid #48484a">' + n + '</button>').join(''); },
  bind() { [0, 1, 2].forEach((i) => { CTL.querySelector('[data-r=as' + i + ']').onclick = () => this.judge(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.tilt = 0; this.aim = 0; this.hold = 0; this.pool = AS_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      this.tilt += (this.aim - this.tilt) * Math.min(1, dt * 6);
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.pick = -1; this.aim = 0; this.hold = 0; },
  judge(i) { if (this.done || !this.q || this.pick >= 0) return; this.pick = i; const a = this.q[3], good = i === a;
    good ? this.ok++ : this.no++; this.aim = [-.13, 0, .13][a]; this.hold = 1.6;
    msg((good ? '정답! ' : '아쉬워요. 답은 「' + AS_NM[a] + '」. ') + this.q[4] + '.', good ? 'ok' : 'no'); },
  down() {}, move() {}, up() {},
  pan(list, x, y, s) {   // 접시 위에 분자를 한두 줄로 놓는다 (가운데 맞춤)
    if (!list.length) { text('(남은 것 없음)', x, y - 14 * s, '#8e8e93', Math.round(20 * s), 'center'); return; }
    const rows = list.length > 3 ? [list.slice(0, Math.ceil(list.length / 2)), list.slice(Math.ceil(list.length / 2))] : [list];
    rows.forEach((r, ri) => { const gap = 10 * s, ws = r.map((f) => AS_wid(f) * s), tw = ws.reduce((a, b) => a + b, 0) + gap * (r.length - 1); let px = x - tw / 2;
      r.forEach((f, i) => { AS_mol(f, px + ws[i] / 2, y - 30 * s - (rows.length - 1 - ri) * 52 * s, s); px += ws[i] + gap; }); });
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, s = 1.15 * k, px = W / 2, py = H * .68, L = W * .3;
    // 상황 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .08, H * .125, W * .84, H * .1, 14); cx.fill();
    text(this.q[0], W / 2, H * .125 + H * .1 / 2 + 10 * k, '#fff', Math.round(28 * k), 'center');
    // 받침대 (윗접시 저울: 막대 끝 기둥 위에 접시)
    cx.fillStyle = '#5a5a5e'; cx.beginPath(); cx.moveTo(px - 26 * k, H * .9); cx.lineTo(px + 26 * k, H * .9); cx.lineTo(px + 8 * k, py); cx.lineTo(px - 8 * k, py); cx.closePath(); cx.fill();
    cx.fillRect(px - 140 * k, H * .9, 280 * k, 12 * k);
    const a = this.tilt, ca = Math.cos(a), sa = Math.sin(a);
    cx.save(); cx.translate(px, py); cx.rotate(a); cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(-L - 20 * k, -6 * k, 2 * L + 40 * k, 12 * k, 6 * k); cx.fill(); cx.restore();
    [[-1, this.q[1], '반응 전'], [1, this.q[2], '반응 뒤 저울 위']].forEach((p) => {
      const ex = px + p[0] * L * ca, ey = py + p[0] * L * sa, bw = W * .34, top = ey - 46 * k;
      cx.fillStyle = '#9aa3ad'; cx.fillRect(ex - 5 * k, top, 10 * k, ey - top);
      cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(ex - bw / 2, top - 10 * k, bw, 12 * k, 6 * k); cx.fill();
      this.pan(p[1], ex, top - 8 * k, s);
      text(p[2], ex, ey + 46 * k, '#d6d6db', Math.round(24 * k), 'center');
    });
    dot0(px, py, 7 * k);
    if (this.pick < 0) text('원자를 세어 보고 옆 단추로 골라요', W / 2, H * .26, '#a1a1a8', Math.round(20 * k), 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 14, W - 120, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 14, (W - 120) * this.left / 60, 8);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
    function dot0(x, y, r) { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); }
  } };
