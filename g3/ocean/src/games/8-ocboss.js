/* ---------- 수권과 해수의 순환 8차시 · 바다 대청소 보스전 (반 협동 보스전) ----------
   단원의 마지막 차시: 반 전체가 「플라스틱 섬 괴물」 한 마리와 싸운다. 한 문제 = 아래 세 종류 가운데 하나(모둠마다 시작 종류가 다르고 돌아감).
     가 ▲ 해류 지도: 지도에 표시한 해류가 흐르는 쪽 · 난류/한류 고르기 (답하기 전에는 화살표·움직이는 점선을 그리지 않음)
     나 ● 해류의 역할: 같은 위도 두 곳(A·B) 가운데 더 따뜻한 곳, 해류의 역할·바다 쓰레기에 대한 옳은 설명
     다 ■ 단원 정리: 수권·수자원·수온·염분·해류에서 옳은 설명 고르기
   맞히면 괴물 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   체력이 「마지막 한 방」 아래로 내려가면 모두에게 ★ 쓰레기가 해류를 따라 처음 닿는 곳(A~D)을 고르는 문제가 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 북태평양 아열대 순환은 시계 방향(북적도 해류 서쪽으로 · 쿠로시오 해류 북쪽으로 · 북태평양 해류 동쪽으로 · 캘리포니아 해류 남쪽으로).
   난류·한류는 쿠로시오·캘리포니아 해류에만 붙임(7차시 약속). 해류는 저위도의 남는 에너지를 고위도로 옮김. 쓰레기가 가운데로 모이는 까닭(자전)은 묻지 않음.
   해안선은 실제 모양(OC7, Natural Earth). */
const OB_SH = ['▲', '●', '■'], OB_TEAM = ['가', '나', '다'], OB_KIND = ['map', 'role', 'unit'];
const OB_ST = { map: [0, 0], role: [0, 0], unit: [0, 0], fin: [0, 0] };
const OB_DIR = ['서쪽으로', '북쪽으로', '동쪽으로', '남쪽으로'], OB_ALLDIR = ['동쪽으로', '서쪽으로', '남쪽으로', '북쪽으로'];
const OB_CN = ['북적도 해류', '쿠로시오 해류', '북태평양 해류', '캘리포니아 해류'];
const OB_ROK = [
  ['해류는 저위도의 남는 에너지를 고위도로 옮긴다.', '그래서 저위도의 에너지는 줄고 고위도의 에너지는 늘어요.'],
  ['난류는 따뜻한 바닷물을 고위도로 나른다.', '쿠로시오 해류가 그 예예요.'],
  ['한류는 차가운 바닷물을 저위도로 나른다.', '캘리포니아 해류가 그 예예요.'],
  ['해류의 순환이 변하면 기후가 변할 수 있다.', '해류가 나르는 에너지가 달라지기 때문이에요.'],
  ['해류가 순환하지 않으면 저위도는 더 더워진다.', '남는 에너지가 옮겨지지 않기 때문이에요.'],
  ['해류는 지구의 에너지를 재분배한다.', '남는 곳에서 부족한 곳으로 옮겨요.'],
  ['바다 쓰레기는 해류를 따라 이동한다.', '그래서 다른 나라 바닷가까지 가기도 해요.'],
  ['해류의 흐름으로 쓰레기가 갈 길을 예측할 수 있다.', '해류는 대체로 일정한 방향으로 흐르기 때문이에요.']
];
const OB_RNO = ['해류는 고위도의 열을 저위도로 옮겨 적도를 데운다.', '해류는 바닷물만 옮기고 열은 옮기지 않는다.', '해류가 순환하지 않으면 고위도가 더 따뜻해진다.',
  '해류는 열을 새로 만들어 바다 전체를 데운다.', '한류는 저위도에서 고위도로 흐른다.', '해류의 흐름이 바뀌어도 기후는 변하지 않는다.', '바다 쓰레기는 해류와 관계없이 아무 데로나 간다.', '바다 쓰레기는 늘 버린 곳에만 머문다.'];
