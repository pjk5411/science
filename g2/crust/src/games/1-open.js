/* ---------- 지권의 변화 1차시 · 지구 속 열기 보스전 (반 협동 보스전) ----------
   반 전체가 「꽉 닫힌 지구」 한 개를 함께 연다. 맞힐 때마다 지구본의 잘린 틈이 넓어지며 속 단면이 보인다(층 이름은 다 열린 뒤에만).
   한 문제 = 아래 세 종류 가운데 하나(모둠마다 시작 종류가 다르고 돌아감).
     가 ▲ 지구계: 풍경에서 동그라미 친 것 / 카드에 적힌 것은 지권·수권·기권·생물권·외권 가운데 어느 것일까
     나 ● 상호작용: 현상에서 영향을 주고받은 두 요소 고르기
     다 ■ 층상 구조: 실제 비율 단면에 표시한 깊이 · 층의 특징으로 층 이름 고르기
   맞히면 체력 1 줄고, 틀리면 반쯤 회복(틀림 2번 = 체력 +1). 체력이 「마지막 한 방」 아래로 내려가면 모두에게
   ★ 실제 비율 단면에서 A~D 가운데 물음에 맞는 층 고르기(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때는 혼자 쓰는 작은 보스로 한다. 개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제).
   과학 약속: 빙하·지하수 = 수권, 사람 = 생물권, 깊이는 교과서 대략값(대륙 지각 약 35 km, 2900 km, 5100 km, 6400 km), 외핵만 액체로 추정.
   그림: 풍경·지구본·단면은 정밀 그림 도구(CRA). */
const OP_SH = ['▲', '●', '■'], OP_TEAM = ['가', '나', '다'], OP_KIND = ['sys', 'link', 'layer'];
const OP_ST = { sys: [0, 0], link: [0, 0], layer: [0, 0], fin: [0, 0] };
const OP_SP = ['지권', '수권', '기권', '생물권', '외권'], OP_LN = ['지각', '맨틀', '외핵', '내핵'];
/* 풍경 속 자리(CRA.scene 논리 좌표)와 답 */
const OP_PIC = [[250, 96, 0, '바위 봉우리'], [930, 346, 1, '바닷물'], [930, 432, 0, '모래사장의 모래'], [392, 318, 1, '계곡물'], [220, 440, 1, '땅속 지하수'], [580, 166, 2, '바람이 부는 공기'],
  [566, 336, 3, '야생화'], [836, 212, 3, '갈매기'], [1036, 52, 4, '달이 있는 우주 공간']];
const OP_TXT = [['남극의 빙하', 1, '언 물도 지구에 있는 물이에요.'], ['호수의 물', 1, '지구에 있는 물이에요.'], ['오존층이 있는 높은 하늘의 대기', 2, '지구를 둘러싼 대기예요.'], ['공기 속 산소와 질소', 2, '대기를 이루는 기체예요.'],
  ['땅속 깊은 곳의 마그마', 0, '지구 내부의 물질이에요.'], ['흙과 암석', 0, '땅을 이루는 물질이에요.'], ['바닷속 산호', 3, '살아 있는 생물이에요.'], ['흙 속 세균', 3, '작아도 살아 있는 생물이에요.'], ['등산하는 사람', 3, '사람도 생물이에요.'],
  ['인공위성이 도는 우주 공간', 4, '기권 바깥의 우주 공간이에요.']];
const OP_LINK = [['강물이 흐르며 강가의 땅을 깎는다', 1, 0], ['화산재가 하늘을 가려 기온이 낮아진다', 0, 2], ['나무가 광합성을 하며 산소를 내보낸다', 3, 2], ['바람이 불어 파도가 높아진다', 2, 1],
  ['가뭄으로 물이 부족해 식물이 시든다', 1, 3], ['운석이 떨어져 땅에 구덩이가 생긴다', 4, 0], ['파도가 바닷가의 암석을 깎는다', 1, 0], ['식물의 뿌리가 바위 틈을 넓힌다', 3, 0],
  ['태양 빛이 대기를 데운다', 4, 2], ['바닷물이 증발해 대기 중 수증기가 된다', 1, 2]];
