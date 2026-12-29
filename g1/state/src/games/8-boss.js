/* ---------- 물질의 상태 변화 8차시 · 상태 변화 대왕 최종전 (반 협동 보스전) ----------
   단원의 마지막 차시: 반 전체가 「상태 변화 대왕」 한 마리와 싸운다. 한 문제 = 아래 네 종류 가운데 하나.
     가 ▲ 모둠: 생활 속 사례를 보고 「변화 이름 · 열 흡수/방출」 고르기
     나 ● 모둠: 「주위의 온도가 높아지는(낮아지는) 사례는?」 고르기
     다 ■ 모둠: 단원에서 배운 내용 가운데 옳은 설명 고르기
   (한 문제마다 종류가 돌아가서 반 전체가 세 가지를 고루 푼다.)
   맞히면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 가열·냉각 곡선에서 표시한 구간의 변화와 열 출입을 묻는 문제가 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 열을 흡수하는 변화는 융해·기화·고체→기체 승화로 주위의 온도를 낮추고, 방출하는 변화는 응고·액화·기체→고체 승화로 주위의 온도를 높인다.
   곡선은 모양만 나타낸 그림이고 눈금·숫자는 쓰지 않는다. 정답·정답 단서는 고른 뒤에만 보인다. 분자·비열·열량 계산은 묻지 않는다. */