const OB_UOK = [
  ['지구의 물은 대부분 해수이다.', '해수가 97 % 넘게 차지해요.'], ['담수 가운데 빙하가 가장 많다.', '그다음이 지하수예요.'],
  ['지하수는 하천수와 호수보다 훨씬 많다.', '바로 쓸 수 있는 담수의 대부분이 지하수예요.'], ['해수도 담수화하면 수자원으로 쓸 수 있다.', '짠맛을 없애면 쓸 수 있어요.'],
  ['혼합층은 바람이 물을 섞어 수온이 거의 일정하다.', '바람은 식히는 것이 아니라 섞어요.'], ['수온 약층은 깊어질수록 수온이 빠르게 낮아진다.', '혼합층과 심해층 사이의 층이에요.'],
  ['심해층은 위도와 관계없이 수온이 낮다.', '햇빛 에너지가 닿지 않아요.'], ['염분은 해수 1000 g에 녹아 있는 염류의 g 수이다.', '단위는 psu예요.'],
  ['증발량이 강수량보다 많은 바다는 염분이 높다.', '물만 날아가고 염류는 남아요.'], ['큰 강물이 흘러드는 바다는 염분이 낮다.', '황해가 그 예예요.'],
  ['해수면 수온은 대체로 저위도가 고위도보다 높다.', '저위도가 태양 에너지를 더 많이 받아요.']
];
const OB_UNO = ['담수 가운데 하천수와 호수가 가장 많다.', '바닷물은 수자원으로 쓸 수 없다.', '빗물은 언제나 깨끗해서 바로 마셔도 된다.', '바람은 혼합층의 물을 차갑게 식힌다.',
  '심해층은 저위도일수록 따뜻하다.', '염분은 어느 바다에서나 똑같다.', '강물이 많이 흘러드는 바다는 염분이 높다.', '적도가 따뜻한 것은 태양과의 거리가 가까워서이다.', '수온 약층은 깊이에 따라 수온이 일정하다.', '지하수는 땅속 동굴을 흐르는 강이다.'];
