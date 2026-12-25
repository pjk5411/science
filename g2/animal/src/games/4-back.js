/* ---------- 동물과 에너지 4차시 · 역류 괴물 물리치기 (반 협동 보스전) ----------
   ▲ 길 · ● 판막 · ■ 생김새, 마지막 한 방 ★ 단면의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 an4-core.js(AN4). */
const BK4_STAT = { road: [0, 0], door: [0, 0], build: [0, 0], fin: [0, 0] };
const BK4_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK4_KIND = ['road', 'door', 'build'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK4_BANK = {
  road: [
    ['대정맥의 혈액이 들어가는 방은?', '우심방', '좌심방', '좌심실', '대정맥은 우심방과 이어져요.'],
    ['폐정맥의 혈액이 들어가는 방은?', '좌심방', '우심방', '우심실', '폐정맥은 좌심방과 이어져요.'],
    ['우심실에서 혈액이 나가는 혈관은?', '폐동맥', '대동맥', '폐정맥', '우심실은 폐동맥으로 내보내요.'],
    ['좌심실에서 혈액이 나가는 혈관은?', '대동맥', '폐동맥', '대정맥', '좌심실은 대동맥으로 내보내요.'],
    ['우심방의 혈액이 다음에 가는 곳은?', '우심실', '좌심방', '대동맥', '같은 쪽 아래 방으로 가요.'],
    ['좌심방의 혈액이 다음에 가는 곳은?', '좌심실', '우심실', '폐동맥', '같은 쪽 아래 방으로 가요.']],
  door: [
    ['판막이 하는 일은?', '거꾸로 흐름을 막는다', '혈액을 만든다', '영양소를 분해한다', '판막은 한쪽으로만 열려요.'],
    ['심실이 조일 때 방 사이 판막은?', '닫힌다', '활짝 열린다', '사라진다', '심방으로 되돌아가지 못하게 닫혀요.'],
    ['심실이 조일 때 동맥 쪽 판막은?', '열린다', '닫혀 있다', '심방으로 옮겨 간다', '혈액이 동맥으로 나갈 수 있게 열려요.'],
    ['심실이 펴질 때 동맥 쪽 판막은?', '닫힌다', '열린다', '녹는다', '나간 혈액이 돌아오지 못해요.'],
    ['판막이 있는 곳은?', '심실과 동맥 사이', '우심실과 좌심실 사이', '좌심방과 우심방 사이', '심방과 심실, 심실과 동맥 사이에 있어요.'],
    ['판막이 잘 닫히지 않으면?', '혈액 일부가 거꾸로 흐른다', '혈액이 모두 없어진다', '심장의 방이 늘어난다', '앞으로 가는 양이 줄어요.']],
  build: [
    ['심장을 주로 이루는 것은?', '근육', '뼈', '이', '근육이 오므라들며 혈액을 밀어요.'],
    ['벽이 가장 두꺼운 방은?', '좌심실', '우심실', '좌심방', '온몸으로 밀어 보내요.'],
    ['벽이 얇고 혈액을 받는 방은?', '심방', '심실', '대동맥', '심방은 정맥에서 받아요.'],
    ['정맥과 이어지는 방은?', '심방', '심실', '심방과 심실 모두 아니다', '심방은 정맥, 심실은 동맥이에요.'],
    ['심장에서 나간 혈액은?', '돌아서 다시 들어온다', '몸에서 모두 써 없어진다', '폐에 모두 쌓인다', '혈액은 돌고 돌아요.'],
    ['왼쪽 방과 오른쪽 방 사이는?', '벽으로 막혀 있다', '판막으로 열린다', '항상 뚫려 있다', '두 쪽의 혈액은 섞이지 않아요.']],
  fin: [
    ['A~D 중 벽이 가장 두꺼운 방은?', 'LV', '', '', '좌심실의 벽이 가장 두꺼워요.'],
    ['A~D 중 대정맥의 혈액을 받는 방은?', 'RA', '', '', '그 사람의 오른쪽 위, 우심방이에요.'],
    ['A~D 중 폐동맥으로 내보내는 방은?', 'RV', '', '', '그 사람의 오른쪽 아래, 우심실이에요.'],
    ['A~D 중 폐정맥의 혈액을 받는 방은?', 'LA', '', '', '그 사람의 왼쪽 위, 좌심방이에요.'],
    ['A~D 중 대동맥으로 내보내는 방은?', 'LV', '', '', '그 사람의 왼쪽 아래, 좌심실이에요.']]
};
const BK4_AT = { RA: [190, 300], LA: [436, 296], RV: [224, 490], LV: [426, 500] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="back"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="back"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const BACK = { gate: true, id: 'back', n: 4, title: '역류 괴물 물리치기', link: '4차시 쉬지 않는 펌프',
  how: '반 전체가 혈액을 거꾸로 흐르게 하려는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 우심실의 혈액이 대동맥으로 간다고 골랐어요. 우심실은 폐동맥, 좌심실은 대동맥으로 내보내요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !BACK._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !BACK._hooked) { BACK._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== BACK._lastHp) { BACK._lastHp = h; BACK._fresh = true; } }); }
    BACK._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (BACK._fresh) { BACK._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 역류 괴물을 물리쳤어요!' : '역류 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (BACK._pracDone) return; BACK._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK4_KIND[(this.team + this.qn) % 3], bank = BK4_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') {   /* 글자 A~D 를 네 방에 섞어 붙임 */
      const keys = ['RA', 'LA', 'RV', 'LV'];
      for (let j = 3; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = keys[j]; keys[j] = keys[k]; keys[k] = t; }
      this.q = { kind, q: a[0], right: a[1], keys, opts: ['A', 'B', 'C', 'D'], ans: keys.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 500 + (i % 2) * 290, y: 300 + Math.floor(i / 2) * 140, w: 270, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK4_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('역류 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#ffb3c0'); g.addColorStop(1, '#8f2f55'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK4_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '역류 괴물을 물리쳤어요!' : '역류 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK4_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK4_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      cx.save(); cx.translate(80, 242); cx.scale(.5, .5); AN4.heart(cx, { t: this.t }); cx.restore();
      q.keys.forEach((key, i) => { const p = BK4_AT[key], x = 80 + p[0] * .5, y = 242 + p[1] * .5;
        cx.beginPath(); cx.arc(x, y, 22, 0, 6.2832); cx.fillStyle = 'rgba(8,12,20,.92)'; cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text('ABCD'[i], x, y + 11, '#fff', 30, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK4_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.back = function () {
  const nm = { road: '혈액의 길', door: '판막', build: '심장의 생김새', fin: '네 방 찾기' },
    tip = { road: '정맥 → 심방 → 심실 → 동맥 차례를 왼쪽·오른쪽 따로 따라가요.', door: '심실이 조일 때와 펴질 때 어느 문이 열리는지 비교해요.', build: '심방은 받고 심실은 보내요. 좌심실 벽이 가장 두꺼워요.', fin: '마주 본 그림에서는 그 사람의 오른쪽이 화면 왼쪽이에요.' };
  let worst = null, wr = 0; Object.keys(BK4_STAT).forEach((k) => { const s = BK4_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '심장의 길과 문을 잘 지켰어요.' };
};
