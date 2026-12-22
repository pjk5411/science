/* ---------- 지권의 변화 2차시 · 광물 감별소 (끌어서 실험하고 담기) ----------
   이름 모르는 광물 X 를 손가락(마우스)으로 끌어 조흔판(문지르기)·염산 접시·클립 더미에 가져가 확인한 뒤, 아래 후보 상자에 담는다.
   맞히면 4 − 실험 수(1번 3점 · 2번 2점 · 3번 1점), 틀리면 −1점. 겉색이 같은 후보가 있어 「결과가 서로 다른 특성」을 골라야 점수가 남.
   상자에 특성(겉색·조흔색·염산·클립)이 적혀 있어 이름·값 암기는 필요 없음. 60초. 맨 처음 한 판은 연습(기록 없음).
   과학 약속: 조흔색 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색, 금 노란색, 황철석 검은색. 거품은 방해석, 클립은 자철석만.
   X 는 겉색 무리가 같으면 같은 모양·색으로 그려 모양으로는 맞힐 수 없음. */
const MN_STAT = { useless: 0, miss: 0, hit: 0, open: 0 };
const MN_INFO = {
  quartz: { n: '석영', cn: '밝은색', g: 'w', st: '흰색', acid: false, mag: false },
  calcite: { n: '방해석', cn: '밝은색', g: 'w', st: '흰색', acid: true, mag: false },
  feld: { n: '장석', cn: '밝은색', g: 'w', st: '흰색', acid: false, mag: false },
  biotite: { n: '흑운모', cn: '검은색', g: 'k', st: '흰색', acid: false, mag: false },
  magnetite: { n: '자철석', cn: '검은색', g: 'k', st: '검은색', acid: false, mag: true },
  hematite: { n: '적철석', cn: '검은색', g: 'k', st: '적갈색', acid: false, mag: false },
  gold: { n: '금', cn: '노란색', g: 'y', st: '노란색', acid: false, mag: false },
  pyrite: { n: '황철석', cn: '노란색', g: 'y', st: '검은색', acid: false, mag: false } };
const MN_CASES = [['magnetite', 'hematite', 'biotite'], ['quartz', 'calcite'], ['gold', 'pyrite'], ['feld', 'calcite'],
  ['quartz', 'calcite', 'magnetite', 'hematite'], ['feld', 'calcite', 'biotite', 'magnetite'], ['gold', 'pyrite', 'hematite', 'biotite']];