const OB_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const OB_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const OB_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let OB_MAP = null, OB_LOOP = null;
const obMap = () => { if (!OB_MAP && window.OC7) OB_MAP = OC7.Map(24, 140, 624, 112, 254, 0, 60); return OB_MAP; };
const obLoop = () => { if (OB_LOOP || !window.OC7) return OB_LOOP; const P = []; OC7.CUR.forEach((cu) => cu.p.forEach((q, i) => { if (i || !P.length) P.push(q); }));
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); OB_LOOP = { P, L, tot: L[L.length - 1] }; return OB_LOOP; };
const obAt = (u) => { const Lp = obLoop(); u = ((u % 1) + 1) % 1; const d = u * Lp.tot; let i = 1; while (i < Lp.L.length - 1 && Lp.L[i] < d) i++; const f = (d - Lp.L[i - 1]) / (Lp.L[i] - Lp.L[i - 1] || 1), a = Lp.P[i - 1], b = Lp.P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
function OB_Q(kind, seed) {
  const R = OB_RNG(seed * 7919 + 47);
  if (kind === 'map') {
    const ci = Math.floor(R() * 4), kindQ = (ci === 1 || ci === 3) && R() < .5;
    if (kindQ) { const good = ci === 1 ? '난류' : '한류', ord = OB_SHUF(R, ['난류', '한류']);
      return { kind, ci, q: '노란색으로 표시한 해류는 난류일까, 한류일까?', opts: ord, ans: ord.indexOf(good),
        why: OB_CN[ci] + '는 ' + (ci === 1 ? '저위도의 따뜻한 물을 고위도로 나르는 난류' : '고위도의 차가운 물을 저위도로 나르는 한류') + '예요.',
        hint: '이 해류가 저위도에서 오는지, 고위도에서 오는지 생각해 봐요.' }; }
    const good = OB_DIR[ci], ord = OB_SHUF(R, OB_ALLDIR);
    return { kind, ci, q: '노란색으로 표시한 해류가 흐르는 쪽은?', opts: ord, ans: ord.indexOf(good), why: OB_CN[ci] + '는 ' + good + ' 흘러요. 북태평양 해류들은 시계 방향으로 이어져요.',
      hint: '저위도에는 무역풍(동 → 서), 중위도에는 편서풍(서 → 동)이 불어요. 육지에 막히면 이어서 돌아요.' };
  }
  if (kind === 'role') {
    if (R() < .4) { const la = 30 + Math.floor(R() * 10), wA = R() < .5, ord = ['A', 'B', '두 곳이 같다'];
      return { kind, sub: 'ab', la, wA, q: '같은 위도의 A와 B 가운데 해수면 수온이 더 높은 곳은?', opts: ord, ans: wA ? 0 : 1,
        why: '서쪽(아시아 쪽)은 난류인 쿠로시오 해류가 저위도의 따뜻한 물을 날라 와서 더 따뜻해요.', hint: '서쪽과 동쪽 바닷가를 따라 흐르는 해류가 어디에서 오는지 떠올려 봐요.' }; }
    const g = OB_ROK[Math.floor(R() * OB_ROK.length)], bad = OB_SHUF(R, OB_RNO).slice(0, 3), ord = OB_SHUF(R, bad.concat([g[0]]));
    return { kind, sub: 'st', q: '해류의 역할로 옳은 것은?', opts: ord, ans: ord.indexOf(g[0]), why: g[0] + ' ' + g[1], hint: '해류는 열을 만들지 않고, 남는 곳에서 부족한 곳으로 옮겨요.' };
  }
  if (kind === 'unit') { const g = OB_UOK[Math.floor(R() * OB_UOK.length)], bad = OB_SHUF(R, OB_UNO).slice(0, 3), ord = OB_SHUF(R, bad.concat([g[0]]));
    return { kind, q: '단원에서 배운 내용으로 옳은 것은?', opts: ord, ans: ord.indexOf(g[0]), why: g[0] + ' ' + g[1], hint: '수권의 물, 수온의 층, 염분, 해류를 하나씩 떠올려 봐요.' }; }
  /* 마지막 한 방: ★ 에서 해류를 따라 처음 닿는 곳 (시계 방향) */
  const u0 = R(), spots = [{ u: u0 + .12, ok: 1 }, { u: u0 + .32 }, { u: u0 - .12 }, { u: u0 + .56 }].map((s) => ({ p: obAt(s.u), ok: !!s.ok }));
  const ord = OB_SHUF(R, spots), L = ['A', 'B', 'C', 'D'];
  return { kind: 'fin', star: obAt(u0), spots: ord, q: '★의 쓰레기가 해류를 따라 처음 닿는 곳은?', opts: L, ans: ord.findIndex((s) => s.ok),
    why: '북태평양 해류는 시계 방향으로 이어져 돌아요. ★에서 시계 방향으로 가장 먼저 만나는 곳이에요.', hint: '해류 길이 시계 방향으로 돈다는 것을 떠올리고 ★에서 따라가 봐요.' };
}
const OBG = { gate: true, id: 'ocboss', n: 8, title: '바다 대청소 보스전', link: '8차시 해류의 역할과 단원 정리',
  how: '반 전체가 단원의 마지막 보스 「플라스틱 섬 괴물」과 싸워요. 해류 지도, 해류의 역할, 단원 정리 문제가 나와요. 알맞은 것을 오른쪽에서 골라요. 맞히면 괴물 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 쓰레기가 해류를 따라 처음 닿는 곳을 고르는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 해안선은 실제 모양이고, 해류의 폭은 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 캘리포니아 해류를 난류로 골랐는데, 고위도에서 차가운 물을 나르니 한류였어요. 다음엔 해류가 어느 위도에서 오는지부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !OBG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !OBG._hooked) { OBG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== OBG._lastHp) { OBG._lastHp = h; OBG._fresh = true; } }); }
    OBG._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 물음을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + OB_TEAM[this.team] + ' ' + OB_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (OBG._fresh) { OBG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 플라스틱 섬 괴물을 물리쳤어요!' : '플라스틱 섬 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (OBG._pracDone) return; OBG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : OB_KIND[(this.team + this.qn) % 3];
    this.q = OB_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  nb() { return this.q ? this.q.opts.length : 4; },
  btn(i) { const n = this.nb(), h = n <= 2 ? 120 : n === 3 ? 96 : 72, g = n <= 2 ? 24 : 10; return { x: 676, y: 262 + i * (h + g), w: 408, h }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.nb(); i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = OB_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.4; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('플라스틱 섬 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  monster(x, y, s, f, t) { const wob = Math.sin(t * 2.6) * 3 * s;
    cx.fillStyle = 'rgba(190,225,235,.9)'; cx.strokeStyle = '#2b5d7a'; cx.lineWidth = 3 * s;
    cx.beginPath(); cx.moveTo(x - 42 * s, y + 28 * s); cx.quadraticCurveTo(x - 46 * s, y - 20 * s + wob, x - 10 * s, y - 28 * s + wob); cx.quadraticCurveTo(x + 30 * s, y - 34 * s + wob, x + 42 * s, y + 4 * s); cx.quadraticCurveTo(x + 46 * s, y + 28 * s, x + 30 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.ellipse(x + 24 * s, y - 18 * s + wob, 9 * s, 7 * s, .4, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(245,245,245,.9)'; cx.beginPath(); cx.moveTo(x - 34 * s, y + 6 * s); cx.lineTo(x - 22 * s, y + 18 * s); cx.lineTo(x - 36 * s, y + 24 * s); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [[-12, -4], [10, -6]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 7 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#102030'; [[-11, -3], [11, -5]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3.2 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#102030'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.moveTo(x - 10 * s, y + 12 * s + wob); cx.quadraticCurveTo(x, y + 6 * s + wob, x + 10 * s, y + 12 * s + wob); cx.stroke();
    cx.globalAlpha = .6 + .4 * f; cx.strokeStyle = '#30d158'; cx.lineWidth = 2 * s; cx.beginPath(); cx.moveTo(x - 30 * s, y - 20 * s + wob); cx.quadraticCurveTo(x - 40 * s, y - 40 * s, x - 26 * s, y - 46 * s); cx.stroke(); cx.globalAlpha = 1; },
  mapPanel(q) { const m = obMap(); if (!m) { text('지도를 불러오는 중', 336, 300, '#fff', 24, 'center'); return; }
    cx.save(); cx.beginPath(); cx.rect(m.x, m.y, m.w, m.h); cx.clip(); cx.fillStyle = '#1f5f9e'; cx.fillRect(m.x, m.y, m.w, m.h); m.land(cx, '#5e7346', 'rgba(20,30,15,.6)');
    const ok = this.fb && this.fb.ok, line = (P, col, w, dash) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.setLineDash(dash || []); cx.beginPath(); P.forEach((p, i) => { const X = m.px(p[0]), Y = m.py(p[1]); if (i) cx.lineTo(X, Y); else cx.moveTo(X, Y); }); cx.stroke(); cx.setLineDash([]); };
    if (q.kind === 'map') { if (ok) OC7.drawCur(cx, m, OC7.CUR[q.ci], this.t, { kind: true, lw: 8 }); else { line(OC7.CUR[q.ci].p, 'rgba(0,0,0,.45)', 14); line(OC7.CUR[q.ci].p, '#ffd60a', 9); } }
    if (q.kind === 'fin') { if (ok) OC7.CUR.forEach((cu) => OC7.drawCur(cx, m, cu, this.t, { lw: 5, col: '#ffd60a' })); else line(obLoop().P, 'rgba(255,214,10,.7)', 6); }
    if (q.kind === 'role' && q.sub === 'ab') { if (ok) { OC7.drawCur(cx, m, OC7.CUR[1], this.t, { kind: true, lw: 6 }); OC7.drawCur(cx, m, OC7.CUR[3], this.t, { kind: true, lw: 6 }); }
      [[142, q.wA ? 'A' : 'B'], [233, q.wA ? 'B' : 'A']].forEach((s) => { const lon = s[0], nm = s[1], X = m.px(lon), Y = m.py(q.la); cx.fillStyle = '#f2f2f7'; OB_RR(X - 8, Y - 50, 16, 56, 8); cx.fill(); cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(X, Y + 8, 11, 0, 6.2832); cx.fill(); cx.fillRect(X - 3.5, Y - 34, 7, 40); text(nm, X + (lon < 180 ? 30 : -30), Y - 10, '#ffd60a', 34, 'center'); });
      cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(m.x, m.py(q.la)); cx.lineTo(m.x + m.w, m.py(q.la)); cx.stroke(); cx.setLineDash([]); }
    if (q.kind === 'fin') { const s = q.star; text('★', m.px(s[0]), m.py(s[1]) + 12, '#ff9f0a', 40, 'center');
      q.spots.forEach((p, i) => { const X = m.px(p.p[0]), Y = m.py(p.p[1]); cx.fillStyle = ok && i === q.ans ? '#30d158' : '#fff'; cx.beginPath(); cx.arc(X, Y, 17, 0, 6.2832); cx.fill(); text('ABCD'[i], X, Y + 8, '#0d1520', 22, 'center'); }); }
    cx.restore(); cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 2; cx.strokeRect(m.x, m.y, m.w, m.h);
    [0, 30, 60].forEach((l) => text(l + '°N', m.x + 6, m.py(l) + (l === 60 ? 20 : -6), 'rgba(255,255,255,.8)', 15, 'left'));
    text('북태평양', m.px(183), m.py(56) + 8, 'rgba(255,255,255,.75)', 20, 'center');
  },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; OB_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'map' || q.kind === 'fin' || (q.kind === 'role' && q.sub === 'ab')) { text(q.kind === 'map' ? '해류 지도 ▲' : q.kind === 'fin' ? '★ 마지막 한 방' : '해류의 역할 ●', 336, 96, q.kind === 'fin' ? '#ff9f0a' : '#ffd60a', 28, 'center'); this.mapPanel(q);
      text(q.kind === 'role' ? '점선 = 같은 위도' : q.kind === 'fin' ? '노란 길 = 북태평양의 해류' : '실제 해안선 · 해류의 폭은 과장', 336, 520, '#c9d3df', 22, 'center'); }
    else if (q.kind === 'role') { text('해류의 역할 ●', 336, 120, '#ffd60a', 28, 'center'); text('해류가 나르는 것은?', 336, 250, '#fff', 52, 'center');
      cx.fillStyle = '#ff8a7a'; cx.beginPath(); cx.arc(200, 380, 30, 0, 6.2832); cx.fill(); cx.fillStyle = '#7fd0ff'; cx.fillRect(442, 350, 60, 60);
      cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(250, 360); cx.lineTo(420, 360); cx.stroke(); cx.beginPath(); cx.moveTo(420, 400); cx.lineTo(250, 400); cx.stroke();
      text('따뜻한 물', 200, 450, '#ffb3ab', 22, 'center'); text('차가운 물', 472, 450, '#bfe6ff', 22, 'center'); text('옳은 설명을 골라요', 336, 530, '#c9d3df', 24, 'center'); }
    else { text('단원 정리 ■', 336, 130, '#ffd60a', 28, 'center'); text('옳은 설명은?', 336, 250, '#fff', 60, 'center');
      ['수권', '수온', '염분', '해류'].forEach((n, i) => { cx.fillStyle = ['#30d158', '#ff9f0a', '#bf5af2', '#ff6b5e'][i]; OB_RR(66 + i * 140, 330, 120, 80, 14); cx.fill(); text(n, 126 + i * 140, 382, '#fff', 30, 'center'); });
      text('1차시부터 7차시까지 배운 것', 336, 500, '#c9d3df', 24, 'center'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; OB_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.monster(730, 112, .95, f, this.t); else { cx.fillStyle = '#30d158'; cx.beginPath(); cx.arc(730, 108, 30, 0, 6.2832); cx.fill(); text('✓', 730, 120, '#fff', 34, 'center'); }
    text(b.hp <= 0 ? '플라스틱 섬 괴물을 물리쳤어요!' : '플라스틱 섬 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; OB_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { OB_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? OB_TEAM[this.team] + ' ' + OB_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = q.q, col = q.kind === 'fin' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 24);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 208 + i * 32, col, 24, 'left'));
    /* 고르기 단추 */
    const ok = this.fb && this.fb.ok;
    for (let i = 0; i < this.nb(); i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; OB_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      let px = lab.length <= 6 ? 32 : 24, L = this.wrap(lab, 372, px); if (L.length > 1) { px = 21; L = this.wrap(lab, 372, px); } if (L.length > 2) { px = 18; L = this.wrap(lab, 372, px); }
      if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + bt.h / 2 + px * .36, '#fff', px, 'center'); else { const lh = px + 5, y0 = bt.y + bt.h / 2 - (L.length - 1) * lh / 2 + px * .35; L.slice(0, 3).forEach((ln, j) => text(ln, bt.x + bt.w / 2, y0 + j * lh, '#fff', px, 'center')); }
      if (ok && isA) text('✓', bt.x + bt.w - 24, bt.y + bt.h / 2 + 10, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.ocboss = function () {
  const nm = { map: '해류 지도에서 방향·난류와 한류 찾기', role: '해류의 역할 설명 고르기', unit: '단원 내용 설명 고르기', fin: '쓰레기가 해류를 따라 닿는 곳 찾기' },
    tip = { map: '저위도는 무역풍으로 서쪽, 중위도는 편서풍으로 동쪽으로 흐르고, 육지에 막혀 시계 방향으로 이어져요. 저위도에서 오면 난류, 고위도에서 오면 한류예요.',
      role: '해류는 열을 만들지 않고 저위도의 남는 에너지를 고위도로 옮겨요. 같은 위도라면 난류가 흐르는 쪽이 더 따뜻해요.',
      unit: '지하수 > 하천수·호수, 혼합층은 바람이 섞음, 강물이 섞이면 염분이 낮음처럼 차시마다 핵심 한 줄을 떠올려요.',
      fin: '북태평양 해류는 시계 방향으로 돌아요. ★에서 시계 방향으로 한 칸씩 따라가 봐요.' };
  let worst = null, wr = 0; Object.keys(OB_ST).forEach((k) => { const s = OB_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '해류는 시계 방향으로 이어져 돌고, 저위도의 남는 에너지를 고위도로 옮겨요.' };
};
