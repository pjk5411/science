/* ---------- 물질의 상태 변화 4차시 · 변신 슬라임 대작전 (반 협동 보스전) ----------
   반 전체가 「변신 슬라임」 한 마리와 싸운다. 한 문제 = 상태 변화 사례·입자 모형·이름 가운데 하나를 보고 알맞은 것을 고르기.
     가 ▲ 모둠: 사례를 보고 상태 변화 이름 고르기   나 ● 모둠: 입자 모형(처음 → 나중)을 보고 이름 고르기   다 ■ 모둠: 이름을 보고 알맞은 사례 고르기
   (한 문제마다 종류가 돌아가서 반 전체가 세 가지를 고루 푼다.)
   맞히면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 「입자 모형의 변화와 같은 변화인 사례는?」이 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 입자 모형은 처음·나중 모두 같은 입자 20개(수·크기·색 그대로), 고체=규칙적으로 늘어섬, 액체=바닥에 불규칙하게 모임, 기체=멀리 흩어짐.
   모형 그림에는 상태 이름이나 화살표 답을 쓰지 않는다. 열의 출입·온도·질량·부피는 이 게임에서 묻지 않는다(5~8차시). */
const SLM_NAMES = ['융해', '응고', '기화', '액화', '승화', '상태 변화 아님'], SLM_SH = ['▲', '●', '■'], SLM_TEAM = ['가', '나', '다'], SLM_KIND = ['case', 'model', 'mix'];
const SLM_ST = { case: [0, 0], model: [0, 0], mix: [0, 0], both: [0, 0] };
const SLM_SN = k => ({ solid: '고체', liquid: '액체', gas: '기체' })[k];
/* 사례 (fr·to = 처음·나중 상태, 상태 변화가 아니면 없음) */
const SLM_C = [
  { t: '버터가 프라이팬에서 녹는다', a: 0, fr: 'solid', to: 'liquid' }, { t: '아이스크림이 녹아 흐른다', a: 0, fr: 'solid', to: 'liquid' },
  { t: '초콜릿이 햇빛에 녹는다', a: 0, fr: 'solid', to: 'liquid' }, { t: '용광로에서 철을 녹인다', a: 0, fr: 'solid', to: 'liquid' },
  { t: '흘러내린 촛농이 굳는다', a: 1, fr: 'liquid', to: 'solid' }, { t: '처마 끝에 고드름이 생긴다', a: 1, fr: 'liquid', to: 'solid' },
  { t: '식은 고깃국에 기름이 굳는다', a: 1, fr: 'liquid', to: 'solid' }, { t: '마그마가 굳어 암석이 된다', a: 1, fr: 'liquid', to: 'solid' },
  { t: '운동 후 땀이 마른다', a: 2, fr: 'liquid', to: 'gas' }, { t: '젖은 머리를 드라이어로 말린다', a: 2, fr: 'liquid', to: 'gas' },
  { t: '어항의 물이 점점 줄어든다', a: 2, fr: 'liquid', to: 'gas' }, { t: '찌개를 끓이면 국물이 줄어든다', a: 2, fr: 'liquid', to: 'gas' },
  { t: '안경에 김이 서린다', a: 3, fr: 'gas', to: 'liquid' }, { t: '찬 컵 겉면에 물방울이 맺힌다', a: 3, fr: 'gas', to: 'liquid' },
  { t: '새벽에 안개가 생긴다', a: 3, fr: 'gas', to: 'liquid' }, { t: '추운 날 입김이 하얗게 보인다', a: 3, fr: 'gas', to: 'liquid' },
  { t: '드라이아이스가 점점 작아진다', a: 4, fr: 'solid', to: 'gas' }, { t: '냉동실 얼음이 점점 작아진다', a: 4, fr: 'solid', to: 'gas' },
  { t: '언 빨래가 마른다', a: 4, fr: 'solid', to: 'gas' }, { t: '겨울 유리창에 성에가 생긴다', a: 4, fr: 'gas', to: 'solid' },
  { t: '겨울철에 서리가 내린다', a: 4, fr: 'gas', to: 'solid' },
  { t: '설탕이 물에 녹아 퍼진다', a: 5 }, { t: '소금이 물에 녹아 퍼진다', a: 5 }
];
const SLM_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const SLM_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const SLM_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SLM_DIRS = [['solid', 'liquid', 0], ['liquid', 'solid', 1], ['liquid', 'gas', 2], ['gas', 'liquid', 3], ['solid', 'gas', 4], ['gas', 'solid', 4]];
function SLM_Q(kind, seed) {
  const R = SLM_RNG(seed * 7919 + 17), real = SLM_C.filter((c) => c.a < 5);
  const pickCase = (a) => { const L = SLM_C.filter((c) => c.a === a); return L[Math.floor(R() * L.length)]; };
  if (kind === 'case') {
    const c = SLM_C[Math.floor(R() * SLM_C.length)], others = SLM_SHUF(R, [0, 1, 2, 3, 4, 5].filter((i) => i !== c.a)).slice(0, 3), ord = SLM_SHUF(R, others.concat([c.a]));
    return { kind, q: '이 사례는 어떤 변화일까?', opts: ord.map((i) => SLM_NAMES[i]), ans: ord.indexOf(c.a), c,
      why: c.a === 5 ? '설탕이나 소금이 물에 녹는 것은 용해예요. 상태가 바뀌는 것이 아니에요.' : SLM_NAMES[c.a] + ' · ' + SLM_SN(c.fr) + ' → ' + SLM_SN(c.to),
      hint: c.a === 5 ? '물질의 상태가 바뀌었는지 먼저 살펴봐요.' : '물질의 상태가 ' + SLM_SN(c.fr) + '에서 ' + SLM_SN(c.to) + '로 바뀌어요.' };
  }
  if (kind === 'model' || kind === 'both') {
    const d = SLM_DIRS[Math.floor(R() * SLM_DIRS.length)], s2 = Math.floor(R() * 1e9);
    if (kind === 'model') {
      const others = SLM_SHUF(R, [0, 1, 2, 3, 4, 5].filter((i) => i !== d[2])).slice(0, 3), ord = SLM_SHUF(R, others.concat([d[2]]));
      return { kind, q: '입자 모형은 어떤 변화일까?', opts: ord.map((i) => SLM_NAMES[i]), ans: ord.indexOf(d[2]), d, s2,
        why: SLM_NAMES[d[2]] + ' · ' + SLM_SN(d[0]) + ' → ' + SLM_SN(d[1]),
        hint: '규칙적으로 늘어섬 = 고체 · 바닥에 모여 불규칙 = 액체 · 멀리 흩어짐 = 기체예요.' };
    }
    const good = real.filter((c) => c.fr === d[0] && c.to === d[1]), g = good[Math.floor(R() * good.length)];
    const bad = SLM_SHUF(R, SLM_C.filter((c) => !(c.fr === d[0] && c.to === d[1]) && (c.a === 5 || c.a !== g.a))), pick = [], used = {};
    bad.forEach((c) => { if (pick.length < 3 && !used[c.a + c.fr + c.to]) { used[c.a + c.fr + c.to] = 1; pick.push(c); } });
    const ord = SLM_SHUF(R, pick.concat([g]));
    return { kind: 'both', q: '모형과 같은 변화인 사례는?', opts: ord.map((c) => c.t), ans: ord.indexOf(g), d, s2,
      why: SLM_NAMES[d[2]] + ' · ' + SLM_SN(d[0]) + ' → ' + SLM_SN(d[1]) + ' → ' + g.t, hint: '모형에서 처음과 나중 상태를 먼저 찾아봐요.' };
  }
  /* mix: 이름 → 사례 */
  const a = Math.floor(R() * 5), g = pickCase(a), pick = [], used = {};
  SLM_SHUF(R, SLM_C.filter((c) => c.a !== a)).forEach((c) => { if (pick.length < 3 && !used[c.a]) { used[c.a] = 1; pick.push(c); } });
  const ord = SLM_SHUF(R, pick.concat([g]));
  const defs = ['고체가 액체로 변하는 것', '액체가 고체로 변하는 것', '액체가 기체로 변하는 것', '기체가 액체로 변하는 것', '액체를 거치지 않고 고체와 기체 사이를 바로 오가는 것'];
  return { kind, q: '「' + SLM_NAMES[a] + '」에 해당하는 사례는?', opts: ord.map((c) => c.t), ans: ord.indexOf(g), a, g,
    why: SLM_NAMES[a] + ' · ' + g.t, hint: '「' + SLM_NAMES[a] + '」는 ' + defs[a] + '이에요.' };
}
/* 입자 모형 한 칸 (처음·나중): 같은 입자 20개, 상태 이름은 쓰지 않음 */
function SLM_SNAP(x, y, w, h, st, seed) {
  const R = SLM_RNG(seed), r = 11, pts = [];
  cx.fillStyle = 'rgba(150,170,190,.08)'; SLM_RR(x, y, w, h, 12); cx.fill();
  if (st === 'solid') { const sp = 31, cols = 5, rows = 4, bx = x + w / 2 - (cols - 1) * sp / 2, by = y + h - 18 - r - (rows - 1) * sp; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) pts.push([bx + i * sp, by + j * sp]); }
  else { const top = st === 'liquid' ? y + h * .56 : y + 16, dmin = st === 'liquid' ? 2.15 * r : 3.5 * r; let tries = 0;
    while (pts.length < 20 && tries++ < 4000) { const px = x + r + 8 + R() * (w - 2 * r - 16), py = top + r + R() * (y + h - 10 - r - top - r); if (pts.every((p) => Math.hypot(p[0] - px, p[1] - py) >= dmin)) pts.push([px, py]); } }
  pts.forEach((p) => { const g = cx.createRadialGradient(p[0] - r * .35, p[1] - r * .4, r * .15, p[0], p[1], r); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#6fc0ff'); g.addColorStop(1, '#1f5fa8'); cx.fillStyle = g; cx.beginPath(); cx.arc(p[0], p[1], r, 0, 6.2832); cx.fill(); });
  cx.strokeStyle = 'rgba(220,235,255,.85)'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(x, y + h); cx.lineTo(x + w, y + h); cx.lineTo(x + w, y - 4); cx.stroke();
}
const SLM = { gate: true, id: 'slime', n: 4, title: '변신 슬라임 대작전', link: '4차시 상태 변화의 종류',
  how: '반 전체가 변신 슬라임과 싸워요. 상태 변화 사례, 입자 모형, 이름 가운데 하나가 나와요. 질문에 맞는 것을 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 입자 모형과 같은 변화인 사례를 찾는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 입자 모형은 크기를 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 서리가 생기는 것을 액화로 골랐는데 액체를 거치지 않고 기체가 바로 고체가 되는 승화였어요. 다음엔 처음과 나중 상태부터 찾을래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SLM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SLM._hooked) { SLM._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SLM._lastHp) { SLM._lastHp = h; SLM._fresh = true; } }); }
    SLM._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + SLM_TEAM[this.team] + ' ' + SLM_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (SLM._fresh) { SLM._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 변신 슬라임을 물리쳤어요!' : '변신 슬라임 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SLM._pracDone) return; SLM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'both' : SLM_KIND[(this.team + this.qn) % 3];
    this.q = SLM_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'both', st = SLM_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('변신 슬라임을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  slime(x, y, s, f, t, dead) { const ph = Math.floor(t / 2.6) % 3, wob = Math.sin(t * 3) * 3 * s, col = f > .35 ? '#2fbf8f' : '#7fd8bd';
    cx.fillStyle = col; cx.strokeStyle = '#146b50'; cx.lineWidth = 3 * s;
    if (ph === 0) { SLM_RR(x - 32 * s, y - 28 * s + wob, 64 * s, 58 * s, 12 * s); cx.fill(); cx.stroke(); }
    else if (ph === 1) { cx.beginPath(); cx.moveTo(x - 40 * s, y + 30 * s); cx.quadraticCurveTo(x - 36 * s, y - 26 * s + wob, x, y - 26 * s + wob); cx.quadraticCurveTo(x + 36 * s, y - 26 * s + wob, x + 40 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke(); }
    else { [[0, 0, 28], [-26, 8, 22], [26, 8, 24], [-12, -14, 20], [14, -12, 19]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, p[2] * s, 0, 6.2832); cx.fill(); }); }
    cx.fillStyle = '#fff'; [[-11, 0], [11, 0]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 6.5 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#12301f'; [[-10, 2], [12, 2]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#12301f'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.arc(x, y + 14 * s + wob, 7 * s, .15 * Math.PI, .85 * Math.PI); cx.stroke(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; SLM_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'case') { const L = this.wrap(q.c.t, 560, 44); L.forEach((ln, i) => text(ln, 336, 270 + (i - (L.length - 1) / 2) * 62, '#fff', 44, 'center')); text('사례', 336, 110, '#ffd60a', 26, 'center'); }
    else if (q.kind === 'mix') { text('이름', 336, 140, '#ffd60a', 26, 'center'); text(SLM_NAMES[q.a], 336, 300, '#fff', 120, 'center'); text('이 이름에 해당하는 사례를 골라요', 336, 400, '#c9d3df', 26, 'center'); }
    else { text('처음', 150, 102, '#ffd60a', 26, 'center'); text('나중', 522, 102, '#ffd60a', 26, 'center');
      SLM_SNAP(30, 120, 240, 340, q.d[0], q.s2 + 1); SLM_SNAP(402, 120, 240, 340, q.d[1], q.s2 + 2);
      cx.strokeStyle = '#fff'; cx.fillStyle = '#fff'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(292, 290); cx.lineTo(372, 290); cx.stroke(); cx.beginPath(); cx.moveTo(386, 290); cx.lineTo(366, 278); cx.lineTo(366, 302); cx.fill();
      text('입자 20개 · 크기는 과장했어요', 336, 520, '#c9d3df', 22, 'center'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; SLM_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.slime(730, 108, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '변신 슬라임을 물리쳤어요!' : '변신 슬라임' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; SLM_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { SLM_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? SLM_TEAM[this.team] + ' ' + SLM_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = (q.kind === 'both' ? '★ ' : '') + q.q, col = q.kind === 'both' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 25);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 210 + i * 34, col, 25, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; SLM_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      if (q.kind === 'case' || q.kind === 'model') text(lab, bt.x + bt.w / 2, bt.y + 47, '#fff', 30, 'center');
      else { const L = this.wrap(lab, 360, 22); if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + 44, '#fff', 22, 'center'); else L.slice(0, 2).forEach((ln, j) => text(ln, bt.x + bt.w / 2, bt.y + 31 + j * 29, '#fff', 22, 'center')); }
      if (ok && isA) text('✓', bt.x + bt.w - 26, bt.y + 47, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.slime = function () {
  const nm = { case: '사례 보고 이름 붙이기', model: '입자 모형 보고 이름 붙이기', mix: '이름 보고 사례 찾기', both: '모형과 사례 연결하기' },
    tip = { case: '사례에서 처음 상태와 나중 상태를 먼저 찾아요. 설탕이 녹는 것처럼 상태가 안 바뀌는 사례도 있어요.', model: '규칙적으로 늘어섬은 고체, 바닥에 모여 불규칙은 액체, 멀리 흩어짐은 기체예요. 처음과 나중을 비교해요.',
      mix: '이름의 뜻을 떠올려요. 융해는 고체→액체, 응고는 액체→고체, 기화는 액체→기체, 액화는 기체→액체예요. 승화는 액체를 거치지 않아요.', both: '모형에서 처음과 나중 상태를 찾은 뒤, 같은 변화인 사례를 골라요.' };
  let worst = null, wr = 0; Object.keys(SLM_ST).forEach((k) => { const s = SLM_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '다섯 가지 이름과 처음·나중 상태를 짝지어 떠올리며 풀어요. 승화는 액체를 거치지 않아요.' };
};
