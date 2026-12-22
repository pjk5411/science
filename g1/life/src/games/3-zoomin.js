/* ---------- 생물의 구성과 다양성 3차시 · 줌! 어느 단계? (손맛 조준) ----------
   그림과 설명을 보고 어느 구성 단계인지 정한 뒤, 「줌」 단추를 꾹 눌러 바늘을 ①(세포)~⑤(개체)로 올리다가 손을 뗌. 누를수록 빨라지고, 끝에 닿으면 되돌아 내려옴.
   알맞은 번호의 가운데 절반 5점 · 그 번호 안 3점 · 다른 번호 0점. 60초, 맨 처음 두 문제는 연습(기록 없음).
   핵심 관계: 동물은 ③ 기관 ④ 기관계, 식물은 ③ 조직계 ④ 기관 — 같은 「기관」이라도 번호가 다름. 단계 이름은 손을 뗀 뒤에만 보임.
   1차시 사건 추리 · 2차시 확신 걸기와 다른 방식. */
const ZI_STAT = { near: 0, cell: 0, org: 0, sys: 0, n: 0 };
const ZI_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const ZI_Q = [
  { K: 'A', a: 0, p: 'lv0', q: '위 안쪽의 상피세포 하나', why: '생물을 이루는 가장 작은 단계, 세포예요.' },
  { K: 'A', a: 0, p: 'neuron', q: '길게 뻗은 신경세포 하나', why: '크고 길어도 세포 하나예요.' },
  { K: 'A', a: 1, p: 'lv1', q: '비슷한 상피세포가 나란히 모인 것', why: '모양과 기능이 비슷한 세포가 모인 조직이에요.' },
  { K: 'A', a: 1, p: 'muscle', q: '비슷한 근육세포가 모인 것', why: '모양과 기능이 비슷한 세포가 모인 조직이에요.' },
  { K: 'A', a: 2, p: 'lv2', q: '사람의 위', why: '여러 조직이 모인 기관이에요. 동물에서는 ③번이에요.' },
  { K: 'A', a: 2, p: 'heart', q: '사람의 심장', why: '여러 조직이 모인 기관이에요. 동물에서는 ③번이에요.' },
  { K: 'A', a: 3, p: 'lv3', q: '위, 간, 창자가 함께 일하는 무리', why: '관련된 기관이 모인 기관계(소화계)예요.' },
  { K: 'A', a: 3, p: 'vessels', q: '심장과 혈관이 함께 일하는 무리', why: '관련된 기관이 모인 기관계(순환계)예요.' },
  { K: 'A', a: 4, p: 'lv4', q: '사람 한 명', why: '독립된 하나의 생물, 개체예요.' },
  { K: 'P', a: 0, p: 'lv0', q: '잎의 세포 하나', why: '생물을 이루는 가장 작은 단계, 세포예요.' },
  { K: 'P', a: 1, p: 'lv1', q: '비슷한 잎 세포가 나란히 모인 것', why: '모양과 기능이 비슷한 세포가 모인 조직이에요.' },
  { K: 'P', a: 2, p: 'stem', q: '뿌리에서 잎까지 이어진 조직 무리', why: '식물에만 있는 조직계예요.' },
  { K: 'P', a: 3, p: 'lv3', q: '식물의 잎', why: '잎도 기관이에요. 식물은 조직계 다음이라 ④번이에요.' },
  { K: 'P', a: 3, p: 'flower', q: '식물의 꽃', why: '꽃도 기관이에요. 식물은 조직계 다음이라 ④번이에요.' },
  { K: 'P', a: 4, p: 'lv4', q: '꽃이 핀 식물 한 포기', why: '독립된 하나의 생물, 개체예요.' }
];
const ZI_BTN = { x: 846, y: 330, w: 240, h: 270 }, ZI_G = { x: 640, y: 74, w: 176, h: 526 };
const ZIG = { gate: true, id: 'zoomin', n: 3, title: '줌! 어느 단계?', link: '3차시 생물의 구성 단계',
  how: '그림과 설명을 보고 어느 구성 단계인지 정해요. 「줌」 단추를 꾹 누르면 바늘이 ① 세포에서 ⑤ 개체 쪽으로 올라가요(누를수록 빨라져요). 알맞은 번호의 가운데에서 손을 떼면 5점, 그 번호 안이면 3점이에요. 동물과 식물은 단계의 순서가 달라요! 맨 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 잎을 동물의 기관처럼 ③번에 맞혔다가 틀렸어요. 식물은 조직계가 먼저 있어서 잎은 ④번이라는 걸 기억할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !ZIG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(ZI_STAT).forEach((k) => { ZI_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bag = []; this.last = -1; this.t = 0; this.next();
    msg(this.prac ? '연습이에요(기록 없음). 줌 단추를 꾹 눌렀다가 떼요.' : '동물인지 식물인지 먼저 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000), dt = Math.min(.05, raw); last = now; this.t += dt;
      if (this.hold) { this.ht += dt; this.v += this.dir * (1 + 1.1 * Math.min(1.5, this.ht)) * dt; if (this.v >= 5) { this.v = 5; this.dir = -1; } if (this.v <= 0) { this.v = 0; this.dir = 1; } }
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (ZIG._pracDone) return; ZIG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = ZI_Q.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 5 : 12;
    this.cur = ZI_Q[k]; this.last = k; this.res = null; this.v = 0; this.dir = 1; this.hold = false; this.ht = 0; this.round++;
  },
  release() {
    if (!this.hold) return; this.hold = false; if (this.ht < .08) { this.v = 0; msg('꾹 눌러야 바늘이 올라가요.', ''); return; }
    const S = this.cur, z = Math.min(4, Math.floor(this.v)), good = z === S.a, mid = good && Math.abs(this.v - S.a - .5) <= .25, pnt = mid ? 5 : good ? 3 : 0;
    this.res = { z, good, pnt };
    if (!this.prac) { this.score += pnt; if (good) { this.hit++; if (!mid) ZI_STAT.near++; } else if (S.K === 'P' && S.a >= 2 && S.a < 4) ZI_STAT.sys++; else if (S.a === 2 || S.a === 3) ZI_STAT.org++; else ZI_STAT.cell++; ZI_STAT.n++; }
    msg(mid ? '딱 가운데!' + (this.prac ? '' : ' +5점') : good ? '맞았어요.' + (this.prac ? '' : ' +3점') + ' (가운데면 5점)' : '아쉬워요. 이건 ' + (S.a + 1) + '번 ' + window.LF3.NM[S.K][S.a] + ' 단계예요.', good ? 'ok' : 'no'); this.pause = good ? 2.4 : 4.2;
  },
  down(e) { if (this.done || this.res || this.pause > 0) return; const p = this.p(e), b = ZI_BTN; if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.hold = true; this.ht = 0; this.v = 0; this.dir = 1; } },
  move() {}, up() { this.release(); },
  pic(S) {
    const L = window.LF3, x = 16, y = 158, w = 600, h = 296, mx = x + w / 2, my = y + h / 2; if (!L) return;
    cx.save(); ZI_RR(x, y, w, h, 14); cx.fillStyle = '#111a28'; cx.fill(); cx.clip();
    if (S.p.slice(0, 2) === 'lv') { const i = +S.p[2]; L.lv(cx, S.K, i, mx, my, [.56, .62, .56, .54, .55][i]); }
    else if (S.p === 'neuron') window.LF2.neuron(cx, x + 150, my, 38, 340);
    else if (S.p === 'muscle') L.muscle(cx, mx - 200, my - 90, 400, 180);
    else if (S.p === 'heart') { cx.translate(mx - 1.2 * 24, my - 25.4 * 24); cx.scale(24, 24); L.heart(cx); }
    else if (S.p === 'vessels') { cx.translate(mx, my - 31 * 7.4); cx.scale(7.4, 7.4); L.person(cx, true); L.vessels(cx); }
    else if (S.p === 'flower') L.flower(cx, mx, my, 120, .2);
    else if (S.p === 'stem') { cx.save(); cx.translate(x + 150, my); cx.scale(.53, .53); L.flora(cx); cx.restore(); [['leafSec', 74], ['stemSec', 148], ['rootSec', 224]].forEach((z, i) => { cx.save(); cx.translate(x + 420, y + z[1]); cx.scale(.17, .17); L[z[0]](cx, { v: 1 }); cx.restore(); }); }
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur, A = S.K === 'A', r = this.res, g = ZI_G, zh = g.h / 5;
    cx.fillStyle = '#1c1c1f'; ZI_RR(16, 74, 600, 74, 14); cx.fill(); cx.fillStyle = A ? '#ffb4a8' : '#a6df7c'; ZI_RR(26, 84, 104, 54, 27); cx.fill(); text(A ? '동물' : '식물', 78, 122, '#1b1b1d', 32, 'center'); this.fitText(S.q, 374, 123, 466, 33, '#ffd60a');
    this.pic(S);
    cx.fillStyle = !r ? '#1c1c1f' : r.good ? '#173a26' : '#3d2023'; ZI_RR(16, 464, 600, 136, 14); cx.fill();
    if (!r) this.wrap('이것은 몇 번 단계일까요? 번호를 정하고 줌 단추를 꾹 눌러요.', 34, 516, 566, 30, '#c7c7cc', 44); else this.wrap((r.good ? '○ ' : '✕ ') + S.why, 34, 516, 566, 30, '#fff', 44);
    for (let i = 0; i < 5; i++) { const y = g.y + g.h - (i + 1) * zh, win = r && i === S.a, bad = r && i === r.z && !r.good; cx.fillStyle = win ? '#1f8a45' : bad ? '#a63a34' : i % 2 ? '#243247' : '#1b2637'; ZI_RR(g.x, y + 3, g.w, zh - 6, 12); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 2; cx.setLineDash([8, 7]); cx.beginPath(); cx.moveTo(g.x + 8, y + zh * .25); cx.lineTo(g.x + g.w - 8, y + zh * .25); cx.moveTo(g.x + 8, y + zh * .75); cx.lineTo(g.x + g.w - 8, y + zh * .75); cx.stroke(); cx.setLineDash([]);
      text('①②③④⑤'[i], g.x + 36, y + zh / 2 + 14, '#fff', 40, 'center'); if (r) this.fitText(window.LF3.NM[S.K][i], g.x + 116, y + zh / 2 + 11, 108, 32, '#fff'); }
    const ny = g.y + g.h - this.v / 5 * g.h; cx.fillStyle = '#ffd60a'; cx.fillRect(g.x - 6, ny - 4, g.w + 12, 8); cx.beginPath(); cx.moveTo(g.x + g.w + 4, ny); cx.lineTo(g.x + g.w + 28, ny - 16); cx.lineTo(g.x + g.w + 28, ny + 16); cx.fill();
    const b = ZI_BTN, rd = !r && !(this.pause > 0); cx.fillStyle = !rd ? '#3a3a3c' : this.hold ? '#0060c0' : '#0A84FF'; ZI_RR(b.x, b.y + (this.hold ? 6 : 0), b.w, b.h, 32); cx.fill();
    const bx = b.x + b.w / 2, by = b.y + 108 + (this.hold ? 6 : 0); cx.strokeStyle = '#fff'; cx.lineWidth = 11; cx.lineCap = 'round'; cx.beginPath(); cx.arc(bx - 8, by - 8, 40, 0, 6.283); cx.stroke(); cx.beginPath(); cx.moveTo(bx + 22, by + 22); cx.lineTo(bx + 50, by + 50); cx.stroke();
    text(r ? (this.prac ? (r.good ? '잘했어요' : '다시 봐요') : '+' + r.pnt + '점') : this.hold ? '지금 떼요!' : '꾹 눌러 줌', bx, b.y + 224 + (this.hold ? 6 : 0), '#fff', 38, 'center');
    this.wrap('⑤ 가장 큰 단계', 862, 120, 226, 28, '#c7c7cc', 38); this.wrap('① 가장 작은 단계', 862, 166, 236, 28, '#c7c7cc', 38); this.wrap('점선 사이가 5점!', 862, 240, 226, 30, '#ffd60a', 38);
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 16) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const word of s.split(' ')) { const t = line ? line + ' ' + word : word; if (line && cx.measureText(t).width > w) { text(line, x, yy, col, size, 'left'); line = word; yy += lh; } else line = t; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.zoomin = function () {
  const s = ZI_STAT, m = Math.max(s.sys, s.org, s.cell);
  if (!m) return s.near > 1 ? { weak: '가운데에서 손 떼기', hint: '단계는 모두 맞혔어요. 점선 사이에 들어올 때 손을 떼면 5점이에요.' } : { hint: '모두 맞혔어요. 이제 더 빠르게 도전해 봐요.' };
  if (s.sys === m) return { weak: '식물의 조직계와 기관', hint: '식물은 조직 다음에 조직계가 있어요. 그래서 잎과 꽃은 ④번 기관이에요.' };
  if (s.org === m) return { weak: '동물의 기관과 기관계', hint: '위나 심장 하나는 기관, 관련된 기관이 여럿 모이면 기관계예요.' };
  return { weak: '세포·조직·개체 구분', hint: '하나뿐이면 세포, 비슷한 세포가 모이면 조직, 살아가는 하나의 생물이면 개체예요.' };
};
