/* ---------- 물질의 특성 4차시 · 온도 골렘 대작전 (반 협동 보스전) ----------
   반 전체가 「온도 골렘」 한 마리와 싸운다(3차시 확신 걸기와 다른 방식). 한 문제 = 자료를 보고 알맞은 것을 고르기.
     가 ▲ 모둠: 가열 곡선 읽기(녹는점·끓는점, 양이 다른 두 곡선)   나 ● 모둠: 녹는점·끓는점과 온도로 상태 고르기
     다 ■ 모둠: 물질의 특성 따지기(양·불 세기·어는점·물질 구별)   (한 문제마다 종류가 돌아가서 반 전체가 세 가지를 고루 푼다.)
   맞히면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 압력과 끓는 온도 문제가 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 가열 곡선의 평평한 구간 = 녹는 중·끓는 중(온도 일정). 녹는점·끓는점은 양과 관계없이 같고 물질마다 다르다.
   녹는점보다 낮으면 고체, 녹는점과 끓는점 사이면 액체, 끓는점보다 높으면 기체(1기압). 끓는점은 압력이 높으면 높다.
   정답 표시(✓·설명)는 고른 뒤에만 나온다. 이 게임에서 다루지 않음: 순물질·혼합물, 증기 압력·융해열 용어. */
