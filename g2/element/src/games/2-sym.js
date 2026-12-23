/* ---------- 물질의 구성 2차시 · 뒤죽박죽 기호 괴물 (반 협동 보스전) ----------
   ▲ 바르게 쓴 기호 · ● 이름 철자를 보고 될 수 있는 기호 · ■ 쓰는 방법·유래, 마지막 한 방 ★ 세 원소를 한꺼번에.
   이름 철자와 이미 쓰는 기호를 화면에 보여 주므로 외우기 게임이 아니다. 60초, 처음 세 문제는 연습. */
const SY_STAT = { write: [0, 0], name: [0, 0], why: [0, 0], fin: [0, 0] };
const SY_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const SY_KIND = ['write', 'name', 'why'];
function SY_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const make = (good, bad) => { const o = shuf([good].concat(bad)); return { opts: o, ans: o.indexOf(good) }; };
  if (kind === 'write') {
    const e = [['염소', 'Chlorine', 'Cl'], ['칼슘', 'Calcium', 'Ca'], ['규소', 'Silicon', 'Si'], ['마그네슘', 'Magnesium', 'Mg'], ['알루미늄', 'Aluminium', 'Al'], ['아연', 'Zinc', 'Zn'], ['헬륨', 'Helium', 'He'], ['망가니즈', 'Manganese', 'Mn'], ['네온', 'Neon', 'Ne'], ['아르곤', 'Argon', 'Ar']][I(10)];
    const a = e[2];
    return Object.assign({ kind, big: e[0] + '  ' + e[1], q: '원소 기호를 바르게 쓴 것은?', sub: '대문자와 소문자를 살펴요', why: '첫 글자는 대문자, 둘째 글자는 소문자예요.', hint: '어느 글자가 크고 어느 글자가 작아야 할까요?' }, make(a, [a.toUpperCase(), a.toLowerCase(), a[0].toLowerCase() + a[1].toUpperCase()]));
  }
  if (kind === 'name') {
    const e = [['칼슘', 'Calcium', 'Ca', ['C', 'Cr'], 'C는 탄소가 쓰고 있어요'], ['염소', 'Chlorine', 'Cl', ['C', 'Ca'], 'C는 탄소, Ca는 칼슘이 쓰고 있어요'], ['규소', 'Silicon', 'Si', ['S', 'Sa'], 'S는 황이 쓰고 있어요'],
      ['네온', 'Neon', 'Ne', ['N', 'Na'], 'N은 질소가 쓰고 있어요'], ['알루미늄', 'Aluminium', 'Al', ['Au', 'Ar'], 'Au는 금이 쓰고 있어요'], ['구리', 'Cuprum (라틴어)', 'Cu', ['C', 'Co'], 'C는 탄소가 쓰고 있어요'],
      ['철', 'Ferrum (라틴어)', 'Fe', ['F', 'Ir'], 'F는 플루오린이 쓰고 있어요'], ['헬륨', 'Helium', 'He', ['H', 'Ha'], 'H는 수소가 쓰고 있어요'], ['마그네슘', 'Magnesium', 'Mg', ['Ng', 'Mk'], '첫 글자부터 살펴요']][I(9)];
    return Object.assign({ kind, big: e[0] + '  ' + e[1], q: '이 원소의 기호가 될 수 있는 것은?', sub: e[4], why: '첫 글자를 대문자로, 겹치면 이름 속 글자를 덧붙여요.', hint: '이름에 있는 글자인지, 이미 쓰는 기호는 아닌지 봐요.' }, make(e[2], e[3]));
  }
  if (kind === 'why') {
    const e = [['원소 기호를 쓰면 좋은 점은?', '나라가 달라도 통해요', ['원소의 색을 알 수 있어요', '원자 크기를 알 수 있어요']],
      ['철의 기호 Fe는 어디에서 왔을까?', '라틴어 이름 Ferrum', ['우리말 이름 철', '영어 이름 iron']],
      ['금의 기호 Au는 어디에서 왔을까?', '라틴어 이름 Aurum', ['영어 이름 gold', '우리말 이름 금']],
      ['첫 글자가 같은 원소는 어떻게 구별할까?', '소문자를 하나 덧붙여요', ['글자를 크게 써요', '숫자를 붙여요']],
      ['지금처럼 알파벳을 쓰자고 한 사람은?', '베르셀리우스', ['돌턴', '연금술사']],
      ['돌턴이 원소를 나타낸 방법은?', '원 안에 무늬나 글자', ['알파벳 두 글자', '숫자']],
      ['둘째 글자는 어떻게 정해질까?', '세계가 함께 약속해요', ['쓰는 사람 마음대로', '나라마다 따로']]][I(7)];
    return Object.assign({ kind, big: '', q: e[0], sub: '알맞은 것을 골라요', why: '원소 기호는 세계가 함께 쓰는 약속이에요.', hint: '기호를 왜, 어떻게 정했는지 떠올려요.' }, make(e[1], e[2]));
  }
  const g = [['탄소', 'Carbon', 'C'], ['칼슘', 'Calcium', 'Ca'], ['염소', 'Chlorine', 'Cl']];
  const txt = (f) => g.map((e, i) => f(e[2], i)).join(' · ');
  return Object.assign({ kind: 'fin', big: 'Carbon · Calcium · Chlorine', q: '탄소 · 칼슘 · 염소 순서로 모두 바른 것은?', sub: '한 글자라도 틀리면 안 돼요', why: 'C, Ca, Cl — 대문자 하나, 덧붙인 글자는 소문자예요.', hint: '둘째 글자의 크기를 하나씩 봐요.' },
    make(txt((a) => a), [txt((a) => a.toUpperCase()), txt((a) => a.toLowerCase())]));
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="sym"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="sym"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const SYG = { gate: true, id: 'sym', n: 2, title: '뒤죽박죽 기호 괴물', link: '2차시 원소를 나타내는 약속',
  how: '반 전체가 글자를 뒤섞는 기호 괴물과 싸워요. 이름의 철자를 보고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 급해서 CL을 눌렀어요. 둘째 글자는 작게 쓴다는 걸 먼저 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SYG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SYG._hooked) { SYG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SYG._lastHp) { SYG._lastHp = h; SYG._fresh = true; } }); }
    SYG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (SYG._fresh) { SYG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 기호 괴물을 물리쳤어요!' : '기호 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SYG._pracDone) return; SYG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : SY_KIND[(this.team + this.qn) % 3];
    let q, n = 0; do { q = SY_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0) + n * 977); n++; } while (kind !== 'fin' && this.q && q.q + q.big === this.q.q + this.q.big && n < 8);
    this.q = q; this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length; if (this.q.kind === 'fin' || this.q.kind === 'why') return { x: 140, y: 318 + i * 94, w: 820, h: 82 }; const w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 424, w, h: 150 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = SY_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('기호 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-12, -16, 4, 0, 0, 56); g.addColorStop(0, '#c9a7ff'); g.addColorStop(1, '#5a2f9e'); cx.fillStyle = g; cx.beginPath();
    for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.2832, r = 46 + Math.sin(a * 5 + t * 3) * 6; cx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } cx.fill();
    cx.fillStyle = '#fff'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -10, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-18, 18); cx.quadraticCurveTo(0, 6, 18, 18); cx.stroke();
    cx.fillStyle = '#ffd60a'; cx.font = '900 24px Pretendard Variable, sans-serif'; cx.textAlign = 'center';
    [['a', -52, -28], ['B', 52, -22], ['c', 46, 40]].forEach((l, i) => cx.fillText(l[0], l[1], l[2] + Math.sin(t * 3 + i * 2) * 5)); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; SY_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 112); cx.scale(.62, .62); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '기호 괴물을 물리쳤어요!' : '기호 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; SY_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { SY_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    const list = q.kind === 'fin' || q.kind === 'why';
    text(q.q, 550, list ? 228 : 214, '#fff', 36, 'center'); text(q.sub, 550, list ? 280 : 262, '#ffd60a', 28, 'center');
    if (!list) { cx.fillStyle = '#16253a'; SY_RR(140, 290, 820, 110, 16); cx.fill(); text(q.big, 550, 362, '#cfe0ff', 48, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; SY_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + (list ? 54 : 102), '#fff', list ? 36 : 72, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.sym = function () {
  const nm = { write: '대·소문자 쓰기', name: '이름에서 기호 찾기', why: '쓰는 까닭과 유래', fin: '한꺼번에 확인' },
    tip = { write: '첫 글자는 대문자, 둘째 글자는 소문자예요.', name: '이름 속 글자인지, 이미 쓰는 기호는 아닌지 봐요.', why: '세계 공통의 약속이라는 점을 떠올려요.', fin: '기호를 한 글자씩 천천히 확인해요.' };
  let worst = null, wr = 0; Object.keys(SY_STAT).forEach((k) => { const s = SY_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '기호 쓰는 약속을 잘 살폈어요.' };
};
