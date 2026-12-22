/* ---------- 지권의 변화 1차시 · 깊이 조준! 지구 속 탐사 (손맛 조준) ----------
   왼쪽 막대 = 지표에서 지구 중심(약 6400 km)까지 실제 비율, 확대 임무는 지표~60 km. 층 이름·경계·눈금 숫자는 숨김(양 끝만 표시).
   [꾹 눌러 내려가기]를 누르고 있는 동안 탐사 장치가 같은 빠르기로 내려가고, 손을 떼면 멈춤.
   목표 가까이(좁은 범위) 3점, 맞는 층·경계 근처(넓은 범위) 2점, 빗나가면 0점 — 멈춘 곳과 정답 층을 보여 주고 한 번 더(두 번째는 최대 2점).
   과학 약속: 지각 대륙 약 35 km · 해양 약 5 km, 맨틀 ~약 2900 km(고체), 외핵 약 2900~5100 km(액체로 추정), 내핵 약 5100 km~중심(고체로 추정), 가장 깊은 시추공 약 12 km.
   정답 범위·층은 손을 뗀 뒤에만 보임. 60초. 맨 처음 두 임무는 연습(기록 없음). */
const DP_STAT = { miss: 0, core: 0, crust: 0, bound: 0, n: 0, top: 0 };
const DP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
/* t 임무, s 덧말, c 목표, a 좁은 범위(3점), z 넓은 범위(2점) [위, 아래], m 0 전체 막대 · 1 확대 막대, k 바다 출발, g 약점 갈래 */
const DP_MS = [
  { t: '외핵의 한가운데쯤에서 멈춰요', s: '액체로 추정되는 층', c: 4000, a: 300, z: [2900, 5100], m: 0, g: 'core' },
  { t: '맨틀의 한가운데쯤에서 멈춰요', s: '고체 · 지구 부피의 약 80 %', c: 1470, a: 300, z: [35, 2900], m: 0, g: 'core' },
  { t: '내핵 안에서 멈춰요', s: '지구 중심 쪽의 고체 층', c: 5750, a: 400, z: [5100, 6400], m: 0, g: 'core' },
  { t: '맨틀이 끝나고 외핵이 시작되는 곳', s: '두 층의 경계', c: 2900, a: 150, z: [2500, 3300], m: 0, g: 'bound' },
  { t: '외핵이 끝나고 내핵이 시작되는 곳', s: '두 층의 경계', c: 5100, a: 150, z: [4700, 5500], m: 0, g: 'bound' },
  { t: '대륙 아래, 지각이 끝나는 곳', s: '확대 막대 · 지표 ~ 60 km', c: 35, a: 4, z: [25, 45], m: 1, g: 'crust' },
  { t: '바다 밑, 지각이 끝나는 곳', s: '확대 막대 · 해저면 ~ 60 km', c: 5, a: 1.5, z: [1, 9], m: 1, k: 1, g: 'crust' },
  { t: '사람이 뚫은 가장 깊은 시추공의 바닥', s: '확대 막대 · 지표 ~ 60 km', c: 12, a: 2, z: [7, 17], m: 1, g: 'crust' }];
