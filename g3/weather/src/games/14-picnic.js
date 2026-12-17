/* ---------- 날씨와 기후 변화 14차시 · 내일 소풍 예보 대작전 (반 협동 보스전) ----------
   반 전체가 「먹구름 대왕」 한 마리와 싸운다. 한 문제 = 예시 날씨 자료 한 장(일기도 · 위성 영상(가시) · 레이더 영상 중 하나)과 도시 네 곳.
   자료에서 물음에 맞는 도시를 고르면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 위성 영상과 레이더 영상을 함께 보는 문제가 나온다:
   「두꺼운 구름이 덮였지만 비는 오지 않는 도시는?」 → 구름은 위성, 비는 레이더로 읽어야 풀린다.
   모둠(가 ▲ · 나 ● · 다 ■)마다 첫 자료가 달라서, 반 전체가 세 자료를 고루 읽는다(한 문제마다 자료가 돌아감).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수(마지막 한 방 문제는 2점). 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   자료는 모두 꾸민 예시 · 지도는 간단히 그린 것. 풍향·풍속 기호, 강수량 수치, 전선은 다루지 않음. */
const PIC_KIND = ['chart', 'sat', 'radar'], PIC_SHAPE = ['▲', '●', '■'], PIC_TEAM = ['가', '나', '다'];
const PIC_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const PIC_STAT = { chart: [0, 0], sat: [0, 0], radar: [0, 0], both: [0, 0] };   /* [맞힘, 틀림] → 결과 카드 */
/* 문제 만들기: 자료 종류 kind, 씨앗 seed → {kind, q, opts:[도시 번호 4], ans, why, hint, S} (조건이 맞을 때까지 상황을 바꿈) */
const PIC_PICK = (R, arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
function PIC_Q(kind, seed) {
  const X = window.WX14, R = X.rng(seed * 7919 + 17);
  for (let tr = 0; tr < 80; tr++) {
    const S = X.make(Math.floor(R() * 1e9)), C = [0, 1, 2, 3, 4, 5, 6].map((i) => S.city(i)), sub = Math.floor(R() * 2);
    let good = null, others = null, q = '', why = '', hint = '';
    if (kind === 'chart') {
      if (sub === 0) { const o = C.slice().sort((a, b) => a.dL - b.dL); if (o[1].dL - o[0].dL < 60) continue; good = o[0]; others = o.slice(1).filter((c) => c.dL - good.dL >= 60);
        q = '저기압 가운데에 가장 가까운 도시는?'; why = '「저」 글자와 그 둘레 가장 안쪽 등압선에 가까운 곳이에요.'; hint = '「저」 글자를 먼저 찾고, 안쪽 등압선에 둘러싸인 곳을 봐요.'; }
      else { const o = C.slice().sort((a, b) => b.p - a.p); if (o[0].p - o[1].p < 4) continue; good = o[0]; others = o.slice(1).filter((c) => good.p - c.p >= 4);
        q = '기압이 가장 높은 도시는?'; why = '등압선 숫자가 클수록 기압이 높아요. 「고」 쪽으로 갈수록 높아져요.'; hint = '등압선에 적힌 숫자(hPa)를 비교해요. 「고」 쪽이 높아요.'; }
    } else if (kind === 'sat') {
      if (sub === 0) { const o = C.slice().sort((a, b) => b.c - a.c); if (o[0].c < .6 || o[0].c - o[1].c < .3) continue; good = o[0]; others = o.slice(1).filter((c) => good.c - c.c >= .3);
        q = '구름이 가장 두껍게 덮인 도시는?'; why = '가시 영상에서는 구름이 두꺼울수록 더 하얗게 보여요.'; hint = '가장 밝고 하얀 곳을 찾아요. 흐릿한 회색은 얇은 구름이에요.'; }
      else { const clr = C.filter((c) => c.c < .12), cl = C.filter((c) => c.c > .45); if (clr.length < 1 || cl.length < 3) continue; good = clr[Math.floor(R() * clr.length)]; others = cl;
        q = '구름이 거의 없는 도시는?'; why = '구름이 없는 곳은 땅과 바다 색이 그대로 보여요.'; hint = '흰색이 없고 땅 색이 그대로 보이는 곳이에요.'; }
    } else if (kind === 'radar') {
      if (sub === 0) { const rn = C.filter((c) => c.cov && c.rl >= 1), dr = C.filter((c) => c.cov && c.ri < .02); if (rn.length < 1 || dr.length < 3) continue; good = rn[Math.floor(R() * rn.length)]; others = dr;
        q = '지금 비가 오는 도시는?'; why = '레이더 영상에 색이 있는 곳에 지금 비가 와요.'; hint = '레이더 영상에서 색이 칠해진 곳을 찾아요.'; }
      else { const st = C.filter((c) => c.cov && c.ri > .72), wk = C.filter((c) => c.cov && c.ri < .5); if (st.length < 1 || wk.length < 3 || wk.filter((c) => c.ri > .04).length < 1) continue; good = st[0]; others = wk;
        q = '비가 가장 세게 오는 도시는?'; why = '노랑·빨강일수록 비가 세게 와요. 파랑·초록은 약한 비예요.'; hint = '아래 띠를 봐요. 파랑 → 초록 → 노랑 → 빨강 차례로 세져요.'; }
    } else {   /* both: 위성 + 레이더 */
      const ok = C.filter((c) => c.cov && c.cl === 2 && c.ri < .02), rain = C.filter((c) => c.cov && c.rl >= 1), clr = C.filter((c) => c.c < .3);
      if (ok.length < 1 || rain.length < 1 || clr.length < 1 || rain.length + clr.length < 3) continue;
      good = ok[0]; others = PIC_PICK(R, rain, Math.min(2, rain.length)).concat(PIC_PICK(R, clr, 3)).slice(0, 3);
      q = '구름은 두껍게 덮였지만 비는 오지 않는 도시는?'; why = '구름은 위성 영상, 비는 레이더 영상으로 알아요. 구름이 있어도 비가 안 오는 곳이 있어요.'; hint = '위성에서 하얗고, 레이더에서는 색이 없는 곳이에요.';
    }
    if (!good || !others || others.length < 3) continue;
    const opts = PIC_PICK(R, others, 3).map((c) => c.i).concat([good.i]), ord = PIC_PICK(R, opts, 4);
    return { kind, q, opts: ord, ans: ord.indexOf(good.i), why, hint, S };
  }
  /* 끝내 못 만들면 실험에서 본 예시 상황으로 */
  const S = X.make(X.LAB);
  if (kind === 'both') return { kind, q: '구름은 두껍게 덮였지만 비는 오지 않는 도시는?', opts: [0, 1, 4, 5], ans: 1, why: '강릉은 위성에서 하얗지만 레이더에 색이 없어요.', hint: '위성에서 하얗고, 레이더에서는 색이 없는 곳이에요.', S };
  if (kind === 'radar') return { kind, q: '지금 비가 오는 도시는?', opts: [3, 0, 5, 6], ans: 1, why: '레이더 영상에 색이 있는 곳에 지금 비가 와요.', hint: '레이더 영상에서 색이 칠해진 곳을 찾아요.', S };
  if (kind === 'sat') return { kind, q: '구름이 가장 두껍게 덮인 도시는?', opts: [5, 6, 0, 4], ans: 2, why: '가시 영상에서는 구름이 두꺼울수록 더 하얗게 보여요.', hint: '가장 밝고 하얀 곳을 찾아요.', S };
  return { kind, q: '기압이 가장 높은 도시는?', opts: [0, 1, 5, 2], ans: 2, why: '등압선 숫자가 클수록 기압이 높아요.', hint: '등압선 숫자를 비교해요.', S };
}
const PIC = { gate: true, id: 'picnic', n: 14, title: '내일 소풍 예보 대작전', link: '14차시 일기도 · 위성 · 레이더',
  how: '반 전체가 먹구름 대왕과 싸워요. 왼쪽 자료(일기도 · 위성 영상 · 레이더 영상 중 하나)를 읽고, 물음에 맞는 도시를 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 위성과 레이더를 함께 보는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 자료는 꾸민 예시이고 지도는 간단히 그린 것이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 위성 영상에는 구름이 있었지만 레이더에 색이 없어서 비는 오지 않는다고 판단했어요. 다음엔 레이더 범례를 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !PIC._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !PIC._hooked) { PIC._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== PIC._lastHp) { PIC._lastHp = h; PIC._fresh = true; } }); }
    PIC._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 자료를 읽고 알맞은 도시를 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + PIC_TEAM[this.team] + ' ' + PIC_SHAPE[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (PIC._fresh) { PIC._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 먹구름 대왕을 물리쳤어요!' : '먹구름 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (PIC._pracDone) return; PIC._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 보스 체력: 반 보스(TV 가 센 값 − 내가 방금 맞힌 것) 또는 혼자 쓰는 보스 */
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'both' : PIC_KIND[(this.team + this.qn) % 3];
    this.q = PIC_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'both', st = PIC_STAT[q.kind], nm = window.WX14.CITIES[q.opts[q.ans]].n; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = .9; msg('정답! ' + nm + ' · ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('먹구름 대왕을 물리쳤어요! 소풍 가요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  mapAt(kind, S, x, y, s, title, hl) { const X = window.WX14; X.drawData(cx, S, kind, x, y, s); X.drawCities(cx, x, y, s, kind === 'chart', hl, s < .6 ? 13 : 16);
    cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 2; PIC_RR(x, y, X.MW * s, X.MH * s, 12); cx.stroke();
    cx.fillStyle = 'rgba(10,14,22,.85)'; cx.font = '800 18px system-ui'; const w = cx.measureText(title).width + 22; PIC_RR(x + 8, y + 8, w, 32, 9); cx.fill(); text(title, x + 19, y + 31, '#ffd60a', 18, 'left'); },
  cloud(x, y, s, hpF, t) { const wob = Math.sin(t * 2) * 3 * s, col = hpF > .35 ? '#3c4350' : '#6b7280';
    [[0, 0, 34], [-30, 8, 26], [30, 8, 28], [-14, -16, 24], [16, -14, 22]].forEach((p) => { cx.fillStyle = col; cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, p[2] * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#fff'; [[-11, 2], [11, 2]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 6 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [[-10, 4], [12, 4]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.moveTo(x - 18 * s, y - 8 * s + wob); cx.lineTo(x - 5 * s, y - 4 * s + wob); cx.moveTo(x + 18 * s, y - 8 * s + wob); cx.lineTo(x + 5 * s, y - 4 * s + wob); cx.stroke(); },
  draw() { const k = W / 1100, X = window.WX14; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q || !X) { cx.restore(); return; }
    /* 왼쪽: 자료 */
    const hl = this.fb && this.fb.ok ? [q.opts[q.ans]] : null;  /* 틀렸을 때는 정답을 비추지 않고 힌트만 (다시 고르기) */
    if (q.kind === 'both') { const s = .455; this.mapAt('sat', q.S, 16, 120, s, '위성 영상(가시)', hl); this.mapAt('radar', q.S, 342, 120, s, '레이더 영상', hl);
      text('두 자료는 같은 시각이에요', 334, 410, '#fff', 20, 'center'); X.radarLegend(cx, 360, 430, 16);
      text('흰 구름 = 위성 · 비 = 레이더 색', 334, 492, '#ffd60a', 22, 'center'); }
    else { const s = .92; this.mapAt(q.kind, q.S, 16, 52, s, X.NAMES[q.kind], hl);
      if (q.kind === 'radar') X.radarLegend(cx, 40, 574, 15); else if (q.kind === 'sat') text('구름이 두꺼울수록 더 하얗게 보여요', 30, 592, 'rgba(255,255,255,.85)', 17, 'left'); else text('등압선 숫자의 단위는 hPa · 「저」 저기압 · 「고」 고기압', 30, 592, 'rgba(255,255,255,.85)', 17, 'left'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; PIC_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.cloud(730, 104, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '먹구름 대왕을 물리쳤어요!' : '먹구름 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; PIC_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { PIC_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? PIC_TEAM[this.team] + ' ' + PIC_SHAPE[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = (q.kind === 'both' ? '★ ' : '') + q.q; cx.font = '700 25px system-ui'; let l1 = qs, l2 = '';
    if (cx.measureText(qs).width > 396) { const ws = qs.split(' '); l1 = ''; for (let i = 0; i < ws.length; i++) { const tt = (l1 ? l1 + ' ' : '') + ws[i]; if (cx.measureText(tt).width > 396 && l1) { l2 = ws.slice(i).join(' '); break; } l1 = tt; } }
    text(l1, 678, 210, q.kind === 'both' ? '#ff9f0a' : '#fff', 25, 'left'); if (l2) text(l2, 678, 244, q.kind === 'both' ? '#ff9f0a' : '#fff', 25, 'left');
    /* 도시 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), nm = X.CITIES[q.opts[i]].n, isA = i === q.ans, isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; PIC_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      text(nm, bt.x + bt.w / 2, bt.y + 47, '#fff', 30, 'center');
      if (this.fb && this.fb.ok && isA) text('✓', bt.x + bt.w - 30, bt.y + 47, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
/* 결과 카드: 가장 많이 틀린 자료 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.picnic = function () {
  const nm = { chart: '일기도 읽기', sat: '위성 영상 읽기', radar: '레이더 영상 읽기', both: '위성과 레이더 함께 보기' },
    tip = { chart: '「저」·「고」 글자와 등압선 숫자를 먼저 봐요. 숫자가 클수록 기압이 높아요.', sat: '가시 영상은 구름이 두꺼울수록 하얗게 보여요. 회색으로 흐릿하면 얇은 구름이에요.',
      radar: '레이더에 색이 있으면 지금 비가 와요. 파랑·초록은 약하고, 노랑·빨강은 세요.', both: '구름은 위성 영상, 비는 레이더 영상으로 알아요. 구름이 있어도 비가 안 오는 곳이 있어요.' };
  let worst = null, wr = 0; Object.keys(PIC_STAT).forEach((k) => { const s = PIC_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '세 자료가 각각 무엇을 알려 주는지 떠올리며 풀어요. 일기도는 기압, 위성은 구름, 레이더는 비예요.' };
};
