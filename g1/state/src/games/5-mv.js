/* ---------- 물질의 상태 변화 5차시 · 질량? 부피? 확신 걸기 ----------
   상태 변화 장면이 하나씩 나옴(변하기 전 입자 모형과 설명). 먼저 확신 카드(1 · 2 · 3)를 고르고, 아래 문장이 맞는지 틀린지 답함.
   문장은 질량 또는 부피에 대한 것. 확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감).
   답하기 전에는 변한 뒤의 모형·부피 높이를 보여 주지 않음. 답한 뒤에 전·후 모형과 점선(물질이 차지한 높이), 한 줄 설명을 보여 줌.
   상태 이름·변화 이름은 그림에 쓰지 않음(설명 글에서만). 입자 20개로 그린 간단한 모형이며, 질량은 입자 수가 같다는 것으로 설명함.
   60초. 맨 처음 세 장면은 연습(기록 없음). 확신 카드는 공통 틀이 없어 이 게임 안에서만 만듦(1차시 증발 게임과 같은 방식) → 공통 틀이 생기면 옮길 것.
   이 차시에서 다루지 않음: 열 출입·온도, 밀도 계산. 물만 응고에서 부피가 커짐. */
const MV_STAT = { m: 0, mx: 0, v: 0, vx: 0, w: 0, wx: 0, b3: 0, b3x: 0 };
const MV_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const MV_PW = 608, MV_PH = 400;
/* 모형 높이 (물질이 차지하는 높이): 고체 118 · 액체 130 · 얼음(빈 곳 많음) 158 · 기체는 통 전체 */
const MV_BOXH = 300, MV_BOXW = 230;
function mvHeight(k, ice) { return k === 'gas' ? MV_BOXH : k === 'liquid' ? 130 : (ice ? 158 : 118); }
function mvRand(i, k) { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
/* 입자 20개 모형 (원점 = 통의 왼쪽 위) */
function mvBox(ox, oy, k, ice, seed) {
  cx.fillStyle = 'rgba(150,170,190,.08)'; MV_RR(ox, oy, MV_BOXW, MV_BOXH, 10); cx.fill();
  const h = mvHeight(k, ice), base = oy + MV_BOXH - 8, R = 10;
  for (let i = 0; i < 20; i++) {
    let x, y;
    if (k === 'solid') { const sp = ice ? 36 : 24, col = i % 4, row = Math.floor(i / 4); x = ox + MV_BOXW / 2 + (col - 1.5) * sp; y = base - R - row * sp; }
    else if (k === 'liquid') { const col = i % 4, row = Math.floor(i / 4), sp = 27; x = ox + MV_BOXW / 2 + (col - 1.5) * sp + (row % 2 ? 8 : -8) + (mvRand(i, seed) - .5) * 6; y = base - R - row * sp + (mvRand(i, seed + 3) - .5) * 5; }
    else { const g = [[.2, .12], [.55, .1], [.8, .3], [.35, .28], [.12, .5], [.62, .45], [.85, .65], [.3, .7], [.5, .88], [.15, .85], [.72, .15], [.42, .5], [.9, .92], [.65, .75], [.08, .22], [.28, .95], [.78, .5], [.52, .28], [.4, .62], [.93, .4]][i]; x = ox + 16 + g[0] * (MV_BOXW - 32); y = oy + 16 + g[1] * (MV_BOXH - 32); }
    const gr = cx.createRadialGradient(x - 3, y - 4, 2, x, y, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#6fc0ff'); gr.addColorStop(1, '#1f5fa8'); cx.fillStyle = gr; cx.beginPath(); cx.arc(x, y, R, 0, 6.283); cx.fill();
  }
  cx.strokeStyle = 'rgba(220,235,255,.85)'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(ox, oy - 4); cx.lineTo(ox, oy + MV_BOXH); cx.lineTo(ox + MV_BOXW, oy + MV_BOXH); cx.lineTo(ox + MV_BOXW, oy - 4); cx.stroke();
  return base - h;   /* 점선이 놓일 y */
}
/* 사례: fr / to 는 상태, water 는 얼음 구조 사용. cap 은 변하기 전 장면 설명 */
const MV_CASES = [
  { cap: '녹기 전의 버터 덩어리를 따뜻한 프라이팬에 올렸더니 녹아 흘렀어요.', fr: 'solid', to: 'liquid', why: '입자 사이의 거리가 멀어져 부피가 커져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '흘러내린 촛농이 식어서 딱딱하게 굳었어요.', fr: 'liquid', to: 'solid', why: '입자 사이의 거리가 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '바닥에 고인 물이 햇볕에 모두 말라 보이지 않게 되었어요.', fr: 'liquid', to: 'gas', why: '입자 사이의 거리가 크게 멀어져 부피가 커져요. 날아가도 입자 수는 같아서 질량은 그대로예요.' },
  { cap: '뜨거운 국물에서 올라온 수증기가 찬 안경알에 닿아 물방울이 되었어요.', fr: 'gas', to: 'liquid', why: '입자 사이의 거리가 크게 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '쟁반 위의 드라이아이스가 점점 작아져 보이지 않게 되었어요.', fr: 'solid', to: 'gas', why: '입자 사이의 거리가 크게 멀어져 부피가 커져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '추운 날 유리창 가까이의 수증기가 바로 성에가 되었어요.', fr: 'gas', to: 'solid', why: '입자 사이의 거리가 크게 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '쇠를 높은 온도로 녹여 쇳물로 만들었어요.', fr: 'solid', to: 'liquid', why: '입자 사이의 거리가 멀어져 부피가 커져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '녹인 초콜릿을 틀에 부었더니 식어서 굳었어요.', fr: 'liquid', to: 'solid', why: '입자 사이의 거리가 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '컵에 담은 물을 냉동실에 넣었더니 얼었어요. (물은 예외예요)', fr: 'liquid', to: 'solid', water: true, why: '물은 예외! 얼면 입자가 빈 곳이 많은 구조로 늘어서서 부피가 커져요. 질량은 그대로예요.' },
  { cap: '컵 속 얼음이 녹아 물이 되었어요. (물은 예외예요)', fr: 'solid', to: 'liquid', water: true, why: '물은 예외! 얼음이 녹으면 빈 곳이 많던 배열이 무너져 부피가 작아져요. 질량은 그대로예요.' },
  { cap: '물을 가득 채운 병을 냉동실에 넣어 얼렸어요. (물은 예외예요)', fr: 'liquid', to: 'solid', water: true, why: '물은 예외! 얼면 부피가 커져서 병이 부풀거나 터질 수 있어요. 질량은 그대로예요.' }
];
const MV_MASS = [['질량은 변하지 않아요.', true], ['질량이 줄어들어요.', false], ['질량이 늘어나요.', false]];
function mvVolUp(C) { const o = { solid: 1, liquid: 2, gas: 3 }; if (C.water) return C.fr === 'liquid'; return o[C.to] > o[C.fr]; }
const MVG = { gate: true, id: 'mv', n: 5, title: '질량? 부피? 확신 걸기', link: '5차시 질량과 부피',
  how: '상태 변화 장면을 보고 먼저 확신 카드를 골라요. 그다음 아래 문장이 맞는지 틀린지 답해요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 세 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 그림은 입자 20개로 줄여 그린 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 질량은 입자 수가 같으니까 늘 그대로였고, 부피는 입자 사이의 거리를 보면 됐다. 물이 얼 때만 반대라는 걸 기억할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { return [{ x: 650, y: 290, w: 426, h: 100, v: true, t: '맞아요 ○' }, { x: 650, y: 408, w: 426, h: 100, v: false, t: '틀려요 ✕' }]; },
  init() {
    this.prac = !MVG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(MV_STAT).forEach((k) => { MV_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = -1; this.cl = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '질량은 입자 수, 부피는 입자 사이의 거리를 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '장면'); return false; } }
      this.draw(); });
  },
  endPrac() { if (MVG._pracDone) return; MVG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = MV_CASES.map((_, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let i = this.bag.pop(); if (this.prac && this.round === 0) i = 4; if (this.prac && this.round === 1) i = 0; if (this.prac && this.round === 2) i = 8;
    const C = MV_CASES[i]; this.ci = i; this.last = i; this.cl = this.makeClaim(C); this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  /* 문장: 질량(맞는 것 1 · 틀린 것 2) 또는 부피(맞는 것 · 틀린 것) · 맞는 문장과 틀린 문장이 반반 */
  makeClaim(C) {
    const wantTrue = Math.random() < .5, kind = Math.random() < .45 ? 'm' : 'v', up = mvVolUp(C);
    if (kind === 'm') { const t = wantTrue ? MV_MASS[0] : MV_MASS[1 + Math.floor(Math.random() * 2)]; return { kind: 'm', t: t[0], truth: t[1] }; }
    const claimUp = wantTrue ? up : !up; return { kind: C.water ? 'w' : 'v', t: claimUp ? '부피가 커져요.' : '부피가 작아져요.', truth: claimUp === up };
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const good = v === this.cl.truth, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++;
      const k = this.cl.kind; MV_STAT[k]++; if (!good) MV_STAT[k + 'x']++; if (c === 3) { MV_STAT.b3++; if (!good) MV_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 3 : 4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const C = MV_CASES[this.ci];
    /* 그림 칸 */
    cx.save(); MV_RR(16, 58, MV_PW, MV_PH, 14); cx.clip(); cx.fillStyle = '#121c2b'; cx.fillRect(16, 58, MV_PW, MV_PH);
    const oy = 108, ox1 = this.res ? 40 : 190;
    const y1 = mvBox(ox1, oy, C.fr, C.water && C.fr === 'solid', 1);
    cx.font = '800 22px system-ui'; cx.textAlign = 'center'; cx.fillStyle = '#c7c7cc'; cx.fillText(this.res ? '변하기 전' : '변하기 전의 입자 모형', ox1 + MV_BOXW / 2, oy + MV_BOXH + 30);
    if (this.res) {
      const ox2 = 340, y2 = mvBox(ox2, oy, C.to, C.water && C.to === 'solid', 2);
      cx.fillText('변한 뒤', ox2 + MV_BOXW / 2, oy + MV_BOXH + 30);
      cx.setLineDash([9, 7]); cx.lineWidth = 3; cx.strokeStyle = '#ffd60a';
      cx.beginPath(); cx.moveTo(ox1 - 8, y1); cx.lineTo(ox2 + MV_BOXW + 8, y1); cx.stroke(); cx.strokeStyle = '#7cf29a'; cx.beginPath(); cx.moveTo(ox2 - 8, y2 + 0); cx.lineTo(ox2 + MV_BOXW + 8, y2); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = '#ffd60a'; cx.font = '700 18px system-ui'; cx.textAlign = 'center'; cx.fillText('입자 20개 → 20개 (같아요)', 16 + MV_PW / 2, 90);
    } else { cx.fillStyle = '#ffd60a'; cx.font = '700 20px system-ui'; cx.textAlign = 'center'; cx.fillText('입자 20개', 16 + MV_PW / 2, 90); }
    cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; MV_RR(16, 468, MV_PW, 136, 14); cx.fill();
    if (!this.res) this.wrap(C.cap, 36, 508, 572, 24, '#fff', 32);
    else { const g = this.res.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; MV_RR(16, 468, MV_PW, 136, 14); cx.fill();
      text((g ? '○ ' : '✕ ') + (this.cl.truth ? '맞는 문장이에요.' : '틀린 문장이에요.'), 36, 502, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(C.why, 36, 538, 572, 21, '#e5e5ea', 29); }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; MV_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    /* 문장 */
    cx.fillStyle = '#2a2a2e'; MV_RR(650, 226, 426, 50, 12); cx.fill(); text('이 변화에서 ' + this.cl.t, 663, 260, '#ffffff', this.cl.t.length > 9 ? 22 : 25, 'left');
    text('② 이 문장이 맞을까?', 650, 306, '#c7c7cc', 22, 'left');
    this.btns().forEach((b, i) => { const dim = !this.conf || this.res; const y = b.y + 30; cx.fillStyle = dim ? '#3a3a3c' : (b.v ? '#0A84FF' : '#5e5ce6'); MV_RR(b.x, y, b.w, 88, 18); cx.fill();
      text(b.t, b.x + b.w / 2, y + 56, dim ? '#aeaeb2' : '#fff', 34, 'center'); });
    if (!this.res) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 575, '#8e8e93', 20, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), 863, 580, this.res.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
/* 결과 카드: 질량·부피·물 중 더 많이 틀린 유형 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mv = function () {
  const rm = MV_STAT.m ? MV_STAT.mx / MV_STAT.m : 0, rv = MV_STAT.v ? MV_STAT.vx / MV_STAT.v : 0, rw = MV_STAT.w ? MV_STAT.wx / MV_STAT.w : 0;
  if (!MV_STAT.mx && !MV_STAT.vx && !MV_STAT.wx) return { hint: MV_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const m = Math.max(rm, rv, rw);
  if (m === rm) return { weak: '질량 문장', hint: '상태가 변해도 입자의 수와 크기는 그대로예요. 질량은 변하지 않아요.' };
  if (m === rw) return { weak: '물의 예외', hint: '물이 얼 때만 부피가 커지고, 얼음이 녹을 때 부피가 작아져요.' };
  return { weak: '부피 문장', hint: '입자 사이의 거리가 멀어지면 부피가 커지고, 가까워지면 작아져요.' };
};
