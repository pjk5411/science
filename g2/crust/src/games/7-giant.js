/* ---------- 지권의 변화 7차시 · 바위 거인 흙 만들기 (반 협동 보스전) ----------
   반 전체가 「바위 거인」 하나를 함께 흙으로 만든다. 카드를 끌어 거인에게 던져 맞히면 거인의 바위가 떨어져 나가 흙이 쌓이고 풀이 자란다.
   (1차시 보전과 다르게: 누르기가 아니라 끌어 던지기, 보스가 눈앞에서 부서져 흙이 됨)
   모둠마다 시작 종류가 다르고 돌아감.
     가 ▲ 까닭: 바위에 일어난 일을 보고 원인 카드(물이 얾 · 식물 뿌리 · 공기 속 산소 · 물이 녹임) 던지기
     나 ● 가리기: 풍화인 것과 아닌 것(옮기기 · 굳기 · 식기 · 열과 압력)
     다 ■ 흙: 토양이 만들어지는 층과 순서
   마지막 한 방 ★ 흙이 생기는 순서대로 카드 네 장 던지기(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html). 수업에 연결되지 않으면 혼자 쓰는 작은 거인.
   과학 약속: 풍화 = 지표의 암석이 잘게 부서지고 성분이 변함(옮기기·굳기·변성은 아님). 토양은 바위 → 조각·모래 → 겉흙 → 속흙.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
const GI_SH = ['▲', '●', '■'], GI_TEAM = ['가', '나', '다'], GI_KIND = ['cause', 'judge', 'soil'];
const GI_ST = { cause: [0, 0], judge: [0, 0], soil: [0, 0], fin: [0, 0] };
const GI_TOOL = { ice: '물이 얼 때', root: '식물 뿌리', air: '공기 속 산소', water: '물에 녹음', yes: '풍화예요', no: '풍화가 아니에요', rock: '바위', frag: '바위 조각·모래', top: '겉흙', sub: '속흙' };
const GI_CAUSE = [['ice', '겨울을 지날 때마다 바위틈이 점점 벌어져요', ''], ['ice', '높은 산에서 낮에 녹은 눈이 밤마다 틈 속에서 다시 얼어요', ''], ['ice', '', 'vIce'],
  ['root', '바위 위에서 자란 나무 밑으로 바위가 갈라졌어요', ''], ['root', '길바닥 틈의 나무 둘레에서 돌바닥이 들려 올라와요', ''], ['root', '', 'vRoot'],
  ['air', '철이 든 암석의 겉이 붉게 변하고 부슬부슬해졌어요', ''], ['air', '갓 깬 면은 검은데 오래 드러난 겉은 붉은 갈색이에요', ''], ['air', '', 'vRed'],
  ['water', '석회암 지대의 땅속에 커다란 동굴이 생겼어요', ''], ['water', '빗물이 오래 흐른 석회암 겉에 홈과 구멍이 파였어요', ''], ['water', '', 'vCave']];
const GI_WHY = { ice: '물은 얼면 부피가 커져 틈을 벌려요.', root: '식물의 뿌리가 자라며 바위틈을 넓혀요.', air: '공기 속 산소와 반응하면 붉게 변하고 약해져요.', water: '물(지하수)은 석회암을 녹여요.' };
const GI_JUDGE = [['yes', '나무뿌리가 자라며 바위틈을 벌려요'], ['yes', '바위틈의 물이 얼어 바위가 갈라져요'], ['yes', '바위 겉이 산소와 반응해 붉게 부스러져요'], ['yes', '지하수가 석회암을 녹여요'], ['yes', '낮과 밤의 온도 차가 되풀이되어 바위 겉에 금이 가요'],
  ['no', '강물이 모래를 바다로 실어 날라요', '옮기는 것(운반)은 풍화가 아니에요.'], ['no', '바다 밑의 퇴적물이 눌려 굳어요', '눌려 굳으면 퇴적암이 돼요.'], ['no', '마그마가 식어 굳어요', '마그마가 식으면 화성암이 돼요.'], ['no', '땅속 암석이 높은 열과 압력을 받아 변해요', '열·압력으로 변하면 변성암이에요.'], ['no', '바람에 날린 모래가 다른 곳에 쌓여요', '옮겨 쌓이는 것은 풍화가 아니에요.']];
const GI_SOIL = [['rock', '흙이 생기기 전, 가장 먼저 있던 것은?'], ['frag', '바위가 갈라져 부서지면 생기는 것은?'], ['top', '생물의 흔적이 섞여 식물이 잘 자라는 층은?'], ['sub', '물에 씻겨 내려온 진흙이 쌓인 층은?'], ['sub', '네 가지 가운데 가장 나중에 생기는 것은?'], ['sub', '겉흙 바로 아래에 놓이는 층은?'],
  ['rock', '', 0], ['frag', '', 1], ['top', '', 2], ['sub', '', 3]];
const GI_LAYW = { rock: '단단한 바위가 가장 먼저 있었어요.', frag: '바위가 부서지면 조각과 모래가 돼요.', top: '생물의 흔적이 섞인 겉흙에서 식물이 자라요.', sub: '속흙은 겉흙에서 씻겨 내려온 것이 쌓여 가장 나중에 생겨요.' };
const GI_ORDER = ['rock', 'frag', 'top', 'sub'];
const GI_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const GI_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const GI_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const GI_H = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function GI_Q(kind, seed) {
  const R = GI_RNG(seed * 7919 + 77);
  if (kind === 'cause') { const it = GI_CAUSE[Math.floor(R() * GI_CAUSE.length)], opts = GI_SHUF(R, ['ice', 'root', 'air', 'water']);
    return { kind, text: it[1], view: it[2], q: '이 바위를 바꾼 것은?', opts, ans: it[0], why: GI_WHY[it[0]], hint: '얼음·뿌리·산소·물 가운데, 바위에 무엇이 닿아 있었는지 봐요.' }; }
  if (kind === 'judge') { const it = GI_JUDGE[Math.floor(R() * GI_JUDGE.length)];
    return { kind, text: it[1], q: '이것은 풍화일까?', opts: ['yes', 'no'], ans: it[0], why: it[0] === 'yes' ? '바위가 부서지거나 성분이 변해요. 풍화예요.' : it[2], hint: '바위가 그 자리에서 부서지거나 성분이 변하면 풍화예요.' }; }
  if (kind === 'soil') { const it = GI_SOIL[Math.floor(R() * GI_SOIL.length)], pic = it[2] != null;
    return { kind, text: it[1], lay: pic ? it[2] : null, q: pic ? '밝게 표시한 층은?' : it[1], opts: ['rock', 'frag', 'top', 'sub'], ans: it[0], why: GI_LAYW[it[0]], hint: '바위 → 조각·모래 → 겉흙 → 속흙 순서로 생겨요.' }; }
  return { kind: 'fin', q: '★ 생긴 순서대로 네 장을 던져요', opts: GI_SHUF(R, ['rock', 'frag', 'top', 'sub']), ans: null, step: 0, why: '바위 → 바위 조각·모래 → 겉흙 → 속흙 순서예요.', hint: '속흙은 겉흙에서 씻겨 내려와 생겨요.' };
}
/* 카드 그림 기호 */
function GI_icon(k, x, y, s) {
  cx.save(); cx.translate(x, y); cx.scale(s, s); cx.lineCap = 'round';
  const dot = (a, b, r, col) => { cx.fillStyle = col; cx.beginPath(); cx.arc(a, b, r, 0, 6.2832); cx.fill(); };
  if (k === 'ice') { cx.strokeStyle = '#cfeeff'; cx.lineWidth = 3.4; for (let i = 0; i < 6; i++) { const a = i * 1.0472, c = Math.cos(a), n = Math.sin(a); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(c * 20, n * 20); cx.moveTo(c * 11, n * 11); cx.lineTo(c * 11 + Math.cos(a + .8) * 8, n * 11 + Math.sin(a + .8) * 8); cx.moveTo(c * 11, n * 11); cx.lineTo(c * 11 + Math.cos(a - .8) * 8, n * 11 + Math.sin(a - .8) * 8); cx.stroke(); } }
  else if (k === 'root') { cx.strokeStyle = '#d9a870'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(0, -6); cx.lineTo(0, 12); cx.lineTo(-2, 22); cx.stroke(); cx.lineWidth = 3; cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(-12, 4, -16, 18); cx.moveTo(0, 4); cx.quadraticCurveTo(12, 8, 17, 19); cx.stroke(); cx.fillStyle = '#7cc24f'; cx.beginPath(); cx.ellipse(-9, -14, 11, 6, .6, 0, 6.2832); cx.ellipse(9, -16, 11, 6, -.6, 0, 6.2832); cx.fill(); }
  else if (k === 'air') { dot(-9, -4, 11, '#f0685a'); dot(7, -4, 11, '#f0685a'); dot(-12, -8, 3.5, '#ffd9d4'); dot(4, -8, 3.5, '#ffd9d4'); dot(8, 14, 7, '#f0685a'); dot(18, 14, 7, '#f0685a'); }
  else if (k === 'water') { cx.fillStyle = '#54b3f0'; cx.beginPath(); cx.moveTo(0, -22); cx.bezierCurveTo(8, -8, 15, 0, 15, 7); cx.arc(0, 7, 15, 0, Math.PI); cx.bezierCurveTo(-15, 0, -8, -8, 0, -22); cx.fill(); dot(-5, 7, 4, '#e6f6ff'); }
  else if (k === 'yes') { cx.strokeStyle = '#30d158'; cx.lineWidth = 6; cx.beginPath(); cx.arc(0, 0, 17, 0, 6.2832); cx.stroke(); }
  else if (k === 'no') { cx.strokeStyle = '#ff6b6b'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(-15, -15); cx.lineTo(15, 15); cx.moveTo(15, -15); cx.lineTo(-15, 15); cx.stroke(); }
  else if (k === 'rock') { cx.fillStyle = '#b9aca0'; cx.beginPath(); cx.moveTo(-21, 17); cx.lineTo(-17, -6); cx.lineTo(-3, -18); cx.lineTo(14, -12); cx.lineTo(22, 17); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(60,40,30,.6)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(-3, -18); cx.lineTo(0, 2); cx.lineTo(-8, 17); cx.moveTo(0, 2); cx.lineTo(16, 8); cx.stroke(); }
  else if (k === 'frag') { [[-12, 9, 9], [6, 10, 11], [-2, -6, 8], [15, -3, 6], [-18, -4, 5]].forEach((p, i) => dot(p[0], p[1], p[2], ['#c9b7a6', '#9b8d80', '#b58f7a'][i % 3])); }
  else if (k === 'top') { cx.fillStyle = '#5b3d25'; GI_RR(-22, 0, 44, 18, 5); cx.fill(); cx.strokeStyle = '#7cc24f'; cx.lineWidth = 3; cx.beginPath(); for (let i = -2; i <= 2; i++) { cx.moveTo(i * 8, 0); cx.quadraticCurveTo(i * 9, -10, i * 11, -18 + Math.abs(i) * 4); } cx.stroke(); }
  else { cx.fillStyle = '#5b3d25'; GI_RR(-22, -18, 44, 13, 4); cx.fill(); cx.fillStyle = '#c47a42'; GI_RR(-22, -4, 44, 22, 5); cx.fill(); [[-10, 5], [2, 10], [12, 3]].forEach((p) => dot(p[0], p[1], 3, '#e9b47c')); }
  cx.restore();
}
/* 거인 몸 조각: 떨어지는 순서대로 [중심x, 중심y, 반지름x, 반지름y] (발 가운데가 0,0) */
const GI_PART = [[168, -128, 40, 42], [-168, -128, 40, 42], [138, -198, 28, 50], [-138, -198, 28, 50], [112, -276, 42, 48], [-112, -276, 42, 48], [0, -432, 34, 22], [0, -372, 60, 54], [0, -286, 98, 56], [0, -200, 80, 48],
  [0, -138, 72, 40], [58, -62, 40, 64], [-58, -62, 40, 64]];
