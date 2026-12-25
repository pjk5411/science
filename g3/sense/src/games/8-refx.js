/* ---------- 자극과 반응 8차시 · 명령은 어디에서? (손맛 조준: 꾹 눌러 조준선을 움직이고 알맞은 곳에서 손을 뗌) ----------
   7차시 보스전, 6차시 사건 추리와 다른 방식.
   핵심 관계: 반응의 종류에 따라 명령을 내리는 곳(대뇌 · 중간뇌 · 숨골 · 척수)이 다르다. 조준선은 몸에서의 위아래 순서대로 오르내린다.
   칸 가운데에서 떼면 3점, 칸 안이면 2점, 빗나가면 0점. 세 번째 문제마다 「의식적 반응 / 무조건반사」 고르기(+2 / −1).
   60초, 처음 두 문제는 연습. 정답은 손을 뗀 뒤에만. 뇌 그림은 se7-core.js */
const RF_STAT = { cer: 0, cord: 0, med: 0, mid: 0, kind: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="refx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="refx"] .ghud,.gm[data-game="refx"] .ghud *{font-size:30px!important}.gm[data-game="refx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="refx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="refx"] .gnote{font-size:24px}.gm[data-game="refx"] .gside .small{font-size:23px}' +
    '.gm[data-game="refx"] .gb{min-height:68px;font-size:26px}.gm[data-game="refx"].playing .ghow{display:none}' +
    '#sc-game[data-game="refx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="refx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const REFX = { gate: true, id: 'refx', title: '명령은 어디에서?', link: '8차시 여러 가지 반응',
  how: '① 상황을 읽어요. ② 「꾹 누르기」를 누르고 있으면 조준선이 오르내려요. 명령을 내리는 곳에서 손을 떼요. 칸 가운데 3점, 칸 안 2점. ③ 세 번째마다 반응의 종류를 골라요(맞으면 +2, 틀리면 −1).',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 동공의 크기 변화를 척수로 골랐어요. 눈과 관련된 반사는 중간뇌라고 기억할래요.',
  NAME: { cer: '대뇌', mid: '중간뇌', med: '숨골', cord: '척수' }, ORDER: ['cer', 'mid', 'med', 'cord'],
  Q: [
    ['cer', '날아오는 공을 보고', '방망이를 휘두른다'], ['cer', '팔에 앉은 모기를 보고', '손으로 쫓는다'], ['cer', '초록불을 보고', '길을 건넌다'], ['cer', '흔들리는 배에서', '손잡이를 잡는다'], ['cer', '컵을 보고', '물을 따른다'],
    ['cord', '무릎뼈 아래를 치자', '다리가 들린다'], ['cord', '뜨거운 냄비에 닿자', '손을 뗀다'], ['cord', '날카로운 것을 밟자', '발을 뗀다'],
    ['med', '코에 먼지가 들어와', '재채기가 난다'], ['med', '음식이 입에 들어오자', '침이 나온다'],
    ['mid', '밝은 빛을 보자', '동공이 작아진다'], ['mid', '어두운 곳에 들어가자', '동공이 커진다']
  ],
  H: 76, TOP: 96,
  slot(i) { return { x: 640, y: this.TOP + i * 92, w: 200, h: 84 }; },
  btn: { x: 868, y: 372, w: 210, h: 218 },
  kbtn(i) { return { x: 640, y: 180 + i * 150, w: 436, h: 120, v: i }; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.SE7) window.SE7.brainSec(cx, 300, 270, .85, {});
    this.box({ x: 520, y: 190, w: 550, h: 230 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('명령은 어디에서?', 795, 296, 510, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 795, 370, 510, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !REFX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(RF_STAT).forEach((k) => { RF_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.u = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '상황을 읽고 조준해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } } /* 결과를 보여 주는 동안에도 시간이 흘러 한 판이 60초 */
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else {
        if (this.hold) this.u += dt * 1.5;
      }
      this.draw(); });
  },
  endPrac() { if (REFX._pracDone) return; REFX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.u = 0;
    this.type = !this.prac && this.round % 3 === 0 ? 'kind' : 'aim';
    if (!this.bag.length) { const s = this.Q.slice().sort(() => Math.random() - .5); this.bag = s; }
    if (this.prac) this.q = this.Q[this.round === 1 ? 6 : 0]; else this.q = this.bag.pop();
  },
  /* 조준선 위치: 0(맨 위) ~ 4(맨 아래) 를 아래에서부터 오르내림 */
  pos() { const v = this.u % 8; return v < 4 ? 4 - v : v - 4; },
  judge() {
    const y = Math.max(0, Math.min(3.999, this.pos())), i = Math.floor(y), pick = this.ORDER[i], good = pick === this.q[0];
    const add = good ? (Math.abs(y - i - .5) <= .25 ? 3 : 2) : 0;
    this.res = { good, add, pick };
    if (!this.prac) { this.score += add; if (good) this.hit++; else RF_STAT[this.q[0]]++; }
    this.pause = good ? 1.3 : 2.4;
    msg(good ? (add === 3 ? '한가운데! +3점' : '맞았어요 +2점') : '아쉬워요. 정답은 ' + this.NAME[this.q[0]] + '.', good ? 'ok' : 'no');
  },
  choose(v) {
    const right = this.q[0] === 'cer' ? 0 : 1, good = v === right, add = good ? 2 : -1;
    this.res = { good, add, v, right };
    this.score = Math.max(0, this.score + add); if (good) this.hit++; else RF_STAT.kind++;
    this.pause = good ? 1.3 : 2.4; msg(good ? '맞았어요 +2점' : '아쉬워요 −1점', good ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res || !this.q) return; const p = this.p(e);
    const inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.type === 'kind') { [0, 1].forEach((i) => { if (!this.res && inb(this.kbtn(i))) this.choose(i); }); return; }
    if (inb(this.btn)) { this.hold = true; this.u = 0; msg(''); }
  },
  up() { if (this.hold && !this.done && !this.res) { this.hold = false; if (this.u > .12) this.judge(); else msg('조금 더 꾹 눌러요.', ''); } },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.SE7, q = this.q, R = this.res; if (!S || !q) { cx.restore(); return; }
    this.box({ x: 20, y: 62, w: 590, h: 126 }, '#1c2d45', '#ffd60a', 3);
    this.fit(q[1], 315, 114, 560, 40, '#fff', 900); this.fit(q[2], 315, 166, 560, 40, '#ffd60a', 900);
    const aim = this.type === 'aim';
    const at = aim && !R && this.hold ? this.ORDER[Math.floor(Math.max(0, Math.min(3.999, this.pos())))] : R && aim ? q[0] : null;
    S.brainSec(cx, 315, 348, .7, { hi: at, t: performance.now() / 1000 });
    if (aim) {
      this.fit('② 명령을 내리는 곳', 740, 80, 210, 24, '#c7c7cc');
      this.ORDER.forEach((key, i) => {
        const b = this.slot(i), right = R && key === q[0], mine = R && key === R.pick;
        this.box(b, right ? '#1f7a3d' : mine ? '#8a2f2b' : at === key ? '#3d5f8c' : '#22324a', at === key || right ? '#fff' : 'rgba(255,255,255,.35)', 3);
        this.box({ x: b.x + 6, y: b.y + b.h * .25, w: b.w - 12, h: b.h * .5 }, 'rgba(255,255,255,.1)', 0);
        this.fit((right ? '○ ' : mine ? '✕ ' : '') + this.NAME[key], b.x + b.w / 2, b.y + 54, b.w - 20, 36);
      });
      if (this.hold || R) {
        const y = this.TOP + Math.max(0, Math.min(4, this.pos())) * 92 - 4;
        cx.strokeStyle = '#ffd60a'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(620, y); cx.lineTo(664, y); cx.moveTo(814, y); cx.lineTo(854, y); cx.stroke(); /* 이름은 가리지 않음 */
        cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(876, y - 16); cx.lineTo(852, y); cx.lineTo(876, y + 16); cx.fill();
      }
      const b = this.btn; this.box(b, this.hold ? '#30a14e' : R ? '#2c3a4e' : '#0a66c2', '#fff', 4);
      this.fit('꾹', b.x + b.w / 2, b.y + 98, b.w - 20, 72, '#fff', 900); this.fit(this.hold ? '떼면 판정' : '누르기', b.x + b.w / 2, b.y + 170, b.w - 20, 40, '#fff', 900);
    } else {
      this.fit('이 반응은 어느 쪽?', 858, 140, 430, 34, '#c7c7cc');
      ['의식적 반응', '무조건반사'].forEach((t, i) => { const b = this.kbtn(i), right = R && i === R.right, mine = R && i === R.v; this.box(b, right ? '#1f7a3d' : mine ? '#8a2f2b' : '#0a66c2', '#fff', 3); this.fit((right ? '○ ' : mine ? '✕ ' : '') + t, b.x + b.w / 2, b.y + 74, b.w - 24, 42); });
      this.fit('맞으면 +2 · 틀리면 −1', 858, 520, 430, 28, '#cfe0ff');
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.refx = function () {
  const S = RF_STAT, list = [['cer', '대뇌가 명령하는 의식적 반응', '보고 판단해서 하는 반응은 대뇌를 거쳐요.'], ['cord', '척수의 무조건반사', '무릎반사와 뜨거운 것에서 손 떼기는 척수예요.'], ['med', '숨골의 무조건반사', '재채기와 침 분비는 숨골이에요.'], ['mid', '중간뇌의 무조건반사', '동공의 크기 변화는 중간뇌예요.'], ['kind', '두 반응의 구별', '대뇌의 판단을 거치는지 먼저 확인해요.']];
  list.sort((a, b) => S[b[0]] - S[a[0]]);
  return S[list[0][0]] ? { weak: list[0][1], hint: list[0][2] } : { hint: '명령을 내리는 곳을 잘 구별했어요.' };
};
