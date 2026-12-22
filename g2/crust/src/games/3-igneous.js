/* ---------- 지권의 변화 3차시 · 암석 주문 제작소 (손맛 조준: 꾹 눌러 마그마를 올리고, 알맞은 깊이에서 손을 떼기) ----------
   주문서의 암석(사진·돋보기 또는 이름·장소)을 보고, 두 마그마 방(㉠ 어두운 광물 많음 · ㉡ 밝은 광물 많음) 중 하나를 꾹 누르면
   마그마가 지하에서 위로 올라온다. 손을 뗀 깊이에서 식어 암석이 만들어진다(지표까지 올라오면 용암이 되어 분출).
   색(어느 방)과 식은 곳(어느 깊이)을 둘 다 맞혀야 3점. 화산암 주문의 「구멍」만 다르면 2점, 색이나 결정 크기가 틀리면 0점.
   60초. 맨 처음 한 장은 연습(기록 없음). 과학 약속: 마그마는 아래에서 위로 올라옴. 결정 크기는 식는 깊이(빠르기), 색은 광물에 따라.
   지표 부근·지표 = 화산암(현무암·유문암), 지하 깊은 곳 = 심성암(반려암·화강암). 중간 깊이는 중간 크기라 주문에 없음.
   깊이·시간·결정 크기는 과장. */
const IG_STAT = { color: 0, size: 0, hole: 0, hit: 0 };
const IG_NAME = { basalt: '현무암', gabbro: '반려암', rhyolite: '유문암', granite: '화강암' };
const IG_ORDERS = [
  { id: 'p-bh', r: 'basalt', pores: true, show: 'photo' }, { id: 'p-b', r: 'basalt', pores: false, show: 'photo' },
  { id: 'p-r', r: 'rhyolite', show: 'photo' }, { id: 'p-g', r: 'gabbro', show: 'photo' }, { id: 'p-gr', r: 'granite', show: 'photo' },
  { id: 'n-gr', r: 'granite', show: 'name', text: ['화강암'] }, { id: 'n-ga', r: 'gabbro', show: 'name', text: ['반려암'] },
  { id: 'n-rh', r: 'rhyolite', show: 'name', text: ['유문암'] }, { id: 'n-ba', r: 'basalt', show: 'name', text: ['현무암'] },
  { id: 't-jj', r: 'basalt', pores: true, show: 'name', text: ['제주도 바닷가의', '구멍 난 검은 돌'] },
  { id: 't-bh', r: 'granite', show: 'name', text: ['북한산의', '밝은 바위'] },
  { id: 't-dk', r: 'gabbro', show: 'name', text: ['어두운색', '심성암'] },
  { id: 't-lt', r: 'rhyolite', show: 'name', text: ['밝은색', '화산암'] }];