const FIN_NAMES = ['융해', '응고', '기화', '액화', '승화'], FIN_SH = ['▲', '●', '■'], FIN_TEAM = ['가', '나', '다'], FIN_KIND = ['heat', 'warm', 'unit'];
const FIN_ST = { heat: [0, 0], warm: [0, 0], unit: [0, 0], curve: [0, 0] };
/* 사례 (a = 변화 이름 번호, h = abs 열 흡수 / rel 열 방출) */
const FIN_C = [
  { t: '도시락 가방 속 아이스팩이 녹는다', a: 0, h: 'abs' }, { t: '음료에 넣은 얼음이 녹는다', a: 0, h: 'abs' },
  { t: '운동 후 땀이 마른다', a: 2, h: 'abs' }, { t: '한여름 선로에 뿌린 물이 마른다', a: 2, h: 'abs' }, { t: '손등에 바른 소독용 알코올이 마른다', a: 2, h: 'abs' },
  { t: '포장 속 드라이아이스가 작아진다', a: 4, h: 'abs' },
  { t: '이글루 안쪽 벽에 뿌린 물이 언다', a: 1, h: 'rel' }, { t: '한파에 오렌지 나무에 뿌린 물이 언다', a: 1, h: 'rel' }, { t: '흘러내린 촛농이 굳는다', a: 1, h: 'rel' },
  { t: '찬 접시에 닿은 수증기가 물방울이 된다', a: 3, h: 'rel' }, { t: '찬 컵 겉면에 물방울이 맺힌다', a: 3, h: 'rel' },
  { t: '겨울 유리창에 성에가 생긴다', a: 4, h: 'rel' }
];
const FIN_HN = { abs: '열 흡수', rel: '열 방출' };
const FIN_OK = [
  ['상태가 변해도 입자의 수와 크기는 그대로이다.', '입자는 새로 생기거나 사라지지 않고, 거리와 배열만 달라져요.'],
  ['상태가 변해도 물질의 질량은 변하지 않는다.', '입자의 수가 그대로이니 질량도 그대로예요.'],
  ['냄새가 퍼지는 것은 입자가 스스로 움직이기 때문이다.', '냄새가 퍼지는 확산은 입자의 운동 때문이에요.'],
  ['액체가 기화할 때는 표면의 입자가 기체로 날아간다.', '증발은 액체의 표면에서 일어나요.'],
  ['기체의 입자는 움직일 수 있는 범위가 가장 넓다.', '고체는 제자리에서 떨리고, 기체는 용기 전체를 돌아다녀요.'],
  ['물은 얼면 부피가 늘어난다.', '대부분의 물질과 달리 물은 어는 동안 부피가 늘어나는 예외예요.'],
  ['상태가 변하는 동안 순수한 물질의 온도는 일정하다.', '냉각·가열 곡선에서 평평한 구간이에요.'],
  ['열을 흡수하는 상태 변화에서는 입자 배열이 불규칙해진다.', '불규칙해지려면 열이 필요해요.'],
  ['열을 방출하는 상태 변화는 주위의 온도를 높인다.', '방출한 열이 주위로 나가요.'],
  ['물이 기화할 때는 주위에서 열을 흡수한다.', '그래서 땀이 마르면 시원해요.'],
  ['고체에서 기체로 바로 변하는 승화도 상태 변화이다.', '드라이아이스가 작아지는 것이 예예요.']
];
const FIN_NO = [
  '상태가 변하면 입자의 수가 늘어난다.', '물질이 기체가 되면 질량이 줄어든다.', '냄새는 바람이 불 때만 퍼진다.', '고체의 입자는 제자리에 멈춰 있다.',
  '액체가 어는 동안 온도는 계속 내려간다.', '열을 방출하는 변화는 주위의 온도를 낮춘다.', '설탕이 물에 녹는 것은 융해이다.', '뿌린 물은 언제나 기화하며 열을 흡수한다.',
  '확산은 기체에서만 일어난다.', '물이 얼면 부피가 줄어든다.', '열을 흡수하는 동안에는 온도가 계속 올라간다.', '기화는 열을 방출하는 상태 변화이다.'
];
const FIN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const FIN_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const FIN_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* 곡선 네 가지 : 가열(융해·기화) · 냉각(액화·응고). 점은 0~1 (아래 0, 위 1) */
const FIN_CV = [
  { title: '가열 곡선', sub: '열을 계속 줘요', pts: [[0, .1], [.2, .3], [.4, .3], [.58, .6], [.78, .6], [.95, .9]], hi: 1, a: 0, h: 'abs' },
  { title: '가열 곡선', sub: '열을 계속 줘요', pts: [[0, .1], [.2, .3], [.4, .3], [.58, .6], [.78, .6], [.95, .9]], hi: 3, a: 2, h: 'abs' },
  { title: '냉각 곡선', sub: '열이 계속 나가요', pts: [[0, .9], [.2, .62], [.4, .62], [.58, .34], [.78, .34], [.95, .08]], hi: 1, a: 3, h: 'rel' },
  { title: '냉각 곡선', sub: '열이 계속 나가요', pts: [[0, .9], [.2, .62], [.4, .62], [.58, .34], [.78, .34], [.95, .08]], hi: 3, a: 1, h: 'rel' }
];
function FIN_Q(kind, seed) {
  const R = FIN_RNG(seed * 7919 + 31);
  if (kind === 'heat') {
    const c = FIN_C[Math.floor(R() * FIN_C.length)], good = FIN_NAMES[c.a] + ' · ' + FIN_HN[c.h], combos = [];
    FIN_NAMES.forEach((n, i) => ['abs', 'rel'].forEach((h) => { const s = n + ' · ' + FIN_HN[h]; if (s !== good) combos.push(s); }));
    const ord = FIN_SHUF(R, FIN_SHUF(R, combos).slice(0, 3).concat([good]));
    return { kind, q: '이 사례의 상태 변화와 열의 출입은?', opts: ord, ans: ord.indexOf(good), c,
      why: FIN_NAMES[c.a] + ' · ' + FIN_HN[c.h] + (c.h === 'abs' ? ' · 주위의 온도가 낮아져요' : ' · 주위의 온도가 높아져요'),
      hint: c.h === 'abs' ? '입자 배열이 불규칙해지는 변화일까, 규칙적으로 바뀌는 변화일까 생각해 봐요.' : '입자 배열이 불규칙해지는 변화일까, 규칙적으로 바뀌는 변화일까 생각해 봐요.' };
  }
  if (kind === 'warm') {
    const up = R() < .5, hh = up ? 'rel' : 'abs', G = FIN_C.filter((c) => c.h === hh), B = FIN_C.filter((c) => c.h !== hh), g = G[Math.floor(R() * G.length)];
    const bad = []; FIN_SHUF(R, B).forEach((c) => { if (bad.length < 3 && !bad.some((b) => b.a === c.a && bad.length < 2 && R() < .5)) bad.push(c); });
    while (bad.length < 3) bad.push(B[bad.length]);
    const ord = FIN_SHUF(R, bad.slice(0, 3).concat([g]));
    return { kind, up, q: up ? '주위의 온도가 높아지는 사례는?' : '주위의 온도가 낮아지는 사례는?', opts: ord.map((c) => c.t), ans: ord.indexOf(g),
      why: g.t + ' · ' + FIN_NAMES[g.a] + ' → ' + FIN_HN[g.h],
      hint: up ? '열을 방출하는 변화가 주위의 온도를 높여요. 규칙적으로 바뀌는 변화를 찾아요.' : '열을 흡수하는 변화가 주위의 온도를 낮춰요. 불규칙해지는 변화를 찾아요.' };
  }
  if (kind === 'unit') {
    const g = FIN_OK[Math.floor(R() * FIN_OK.length)], bad = FIN_SHUF(R, FIN_NO).slice(0, 3), ord = FIN_SHUF(R, bad.concat([g[0]]));
    return { kind, q: '단원에서 배운 내용으로 옳은 것은?', opts: ord, ans: ord.indexOf(g[0]), why: g[0], hint: g[1] };
  }
  const cv = FIN_CV[Math.floor(R() * FIN_CV.length)], good = FIN_NAMES[cv.a] + ' · ' + FIN_HN[cv.h];
  const mirror = FIN_NAMES[({ 0: 1, 1: 0, 2: 3, 3: 2 })[cv.a]] + ' · ' + FIN_HN[cv.h === 'abs' ? 'rel' : 'abs'];
  const same = FIN_NAMES[cv.a] + ' · ' + FIN_HN[cv.h === 'abs' ? 'rel' : 'abs'];
  const other = FIN_NAMES[cv.a === 0 ? 2 : cv.a === 2 ? 0 : cv.a === 1 ? 3 : 1] + ' · ' + FIN_HN[cv.h];
  const ord = FIN_SHUF(R, [good, mirror, same, other]);
  return { kind: 'curve', cv, q: '노란색으로 표시한 구간에서 일어나는 변화와 열의 출입은?', opts: ord, ans: ord.indexOf(good),
    why: '온도가 일정한 구간은 ' + FIN_NAMES[cv.a] + ' · ' + FIN_HN[cv.h] + ' 중이에요. 상태가 변하는 동안 온도가 일정해요.',
    hint: cv.h === 'abs' ? '곡선 앞뒤의 상태를 보고, 고체→액체인지 액체→기체인지 찾아요. 열을 계속 주고 있어요.' : '곡선 앞뒤의 상태를 보고, 기체→액체인지 액체→고체인지 찾아요. 열이 계속 나가고 있어요.' };
}
const FIN = { gate: true, id: 'boss', n: 8, title: '상태 변화 대왕 최종전', link: '8차시 열의 이용과 단원 정리',
  how: '반 전체가 단원의 마지막 보스 「상태 변화 대왕」과 싸워요. 생활 속 사례, 주위의 온도, 단원 정리 문제가 나와요. 알맞은 것을 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 곡선을 읽는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 곡선은 모양만 나타낸 그림이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 서리가 생기는 것을 열 흡수로 골랐는데 기체가 고체로 바로 변하는 승화는 열을 방출해요. 다음엔 입자 배열이 규칙적으로 바뀌는지부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !FIN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !FIN._hooked) { FIN._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== FIN._lastHp) { FIN._lastHp = h; FIN._fresh = true; } }); }
    FIN._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + FIN_TEAM[this.team] + ' ' + FIN_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (FIN._fresh) { FIN._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 상태 변화 대왕을 물리쳤어요!' : '상태 변화 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (FIN._pracDone) return; FIN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'curve' : FIN_KIND[(this.team + this.qn) % 3];
    this.q = FIN_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'curve', st = FIN_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.2; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('상태 변화 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  king(x, y, s, f, t) { const wob = Math.sin(t * 3) * 3 * s, hot = f > .35;
    cx.fillStyle = hot ? '#ff7a45' : '#ffb27a'; cx.strokeStyle = '#8a2f12'; cx.lineWidth = 3 * s;
    cx.beginPath(); cx.moveTo(x - 38 * s, y + 30 * s); cx.quadraticCurveTo(x - 40 * s, y - 24 * s + wob, x, y - 26 * s + wob); cx.quadraticCurveTo(x + 40 * s, y - 24 * s + wob, x + 38 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ffd60a'; cx.strokeStyle = '#a07a00'; cx.beginPath(); cx.moveTo(x - 22 * s, y - 22 * s + wob); cx.lineTo(x - 22 * s, y - 40 * s + wob); cx.lineTo(x - 10 * s, y - 30 * s + wob); cx.lineTo(x, y - 44 * s + wob); cx.lineTo(x + 10 * s, y - 30 * s + wob); cx.lineTo(x + 22 * s, y - 40 * s + wob); cx.lineTo(x + 22 * s, y - 22 * s + wob); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#fff'; [[-12, 0], [12, 0]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 6.5 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#3a1608'; [[-11, 2], [13, 2]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#3a1608'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.arc(x, y + 14 * s + wob, 7 * s, .15 * Math.PI, .85 * Math.PI); cx.stroke(); },
  curve(cv, x, y, w, h) {
    cx.fillStyle = 'rgba(255,255,255,.04)'; FIN_RR(x, y, w, h, 14); cx.fill();
    text(cv.title, x + w / 2, y + 40, '#fff', 30, 'center'); text(cv.sub, x + w / 2, y + 70, '#c9d3df', 22, 'center');
    const ax = x + 70, ay = y + 96, aw = w - 110, ah = h - 160, P = cv.pts.map((p) => [ax + aw * p[0], ay + ah * (1 - p[1])]);
    cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax, ay - 8); cx.lineTo(ax, ay + ah + 8); cx.lineTo(ax + aw + 12, ay + ah + 8); cx.stroke();
    text('온도', ax - 12, ay + 6, '#aeb8c6', 20, 'right'); text('시간', ax + aw + 6, ay + ah + 36, '#aeb8c6', 20, 'right');
    cx.lineCap = 'round';
    for (let k = 0; k < 5; k++) { const hi = k === cv.hi; cx.strokeStyle = hi ? '#ffd60a' : 'rgba(255,255,255,.65)'; cx.lineWidth = hi ? 11 : 6; cx.beginPath(); cx.moveTo(P[k][0], P[k][1]); cx.lineTo(P[k + 1][0], P[k + 1][1]); cx.stroke(); }
    const m = [(P[cv.hi][0] + P[cv.hi + 1][0]) / 2, (P[cv.hi][1] + P[cv.hi + 1][1]) / 2];
    text('★ 표시한 구간', m[0], m[1] + (cv.pts[cv.hi][1] > .5 ? -26 : 44), '#ffd60a', 22, 'center');
    text('입자 모형 · 눈금 없는 그림', x + w / 2, y + h - 14, '#8e97a5', 17, 'center'); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; FIN_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'heat') { const L = this.wrap(q.c.t, 560, 44); L.forEach((ln, i) => text(ln, 336, 270 + (i - (L.length - 1) / 2) * 62, '#fff', 44, 'center')); text('생활 속 사례', 336, 110, '#ffd60a', 26, 'center'); text('이름과 열의 출입을 골라요', 336, 520, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'warm') { text(q.up ? '주위의 온도가' : '주위의 온도가', 336, 190, '#c9d3df', 30, 'center'); text(q.up ? '높아지는 것은?' : '낮아지는 것은?', 336, 290, q.up ? '#ff9f6a' : '#7ab8ff', 64, 'center');
      text(q.up ? '▲' : '▼', 336, 440, q.up ? '#ff9f6a' : '#7ab8ff', 110, 'center'); text('생활 속 사례를 골라요', 336, 530, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'unit') { text('단원 정리', 336, 150, '#ffd60a', 28, 'center'); text('옳은 설명은?', 336, 270, '#fff', 64, 'center');
      ['고체', '액체', '기체'].forEach((n, i) => { cx.fillStyle = 'rgba(255,255,255,.1)'; FIN_RR(96 + i * 176, 340, 144, 80, 14); cx.fill(); text(n, 168 + i * 176, 392, '#fff', 30, 'center'); });
      cx.strokeStyle = '#7ab8ff'; cx.fillStyle = '#7ab8ff'; cx.lineWidth = 5; [0, 1].forEach((i) => { cx.beginPath(); cx.moveTo(244 + i * 176, 366); cx.lineTo(264 + i * 176, 366); cx.stroke(); });
      text('열을 흡수 ▶  ◀ 열을 방출', 336, 480, '#c9d3df', 24, 'center'); }
    else this.curve(q.cv, 24, 60, 624, 524);
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; FIN_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.king(730, 108, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '상태 변화 대왕을 물리쳤어요!' : '상태 변화 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; FIN_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { FIN_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? FIN_TEAM[this.team] + ' ' + FIN_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = (q.kind === 'curve' ? '★ ' : '') + q.q, col = q.kind === 'curve' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 24);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 208 + i * 32, col, 24, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; FIN_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      let px = 24, L = this.wrap(lab, 372, px); if (L.length > 1 && q.kind !== 'heat' && q.kind !== 'curve') { px = 21; L = this.wrap(lab, 372, px); } if (L.length > 2) { px = 18; L = this.wrap(lab, 372, px); }
      if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + 36 + px * .4, '#fff', px, 'center'); else { const lh = px + 5, y0 = bt.y + bt.h / 2 - (L.length - 1) * lh / 2 + px * .35; L.slice(0, 3).forEach((ln, j) => text(ln, bt.x + bt.w / 2, y0 + j * lh, '#fff', px, 'center')); }
      if (ok && isA) text('✓', bt.x + bt.w - 24, bt.y + 46, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.boss = function () {
  const nm = { heat: '사례 보고 변화 이름과 열의 출입 찾기', warm: '주위의 온도가 변하는 사례 찾기', unit: '단원 내용 설명 고르기', curve: '곡선에서 상태 변화 구간 읽기' },
    tip = { heat: '입자 배열이 불규칙해지는 변화(융해·기화·고체→기체 승화)는 열 흡수, 규칙적으로 바뀌는 변화(응고·액화·기체→고체 승화)는 열 방출이에요.',
      warm: '열을 방출하는 변화는 주위의 온도를 높이고, 열을 흡수하는 변화는 주위의 온도를 낮춰요.', unit: '입자의 수·크기·질량은 그대로이고, 거리·배열·움직일 수 있는 범위가 달라진다는 점부터 떠올려요.',
      curve: '온도가 일정한 구간은 상태가 변하는 중이에요. 앞뒤에 어떤 상태가 있는지 보고 이름을 정한 뒤, 열을 주는지 내보내는지 살펴요.' };
  let worst = null, wr = 0; Object.keys(FIN_ST).forEach((k) => { const s = FIN_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '배열이 불규칙해지면 열 흡수, 규칙적으로 바뀌면 열 방출이에요. 상태가 변하는 동안은 온도가 일정해요.' };
};