const OP_DEP = [[20, 0, '대륙에서'], [8, 0, '대륙에서'], [300, 1, ''], [1500, 1, ''], [2500, 1, ''], [3200, 2, ''], [4500, 2, ''], [5500, 3, ''], [6200, 3, '']];
const OP_FEAT = [['가장 얇은 층', 0], ['시추로 직접 확인할 수 있는 층', 0], ['부피가 가장 큰 층', 1], ['지각보다 밀도가 큰 암석으로 된 고체 층', 1], ['액체 상태로 추정되는 층', 2],
  ['지구 중심이 있는 층', 3], ['철·니켈 같은 금속으로 되어 있고 고체로 추정되는 층', 3]];
const OP_FIN = [['액체로 추정되는 층은?', 2], ['부피가 가장 큰 층은?', 1], ['지구 중심이 있는 층은?', 3], ['맨틀 바로 위에 있는 가장 얇은 층은?', 0]];
const OP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const OP_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const OP_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const OP_RE = 6400, OP_B = [0, 35, 2900, 5100, 6400];
function OP_Q(kind, seed) {
  const R = OP_RNG(seed * 7919 + 61);
  if (kind === 'sys') {
    const pic = R() < .55, it = pic ? OP_PIC[Math.floor(R() * OP_PIC.length)] : OP_TXT[Math.floor(R() * OP_TXT.length)], ans = pic ? it[2] : it[1];
    const others = OP_SHUF(R, [0, 1, 2, 3, 4].filter((i) => i !== ans)).slice(0, 3), ord = OP_SHUF(R, others.concat([ans]));
    return { kind, pic, it, q: pic ? '동그라미 친 것은 지구계의 어느 요소일까?' : '카드에 적힌 것은 지구계의 어느 요소일까?', opts: ord.map((i) => OP_SP[i]), ans: ord.indexOf(ans),
      why: (pic ? it[3] : it[0]) + '은(는) ' + OP_SP[ans] + '이에요.' + (pic ? '' : ' ' + it[2]), hint: '땅·물·공기·생물·우주 가운데 무엇인지 먼저 떠올려 봐요. 빙하와 지하수도 물이에요.' };
  }
  if (kind === 'link') {
    const L = OP_LINK[Math.floor(R() * OP_LINK.length)], key = (a, b) => Math.min(a, b) + '-' + Math.max(a, b), good = key(L[1], L[2]);
    const pool = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) if (a + '-' + b !== good) pool.push([a, b]);
    const pick = OP_SHUF(R, pool).slice(0, 3).concat([[Math.min(L[1], L[2]), Math.max(L[1], L[2])]]), ord = OP_SHUF(R, pick);
    return { kind, ph: L[0], q: '이 현상에서 영향을 주고받은 두 요소는?', opts: ord.map((p) => OP_SP[p[0]] + ' · ' + OP_SP[p[1]]), ans: ord.findIndex((p) => key(p[0], p[1]) === good),
      why: L[0] + ' → ' + OP_SP[L[1]] + '와(과) ' + OP_SP[L[2]] + '가 영향을 주고받아요.', hint: '무엇이 무엇을 바꾸었는지 찾아요. 물이면 수권, 공기면 기권, 살아 있는 것이면 생물권이에요.' };
  }
  if (kind === 'layer') {
    const ord = OP_SHUF(R, [0, 1, 2, 3]);
    if (R() < .5) { const D = OP_DEP[Math.floor(R() * OP_DEP.length)];
      return { kind, sub: 'dep', d: D[0], note: D[2], q: (D[2] ? D[2] + ' ' : '') + '깊이 약 ' + D[0].toLocaleString('ko-KR') + ' km에 있는 층은?', opts: ord.map((i) => OP_LN[i]), ans: ord.indexOf(D[1]),
        why: '깊이 약 ' + D[0].toLocaleString('ko-KR') + ' km는 ' + OP_LN[D[1]] + '이에요. 경계: 대륙 지각 약 35 km · 약 2900 km · 약 5100 km.', hint: '경계 깊이를 떠올려요. 지각 아래 약 2900 km까지 맨틀, 약 5100 km까지 외핵, 그 아래 내핵이에요.' }; }
    const F = OP_FEAT[Math.floor(R() * OP_FEAT.length)];
    return { kind, sub: 'feat', q: F[0] + '은?', opts: ord.map((i) => OP_LN[i]), ans: ord.indexOf(F[1]), why: F[0] + '은 ' + OP_LN[F[1]] + '이에요.', hint: '지각은 가장 얇고, 맨틀은 가장 크며 고체, 외핵만 액체로 추정, 내핵은 중심의 고체예요.' };
  }
  const F = OP_FIN[Math.floor(R() * OP_FIN.length)], let4 = OP_SHUF(R, [0, 1, 2, 3]);   /* let4[층] = 그 층에 붙인 글자 번호 */
  return { kind: 'fin', lab: let4, q: '★ ' + F[0], opts: ['A', 'B', 'C', 'D'], ans: let4[F[1]], why: OP_LN[F[1]] + '이에요. ' + (F[1] === 2 ? '외핵만 액체로 추정해요.' : F[1] === 1 ? '맨틀이 지구 부피의 약 80 %예요.' : F[1] === 3 ? '내핵은 중심의 고체로 추정해요.' : '지각은 가장 바깥의 얇은 층이에요.'),
    hint: '바깥부터 지각 · 맨틀 · 외핵 · 내핵 순서예요. 실제 비율이라 지각은 선처럼 얇아요.' };
}
const OPG = { gate: true, id: 'opn', n: 1, title: '지구 속 열기 보스전', link: '1차시 지구계와 지권의 층상 구조',
  how: '반 전체가 「꽉 닫힌 지구」를 함께 열어요. 지구계, 상호작용, 층상 구조 문제가 나와요. 오른쪽에서 알맞은 것을 골라요. 맞히면 지구의 틈이 넓어지고, 틀리면 조금 닫혀요. 거의 열리면 단면에서 층을 찾는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방은 2점). 높을수록 위예요. 지구본 해안선은 실제 모양, 단면은 실제 비율이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 빙하를 지권으로 골랐는데, 언 물이라 수권이었어요. 다음엔 무엇으로 이루어졌는지부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !OPG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !OPG._hooked) { OPG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== OPG._lastHp) { OPG._lastHp = h; OPG._fresh = true; } }); }
    OPG._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + OP_TEAM[this.team] + ' ' + OP_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (OPG._fresh) { OPG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 지구 속을 활짝 열었어요!' : '닫힌 지구 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (OPG._pracDone) return; OPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : OP_KIND[(this.team + this.qn) % 3];
    this.q = OP_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  nb() { return this.q ? this.q.opts.length : 4; },
  btn(i) { const n = this.nb(), h = n <= 2 ? 120 : n === 3 ? 96 : 76, g = n <= 2 ? 24 : 10; return { x: 676, y: 268 + i * (h + g), w: 408, h }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.nb(); i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = OP_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.5; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('지구 속을 활짝 열었어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; s.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; },
  /* 보스: 잘린 틈이 열린 지구본(열린 만큼 속 단면이 보임) */
  boss3d(x, y, r, open, beat) { if (!window.CRA) return; CRA.globe(cx, x, y, r, { lon: 122, lat: 14, atm: .06 });
    if (open <= .01) return; const a0 = -Math.PI / 2 - .05, a1 = a0 + open * 1.9;
    cx.save(); cx.beginPath(); cx.moveTo(x, y); cx.arc(x, y, r + .5, a0, a1); cx.closePath(); cx.clip(); cx.fillStyle = '#000'; cx.fillRect(x - r, y - r, 2 * r, 2 * r); CRA.section(cx, x, y, r); cx.restore();
    cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); cx.lineTo(x, y); cx.lineTo(x + Math.cos(a1) * r, y + Math.sin(a1) * r); cx.stroke();
    if (beat) { const am = (a0 + a1) / 2; [[1, '맨틀'], [2, '외핵'], [3, '내핵']].forEach((p) => { const rr = r * (1 - (OP_B[p[0]] + OP_B[p[0] + 1]) / 2 / OP_RE); text(p[1], x + Math.cos(am) * rr, y + Math.sin(am) * rr + 5, '#fff', 13, 'center'); }); } },
  /* 실제 비율 단면 + 표시 */
  sect(x, y, r, q) { if (!window.CRA) return; CRA.section(cx, x, y, r); cx.strokeStyle = '#5ba6e6'; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y, r + 2, 0, 6.2832); cx.stroke();
    const ok = this.fb && this.fb.ok;
    if (q.kind === 'layer' && q.sub === 'dep') { const rr = r * (1 - q.d / OP_RE), a = -2.2, px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); cx.lineTo(px, py); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(px, py, 10, 0, 6.2832); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.stroke();
      const lab = '깊이 약 ' + q.d.toLocaleString('ko-KR') + ' km'; cx.font = '700 22px system-ui'; const w = cx.measureText(lab).width + 24, lx = Math.max(24, px - w - 16); cx.fillStyle = 'rgba(10,12,18,.85)'; OP_RR(lx, py - 22, w, 36, 10); cx.fill(); text(lab, lx + 12, py + 4, '#ffd60a', 22, 'left');
      if (ok) text(q.opts[q.ans], px, py + 36, '#7cf29a', 24, 'center'); }
    if (q.kind === 'fin') { const am = -1.05, L = 'ABCD', lx = x + r + 56;
      for (let li = 0; li < 4; li++) { const rr = li === 0 ? r - 2 : r * (1 - (OP_B[li] + OP_B[li + 1]) / 2 / OP_RE), px = x + Math.cos(am) * rr, py = y + Math.sin(am) * rr;
        cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(px, py); cx.lineTo(lx - 22, py); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(px, py, 5, 0, 6.2832); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 1.5; cx.stroke();
        cx.fillStyle = ok && q.lab[li] === q.ans ? '#30d158' : '#fff'; cx.beginPath(); cx.arc(lx, py, 20, 0, 6.2832); cx.fill(); text(L[q.lab[li]], lx, py + 8, '#0d1520', 24, 'center'); } } },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; OP_RR(16, 52, 640, 540, 18); cx.fill();
    const head = q.kind === 'sys' ? '지구계 ▲' : q.kind === 'link' ? '상호작용 ●' : q.kind === 'layer' ? '층상 구조 ■' : '★ 마지막 한 방';
    text(head, 336, 92, q.kind === 'fin' ? '#ff9f0a' : '#ffd60a', 28, 'center');
    if (q.kind === 'sys' && q.pic && window.CRA) { const s = 616 / 1120, X0 = 28, Y0 = 120; cx.save(); OP_RR(X0, Y0, 616, 460 * s, 14); cx.clip(); cx.translate(X0, Y0); cx.scale(s, s); CRA.scene(cx, this.t, { space: 1, soil: 'gw' }); cx.restore();
      const px = X0 + q.it[0] * s, py = Y0 + q.it[1] * s, rr = 30 + 3 * Math.sin(this.t * 4); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.setLineDash([10, 7]); cx.beginPath(); cx.arc(px, py, rr, 0, 6.2832); cx.stroke(); cx.setLineDash([]);
      text(ok ? q.it[3] : '동그라미 친 것', 336, 470, ok ? '#7cf29a' : '#fff', 34, 'center'); text('풍경 크기는 이해를 돕기 위한 그림', 336, 560, '#8a96a3', 18, 'center'); }
    else if (q.kind === 'sys') { cx.fillStyle = '#f4efe3'; OP_RR(76, 200, 520, 220, 22); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.stroke();
      const L = this.wrap(q.it[0], 470, 44); L.slice(0, 2).forEach((ln, i) => text(ln, 336, 300 + (i - (L.length - 1) / 2) * 56 + 16, '#1b2430', 44, 'center'));
      text('카드에 적힌 것', 336, 470, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'link') { const L = this.wrap(q.ph, 560, 40); L.slice(0, 3).forEach((ln, i) => text(ln, 336, 270 + (i - (L.length - 1) / 2) * 54, '#fff', 40, 'center'));
      ['?', '?'].forEach((s, i) => { const bx = 200 + i * 272; cx.fillStyle = 'rgba(255,214,10,.16)'; OP_RR(bx - 70, 400, 140, 76, 16); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(s, bx, 452, '#ffd60a', 40, 'center'); });
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(278, 438); cx.lineTo(394, 438); cx.stroke(); text('영향을 주고받아요', 336, 530, '#c9d3df', 22, 'center'); }
    else if (q.kind === 'layer' && q.sub === 'feat') { this.sect(336, 330, 200, q); cx.fillStyle = 'rgba(10,12,18,.82)'; OP_RR(80, 120, 512, 58, 14); cx.fill(); const L = this.wrap(q.q.replace(/은\?$/, ''), 480, 26); text(L[0] + (L.length > 1 ? '…' : ''), 336, 158, '#fff', 26, 'center'); text('실제 비율 단면 · 층 이름은 숨겼어요', 336, 570, '#8a96a3', 18, 'center'); }
    else { this.sect(q.kind === 'fin' ? 300 : 336, 330, 220, q); text(q.kind === 'fin' ? '실제 비율 단면 · 바깥이 지표' : '실제 비율 단면 · 노란 점이 그 깊이', 336, 580, '#8a96a3', 18, 'center'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; OP_RR(676, 50, 408, 140, 16); cx.fill();
    this.boss3d(742, 120, 56, 1 - f, b.hp <= 0);
    text(b.hp <= 0 ? '지구 속을 열었어요!' : '꽉 닫힌 지구' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 812, 90, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; OP_RR(812, 104, 256, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { OP_RR(812, 104, Math.max(12, 256 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(812 + 256 * (b.fin / b.max) - 1, 100, 2, 30);
    text('닫힌 정도 ' + b.hp + ' / ' + b.max, 812, 156, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? OP_TEAM[this.team] + ' ' + OP_SH[this.team] + ' 모둠' : '', 1068, 182, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const col = q.kind === 'fin' ? '#ff9f0a' : '#fff', QL = this.wrap(q.q, 400, 25);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 222 + i * 32, col, 25, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < this.nb(); i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; OP_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      const px = lab.length <= 8 ? 32 : 26; text(lab, bt.x + bt.w / 2, bt.y + bt.h / 2 + px * .36, '#fff', px, 'center');
      if (ok && isA) text('✓', bt.x + bt.w - 26, bt.y + bt.h / 2 + 10, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.opn = function () {
  const nm = { sys: '지구계 요소 고르기', link: '상호작용하는 두 요소 고르기', layer: '깊이·특징으로 층 찾기', fin: '단면에서 층 찾기' },
    tip = { sys: '무엇으로 이루어졌는지 봐요. 빙하·지하수·호수는 수권, 사람·세균은 생물권, 대기 바깥은 외권이에요.',
      link: '무엇이 무엇을 바꾸었는지 두 가지를 찾아요. 태양 빛은 외권에서 와요.',
      layer: '대륙 지각 약 35 km · 약 2900 km · 약 5100 km 경계를 기억해요. 외핵만 액체로 추정해요.',
      fin: '바깥부터 지각 · 맨틀 · 외핵 · 내핵이에요. 실제 비율이라 지각은 선처럼 얇아요.' };
  let worst = null, wr = 0; Object.keys(OP_ST).forEach((k) => { const s = OP_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '지구계 다섯 요소와 지권의 네 층(지각·맨틀·외핵·내핵)을 떠올려요.' };
};