const GLM_KIND = ['curve', 'state', 'trait'], GLM_SH = ['▲', '●', '■'], GLM_TEAM = ['가', '나', '다'];
const GLM_ST = { curve: [0, 0], state: [0, 0], trait: [0, 0], press: [0, 0] };
/* 녹는점·끓는점 (1기압, °C, 지도서 표 + 에탄올) */
const GLM_TAB = [['질소', -210, -195.8], ['수은', -38.8, 356.6], ['물', 0, 100], ['갈륨', 29.8, 2229], ['염화 나트륨', 802, 1465], ['텅스텐', 3414, 5555], ['에탄올', -114.1, 78.3]];
const GLM_TS = [-200, -150, -50, 25, 36.5, 60, 150, 500, 1000, 2000];
const GLM_TR = [
  ['팔미트산 5 g의 녹는점이 62.5 °C예요. 팔미트산 20 g의 녹는점은?', ['62.5 °C', '250 °C', '15.6 °C', '125 °C'], '녹는점은 양과 관계없이 같아요. 20 g은 녹는 데 시간이 더 걸릴 뿐이에요.'],
  ['얼음이 녹는 온도는 0 °C예요. 같은 압력에서 물이 어는 온도는?', ['0 °C', '0 °C보다 낮다', '0 °C보다 높다', '물의 양에 따라 다르다'], '같은 물질의 녹는점과 어는점은 같아요.'],
  ['1기압에서 물이 끓고 있어요. 불을 더 세게 하면 물의 온도는?', ['100 °C 그대로', '200 °C가 된다', '100 °C보다 조금 높아진다', '100 °C보다 낮아진다'], '끓는 동안 받은 열은 상태 변화에 쓰여요. 기포만 많아지고 온도는 그대로예요.'],
  ['에탄올 10 mL와 30 mL를 같은 조건에서 가열하면?', ['끓는점은 같고 30 mL가 늦게 끓는다', '30 mL의 끓는점이 더 높다', '10 mL가 더 늦게 끓는다', '30 mL의 끓는점이 3배이다'], '끓는점은 양과 관계없이 같아요. 양이 많으면 끓기까지 시간이 더 걸려요.'],
  ['두 액체 A와 B의 끓는점이 모두 약 78 °C예요. 옳은 것은?', ['밀도 같은 다른 특성도 비교해야 한다', '반드시 같은 물질이다', '반드시 다른 물질이다', '양이 같으면 같은 물질이다'], '한 가지 특성만으로는 단정할 수 없어요. 여러 특성을 함께 비교해요.'],
  ['고체가 녹는 동안 온도가 일정하게 유지되는 구간의 온도는?', ['녹는점', '끓는점', '용해도', '밀도'], '고체가 녹는 동안 일정한 온도가 녹는점이에요.'],
  ['액체가 끓는 동안 가열해도 온도가 오르지 않는 까닭은?', ['받은 열이 상태 변화에 쓰여서', '열을 전혀 받지 않아서', '기포가 열을 막아서', '액체의 양이 늘어서'], '끓는 동안 받은 열은 액체가 기체로 변하는 데 쓰여요.'],
  ['실온(25 °C)에서 액체인 물질은? (녹는점, 끓는점)', ['수은 (−38.8, 356.6)', '갈륨 (29.8, 2229)', '질소 (−210, −195.8)', '텅스텐 (3414, 5555)'], '녹는점과 끓는점 사이의 온도에서는 액체예요. 25 °C는 수은의 녹는점과 끓는점 사이예요.']
];
const GLM_PR = [
  ['물이 끓는 온도가 가장 낮은 곳은?', ['에베레스트산 꼭대기', '한라산 꼭대기', '바닷가', '바닷가의 압력솥 안'], '높이 올라갈수록 기압이 낮아 끓는점이 낮아요.', 'mt'],
  ['어떤 곳에서 물이 90 °C에서 끓어요. 이곳의 기압은?', ['1기압보다 낮다', '1기압이다', '1기압보다 높다', '물의 양에 따라 다르다'], '기압이 1기압보다 낮으면 물은 100 °C보다 낮은 온도에서 끓어요.', 'mt'],
  ['압력솥으로 밥을 지으면 빨리 되는 까닭은?', ['솥 안 압력이 높아 끓는점이 높아져서', '솥 안 압력이 낮아져서', '물이 끓지 않아서', '쌀의 양이 줄어서'], '압력이 높으면 끓는점이 높아져 더 뜨거운 물로 익혀요.', 'ck'],
  ['높은 산에서 냄비 밥이 설익는 까닭은?', ['기압이 낮아 물이 100 °C보다 낮게 끓어서', '기압이 높아 끓는점이 높아져서', '산 위에서는 물이 끓지 않아서', '불이 너무 세서'], '기압이 낮으면 끓는점이 낮아 끓는 물의 온도가 낮아요.', 'mt']
];
const GLM_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const GLM_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const GLM_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const GLM_PH = (m, T) => (T < m[1] ? 0 : T < m[2] ? 1 : 2), GLM_PN = ['고체', '액체', '기체'];
function GLM_Q(kind, seed) {
  const R = GLM_RNG(seed * 7919 + 23), pick = (L) => L[Math.floor(R() * L.length)];
  const fromList = (it, extra) => { const ord = GLM_SHUF(R, [0, 1, 2, 3]); return Object.assign({ kind, opts: ord.map((i) => it[1][i]), ans: ord.indexOf(0), why: it[2] }, extra || {}); };
  if (kind === 'curve') {
    const mp = pick([30, 40, 50, 60, 70]), bp = Math.min(130, mp + pick([30, 40, 50, 60])), v = Math.floor(R() * 3);
    if (v === 2) return fromList(['', ['녹는점은 같다', '10 g의 녹는점이 더 높다', '5 g의 녹는점이 더 높다', '10 g이 더 빨리 다 녹는다']], { q: '같은 물질 5 g(●)과 10 g(▲)의 가열 곡선이에요. 옳은 것은?', v, mp, bp, why: '두 곡선이 같은 높이에서 평평해요. 녹는점은 양과 관계없이 같아요.', hint: '두 곡선이 평평해지는 높이를 비교해요.' });
    const ans = v === 0 ? mp : bp, cand = [mp, bp, 10, mp + Math.round((bp - mp) / 20) * 10, bp + 10].filter((x, i, a) => a.indexOf(x) === i && x !== ans);
    const opts = GLM_SHUF(R, [ans].concat(GLM_SHUF(R, cand).slice(0, 3)));
    return { kind, v, mp, bp, q: '이 물질의 ' + (v ? '끓는점' : '녹는점') + '은 몇 °C일까?', opts: opts.map((x) => x + ' °C'), ans: opts.indexOf(ans),
      why: (v ? '두 번째' : '첫 번째') + ' 평평한 구간이 ' + (v ? '끓는 중' : '녹는 중') + '이에요 → ' + ans + ' °C', hint: '평평한 구간이 두 곳 있어요. 고체가 녹는 것이 먼저, 액체가 끓는 것이 나중이에요.' };
  }
  if (kind === 'state') {
    let m, T, tries = 0; do { m = pick(GLM_TAB); T = pick(GLM_TS); tries++; } while (tries < 50 && (Math.abs(T - m[1]) < 3 || Math.abs(T - m[2]) < 3 || (tries < 20 && GLM_PH(m, T) === 0 && R() < .5)));
    const a = GLM_PH(m, T), opts = ['고체', '액체', '기체', '알 수 없다'];
    return { kind, m, T, q: T + ' °C에서 ' + m[0] + '의 상태는?', opts, ans: a,
      why: m[0] + ' · ' + (a === 0 ? T + ' °C가 녹는점보다 낮아 고체' : a === 1 ? '녹는점과 끓는점 사이라 액체' : T + ' °C가 끓는점보다 높아 기체'), hint: '녹는점보다 낮으면 고체, 녹는점과 끓는점 사이면 액체, 끓는점보다 높으면 기체예요.' };
  }
  if (kind === 'trait') { const it = pick(GLM_TR); return fromList(it, { q: '알맞은 것을 골라요', text: it[0], hint: '녹는점·끓는점은 양이나 불 세기와 관계없이 일정해요.' }); }
  const it = pick(GLM_PR); return fromList(it, { kind: 'press', q: '★ ' + it[0], pic: it[3], hint: '압력이 높으면 끓는점이 높고, 낮으면 끓는점이 낮아요.' });
}
const GLM = { gate: true, id: 'golem', n: 4, title: '온도 골렘 대작전', link: '4차시 녹는점과 끓는점',
  how: '반 전체가 온도 골렘과 싸워요. 가열 곡선, 녹는점·끓는점 자료, 실험 이야기 가운데 하나가 나와요. 질문에 맞는 것을 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 압력과 끓는 온도를 확인하는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 10 g이 더 높은 온도에서 녹는다고 골랐는데 곡선이 같은 높이에서 평평했어요. 다음엔 평평한 구간의 높이부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !GLM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !GLM._hooked) { GLM._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== GLM._lastHp) { GLM._lastHp = h; GLM._fresh = true; } }); }
    GLM._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + GLM_TEAM[this.team] + ' ' + GLM_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (GLM._fresh) { GLM._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 온도 골렘을 물리쳤어요!' : '온도 골렘 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (GLM._pracDone) return; GLM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'press' : GLM_KIND[(this.team + this.qn) % 3];
    this.q = GLM_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'press', st = GLM_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('온도 골렘을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  /* 가열 곡선 그림 (왼쪽 자료 칸 안) · 고체 → 녹는 중 → 액체 → 끓는 중 */
  curve(q) {
    const G = { x: 100, y: 96, w: 520, h: 380 }, X = (m) => G.x + m / 20 * G.w, Y = (v) => G.y + G.h - v / 140 * G.h;
    cx.strokeStyle = 'rgba(255,255,255,.12)'; cx.lineWidth = 1;
    for (let v = 0; v <= 140; v += 10) { cx.beginPath(); cx.moveTo(G.x, Y(v)); cx.lineTo(G.x + G.w, Y(v)); cx.stroke(); text(String(v), G.x - 10, Y(v) + 6, '#c9d3df', 16, 'right'); }
    cx.strokeStyle = '#e6edf5'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(G.x, G.y); cx.lineTo(G.x, G.y + G.h); cx.lineTo(G.x + G.w, G.y + G.h); cx.stroke();
    text('온도(°C)', G.x - 6, G.y - 16, '#e6edf5', 18, 'left'); text('가열 시간 →', G.x + G.w, G.y + G.h + 30, '#e6edf5', 18, 'right');
    const one = (k, col, dash, mk) => { const mp = q.mp, bp = q.bp, t1 = (mp - 10) / 14 * k, t2 = t1 + 3 * k, t3 = t2 + (bp - mp) / 14 * k, t4 = t3 + 4 * k;
      const P = q.v === 2 ? [[0, 10], [t1, mp], [t2, mp], [Math.min(20, t2 + (bp - mp) / 14 * k), Math.min(bp, mp + (20 - t2) * 14 / k)]] : [[0, 10], [t1, mp], [t2, mp], [t3, bp], [Math.min(20, t4), bp], [20, bp + Math.max(0, 20 - t4) * 3]];
      cx.strokeStyle = col; cx.lineWidth = 4; cx.setLineDash(dash); cx.beginPath(); P.forEach((p, i) => (i ? cx.lineTo(X(p[0]), Y(p[1])) : cx.moveTo(X(p[0]), Y(p[1])))); cx.stroke(); cx.setLineDash([]);
      P.forEach((p) => { cx.fillStyle = col; cx.beginPath(); if (mk) { cx.moveTo(X(p[0]), Y(p[1]) - 8); cx.lineTo(X(p[0]) + 7, Y(p[1]) + 5); cx.lineTo(X(p[0]) - 7, Y(p[1]) + 5); } else cx.arc(X(p[0]), Y(p[1]), 6, 0, 6.2832); cx.fill(); }); };
    if (q.v === 2) { one(1, '#ffd166', [], 0); one(2, '#ff9f43', [12, 8], 1); text('● 5 g   ▲ 10 g', G.x + G.w - 6, G.y + 22, '#e6edf5', 20, 'right'); }
    else one(1, '#ffd166', [], 0);
  },
  golem(x, y, s, f, t) { const wob = Math.sin(t * 2) * 2 * s, col = f > .35 ? '#8a7f72' : '#a89a88';
    cx.fillStyle = col; cx.strokeStyle = '#4a4036'; cx.lineWidth = 2.5 * s;
    cx.beginPath(); cx.moveTo(x - 30 * s, y + 30 * s); cx.lineTo(x - 36 * s, y - 6 * s + wob); cx.lineTo(x - 18 * s, y - 32 * s + wob); cx.lineTo(x + 16 * s, y - 34 * s + wob); cx.lineTo(x + 36 * s, y - 8 * s + wob); cx.lineTo(x + 30 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ff7a3d'; cx.beginPath(); cx.arc(x - 11 * s, y - 12 * s + wob, 5 * s, 0, 6.2832); cx.arc(x + 11 * s, y - 12 * s + wob, 5 * s, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(240,245,255,.9)'; GLM_RR(x - 4 * s, y + 2 * s + wob, 8 * s, 22 * s, 4 * s); cx.fill(); cx.fillStyle = '#e53935'; cx.beginPath(); cx.arc(x, y + 26 * s + wob, 6 * s, 0, 6.2832); cx.fill(); cx.fillRect(x - 2 * s, y + (24 - 18 * f) * s + wob, 4 * s, 18 * f * s); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; GLM_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'curve') this.curve(q);
    else if (q.kind === 'state') { const m = q.m; text('물질', 336, 112, '#ffd60a', 24, 'center'); text(m[0], 336, 190, '#fff', 64, 'center');
      cx.fillStyle = 'rgba(255,255,255,.07)'; GLM_RR(70, 236, 250, 120, 14); cx.fill(); GLM_RR(352, 236, 250, 120, 14); cx.fill();
      text('녹는점', 195, 276, '#c9d3df', 24, 'center'); text(m[1] + ' °C', 195, 330, '#ffd166', 38, 'center'); text('끓는점', 477, 276, '#c9d3df', 24, 'center'); text(m[2] + ' °C', 477, 330, '#9fd3ff', 38, 'center');
      cx.fillStyle = 'rgba(255,214,10,.16)'; GLM_RR(150, 400, 372, 120, 16); cx.fill(); text('지금 온도', 336, 442, '#ffd60a', 24, 'center'); text(q.T + ' °C', 336, 500, '#fff', 48, 'center');
      text('1기압', 620, 570, '#a1a1a8', 18, 'right'); }
    else if (q.kind === 'trait') { const L = this.wrap(q.text, 560, 36); L.forEach((ln, i) => text(ln, 336, 300 + (i - (L.length - 1) / 2) * 52, '#fff', 36, 'center')); text('실험 이야기', 336, 110, '#ffd60a', 24, 'center'); }
    else { /* 마지막 한 방: 산과 압력솥 그림 */
      cx.fillStyle = '#3a6aa6'; cx.fillRect(30, 70, 612, 360); cx.fillStyle = '#6f6658'; cx.beginPath(); cx.moveTo(40, 430); cx.lineTo(260, 110); cx.lineTo(470, 430); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(240,246,252,.9)'; cx.beginPath(); cx.moveTo(260, 110); cx.lineTo(225, 165); cx.lineTo(298, 165); cx.closePath(); cx.fill();
      cx.fillStyle = '#9aa3ad'; GLM_RR(520, 330, 100, 90, 12); cx.fill(); cx.fillStyle = '#5d6470'; GLM_RR(512, 314, 116, 18, 8); cx.fill(); cx.fillStyle = '#d64040'; GLM_RR(562, 294, 16, 22, 4); cx.fill();
      text('압력솥', 570, 452, '#e6edf5', 22, 'center'); text('높은 산', 260, 452, '#e6edf5', 22, 'center');
      const L = this.wrap(q.q.replace('★ ', ''), 600, 28); L.forEach((ln, i) => text(ln, 336, 510 + i * 38, '#ff9f0a', 28, 'center')); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; GLM_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.golem(730, 104, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '온도 골렘을 물리쳤어요!' : '온도 골렘' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; GLM_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { GLM_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? GLM_TEAM[this.team] + ' ' + GLM_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = q.kind === 'press' ? '★ 마지막 한 방 · 알맞은 것은?' : q.q, col = q.kind === 'press' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 24);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 206 + i * 32, col, 24, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; GLM_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      const L = this.wrap(lab, 370, lab.length < 9 ? 30 : 22); if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + (lab.length < 9 ? 47 : 44), '#fff', lab.length < 9 ? 30 : 22, 'center'); else L.slice(0, 2).forEach((ln, j) => text(ln, bt.x + bt.w / 2, bt.y + 31 + j * 29, '#fff', 22, 'center'));
      if (ok && isA) text('✓', bt.x + bt.w - 22, bt.y + 47, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.golem = function () {
  const nm = { curve: '가열 곡선 읽기', state: '온도로 상태 찾기', trait: '물질의 특성 확인하기', press: '압력과 끓는점' },
    tip = { curve: '평평한 구간이 녹는 중·끓는 중이에요. 먼저 나오는 것이 녹는점, 나중이 끓는점이에요. 양이 달라도 높이는 같아요.', state: '지금 온도를 녹는점, 끓는점과 차례로 비교해요. 녹는점보다 낮으면 고체, 사이면 액체, 끓는점보다 높으면 기체예요.',
      trait: '녹는점·끓는점은 양, 불 세기와 관계없이 일정해요. 어는점은 녹는점과 같아요.', press: '높은 산은 기압이 낮아 끓는점이 낮고, 압력솥은 압력이 높아 끓는점이 높아요.' };
  let worst = null, wr = 0; Object.keys(GLM_ST).forEach((k) => { const s = GLM_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '가열 곡선의 평평한 구간 높이와 녹는점·끓는점을 차례로 떠올려요. 양이 달라도 녹는점·끓는점은 같아요.' };
};
