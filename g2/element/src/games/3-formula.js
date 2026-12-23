/* ---------- 물질의 구성 3차시 · 비밀 화학식 수사대 (사건 추리: 증거 카드를 적게 열고 화학식 알아맞히기) ----------
   후보 식 6개, 증거 3장: 들어 있는 원소 / 알갱이 하나의 원자 수 / 산소 원자 수.
   후보가 하나로 좁혀질 만큼 열고 맞히면 5 − 연 장수, 근거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 첫 사건은 연습.
   입자 모형은 답한 뒤에만 보임. 그림 도구는 el3-core.js(EL3) */
const FM_STAT = { elem: [0, 0], count: [0, 0], oxy: [0, 0] };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="formula"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="formula"] .ghud,.gm[data-game="formula"] .ghud *{font-size:30px!important}.gm[data-game="formula"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="formula"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="formula"] .gnote{font-size:24px}.gm[data-game="formula"] .gside .small{font-size:23px}' +
    '.gm[data-game="formula"] .gb{min-height:68px;font-size:26px}.gm[data-game="formula"].playing .ghow{display:none}' +
    '#sc-game[data-game="formula"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="formula"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FM_LIST = { H2: '수소 기체', N2: '질소 기체', O2: '산소 기체', O3: '오존', H2O: '물', H2O2: '과산화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', CH4: '메테인', NH3: '암모니아', HCl: '염화 수소', SO2: '이산화 황', NO2: '이산화 질소' };
const FM_ELEM = { H: '수소', C: '탄소', N: '질소', O: '산소', S: '황', Cl: '염소' };
const FM_KEY = ['elem', 'count', 'oxy'];
const FM_TITLE = { elem: '① 들어 있는 원소', count: '② 원자는 모두', oxy: '③ 산소 원자는' };
function fmCount(f) { const p = f.match(/[A-Z][a-z]?|\d+/g), o = {}; for (let i = 0; i < p.length; i++) if (!/\d/.test(p[i])) o[p[i]] = /\d/.test(p[i + 1] || '') ? +p[i + 1] : 1; return o; }
const fmEv = (f, k) => { const o = fmCount(f); return k === 'elem' ? Object.keys(o).map((e) => FM_ELEM[e]).sort().join(', ') : k === 'count' ? Object.values(o).reduce((a, b) => a + b, 0) + '개' : (o.O || 0) + '개'; };
const FORMULA = { gate: true, id: 'formula', title: '비밀 화학식 수사대', link: '3차시 물질을 기호로 나타내기',
  how: '① 비밀 물질은 후보 여섯 개 중 하나예요(알갱이 하나를 조사해요). ② 증거 카드를 눌러 열어요(적게 열수록 점수가 커요). ③ 알맞은 화학식을 골라요. 첫 사건은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 꼭 필요한 증거만 골라 열면 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 원소만 보고 골랐더니 H₂O와 H₂O₂가 헷갈렸어요. 원자 수까지 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  cardB(i) { return { x: 20 + i * 357, y: 176, w: 346, h: 130 }; },
  ansB(i) { return { x: 20 + (i % 3) * 357, y: 340 + Math.floor(i / 3) * 128, w: 346, h: 116 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box(190, 190, 720, 240, '#08101a', '#ffd60a');
    this.fit('비밀 화학식 수사대', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !FORMULA._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in FM_STAT) FM_STAT[k] = [0, 0]; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.last = ''; this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 식을 골라요.' : '후보를 갈라 주는 증거부터 열어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FORMULA._pracDone) return; FORMULA._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 후보 6개: 답 + 원소가 같거나 원자 수가 같은 것을 먼저 넣어 증거를 골라 열게 함 */
  next() {
    this.round++; this.res = null; this.open = {};
    const all = Object.keys(FM_LIST), mix = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((v) => v[1]);
    let ans; do { ans = this.prac ? 'H2O' : all[Math.floor(Math.random() * all.length)]; } while (!this.prac && ans === this.last);
    this.last = ans; this.ans = ans;
    const near = mix(all.filter((f) => f !== ans && (fmEv(f, 'elem') === fmEv(ans, 'elem') || fmEv(f, 'count') === fmEv(ans, 'count')))).slice(0, 4);
    const rest = mix(all.filter((f) => f !== ans && !near.includes(f)));
    this.cand = mix([ans].concat(near, rest).slice(0, 6));
  },
  left1() { return this.cand.filter((f) => FM_KEY.every((k) => !this.open[k] || fmEv(f, k) === fmEv(this.ans, k))); },
  answer(i) {
    const ok = this.cand[i] === this.ans, n = Object.keys(this.open).length, en = this.left1().length === 1;
    const add = ok ? (en ? 5 - n : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++;
      if (!ok) { const p = this.cand[i], bad = FM_KEY.find((k) => fmEv(p, k) !== fmEv(this.ans, k)) || 'count'; FM_STAT[bad][1]++; } }
    this.res = { ok, i, add }; this.pause = ok ? 2.6 : 4;
    const why = FM_LIST[this.ans] + ': ' + fmEv(this.ans, 'elem') + ' · 원자 ' + fmEv(this.ans, 'count');
    msg(ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') + why : '아쉬워요. ' + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.ans || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.cardB(i))) { this.open[FM_KEY[i]] = true; return; }
    for (let i = 0; i < 6; i++) if (hit(this.ansB(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.ans) { cx.restore(); return; }
    const E = window.EL3, r = this.res;
    this.fit(r ? '비밀 물질은 ' + FM_LIST[this.ans] : '비밀 물질의 화학식은?', r ? 420 : 550, 122, r ? 660 : 900, 46, '#ffd60a', 900);
    if (r) E.mol(cx, this.ans, 900, 112, 28);
    for (let i = 0; i < 3; i++) {
      const b = this.cardB(i), key = FM_KEY[i], on = r || this.open[key];
      this.box(b.x, b.y, b.w, b.h, on ? '#22344c' : '#0a84ff', on ? '#7fa2cc' : '#fff');
      this.fit(FM_TITLE[key], b.x + b.w / 2, b.y + 46, b.w - 24, 30, '#fff', 900);
      this.fit(on ? fmEv(this.ans, key) : '눌러서 열기', b.x + b.w / 2, b.y + 98, b.w - 24, 34, on ? '#ffd60a' : '#e4f0ff', 800);
    }
    for (let i = 0; i < 6; i++) {
      const b = this.ansB(i), f = this.cand[i], right = r && f === this.ans, wrong = r && r.i === i && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      E.form(cx, f, b.x + b.w / 2, b.y + 76, 62, '#fff');
      if (right || wrong) this.fit(right ? '✓' : '✗', b.x + 40, b.y + 72, 50, 44, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.formula = function () {
  const S = FM_STAT, top = Object.keys(S).sort((a, b) => S[b][1] - S[a][1])[0];
  if (!S[top][1]) return { hint: '원소의 종류와 원자 수를 잘 읽었어요.' };
  return { elem: { weak: '원소의 종류 읽기', hint: '원소 기호가 어떤 원소인지 하나씩 확인해요. C는 탄소, Cl은 염소예요.' }, count: { weak: '원자 수 세기', hint: '작은 숫자는 바로 앞 원소의 원자 수예요. 숫자가 없으면 1개예요.' }, oxy: { weak: '산소 원자 수 읽기', hint: 'O 바로 뒤의 숫자를 확인해요. 숫자가 없으면 1개예요.' } }[top];
};
