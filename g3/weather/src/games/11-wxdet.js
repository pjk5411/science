/* ---------- 날씨와 기후 변화 11차시 · 날씨 수사대 (사건 추리) ----------
   날씨 사건 하나가 나옴(예: 「밤새 선풍기를 틀어도 잠을 못 잤어요」). 왼쪽 증거 카드 4장(온도계 · 빨래와 유리창 · 달력 · 지역)이 엎어져 있음.
   필요한 카드만 눌러 열고, 오른쪽 이름 없는 지도에서 이 공기가 온 곳(북쪽 대륙 · 북쪽 바다 · 남쪽 대륙 · 남쪽 바다)에 공기 덩어리를 끌어다 놓음.
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −2점과 힌트(기온이 틀렸는지, 습도가 틀렸는지). 60초. 맨 처음 한 판은 연습(기록 없음).
   사건 문장은 기온이나 습도 중 하나만 귀띔하므로, 나머지 성질은 증거를 열어 합쳐야 함. 황사는 기단 성질이 아니라 넣지 않음.
   지도는 간단히 그렸고, 증거는 꾸민 예시. 기단 이름은 맞힌 뒤에만 보임. */
const WD_LAND = [[0, 0], [740, 0], [740, 38], [668, 50], [628, 84], [604, 140], [590, 200], [566, 246], [528, 274], [492, 280],
  [480, 300], [494, 340], [502, 384], [498, 420], [484, 446], [462, 452], [440, 444], [430, 420], [436, 384], [424, 350], [432, 318], [414, 304],
  [388, 300], [356, 312], [334, 296], [318, 318], [342, 352], [336, 392], [316, 426], [326, 470], [300, 528], [270, 580], [250, 640], [0, 640]];
const WD_ISL = [[[640, 214], [660, 206], [676, 250], [672, 300], [654, 304], [648, 262]],
  [[668, 318], [700, 312], [712, 340], [690, 372], [664, 380], [628, 402], [590, 432], [552, 450], [530, 446], [536, 428], [574, 410], [616, 382], [650, 350]],
  [[512, 468], [540, 462], [546, 494], [524, 506], [506, 494]]];