const IG_GY = 176, IG_BOT = 596, IG_VENT = { dark: 556, light: 836 }, IG_X0 = 396, IG_X1 = 996;
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="igneous"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="igneous"] .ghud,.gm[data-game="igneous"] .ghud *{font-size:30px!important}.gm[data-game="igneous"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="igneous"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="igneous"] .gnote{font-size:24px}.gm[data-game="igneous"] .gside .small{font-size:23px}' +
    '.gm[data-game="igneous"] .gb{min-height:68px;font-size:26px}.gm[data-game="igneous"].playing .ghow{display:none}' +
    '#sc-game[data-game="igneous"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="igneous"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const IGG = { gate: true, id: 'igneous', n: 1, title: '암석 주문 제작소', link: '3차시 화성암',
  how: '주문서의 암석을 만들어요. 마그마 방 ㉠·㉡ 가운데 하나를 꾹 누르면 마그마가 올라오고, 손을 떼면 그곳에서 식어요. 지표까지 올라오면 용암이 분출해요. 색과 결정 크기를 모두 맞히면 3점, 구멍만 다르면 2점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 깊이·시간·결정 크기는 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 결정이 큰 암석 주문은 지하 깊은 곳에서 손을 떼야 했어요. 색은 마그마 방을 고를 때 정해졌어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1290, H / 724); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1290 * k) / 2) / k, y: (q.y - (H - 724 * k) / 2) / k }; },
  cover() {
    this.clock = 0; this.ord = null; this.run = null; this.res = null; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.9)'; cx.beginPath(); cx.roundRect(305, 232, 680, 210, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    cx.textAlign = 'center'; cx.fillStyle = '#fff'; cx.font = '900 70px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('암석 주문 제작소', 645, 332);
    cx.fillStyle = '#ffd60a'; cx.font = '800 34px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('시작하기를 누르면 시간이 흘러요', 645, 400);
    cx.restore();
  },
  init() {
    this.prac = !IGG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; IG_STAT.color = 0; IG_STAT.size = 0; IG_STAT.hole = 0; IG_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.bag = []; this.clock = 0;
    this.newOrder(); msg(this.prac ? '연습이에요(기록 없음). 마그마 방을 꾹 눌렀다가 알맞은 곳에서 손을 떼요.' : '색과 깊이를 함께 맞혀요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.clock += dt;
      this.tick(Math.min(dt, .1));
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newOrder(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.run = null; this.draw(); finish(this.score, '주문대로 만든 암석 ' + this.hit + '개 · 주문 ' + (this.res ? this.round : this.round - 1) + '장'); return false; } }
      this.draw(); });
  },
  endPrac() { if (IGG._pracDone) return; IGG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newOrder() {
    if (this.prac) this.ord = IG_ORDERS[4];
    else { if (!this.bag.length) { const a = IG_ORDERS.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } this.bag = a; } this.ord = this.bag.pop(); }
    this.round++; this.run = null; this.res = null; this.pause = 0; this.speed = .9 + Math.random() * .3;
  },
  zone(d) { return d < .09 ? 'lava' : d < .3 ? 'near' : d < .66 ? 'mid' : 'deep'; },
  grain(d) { let u = Math.max(0, Math.min(1, (d - .14) / .62)); u = u * u * (3 - 2 * u); return .026 + (.15 - .026) * u; },
  tick(dt) {
    const r = this.run; if (!r) return;
    if (r.hold) { r.t += dt * this.speed; r.d = Math.max(0, 1 - (.25 * r.t + .08 * r.t * r.t)); if (r.d <= 0) this.release(); }
    else if (!this.res) { r.cool += dt; if (r.cool > .75) this.judge(); }
  },
  down(e) {
    if (this.done || this.res || this.run) return; const p = this.p(e);
    for (const k of ['dark', 'light']) if (Math.abs(p.x - IG_VENT[k]) < 140 && p.y > 470) { this.run = { k, hold: true, t: 0, d: 1, cool: 0 }; msg('손을 떼면 그곳에서 식어요', ''); return; }
    msg('아래의 마그마 방 ㉠ 또는 ㉡을 꾹 눌러요', 'no');
  },
  move() {},
  up() { this.release(); },
  release() { const r = this.run; if (!r || !r.hold) return; r.hold = false; r.cool = 0; },
  judge() {
    const r = this.run, o = this.ord, z = this.zone(r.d), type = r.k === 'dark' ? (this.grain(r.d) < .045 ? 'basalt' : 'gabbro') : (this.grain(r.d) < .045 ? 'rhyolite' : 'granite');
    const wantColor = (o.r === 'basalt' || o.r === 'gabbro') ? 'dark' : 'light', wantSmall = (o.r === 'basalt' || o.r === 'rhyolite');
    const colorOk = r.k === wantColor, sizeOk = wantSmall ? (z === 'lava' || z === 'near') : z === 'deep';
    const pores = z === 'lava' && r.k === 'dark', holeOk = o.r !== 'basalt' || o.pores === undefined || pores === o.pores;
    const gain = !colorOk || !sizeOk ? 0 : holeOk ? 3 : 2;
    let why = '';
    if (!colorOk) why = '색이 달라요. 색은 마그마 속 광물에 따라 정해져요.';
    else if (z === 'mid') why = '결정이 중간 크기예요. ' + (wantSmall ? '더 위에서' : '더 아래에서') + ' 식혀요.';
    else if (!sizeOk) why = wantSmall ? '결정이 커요. 작은 결정은 지표 가까이에서 빨리 식혀요.' : '결정이 작아요. 큰 결정은 깊은 곳에서 천천히 식혀요.';
    else if (!holeOk) why = o.pores ? '구멍은 용암이 지표로 나와 가스가 빠질 때 생겨요.' : '구멍이 없으려면 지표로 나오기 전 땅속에서 식혀요.';
    this.res = { gain, colorOk, sizeOk, type, pores, z, cs: this.grain(r.d) };
    if (!this.prac) { this.score += gain; if (gain >= 2) this.hit++; if (gain === 3) IG_STAT.hit++; else if (!colorOk) IG_STAT.color++; else if (!sizeOk) IG_STAT.size++; else IG_STAT.hole++; }
    msg(gain === 3 ? '주문대로예요! ' + (this.prac ? '' : '+3점') : (gain === 2 ? '거의 맞았어요 ' + (this.prac ? '' : '+2점') + ' · ' : '아쉬워요. ') + why, gain ? 'ok' : 'no');
    this.res.why = why; this.pause = gain === 3 ? 1.5 : 3;
  },
  draw(still) {
    const k = this.k(), A = window.CRA, R = window.CR3, o = this.ord, r = this.run, res = this.res, T = this.clock || 0;
    cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    const font = (px, wt) => (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,sans-serif';
    const box = (x, y, w, h, rd, f) => { cx.beginPath(); cx.roundRect(x, y, w, h, rd); if (f) { cx.fillStyle = f; cx.fill(); } };
    const lbl = (t, x, y, col, px, wt) => { cx.fillStyle = col; cx.font = font(px, wt); cx.textAlign = 'center'; cx.fillText(t, x, y); };
    const chip = (t, x, y, col, px) => { cx.font = font(px); const w = cx.measureText(t).width + 30; box(x - w / 2, y - px * .98, w, px * 1.42, px * .7, 'rgba(8,12,18,.86)'); lbl(t, x, y, col, px); };
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1290, 724);
    /* ----- 가운데: 땅속 단면 ----- */
    const X0 = IG_X0, X1 = IG_X1, WW = X1 - X0;
    cx.save(); cx.beginPath(); cx.rect(X0, 0, WW, 724); cx.clip();
    if (A) { A.sky(cx, X0, 0, WW, IG_GY, T); A.cloud(cx, X0 + 80 + (T * 4) % 40, 78, .4, 3); A.cloud(cx, X0 + 500 + (T * 3) % 30, 96, .34, 5); }
    if (R) { R.crust(cx, X0, IG_GY, WW, 724 - IG_GY); R.grass(cx, X0, IG_GY, WW, 4); }
    let hg = cx.createLinearGradient(0, IG_GY, 0, 724); hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(255,90,20,.32)'); cx.fillStyle = hg; cx.fillRect(X0, IG_GY, WW, 724 - IG_GY);
    for (const key of ['dark', 'light']) {
      const vx = IG_VENT[key], mine = r && r.k === key, d = mine ? r.d : 1, y = IG_GY + d * (IG_BOT - IG_GY), erupt = mine && !r.hold && this.zone(d) === 'lava';
      if (R) R.mound(cx, vx, IG_GY - 96, 270, 100, T, erupt);
      if (R) { cx.save(); cx.beginPath(); cx.moveTo(vx - 6, IG_GY - 72); cx.lineTo(vx + 6, IG_GY - 72); cx.lineTo(vx + 14, 640); cx.lineTo(vx - 14, 640); cx.closePath(); cx.clip(); cx.globalAlpha = .55; cx.drawImage(R.magmaTex(), vx - 90, IG_GY - 80, 180, 600); cx.restore(); }
      /* 마그마 방 */
      if (R) R.magma(cx, vx, 650, 118, 52, T, { seed: key === 'dark' ? 6 : 9 });
      box(vx - 112, 628, 224, 72, 16, key === 'dark' ? 'rgba(36,48,40,.93)' : 'rgba(122,92,70,.93)'); cx.strokeStyle = mine ? '#ffd60a' : 'rgba(255,235,210,.8)'; cx.lineWidth = mine ? 6 : 3; cx.stroke();
      lbl(key === 'dark' ? '마그마 ㉠' : '마그마 ㉡', vx, 660, '#fff', 30, 900); lbl(key === 'dark' ? '어두운 광물 많음' : '밝은 광물 많음', vx, 690, '#ffe9cf', 22);
      /* 올라오는 마그마 · 식은 암석 */
      if (mine) {
        if (!r.hold && this.zone(d) === 'lava') {
          cx.save(); cx.beginPath(); cx.moveTo(vx + 4, IG_GY - 74); cx.bezierCurveTo(vx + 30, IG_GY - 40, vx + 50, IG_GY - 12, vx + 96, IG_GY - 8); cx.quadraticCurveTo(vx + 150, IG_GY - 20, vx + 150, IG_GY + 8); cx.quadraticCurveTo(vx + 40, IG_GY + 22, vx - 110, IG_GY + 8); cx.quadraticCurveTo(vx - 80, IG_GY - 18, vx - 40, IG_GY - 8); cx.quadraticCurveTo(vx - 20, IG_GY - 34, vx - 4, IG_GY - 74); cx.closePath(); cx.clip();
          if (R) { cx.drawImage(R.magmaTex(), vx - 140 + (T * 10) % 30, IG_GY - 90, 320, 120); if (res) { cx.globalAlpha = .92; cx.drawImage(R.flat(res.type, res.pores, 10, 360, 140, 2.6, res.cs), vx - 130, IG_GY - 80, 300, 106); } } cx.restore();
        } else if (R) {
          if (res) { cx.save(); R.blob(cx, vx, y, 92, 46, 0, 2); cx.clip(); cx.drawImage(R.flat(res.type, false, 10, 300, 160, 2.0, res.cs), vx - 106, y - 56, 212, 112); const sh = cx.createRadialGradient(vx - 26, y - 20, 6, vx, y, 100); sh.addColorStop(0, 'rgba(255,255,255,.14)'); sh.addColorStop(1, 'rgba(0,0,0,.5)'); cx.fillStyle = sh; cx.fillRect(vx - 110, y - 60, 220, 120); cx.restore(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; R.blob(cx, vx, y, 92, 46, 0, 2); cx.stroke(); }
          else R.magma(cx, vx, y, 92, 46, T, { seed: 2, hot: r.hold ? 1 : 1 - r.cool });
        }
      }
    }
    /* 깊이 이름 (결정 크기는 적지 않음) */
    cx.setLineDash([10, 10]); cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 2;
    for (const d of [.3, .66]) { cx.beginPath(); cx.moveTo(X0, IG_GY + d * (IG_BOT - IG_GY)); cx.lineTo(X1, IG_GY + d * (IG_BOT - IG_GY)); cx.stroke(); }
    cx.setLineDash([]);
    chip('지표', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY - 14, '#fff', 24);
    chip('지하 얕은 곳', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY + 70, '#ffe9cf', 24);
    chip('중간 깊이', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY + 208, '#ffe9cf', 24);
    chip('지하 깊은 곳', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY + 366, '#ffe9cf', 24);
    if (!r && !res && still !== true) chip('▲ 꾹 누르기', (IG_VENT.dark + IG_VENT.light) / 2, 612, '#ffd60a', 26);
    cx.restore();
    /* ----- 왼쪽: 주문서 ----- */
    box(12, 76, 372, 636, 20, '#efe3c6'); box(24, 88, 348, 612, 14); cx.strokeStyle = 'rgba(110,80,40,.45)'; cx.lineWidth = 2; cx.stroke();
    lbl(o ? '주문서 ' + this.round : '주문서', 198, 138, '#3a2a14', 40, 900);
    if (o && R) {
      if (o.show === 'photo') {
        R.rock(cx, 198, 262, 112, o.r, { pores: !!o.pores, seed: 9 });
        R.lens(cx, 198, 516, 118, o.r, { pores: !!o.pores, seed: 9 }); R.ring(cx, 198, 516, 120);
        lbl('돋보기로 본 모습', 198, 676, '#3a2a14', 28);
      } else {
        const t = o.text; lbl('이 암석을 만들어 주세요', 198, 228, '#7a5a2c', 27);
        const fs = t[0].length > 7 || (t[1] || '').length > 7 ? 38 : 54;
        t.forEach((s, i) => lbl(s, 198, (t.length === 1 ? 408 : 374) + i * 66, '#2a1c0c', t.length === 1 ? 72 : fs, 900));
        lbl('색과 결정 크기를 떠올려요', 198, 560, '#7a5a2c', 27);
      }
    } else lbl('주문을 기다려요', 198, 380, '#7a5a2c', 32);
    /* ----- 오른쪽: 만든 암석 ----- */
    box(1008, 76, 270, 636, 20, '#172332');
    lbl('만든 암석', 1143, 134, '#dfe8f2', 34, 900);
    if (res && R) {
      R.rock(cx, 1143, 236, 92, res.type, { pores: res.pores, seed: 9, cs: res.cs });
      R.lens(cx, 1143, 420, 92, res.type, { pores: res.pores, seed: 9, cs: res.cs }); R.ring(cx, 1143, 420, 94);
      lbl(res.z === 'mid' ? '중간 크기 결정' : IG_NAME[res.type], 1143, 566, '#fff', res.z === 'mid' ? 30 : 40, 900);
      lbl('색 ' + (res.colorOk ? '○' : '×') + '   결정 ' + (res.sizeOk ? '○' : '×'), 1143, 618, res.colorOk && res.sizeOk ? '#7cf29a' : '#ffb4a8', 32);
      lbl(res.gain ? (res.gain === 3 ? '딱 맞아요!' : '구멍이 달라요') : '다음 주문에서!', 1143, 676, res.gain === 3 ? '#ffd60a' : '#dfe8f2', 32, 900);
    } else {
      cx.fillStyle = '#0d1520'; cx.beginPath(); cx.arc(1143, 336, 96, 0, 6.2832); cx.fill(); lbl('?', 1143, 368, '#5d6b7a', 92, 900);
      lbl(r ? (r.hold ? '올라오는 중…' : '식는 중…') : '아직 없어요', 1143, 490, '#8593a3', 28);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.igneous = function () {
  const s = IG_STAT;
  if (!s.color && !s.size && !s.hole) return { hint: '색과 결정 크기를 따로 잘 판단했어요.' };
  if (s.size >= s.color && s.size >= s.hole) return { weak: '식는 깊이와 결정 크기', hint: '결정이 큰 암석은 깊은 곳에서 천천히, 작은 암석은 지표 가까이에서 빨리 식어요.' };
  if (s.color >= s.hole) return { weak: '광물과 암석의 색', hint: '암석의 색은 식는 빠르기가 아니라 마그마 속 광물에 따라 정해져요.' };
  return { weak: '현무암의 구멍', hint: '구멍은 용암이 지표로 나와 가스가 빠질 때 생겨요.' };
};