const DPG = { gate: true, id: 'deep', n: 1, title: '깊이 조준! 지구 속 탐사', link: '1차시 지구계와 지권의 층상 구조',
  how: '임무를 읽고 [꾹 눌러 내려가기]를 누르고 있으면 탐사 장치가 내려가요. 목표라고 생각하는 깊이에서 손을 떼요. 막대는 실제 비율이고, 층 이름과 경계는 숨겨져 있어요. 아주 가까우면 3점, 맞는 층·경계 근처면 2점, 빗나가면 멈춘 곳을 보고 한 번 더 해요(두 번째는 최대 2점).',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 깊이는 교과서의 대략값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 외핵이 지구 중심에 더 가까운 줄 알고 너무 깊이 내려갔어요. 맨틀이 절반 가까이 차지한다는 걸 생각하고 조금 일찍 손을 뗄래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  bar() { return { x: 150, y: 96, w: 190, h: 470 }; },
  btn() { return { x: 430, y: 440, w: 640, h: 140 }; },
  max() { return this.ms.m ? 60 : 6400; },
  init() {
    this.prac = !DPG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(DP_STAT).forEach((k) => { DP_STAT[k] = 0; }); }
    this.score = 0; this.left = 60; this.round = 0; this.good = 0; this.pause = 0; this.st = 0; this.bag = []; this.pi = 0;
    this.newM(); msg(this.prac ? '연습이에요(기록 없음). 버튼을 꾹 눌렀다가 목표에서 떼요.' : '가까울수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.st += dt;
      if (this.hold) { this.d += this.max() / 3.4 * dt; if (this.d >= this.max()) { this.d = this.max(); this.release(); } }
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.res && this.res.retry) { this.res = null; this.d = 0; this.try2 = true; } else if (this.prac && this.pi >= 2) { this.endPrac(); return false; } else this.newM(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.hold = false; this.done = true; this.draw(); finish(this.score, '임무 ' + this.round + '개 · 3점 ' + this.good + '번'); return false; } }
      this.draw(); });
  },
  endPrac() { if (DPG._pracDone) return; DPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newM() {
    if (this.prac) { this.ms = this.pi === 0 ? DP_MS[0] : DP_MS[5]; this.pi++; }
    else { if (!this.bag.length) this.bag = DP_MS.slice().sort(() => Math.random() - .5); let m = this.bag.pop(); if (m === this.ms && this.bag.length) { this.bag.unshift(m); m = this.bag.pop(); } this.ms = m; }
    this.d = 0; this.hold = false; this.res = null; this.try2 = false; this.round += this.prac ? 0 : 1; this.st = 0;
  },
  release() {
    if (!this.hold) return; this.hold = false; const m = this.ms, d = this.d, err = Math.abs(d - m.c);
    let pts = err <= m.a ? 3 : (d >= m.z[0] && d <= m.z[1]) ? 2 : 0; if (this.try2) pts = Math.max(0, pts - 1);
    const retry = pts === 0 && !this.try2; this.res = { d, pts, retry };
    if (!this.prac) { this.score += pts; if (pts === 3) this.good++; DP_STAT.n++; if (pts === 3) DP_STAT.top++; if (pts === 0) { DP_STAT.miss++; DP_STAT[m.g]++; } }
    const unit = m.m ? 1 : 0, where = '멈춘 곳 약 ' + (unit ? d.toFixed(0) : Math.round(d / 10) * 10) + ' km · 목표 약 ' + m.c + ' km';
    msg((pts === 3 ? '딱 맞혔어요! ' : pts === 2 ? '가까워요! ' : retry ? '빗나갔어요. 멈춘 곳과 정답 층을 보고 한 번 더! ' : '아쉬워요. ') + (this.prac ? '' : (pts ? '+' + pts + '점 · ' : '')) + where, pts ? 'ok' : 'no');
    this.pause = retry ? 2.8 : 2.2;
  },
  down(e) { if (this.done || this.res || this.pause > 0) return; const p = this.p(e), b = this.btn(); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.hold = true; } },
  move() {}, up() { this.release(); },
  layers() { const m = this.ms; if (!m.m) return [[0, 35, '지각', '#a06a3c'], [35, 2900, '맨틀', '#8a4a2e'], [2900, 5100, '외핵', '#e0953a'], [5100, 6400, '내핵', '#f2d68a']]; const cb = m.k ? 5 : 35; return [[0, cb, (m.k ? '해양' : '대륙') + ' 지각', '#a06a3c'], [cb, 60, '맨틀', '#8a4a2e']]; },
  draw() {
    const k = this.sc(), m = this.ms, b = this.bar(), mx = this.max(), Y = (d) => b.y + d / mx * b.h; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '임무 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    /* 위: 출발점 */
    if (m.k) { cx.fillStyle = '#1f5f93'; cx.fillRect(b.x - 30, b.y - 40, b.w + 60, 40); text('바닷물', b.x + b.w / 2, b.y - 14, '#d7ecff', 18, 'center'); } else { cx.fillStyle = '#5a7f3e'; cx.fillRect(b.x - 30, b.y - 12, b.w + 60, 12); text(m.m ? '대륙 · 지표' : '지표', b.x + b.w / 2, b.y - 22, '#cfd8e3', 20, 'center'); }
    /* 막대: 쏘기 전에는 층을 숨김 */
    const show = !!this.res; DP_RR(b.x, b.y, b.w, b.h, 8); cx.fillStyle = '#242c37'; cx.fill();
    if (show) { this.layers().forEach((L) => { const y0 = Y(L[0]), y1 = Y(L[1]); cx.fillStyle = L[3]; cx.fillRect(b.x, y0, b.w, Math.max(2, y1 - y0)); if (y1 - y0 > 26) { let ly = (y0 + y1) / 2 + 8; const ty = Y(m.c); if (Math.abs(ly - 8 - ty) < 34) ly = (ly - 8 < ty ? Math.max(y0 + 26, ty - 34) : Math.min(y1 - 8, ty + 44)); if (Math.abs(ly - 8 - ty) >= 26) text(L[2], b.x + b.w / 2, ly, '#fff', 22, 'center'); } });
      cx.fillStyle = 'rgba(255,214,10,.32)'; cx.fillRect(b.x - 16, Y(Math.max(0, m.c - m.a)), b.w + 32, Math.max(4, Y(Math.min(mx, m.c + m.a)) - Y(Math.max(0, m.c - m.a)))); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(b.x - 24, Y(m.c)); cx.lineTo(b.x + b.w + 24, Y(m.c)); cx.stroke(); text('목표', b.x + b.w + 30, Y(m.c) + 7, '#ffd60a', 20, 'left'); }
    else { cx.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 1; i < 4; i++) cx.fillRect(b.x, b.y + b.h * i / 4 - 1, b.w, 2); text('?', b.x + b.w / 2, b.y + b.h / 2 + 30, '#3d4653', 100, 'center'); }
    cx.strokeStyle = '#5ba6e6'; cx.lineWidth = 3; DP_RR(b.x, b.y, b.w, b.h, 8); cx.stroke();
    for (let i = 0; i <= 4; i++) { const y = b.y + b.h * i / 4; cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(b.x - 14, y); cx.lineTo(b.x, y); cx.stroke(); }
    text('0 km', b.x - 20, b.y + 8, '#cfd8e3', 18, 'right'); text(m.m ? '60 km' : '중심', b.x - 20, b.y + b.h + 6, '#cfd8e3', 18, 'right'); if (!m.m) text('약 6400 km', b.x - 20, b.y + b.h + 28, '#8e8e93', 15, 'right');
    text(m.m ? '확대 막대' : '실제 비율', b.x + b.w / 2, b.y + b.h + 40, '#8e8e93', 17, 'center');
    /* 탐사 장치 */
    const py = Y(this.d); cx.strokeStyle = 'rgba(255,214,10,.85)'; cx.lineWidth = 3; cx.setLineDash([7, 6]); cx.beginPath(); cx.moveTo(b.x + b.w / 2, b.y); cx.lineTo(b.x + b.w / 2, py); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(b.x + b.w / 2, py + 18); cx.lineTo(b.x + b.w / 2 - 12, py + 2); cx.lineTo(b.x + b.w / 2 - 12, py - 18); cx.lineTo(b.x + b.w / 2 + 12, py - 18); cx.lineTo(b.x + b.w / 2 + 12, py + 2); cx.closePath(); cx.fill(); cx.strokeStyle = '#5a4300'; cx.lineWidth = 2; cx.stroke();
    /* 임무 카드 */
    cx.fillStyle = '#1a2536'; DP_RR(430, 70, 640, 200, 18); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 2; cx.stroke();
    text((this.try2 ? '한 번 더 · ' : '') + '임무', 456, 112, '#8cc2ff', 22, 'left'); text(m.t, 456, 172, '#fff', m.t.length > 15 ? 33 : 38, 'left'); text(m.s, 456, 226, '#aeb8c6', 23, 'left');
    if (this.res) { const r = this.res; text((r.pts === 3 ? '딱 맞혔어요!' : r.pts === 2 ? '가까워요!' : '빗나갔어요') + (this.prac ? '' : '  ' + (r.pts ? '+' + r.pts + '점' : '0점')), 750, 340, r.pts ? '#7cf29a' : '#ff8a80', 36, 'center');
      text('멈춘 곳 약 ' + (m.m ? r.d.toFixed(0) : Math.round(r.d / 10) * 10) + ' km · 목표 약 ' + m.c + ' km', 750, 388, '#fff', 24, 'center'); }
    else if (!this.hold) text('목표라고 생각하는 곳에서 손을 떼요', 750, 360, '#c7c7cc', 24, 'center');
    const bt = this.btn(), on = this.hold; cx.fillStyle = this.res ? '#3a3a3c' : on ? '#ffd60a' : '#0A84FF'; DP_RR(bt.x, bt.y, bt.w, bt.h, 24); cx.fill();
    text(on ? '내려가는 중… 손을 떼면 멈춰요' : '꾹 눌러 내려가기', bt.x + bt.w / 2, bt.y + 84, on ? '#1b1b1b' : this.res ? '#aeaeb2' : '#fff', on ? 32 : 40, 'center');
    cx.restore();
  }
};

window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.deep = function () {
  const s = DP_STAT;
  if (!s.miss) return { hint: s.n && s.top / s.n > .6 ? '거의 모두 딱 맞혔어요. 층의 두께 비율을 잘 기억하고 있어요.' : '모두 맞는 층에서 멈췄어요. 다음엔 경계에 더 가깝게 맞춰 봐요.' };
  if (s.crust >= s.core && s.crust >= s.bound) return { weak: '지각의 두께', hint: '대륙 지각은 약 35 km, 해양 지각은 약 5 km예요. 가장 깊은 시추공 약 12 km는 대륙 지각의 절반도 안 돼요.' };
  if (s.bound >= s.core) return { weak: '층의 경계 깊이', hint: '맨틀은 약 2900 km까지로 반지름의 절반 가까이 돼요. 외핵과 내핵의 경계는 약 5100 km예요.' };
  return { weak: '층의 두께 비율', hint: '지표에서 중심까지 약 6400 km 중 맨틀이 약 2900 km, 외핵이 약 2200 km, 내핵이 약 1300 km를 차지해요.' };
};