const MN_TINT = { k: '#36343a', y: '#dcae38', w: '#dfe4e4' };
const MN_PW = { '흰색': '#ffffff', '검은색': '#a9a9b0', '적갈색': '#f07a5e', '노란색': '#ffd45a' };
const MN_P = { x: 24, y: 96, w: 400, h: 290 }, MN_HOME = { x: 610, y: 228 }, MN_DISH = { x: 884, y: 262 }, MN_CLIP = { x: 1140, y: 268 }, MN_BY = 486, MN_BH = 228;
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="mineral"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="mineral"] .ghud,.gm[data-game="mineral"] .ghud *{font-size:30px!important}.gm[data-game="mineral"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="mineral"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="mineral"] .gnote{font-size:24px}.gm[data-game="mineral"] .gside .small{font-size:23px}' +
    '.gm[data-game="mineral"] .gb{min-height:68px;font-size:26px}.gm[data-game="mineral"].playing .ghow{display:none}' +
    '#sc-game[data-game="mineral"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mineral"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const MNG = { gate: true, id: 'mineral', n: 1, title: '광물 감별소', link: '2차시 광물의 특성',
  how: '광물 X를 끌어 실험해요. 조흔판에는 대고 문지르고, 염산 접시와 클립 더미에는 올려놓아요. 알아냈으면 아래 후보 상자에 끌어 담아요. 실험을 적게 하고 맞힐수록 점수가 커요(1번 3점 · 2번 2점 · 3번 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 겉색이 같은 검은 광물은 염산을 해도 모두 거품이 없었어요. 다음에는 결과가 서로 다른 조흔판부터 할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1290, H / 724); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1290 * k) / 2) / k, y: (q.y - (H - 724 * k) / 2) / k }; },
  boxes() { const n = this.cs.cands.length, w = (1266 - (n - 1) * 12) / n; return this.cs.cands.map((c, i) => ({ x: 12 + i * (w + 12), y: MN_BY, w, h: MN_BH, c })); },
  mkLayer() { if (!this.layer) { this.layer = document.createElement('canvas'); this.layer.width = MN_P.w * 2; this.layer.height = MN_P.h * 2; } },
  cover() {
    /* 시작 전: 실험대를 미리 보여 줌 (어느 광물인지 단서는 없음) */
    this.mkLayer(); this.layer.getContext('2d').setTransform(1, 0, 0, 1, 0, 0); this.layer.getContext('2d').clearRect(0, 0, this.layer.width, this.layer.height);
    this.cs = { cands: MN_CASES[0], ans: 'magnetite' }; this.open = {}; this.res = null; this.act = null; this.drag = null; this.stuck = false; this.picked = -1; this.clock = 0; this.m = { x: MN_HOME.x, y: MN_HOME.y };
    this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.88)'; cx.beginPath(); cx.roundRect(305, 180, 680, 210, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    cx.textAlign = 'center'; cx.fillStyle = '#fff'; cx.font = '900 76px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('광물 감별소', 645, 282);
    cx.fillStyle = '#ffd60a'; cx.font = '800 34px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('시작하기를 누르면 시간이 흘러요', 645, 348);
    cx.restore();
  },
  init() {
    this.prac = !MNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; MN_STAT.useless = 0; MN_STAT.miss = 0; MN_STAT.hit = 0; MN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.bag = []; this.last = ''; this.clock = 0;
    this.mkLayer();
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 광물 X를 끌어 실험 도구에 가져가 봐요.' : '실험을 적게 할수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.clock += dt;
      this.tick(dt);
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.drag = null; this.draw(); finish(this.score, '감별한 광물 ' + this.hit + '개' + (this.hit ? ' · 평균 실험 ' + (this.opened / this.hit).toFixed(1) + '번' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (MNG._pracDone) return; MNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let cands;
    if (this.prac) cands = MN_CASES[0].slice();
    else { if (!this.bag.length) this.bag = MN_CASES.slice().sort(() => Math.random() - .5); cands = this.bag.pop().slice(); }
    cands.sort(() => Math.random() - .5);
    let ans, tries = 0; do { ans = cands[Math.floor(Math.random() * cands.length)]; tries++; } while (ans === this.last && tries < 8); this.last = ans;
    this.cs = { cands, ans };
    this.round++; this.open = {}; this.res = null; this.pause = 0; this.m = { x: MN_HOME.x, y: MN_HOME.y }; this.drag = null; this.act = null; this.len = 0; this.stuck = false; this.picked = -1;
    const lc = this.layer.getContext('2d'); lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, this.layer.width, this.layer.height); lc.setTransform(2, 0, 0, 2, 0, 0);
  },
  nOpen() { return Object.keys(this.open).length; },
  useful(k) { const g = MN_INFO[this.cs.ans].g, L = this.cs.cands.filter((c) => MN_INFO[c].g === g).map((c) => MN_INFO[c][k]); return L.some((x) => x !== L[0]); },
  record(k) {
    if (this.open[k]) return; this.open[k] = true; const s = MN_INFO[this.cs.ans];
    msg(k === 'st' ? '가루 색이 ' + s.st + '이에요.' : k === 'acid' ? (s.acid ? '거품이 생겨요!' : '거품이 생기지 않아요.') : (s.mag ? '클립이 달라붙어요!' : '클립이 붙지 않아요.'), '');
  },
  tick(dt) {
    if (this.act) { const a = this.act; a.t += dt;
      if (a.k === 'acid' && a.t > .45) this.record('acid');
      if (a.k === 'mag' && a.t > .3) { this.record('mag'); if (MN_INFO[this.cs.ans].mag) this.stuck = true; }
      if (a.t > (a.k === 'acid' ? 1.6 : 1)) this.act = null; }
    else if (!this.drag && !this.res) { this.m.x += (MN_HOME.x - this.m.x) * Math.min(1, dt * 9); this.m.y += (MN_HOME.y - this.m.y) * Math.min(1, dt * 9); }
  },
  onPlate(x, y) { return x > MN_P.x + 12 && x < MN_P.x + MN_P.w - 12 && y > MN_P.y + 12 && y < MN_P.y + MN_P.h - 12; },
  submit(i) {
    const b = this.boxes()[i];
    if (!this.nOpen()) { msg('먼저 실험을 한 가지 이상 해요.', 'no'); return; }
    const n = this.nOpen(), good = b.c === this.cs.ans, gain = good ? Math.max(1, 4 - n) : -1, anyUseless = Object.keys(this.open).some((k) => !this.useful(k));
    this.res = { good, gain }; this.picked = i; this.m = { x: b.x + 40, y: b.y + 34 };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += n; MN_STAT.hit++; MN_STAT.open += n; } else MN_STAT.miss++; if (anyUseless) MN_STAT.useless++; }
    const why = good ? '' : (Object.keys(this.open).every((k) => !this.useful(k)) ? '한 실험은 겉색이 같은 후보가 모두 같은 결과예요. 상자에서 값이 서로 다른 특성을 골라요.' : '실험 결과와 상자의 특성을 하나씩 비교해 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 1.8 : 3.6;
  },
  down(e) {
    if (this.done || this.res || this.act) return; const p = this.p(e);
    if (Math.hypot(p.x - this.m.x, p.y - this.m.y) > 120) return;
    this.drag = { dx: this.m.x - p.x, dy: this.m.y - p.y, px: null, py: null };
  },
  move(e) {
    const d = this.drag; if (!d || this.done || this.res) return; const p = this.p(e);
    this.m.x = Math.max(60, Math.min(1230, p.x + d.dx)); this.m.y = Math.max(96, Math.min(660, p.y + d.dy));
    const tx = this.m.x, ty = this.m.y + 46;
    if (this.onPlate(tx, ty)) {
      if (d.px != null) { const L = Math.hypot(tx - d.px, ty - d.py);
        if (L > 4) { if (window.CR2) CR2.powder(this.layer.getContext('2d'), d.px - MN_P.x, d.py - MN_P.y, tx - MN_P.x, ty - MN_P.y, this.cs.ans, Math.floor(this.len) % 97 + 3); this.len += L; d.px = tx; d.py = ty; if (this.len > 130) this.record('st'); } }
      else { d.px = tx; d.py = ty; }
    } else d.px = null;
  },
  up() {
    const d = this.drag; if (!d) return; this.drag = null; if (this.done || this.res) return;
    const x = this.m.x, y = this.m.y;
    if (y > MN_BY - 40) { const B = this.boxes(); for (let i = 0; i < B.length; i++) if (x >= B[i].x - 6 && x <= B[i].x + B[i].w + 6) { this.submit(i); return; } }
    if (Math.hypot(x - MN_DISH.x, y - MN_DISH.y) < 135) { this.m = { x: MN_DISH.x, y: MN_DISH.y - 6 }; this.act = { k: 'acid', t: 0 }; return; }
    if (x > 1010 && y < 430) { this.m = { x: MN_CLIP.x, y: MN_CLIP.y - 20 }; this.act = { k: 'mag', t: 0 }; return; }
    if (this.onPlate(x, y + 46) && !this.open.st) msg('조흔판에 댄 채로 끌어 문질러요.', '');
  },
  draw(still) {
    const k = this.k(), R = window.CR2, c = this.cs; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    const box = (x, y, w, h, r, f) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); if (f) { cx.fillStyle = f; cx.fill(); } };
    const lbl = (t, x, y, col, px) => { cx.fillStyle = col; cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; cx.textAlign = 'center'; cx.fillText(t, x, y); };
    const chip = (t, x, y, col, px) => { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const w = cx.measureText(t).width + 30; box(x - w / 2, y - px * .98, w, px * 1.42, px * .7, 'rgba(8,12,18,.84)'); lbl(t, x, y, col, px); };
    const rnd = (i, a) => Math.abs(Math.sin(i * a) * 43758.5) % 1;
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '광물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    let g;
    if (R) cx.drawImage(R.texture('wood', 645, 236, 7), 0, 0, 1290, 472); else box(0, 0, 1290, 472, 0, '#5a3f28');
    g = cx.createRadialGradient(610, 230, 80, 645, 230, 720); g.addColorStop(0, 'rgba(255,235,200,.12)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); cx.fillStyle = g; cx.fillRect(0, 0, 1290, 472);
    g = cx.createLinearGradient(0, 472, 0, 724); g.addColorStop(0, '#152131'); g.addColorStop(1, '#0a111b'); cx.fillStyle = g; cx.fillRect(0, 472, 1290, 252); cx.fillStyle = 'rgba(255,230,190,.35)'; cx.fillRect(0, 470, 1290, 3);
    const s = MN_INFO[c.ans], a = this.act;
    /* 조흔판 */
    if (R) R.plate(cx, MN_P.x, MN_P.y, MN_P.w, MN_P.h); else box(MN_P.x, MN_P.y, MN_P.w, MN_P.h, 22, '#ddd8ca');
    cx.drawImage(this.layer, MN_P.x, MN_P.y, MN_P.w, MN_P.h); chip('조흔판 · 문지르기', 224, 426, '#fff', 28);
    /* 염산 접시 */
    const DX = MN_DISH.x, DY = MN_DISH.y;
    cx.fillStyle = 'rgba(0,0,0,.4)'; cx.beginPath(); cx.ellipse(DX + 10, DY + 74, 122, 40, 0, 0, 6.2832); cx.fill();
    g = cx.createRadialGradient(DX - 30, DY + 30, 10, DX, DY + 50, 130); g.addColorStop(0, 'rgba(235,248,255,.55)'); g.addColorStop(1, 'rgba(150,190,220,.25)'); cx.fillStyle = g; cx.beginPath(); cx.ellipse(DX, DY + 56, 118, 48, 0, 0, 6.2832); cx.fill();
    cx.strokeStyle = 'rgba(235,248,255,.95)'; cx.lineWidth = 4; cx.stroke(); cx.lineWidth = 2; cx.beginPath(); cx.ellipse(DX, DY + 50, 100, 36, 0, 0, 6.2832); cx.stroke();
    chip('묽은 염산', DX, 426, '#ffcfc6', 28);
    /* 클립 더미 */
    if (R) for (let i = 1; i < 46; i++) R.clip(cx, MN_CLIP.x - 100 + rnd(i, 12.9898) * 200, MN_CLIP.y + 26 + rnd(i, 78.233) * 90, rnd(i, 39.425) * 6.28, 1.5);
    chip('클립 더미', MN_CLIP.x, 426, '#cfe4ff', 28);
    /* 후보 상자 */
    this.boxes().forEach((b, i) => {
      const o = MN_INFO[b.c], right = this.res && b.c === c.ans, wrong = this.res && this.picked === i && !right;
      const hov = this.drag && this.m.y > MN_BY - 40 && this.m.x >= b.x - 6 && this.m.x <= b.x + b.w + 6;
      g = cx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, right ? '#2b6a40' : wrong ? '#6a2b2b' : '#8a5f38'); g.addColorStop(1, right ? '#183a25' : wrong ? '#3c1a1a' : '#4a3019'); box(b.x, b.y, b.w, b.h, 16, g);
      cx.strokeStyle = hov ? '#ffd60a' : right ? '#7cf29a' : wrong ? '#ff8a80' : 'rgba(255,230,190,.45)'; cx.lineWidth = hov || right || wrong ? 6 : 2.5; cx.stroke();
      box(b.x + 10, b.y + 62, b.w - 20, b.h - 72, 12, 'rgba(5,9,15,.76)');
      const mx = b.x + b.w / 2, fs = b.w < 340 ? 28 : 31;
      lbl(o.n + ' 상자', mx, b.y + 46, '#fff', 36);
      lbl('겉색 ' + o.cn, mx, b.y + 98, '#dbe3ec', fs);
      lbl('조흔색 ' + o.st, mx, b.y + 137, MN_PW[o.st], fs);
      lbl('염산 거품 ' + (o.acid ? '○' : '×'), mx, b.y + 176, '#ffcfc6', fs);
      lbl('클립 ' + (o.mag ? '○' : '×'), mx, b.y + 215, '#cfe4ff', fs);
    });
    /* 광물 X */
    if (!this.res) { chip('광물 X', MN_HOME.x, 98, '#ffd60a', 36); chip('겉색 · ' + s.cn, MN_HOME.x, 372, '#fff', 30); }
    const size = this.res ? 30 : this.drag && this.m.y > MN_BY - 60 ? 56 : 84;
    if (!this.drag && !this.res && !a) { cx.strokeStyle = 'rgba(255,214,10,' + (.45 + .35 * Math.sin(this.clock * 4)) + ')'; cx.lineWidth = 4; cx.setLineDash([12, 10]); cx.beginPath(); cx.ellipse(MN_HOME.x, MN_HOME.y + 80, 108, 28, 0, 0, 6.2832); cx.stroke(); cx.setLineDash([]); }
    /* 스포이트 */
    const dy = a && a.k === 'acid' ? 140 : 116;
    g = cx.createLinearGradient(DX - 20, 0, DX + 20, 0); g.addColorStop(0, '#7d1f16'); g.addColorStop(.4, '#e65a47'); g.addColorStop(1, '#8e241a'); box(DX - 18, dy - 66, 36, 40, 16, g); box(DX - 22, dy - 28, 44, 13, 4, '#2b333d');
    cx.fillStyle = 'rgba(215,235,255,.28)'; cx.strokeStyle = 'rgba(235,245,255,.95)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(DX - 11, dy - 15); cx.lineTo(DX - 11, dy + 24); cx.lineTo(DX - 3, dy + 46); cx.lineTo(DX + 3, dy + 46); cx.lineTo(DX + 11, dy + 24); cx.lineTo(DX + 11, dy - 15); cx.closePath(); cx.fill(); cx.stroke();
    if (R) R.lump(cx, this.m.x, this.m.y, size, MN_TINT[s.g], 9);
    if (this.stuck && R && !this.res) for (let i = 0; i < 9; i++) { const an = .15 + i * .34; R.clip(cx, this.m.x + Math.cos(an) * size * .86, this.m.y + Math.sin(an) * size * .7, an, 1.4); }
    if (a && a.k === 'acid') {
      if (a.t < .3) { cx.fillStyle = 'rgba(200,235,255,.95)'; cx.beginPath(); cx.arc(DX, dy + 52 + a.t * 90, 9, 0, 6.2832); cx.fill(); }
      else if (s.acid) for (let i = 1; i < 32; i++) { const h1 = rnd(i, 12.9898), u = (a.t * 1.3 + h1) % 1, bx = DX + (rnd(i, 7.31) - .5) * 130, by = DY - 30 - u * 84, r = 3 + 8 * h1; cx.fillStyle = 'rgba(225,243,255,' + (.5 * (1 - u)) + ')'; cx.strokeStyle = 'rgba(255,255,255,' + (1 - u) + ')'; cx.lineWidth = 2.4; cx.beginPath(); cx.arc(bx, by, r, 0, 6.2832); cx.fill(); cx.stroke(); }
      if (a.t > .45) chip(s.acid ? '거품 ○' : '거품 ×', DX, 98, s.acid ? '#7cf29a' : '#fff', 32);
    }
    if (a && a.k === 'mag' && a.t > .3) chip(s.mag ? '클립 ○' : '클립 ×', MN_CLIP.x, 118, s.mag ? '#7cf29a' : '#fff', 32);
    /* 관찰 메모 */
    const L = []; if (this.open.st) L.push('가루 색 ' + s.st); if (this.open.acid) L.push('염산 거품 ' + (s.acid ? '○' : '×')); if (this.open.mag) L.push('클립 ' + (s.mag ? '○' : '×'));
    const memo = still === true ? '광물 X를 도구로 끌어가 실험해요' : this.res ? '광물 X는 ' + s.n + (this.res.good ? ' · 정답!' : (c.ans === 'biotite' ? '였어요' : '이었어요')) : L.length ? '관찰 메모 · ' + L.join(' · ') : '광물 X를 도구로 끌어가 실험해요';
    chip(memo, 645, 462, this.res ? (this.res.good ? '#7cf29a' : '#ffb4a8') : '#ffd60a', 29);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mineral = function () {
  const s = MN_STAT;
  if (!s.miss && !s.useless) return { hint: '구별에 쓸모 있는 특성을 잘 골랐어요.' };
  if (s.useless >= s.miss) return { weak: '후보가 다른 특성 고르기', hint: '겉색이 같은 광물은 결과가 서로 다른 실험을 골라야 해요. 염산과 클립은 방해석·자철석을 가릴 때 쓸모 있어요.' };
  return { weak: '특성 결과 비교', hint: '조흔색, 염산 거품, 클립 결과를 상자의 특성과 하나씩 맞춰 봐요.' };
};