const GI_REMOV = 11;   /* 다리 두 개는 마지막까지 남음 */
function GI_partImg(i) {
  if (!window.CR7) return null;
  const p = GI_PART[i], P = []; for (let k = 0; k < 11; k++) { const a = k * 6.2832 / 11 + GI_H(i) * 2, q = .9 + .22 * GI_H(i * 13 + k); P.push([p[0] + Math.cos(a) * p[2] * q, p[1] + Math.sin(a) * p[3] * q]); }
  return CR7.block('gi' + i, CR7.jag(P, 5, i + 50, 20), i % 3 === 0 ? 'gray' : 'granite', 50 + i, 1.4, { facet: 30 });
}
const GING = { gate: true, id: 'giant', n: 7, title: '바위 거인 흙 만들기', link: '7차시 풍화와 토양',
  how: '반 전체가 바위 거인 하나를 함께 흙으로 만들어요. 알맞은 카드를 손가락으로 끌어 거인에게 던져요(카드를 누른 뒤 거인을 눌러도 돼요). 맞히면 거인이 부서져 흙이 쌓이고, 틀리면 조금 되살아나요. 거의 다 부서지면 흙이 생기는 순서를 던지는 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방은 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 모래가 강물에 실려 가는 것을 풍화로 골랐는데, 옮기는 것은 풍화가 아니었어요. 다음엔 그 자리에서 부서지는지부터 볼래요.',
  /* 시작 전 화면: 거인을 보여 주고 하는 방법을 크게 */
  cover() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    this.t = 0; this.shown = 0; this.gone = []; this.shake = 0; this.drag = null; this.sel = null; this.fb = null; this.prac = true;
    this.arena({ hp: 14, max: 14, fin: 3, live: false });
    text('바위 거인 흙 만들기', 811, 150, '#fff', 42, 'center');
    ['① 물음을 읽어요', '② 알맞은 카드를 끌어요', '③ 거인에게 던져요'].forEach((s, i) => { cx.fillStyle = 'rgba(255,255,255,.09)'; GI_RR(576, 196 + i * 88, 470, 72, 16); cx.fill(); text(s, 600, 243 + i * 88, '#fff', 30, 'left'); });
    text('시작하기를 누르면 시간이 흘러요', 811, 510, '#ffd60a', 28, 'center');
    cx.restore(); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !GING._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false; this.drag = null; this.sel = null; this.fly = null; this.gone = []; this.shake = 0; this.shown = 0;
    if (B && !GING._hooked) { GING._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== GING._lastHp) { GING._lastHp = h; GING._fresh = true; } }); }
    GING._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    { const b = this.boss(); this.shown = this.removed(b); for (let i = 0; i < this.shown; i++) this.gone[i] = -9; }
    msg(this.prac ? '연습이에요(기록 없음). 카드를 끌어 거인에게 던져요.' : (B ? '반 보스전 시작! 내 모둠은 ' + GI_TEAM[this.team] + ' ' + GI_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt; if (this.shake > 0) this.shake -= dt;
      if (GING._fresh) { GING._fresh = false; this.pend = 0; }
      if (this.fly) { this.fly.t += dt / .32; if (this.fly.t >= 1) { const f = this.fly; this.fly = null; this.hit(f.k); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 바위 거인을 흙으로 만들었어요!' : '바위 거인 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok && !this.fb.more) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (GING._pracDone) return; GING._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  removed(b) { if (b.hp <= 0) return GI_PART.length; const f = b.max ? b.hp / b.max : 1; return Math.min(GI_REMOV, Math.max(0, Math.round((1 - f) * (GI_REMOV + 1.6)))); },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : GI_KIND[(this.team + this.qn) % 3];
    this.q = GI_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = null; this.drag = null; this.used = []; },
  tile(i) { const n = this.q.opts.length; if (n === 2) return { x: 540 + i * 278, y: 392, w: 266, h: 176 }; return { x: 540 + (i % 2) * 278, y: 366 + Math.floor(i / 2) * 114, w: 266, h: 104 }; },
  xy(e) { const p = pt(e), k = W / 1100; return { x: p.x / k, y: p.y / k }; },
  down(e) { if (this.done || this.lock > 0 || this.fly || (this.fb && this.fb.ok && !this.fb.more)) return; const p = this.xy(e);
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.tile(i), k = this.q.opts[i]; if (this.used.indexOf(k) >= 0) continue; if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.drag = { k, x: p.x, y: p.y, x0: p.x, y0: p.y }; return; } }
    if (this.sel && p.x < 524) { this.throwAt(this.sel, p.x, p.y); } },
  move(e) { if (!this.drag) return; const p = this.xy(e); this.drag.x = p.x; this.drag.y = p.y; },
  up() { const d = this.drag; if (!d) return; this.drag = null;
    if (d.x < 524) this.throwAt(d.k, d.x, d.y);
    else if (Math.hypot(d.x - d.x0, d.y - d.y0) < 14) { this.sel = this.sel === d.k ? null : d.k; if (this.sel) msg('「' + GI_TOOL[d.k] + '」 카드를 골랐어요. 이제 거인을 눌러 던져요.', ''); } },
  throwAt(k, x, y) { this.sel = null; this.fly = { k, x, y, t: 0 }; },
  hit(k) { const q = this.q, fin = q.kind === 'fin', good = fin ? k === GI_ORDER[q.step] : k === q.ans, st = GI_ST[q.kind]; this.shake = .35;
    if (good && fin && q.step < 3) { q.step++; this.used.push(k); this.fb = { ok: true, more: true, k }; msg('좋아요! 다음에 생기는 것은?', 'ok'); return; }
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1; if (fin) this.used.push(k);
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true, k }; this.fbT = 1.5; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('바위 거인이 흙이 되었어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1100); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      if (fin) { q.step = 0; this.used = []; }
      this.fb = { ok: false, k }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; s.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; },
  /* 왼쪽: 하늘·땅·바위 거인·흙더미 */
  arena(b) {
    const g = cx.createLinearGradient(0, 40, 0, 600); g.addColorStop(0, '#2f6ea8'); g.addColorStop(1, '#bfe0ee'); cx.fillStyle = g; GI_RR(12, 46, 508, 560, 18); cx.fill();
    cx.save(); GI_RR(12, 46, 508, 560, 18); cx.clip();
    cx.fillStyle = '#6f97ad'; cx.beginPath(); cx.moveTo(12, 500); [[90, 400], [170, 468], [270, 380], [360, 462], [450, 396], [520, 450]].forEach((p) => cx.lineTo(p[0], p[1])); cx.lineTo(520, 560); cx.lineTo(12, 560); cx.fill();
    const X = 266, Y = 560, n = this.removed(b), S = .9;
    while (this.shown < n) { this.gone[this.shown] = this.t; this.shown++; }
    if (this.shown > n) { this.shown = n; this.gone.length = n; }
    if (window.CR7) CR7.ground(cx, 'gi', 12, 540, 508, 70); else { cx.fillStyle = '#70543a'; cx.fillRect(12, 540, 508, 70); }
    const sx = this.shake > 0 ? Math.sin(this.shake * 70) * 6 : 0, f = n / GI_PART.length, breathe = Math.sin(this.t * 1.8) * 2.5;
    /* 남은 몸 (아래부터 그림) */
    cx.save(); cx.translate(X + sx, Y); cx.scale(S, S);
    for (let i = GI_PART.length - 1; i >= n; i--) { const im = GI_partImg(i); if (!im) continue; CR7.put(cx, im, 0, i < 11 ? breathe : 0); }
    /* 얼굴: 머리(7번)가 있으면 */
    const face = n <= 7 ? [0, -372] : n <= 8 ? [0, -296] : null;
    if (face) { const fx = face[0], fy = face[1] + breathe; [-20, 20].forEach((dx) => { cx.fillStyle = '#20130c'; cx.beginPath(); cx.ellipse(fx + dx, fy, 12, 9, 0, 0, 6.2832); cx.fill(); cx.fillStyle = this.fb && !this.fb.ok ? '#ff453a' : '#ffd60a'; cx.beginPath(); cx.arc(fx + dx, fy + 1, 5.5, 0, 6.2832); cx.fill(); cx.strokeStyle = '#20130c'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(fx + dx - 14 * Math.sign(dx), fy - 11); cx.lineTo(fx + dx + 12 * Math.sign(dx), fy - 18); cx.stroke(); });
      cx.strokeStyle = '#20130c'; cx.lineWidth = 5; cx.beginPath(); if (this.shake > 0 && this.fb && this.fb.ok) { cx.arc(fx, fy + 30, 9, 0, 6.2832); } else { cx.moveTo(fx - 16, fy + 28); cx.quadraticCurveTo(fx, fy + 22, fx + 16, fy + 28); } cx.stroke(); }
    cx.restore();
    /* 떨어지는 조각 */
    for (let i = 0; i < n; i++) { const q = GI_PART[i], p = [q[0] * S, q[1] * S, q[2], q[3]], el = this.t - this.gone[i]; if (el < 0 || el > 1.1) continue; for (let k = 0; k < 16; k++) { const vx = (GI_H(i * 31 + k) - .5) * 260, vy = -120 * GI_H(i * 17 + k) - 20, x = X + p[0] + (GI_H(k + i) - .5) * p[2] + vx * el, y = Math.min(552 + GI_H(k * 3) * 16, Y + p[1] + (GI_H(k * 7 + i) - .5) * p[3] + vy * el + 620 * el * el); if (window.CR7) CR7.pebble(cx, x, y, 4 + 11 * GI_H(k * 5 + i), k + i); } }
    /* 쌓이는 흙 */
    if (n > 0) { const h = 16 + 70 * f, w = 120 + 130 * f; cx.beginPath(); cx.moveTo(X - w, 578); cx.bezierCurveTo(X - w * .55, 578 - h * .3, X - w * .35, 578 - h, X, 578 - h); cx.bezierCurveTo(X + w * .4, 578 - h, X + w * .6, 578 - h * .2, X + w, 578); cx.closePath(); const sg = cx.createLinearGradient(0, 578 - h, 0, 578); sg.addColorStop(0, '#6b4a2c'); sg.addColorStop(1, '#3f2a18'); cx.fillStyle = sg; cx.fill();
      for (let i = 0; i < 60 * f + 8; i++) { const u = GI_H(i * 3) * 2 - 1, x = X + u * w * .85, y = 578 - GI_H(i * 7) * h * (1 - u * u) * .9; if (window.CR7) CR7.pebble(cx, x, y - 2, 2.5 + 4 * GI_H(i), i, ['#8a6a4c', '#a8896a', '#5f452e']); }
      for (let i = 0; i < 26; i++) { if (i / 26 > f * 1.1 - .12) continue; const u = GI_H(i * 11 + 2) * 2 - 1, x = X + u * w * .8, y = 578 - h * (1 - u * u) * .92; if (window.CR7) CR7.tuft(cx, x, y + 4, 16 + 22 * f, i, this.t); }
      if (b.hp <= 0 && window.CR7) { CR7.tree(cx, X - 60, 578 - h * .9, 1.0, this.t, 3); CR7.tree(cx, X + 110, 578 - h * .6, .7, this.t, 9);
        ['#ff7aa8', '#ffd60a', '#fff'].forEach((col, j) => { for (let i = 0; i < 4; i++) { const x = X - 170 + j * 130 + i * 24, y = 556 - GI_H(i + j * 5) * 20; cx.fillStyle = col; for (let p = 0; p < 6; p++) { cx.beginPath(); cx.arc(x + Math.cos(p * 1.047) * 6, y + Math.sin(p * 1.047) * 6, 4.2, 0, 6.2832); cx.fill(); } cx.fillStyle = '#e59a10'; cx.beginPath(); cx.arc(x, y, 3.4, 0, 6.2832); cx.fill(); } }); } }
    if (this.fb && this.fb.ok && this.shake > 0) { cx.strokeStyle = 'rgba(255,255,255,' + this.shake * 2.6 + ')'; cx.lineWidth = 5; for (let i = 0; i < 10; i++) { const a = i * .628 + 1, r0 = 50 + (0.35 - this.shake) * 280; cx.beginPath(); cx.moveTo(X + Math.cos(a) * r0, 320 + Math.sin(a) * r0); cx.lineTo(X + Math.cos(a) * (r0 + 34), 320 + Math.sin(a) * (r0 + 34)); cx.stroke(); } }
    /* 끌고 있을 때 과녁 표시 */
    if (this.drag || this.sel) { cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.setLineDash([12, 10]); GI_RR(22, 128, 488, 468, 16); cx.stroke(); cx.setLineDash([]); }
    cx.restore();
    /* 체력 */
    const fr = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = 'rgba(10,14,22,.82)'; GI_RR(22, 56, 488, 66, 14); cx.fill();
    text(b.hp <= 0 ? '흙이 되었어요!' : '바위 거인' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 40, 84, b.hp <= 0 ? '#30d158' : '#fff', 24, 'left');
    text(fin ? '마지막 한 방!' : b.live ? GI_TEAM[this.team] + ' ' + GI_SH[this.team] + ' 모둠' : '', 492, 84, fin ? '#ff9f0a' : '#c9d3df', 20, 'right');
    cx.fillStyle = '#3a3a3c'; GI_RR(40, 96, 390, 18, 9); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (fr > 0) { GI_RR(40, 96, Math.max(12, 390 * fr), 18, 9); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.8)'; cx.fillRect(40 + 390 * (b.fin / b.max) - 1, 92, 2, 26);
    text(b.hp + ' / ' + b.max, 492, 112, '#e5e5ea', 18, 'right');
  },
  chip(k, x, y, w, h, o) {
    o = o || {}; let bg = '#24344c', bd = '#ffd60a';
    if (o.good) { bg = '#14532d'; bd = '#30d158'; } if (o.bad) { bg = '#5a1d1d'; bd = '#ff453a'; }
    cx.fillStyle = 'rgba(0,0,0,.4)'; GI_RR(x + 4, y + (o.held ? 12 : 5), w, h, 18); cx.fill();
    cx.globalAlpha = o.dim ? .35 : 1; cx.fillStyle = bg; GI_RR(x, y, w, h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = o.sel || o.held ? 6 : 2.5; cx.stroke();
    const lab = GI_TOOL[k];
    if (h > 140) { GI_icon(k, x + w / 2, y + h * .36, 1.9); text(lab, x + w / 2, y + h * .82, '#fff', lab.length > 6 ? 26 : 30, 'center'); }
    else { GI_icon(k, x + 40, y + h / 2, 1.15); const px = lab.length <= 5 ? 30 : lab.length <= 7 ? 26 : 22; text(lab, x + 78 + (w - 78) / 2 - 6, y + h / 2 + px * .36, '#fff', px, 'center'); }
    cx.globalAlpha = 1;
  },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(); this.arena(b);
    /* 물음 카드 */
    const ok = this.fb && this.fb.ok && !this.fb.more;   /* 맞히면 고른 카드가 초록 */
    cx.fillStyle = 'rgba(255,255,255,.07)'; GI_RR(534, 46, 554, 306, 18); cx.fill();
    const head = q.kind === 'cause' ? '까닭 ▲' : q.kind === 'judge' ? '가리기 ●' : q.kind === 'soil' ? '흙 ■' : '★ 마지막 한 방';
    text(head, 552, 82, q.kind === 'fin' ? '#ff9f0a' : '#ffd60a', 24, 'left');
    if (q.kind === 'cause') { text(q.q, 1070, 82, '#fff', 26, 'right');
      if (q.view && window.CR7) { cx.save(); GI_RR(596, 98, 430, 244, 12); cx.clip(); cx.translate(596, 98 - 22); cx.scale(430 / 540, 430 / 540); CR7[q.view](cx, 540, 360, this.t, 1); cx.restore(); }
      else { const L = this.wrap(q.text, 500, 36); L.slice(0, 4).forEach((ln, i) => text(ln, 811, 224 + (i - (L.length - 1) / 2) * 52, '#fff', 36, 'center')); } }
    else if (q.kind === 'judge') { const L = this.wrap(q.text, 500, 38); L.slice(0, 4).forEach((ln, i) => text(ln, 811, 208 + (i - (L.length - 1) / 2) * 54, '#fff', 38, 'center')); text(q.q, 811, 332, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'soil') { if (q.lay != null && window.CR7) { text(q.q, 1070, 82, '#fff', 26, 'right'); cx.save(); GI_RR(546, 98, 530, 244, 12); cx.clip(); cx.translate(546, 98 - 24); cx.scale(530 / 1120, 530 / 1120); const P = CR7.soilColumn(cx, 1, this.t, { h: 560, lit: q.lay, dim: .28, still: true }); cx.restore();
        const ly = 98 - 24 + [P.rock, P.frag, P.top, P.sub][q.lay] * 530 / 1120; cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(1040, ly, 20, 0, 6.2832); cx.fill(); text('?', 1040, ly + 9, '#1c1600', 26, 'center'); }
      else { const L = this.wrap(q.q, 500, 36); L.slice(0, 4).forEach((ln, i) => text(ln, 811, 224 + (i - (L.length - 1) / 2) * 52, '#fff', 36, 'center')); } }
    else { text('흙이 생긴 순서대로', 811, 152, '#fff', 36, 'center'); text('네 장을 던져요', 811, 200, '#fff', 36, 'center');
      for (let i = 0; i < 4; i++) { const x = 562 + i * 130, done = i < this.used.length; cx.fillStyle = done ? '#14532d' : 'rgba(255,255,255,.08)'; GI_RR(x, 232, 112, 96, 14); cx.fill(); cx.strokeStyle = done ? '#30d158' : 'rgba(255,255,255,.35)'; cx.lineWidth = 2.5; cx.stroke(); if (done) { GI_icon(this.used[i], x + 56, 272, 1.2); text(GI_TOOL[this.used[i]].replace('바위 ', ''), x + 56, 318, '#fff', 18, 'center'); } else text('①②③④'.charAt(i), x + 56, 290, '#8a96a3', 34, 'center'); } }
    /* 카드 */
    for (let i = 0; i < q.opts.length; i++) { const t = this.tile(i), kk = q.opts[i], u = this.used.indexOf(kk) >= 0;
      if (this.drag && this.drag.k === kk) { cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.setLineDash([8, 8]); cx.lineWidth = 2; GI_RR(t.x, t.y, t.w, t.h, 18); cx.stroke(); cx.setLineDash([]); continue; }
      const isLast = this.fb && this.fb.k === kk;
      this.chip(kk, t.x, t.y, t.w, t.h, { sel: this.sel === kk, dim: u || (this.lock > 0 && !isLast), good: ok && isLast, bad: this.fb && !this.fb.ok && isLast }); }
    if (this.drag) this.chip(this.drag.k, this.drag.x - 120, this.drag.y - 45, 240, 90, { held: true });
    if (this.fly) { const u = this.fly.t, x = this.fly.x + (266 - this.fly.x) * u, y = this.fly.y + (320 - this.fly.y) * u - Math.sin(u * Math.PI) * 60; cx.fillStyle = '#24344c'; cx.beginPath(); cx.arc(x, y, 42, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.stroke(); GI_icon(this.fly.k, x, y, 1.3); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 610, 1068, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 610, 1068 * this.left / 60, 7); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.giant = function () {
  const nm = { cause: '바위를 바꾼 까닭 찾기', judge: '풍화인지 가리기', soil: '흙의 층과 순서', fin: '흙이 생기는 순서' },
    tip = { cause: '틈이 벌어지면 얼음이나 뿌리, 붉게 변하면 산소, 석회암의 구멍과 동굴은 물이에요.',
      judge: '그 자리에서 부서지거나 성분이 변하면 풍화예요. 옮기기·눌려 굳기·식기·열과 압력은 아니에요.',
      soil: '속흙은 겉흙 아래에 있지만 겉흙에서 씻겨 내려와 가장 나중에 생겨요.',
      fin: '바위 → 바위 조각·모래 → 겉흙 → 속흙 순서예요.' };
  let worst = null, wr = 0; Object.keys(GI_ST).forEach((k) => { const s = GI_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '풍화의 까닭(얼음·뿌리·산소·물)과 흙이 생기는 순서를 떠올려요.' };
};