const WD_MID = 330;                                   /* 북쪽 / 남쪽 나누는 선 (지도 틀 좌표) */
const WD_MS = 0.7, WD_MX = 562, WD_MY = 144;          /* 지도 틀 740×640 → 518×448 */
const WD_IN = (P, x, y) => { let o = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) o = !o; } return o; };
const WD_LANDAT = (fx, fy) => WD_IN(WD_LAND, fx, fy) || WD_ISL.some((P) => WD_IN(P, fx, fy));
const WD_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WD_ZN = { NL: '북쪽 대륙', NS: '북쪽 바다', SL: '남쪽 대륙', SS: '남쪽 바다' };
/* 기단: 지역 · 이름 · 성질 · 증거 */
const WD_AM = {
  S: { z: 'NL', name: '시베리아 기단', prop: '차갑고 건조', T: .06, wet: false, temp: '몹시 차가워요', hum: ['빨래가 금방 말라요', '손등과 입술이 터요'], mon: ['12월', '1월', '2월'], reg: '서울도 부산도, 전국이 그래요',
    cases: ['아침에 수도관이 꽁꽁 얼었어요.', '운동장 물웅덩이가 얼음판이 되었어요.', '손등이 갈라져 따끔거려요.'] },
  O: { z: 'NS', name: '오호츠크해 기단', prop: '차갑고 습함', T: .34, wet: true, temp: '서늘해요', hum: ['빨래가 잘 안 말라요', '유리창이 뿌옇게 흐려요'], mon: ['6월', '6월', '5월 말'], reg: '강릉 같은 동해안만 그래요',
    cases: ['바닷가 마을 사람들이 반소매 위에 겉옷을 걸쳤어요.', '바닷가 아침 공기가 축축하고 끈끈해요.', '여름이 오는데 바닷가 마을만 쌀쌀해요.'] },
  Y: { z: 'SL', name: '양쯔강 기단', prop: '따뜻하고 건조', T: .64, wet: false, temp: '따뜻해요', hum: ['빨래가 잘 말라요', '하늘이 맑아요'], mon: ['4월', '5월', '10월'], reg: '전국이 비슷해요',
    cases: ['체육 대회 날, 햇볕이 따사로웠어요.', '널어 둔 이불이 한나절 만에 바싹 말랐어요.', '소풍 날, 얇은 겉옷 하나로 충분했어요.'] },
  P: { z: 'SS', name: '북태평양 기단', prop: '덥고 습함', T: .95, wet: true, temp: '몹시 더워요', hum: ['빨래가 잘 안 말라요', '몸이 끈적끈적해요'], mon: ['7월', '8월', '8월'], reg: '전국이 그래요',
    cases: ['밤새 선풍기를 틀어도 잠을 못 잤어요.', '교실 창문에 물방울이 맺히고 몸이 끈적해요.', '한낮에 밖에 나가자 숨이 턱 막혔어요.'] }
};
/* 사건 문장이 귀띔하는 성질 (0 기온 · 1 습도) */
const WD_HINT = { S: [0, 0, 1], O: [0, 1, 0], Y: [0, 1, 0], P: [0, 1, 0] };
const WD_CARD = [['temp', '온도계'], ['hum', '빨래와 유리창'], ['cal', '달력'], ['reg', '지역']];
const WDT = { gate: true, id: 'wxdet', n: 11, title: '날씨 수사대', link: '11차시 기단',
  how: '날씨 사건이 나와요. 왼쪽 증거 카드 중 필요한 것만 눌러 열고, 오른쪽 지도에서 이 공기가 온 곳(북쪽·남쪽, 대륙·바다)에 공기 덩어리를 끌어다 놓아요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 2점이 깎이고 힌트가 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 지도는 간단히 그렸고, 증거는 꾸민 예시예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 온도계만 보고 북쪽인 건 알았는데, 빨래 증거까지 열어야 대륙인지 바다인지 정할 수 있었어요. 다음엔 사건 문장이 기온을 알려 주면 빨래 카드만 열래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cr(i) { return { x: 16 + (i % 2) * 268, y: 120 + Math.floor(i / 2) * 246, w: 254, h: 234 }; },
  home() { return { x: 1010, y: 76 }; },
  init() {
    this.prac = !WDT._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    this.score = 0; this.left = 60; this.t = 0; this.case = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.last = null; this.flash = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 눌러 열고, 공기 덩어리를 지도에 끌어다 놓아요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000), dt = Math.min(.05, raw); last = now; this.t += dt; if (this.flash > 0) this.flash -= dt;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (WDT._pracDone) return; WDT._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const ks = ['S', 'O', 'Y', 'P']; let k; do { k = ks[Math.floor(Math.random() * 4)]; } while (k === this.last); this.last = k;
    const a = WD_AM[k], j = Math.floor(Math.random() * a.cases.length);
    this.am = k; this.ctext = a.cases[j]; this.mon = a.mon[Math.floor(Math.random() * a.mon.length)];
    this.open = [false, false, false, false]; this.tok = this.home(); this.drag = null; this.res = null; this.wrong = 0; this.over = null; this.case++; this.pause = 0;
  },
  zoneAt(x, y) { const fx = (x - WD_MX) / WD_MS, fy = (y - WD_MY) / WD_MS; if (fx < 0 || fx > 740 || fy < 0 || fy > 640) return null;
    if (fx > 410 && fx < 510 && fy > 290 && fy < 460) return 'KOR'; return (fy < WD_MID ? 'N' : 'S') + (WD_LANDAT(fx, fy) ? 'L' : 'S'); },
  down(e) { if (this.done || this.pause > 0) return; const p = this.p(e);
    if (Math.hypot(p.x - this.tok.x, p.y - this.tok.y) < 50) { this.res = null; this.drag = { dx: this.tok.x - p.x, dy: this.tok.y - p.y }; return; }
    for (let i = 0; i < 4; i++) { const r = this.cr(i); if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h && !this.open[i]) { this.open[i] = true; return; } }
  },
  move(e) { if (!this.drag) return; const p = this.p(e); this.tok = { x: Math.max(20, Math.min(1080, p.x + this.drag.dx)), y: Math.max(20, Math.min(600, p.y + this.drag.dy)) }; this.over = this.zoneAt(this.tok.x, this.tok.y); },
  up() { if (!this.drag) return; this.drag = null; const z = this.zoneAt(this.tok.x, this.tok.y); this.over = null;
    if (!z) { this.tok = this.home(); return; }
    if (z === 'KOR') { this.tok = this.home(); msg('한반도가 아니라, 이 공기가 생겨난 곳에 놓아요.', 'no'); return; }
    const n = this.open.filter(Boolean).length;
    if (!n) { this.tok = this.home(); msg('증거 카드를 한 장 이상 열고 놓아요.', 'no'); return; }
    const a = WD_AM[this.am];
    if (z === a.z) { const s = 5 - n; if (!this.prac) { this.score += s; this.hit++; this.opened += n; }
      this.res = { ok: true, z: z }; msg('정답! ' + a.name + ' (' + WD_ZN[z] + ' · ' + a.prop + ')' + (this.prac ? '' : ' +' + s + '점'), 'ok'); this.pause = 1.8; this.flash = 1; return; }
    if (!this.prac) this.score = Math.max(0, this.score - 2); this.wrong++;
    const tN = z[0] !== a.z[0], tL = z[1] !== a.z[1];
    let h = tN ? (a.z[0] === 'N' ? '기온 증거를 봐요. 차가운 공기는 북쪽(고위도)에서 와요.' : '기온 증거를 봐요. 따뜻한 공기는 남쪽(저위도)에서 와요.') : '';
    if (tL) h += (h ? ' ' : '') + (a.wet ? '습도 증거를 봐요. 습한 공기는 바다에서 와요.' : '습도 증거를 봐요. 건조한 공기는 대륙에서 와요.');
    msg((this.prac ? '아쉬워요. ' : '아쉬워요, −2점. ') + h, 'no'); this.res = { ok: false, z: z }; this.tok = this.home();
  },
  card(i) {
    const r = this.cr(i), o = this.open[i], k = WD_CARD[i][0], a = WD_AM[this.am], cxm = r.x + r.w / 2;
    cx.fillStyle = o ? '#1c2b3c' : '#2c2c2e'; cx.strokeStyle = o ? '#64aaff' : '#48484a'; cx.lineWidth = 3; WD_RR(r.x, r.y, r.w, r.h, 16); cx.fill(); cx.stroke();
    text(WD_CARD[i][1], cxm, r.y + 34, o ? '#fff' : '#d6d6db', 24, 'center');
    if (!o) { text('?', cxm, r.y + 150, '#FFD60A', 76, 'center'); text('눌러서 열기', cxm, r.y + r.h - 18, '#a1a1a8', 18, 'center'); return; }
    if (k === 'temp') { const x = cxm - 60, y0 = r.y + 62, hh = 110, lv = hh * Math.max(.06, a.T), col = a.T < .4 ? '#5ab8ff' : a.T < .8 ? '#ffb347' : '#ff6b3d';
      cx.fillStyle = 'rgba(255,255,255,.2)'; WD_RR(x - 10, y0, 20, hh, 10); cx.fill(); cx.fillStyle = col; WD_RR(x - 10, y0 + hh - lv, 20, lv, 10); cx.fill();
      cx.beginPath(); cx.arc(x, y0 + hh + 10, 18, 0, 6.283); cx.fill();
      text(a.temp, cxm + 34, r.y + 130, col, 24, 'center'); text('그날 바깥 기온', cxm, r.y + r.h - 16, '#a1a1a8', 17, 'center'); }
    if (k === 'hum') { /* 물방울 개수로 습도 · 색만으로 구분하지 않음 */
      const n = a.wet ? 4 : 0;
      cx.strokeStyle = '#c7c7cc'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(r.x + 30, r.y + 66); cx.lineTo(r.x + r.w - 30, r.y + 66); cx.stroke();
      cx.fillStyle = '#e5e5ea'; WD_RR(cxm - 46, r.y + 70, 92, 70, 8); cx.fill();
      for (let j = 0; j < n; j++) { const dx = cxm - 33 + j * 22, dy = r.y + 150 + (j % 2) * 8; cx.fillStyle = '#7fd6ff'; cx.beginPath(); cx.moveTo(dx, dy - 10); cx.quadraticCurveTo(dx + 7, dy, dx, dy + 6); cx.quadraticCurveTo(dx - 7, dy, dx, dy - 10); cx.fill(); }
      if (!n) text('바싹', cxm, r.y + 162, '#ffd27a', 20, 'center');
      text(a.hum[0], cxm, r.y + 194, '#fff', 19, 'center'); text(a.hum[1], cxm, r.y + 220, '#fff', 19, 'center'); }
    if (k === 'cal') { cx.fillStyle = '#f2f2f7'; WD_RR(cxm - 70, r.y + 58, 140, 130, 12); cx.fill(); cx.fillStyle = '#ff453a'; WD_RR(cxm - 70, r.y + 58, 140, 34, 12); cx.fill(); cx.fillRect(cxm - 70, r.y + 80, 140, 12);
      text(this.mon, cxm, r.y + 160, '#1c1c1e', 40, 'center'); text('사건이 생긴 때', cxm, r.y + r.h - 16, '#a1a1a8', 17, 'center'); }
    if (k === 'reg') { cx.fillStyle = '#7d8f55'; cx.beginPath(); cx.moveTo(cxm - 20, r.y + 58); cx.lineTo(cxm + 16, r.y + 66); cx.lineTo(cxm + 26, r.y + 118); cx.lineTo(cxm + 8, r.y + 160); cx.lineTo(cxm - 26, r.y + 156); cx.lineTo(cxm - 22, r.y + 110); cx.lineTo(cxm - 34, r.y + 80); cx.closePath(); cx.fill();
      if (this.am === 'O') { cx.fillStyle = '#ffd60a'; cx.fillRect(cxm + 12, r.y + 70, 10, 60); } else { cx.fillStyle = 'rgba(255,214,10,.55)'; cx.beginPath(); cx.moveTo(cxm - 20, r.y + 58); cx.lineTo(cxm + 16, r.y + 66); cx.lineTo(cxm + 26, r.y + 118); cx.lineTo(cxm + 8, r.y + 160); cx.lineTo(cxm - 26, r.y + 156); cx.lineTo(cxm - 22, r.y + 110); cx.lineTo(cxm - 34, r.y + 80); cx.closePath(); cx.fill(); }
      text(a.reg, cxm, r.y + 196, '#fff', 19, 'center'); text('그렇게 된 곳(노랑)', cxm, r.y + r.h - 16, '#a1a1a8', 17, 'center'); }
  },
  zonePath(z) { /* 고른 칸(북/남 × 땅/바다) 칠하기 */
    const M = (p) => [WD_MX + p[0] * WD_MS, WD_MY + p[1] * WD_MS], y0 = z[0] === 'N' ? 0 : WD_MID, y1 = z[0] === 'N' ? WD_MID : 640;
    cx.save(); cx.beginPath(); cx.rect(WD_MX, WD_MY + y0 * WD_MS, 740 * WD_MS, (y1 - y0) * WD_MS); cx.clip();
    const land = () => { cx.beginPath(); [WD_LAND].concat(WD_ISL).forEach((P) => { P.forEach((p, i) => { const q = M(p); if (i) cx.lineTo(q[0], q[1]); else cx.moveTo(q[0], q[1]); }); cx.closePath(); }); };
    if (z[1] === 'L') { land(); cx.fill(); } else { cx.beginPath(); cx.rect(WD_MX, WD_MY, 740 * WD_MS, 640 * WD_MS); [WD_LAND].concat(WD_ISL).forEach((P) => { P.forEach((p, i) => { const q = M(p); if (i) cx.lineTo(q[0], q[1]); else cx.moveTo(q[0], q[1]); }); cx.closePath(); }); cx.fill('evenodd'); }
    cx.restore();
  },
  map() {
    const M = (p) => [WD_MX + p[0] * WD_MS, WD_MY + p[1] * WD_MS];
    cx.fillStyle = '#1f5583'; WD_RR(WD_MX, WD_MY, 740 * WD_MS, 640 * WD_MS, 12); cx.fill();
    cx.save(); WD_RR(WD_MX, WD_MY, 740 * WD_MS, 640 * WD_MS, 12); cx.clip();
    [WD_LAND].concat(WD_ISL).forEach((P) => { cx.beginPath(); P.forEach((p, i) => { const q = M(p); if (i) cx.lineTo(q[0], q[1]); else cx.moveTo(q[0], q[1]); }); cx.closePath(); cx.fillStyle = '#7d8f55'; cx.fill(); cx.strokeStyle = 'rgba(20,30,20,.5)'; cx.lineWidth = 1.5; cx.stroke(); });
    cx.setLineDash([8, 8]); cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(WD_MX, WD_MY + WD_MID * WD_MS); cx.lineTo(WD_MX + 740 * WD_MS, WD_MY + WD_MID * WD_MS); cx.stroke(); cx.setLineDash([]);
    cx.restore();
    if (this.over && this.over !== 'KOR') { cx.fillStyle = 'rgba(255,214,10,.28)'; this.zonePath(this.over); }
    if (this.res) { cx.fillStyle = this.res.ok ? 'rgba(48,209,88,.35)' : 'rgba(255,107,107,.3)'; this.zonePath(this.res.z); }
    text('북쪽 (고위도)', WD_MX + 10, WD_MY + 26, '#bfe6ff', 18, 'left'); text('남쪽 (저위도)', WD_MX + 10, WD_MY + 640 * WD_MS - 12, '#ffd9b0', 18, 'left');
    const lab = [[250, 210, '대륙'], [690, 250, '바다'], [150, 470, '대륙'], [610, 560, '바다']];
    lab.forEach((q) => { const p = M([q[0], q[1]]); text(q[2], p[0], p[1], q[2] === '대륙' ? 'rgba(30,40,20,.9)' : 'rgba(220,240,255,.9)', 20, 'center'); });
    const kp = M([462, 372]); text('한반도', kp[0] - 34, kp[1] + 30, '#fff', 15, 'center');
    
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.case + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = 'rgba(255,214,10,.12)'; WD_RR(16, 52, 930, 56, 14); cx.fill(); cx.strokeStyle = 'rgba(255,214,10,.6)'; cx.lineWidth = 2; cx.stroke();
    text('사건  ' + this.ctext, 34, 90, '#fff', 25, 'left');
    for (let i = 0; i < 4; i++) this.card(i);
    this.map();
    /* 공기 덩어리 */
    const p = this.tok, f = this.flash > 0 ? 1 + .15 * Math.sin(this.flash * 20) : 1;
    cx.fillStyle = 'rgba(230,236,242,.95)'; cx.beginPath(); cx.arc(p.x, p.y, 28 * f, 0, 6.283); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.stroke();
    text('공기', p.x, p.y + 7, '#1c1c1e', 18, 'center');
    if (!this.drag && p.x === this.home().x && p.y === this.home().y) text('끌어서 지도에', p.x, p.y + 46, '#ffd60a', 15, 'center');
    if (this.res && this.res.ok) { const nx = Math.max(110, Math.min(976, p.x)), ny = p.y > 180 ? p.y - 58 : p.y + 66; WD_RR(nx - 100, ny - 28, 200, 42, 10); cx.fillStyle = 'rgba(10,14,22,.92)'; cx.fill(); cx.strokeStyle = '#30d158'; cx.lineWidth = 2; cx.stroke(); text(WD_AM[this.am].name, nx, ny + 1, '#30d158', 21, 'center'); }
    cx.restore();
  }
};
