/* ---------- 화학 반응 11차시 · 냉장 가방 만들기 ----------
   한여름 캠핑장. 가방 가운데 음료 캔이 있다. 아래 팩 판에서 팩을 끌어 가방 칸에 넣고 [가방 닫기].
   팩에는 들어 있는 물질과 「무엇이 일어나는지」만 적혀 있고 이름·색은 모두 같은 꼴이다(차가운지·뜨거운지 단서 없음).
   - 흡열(질산 암모늄이 물에 녹을 때)인 냉각 팩만 음료의 열을 흡수해 음료를 차갑게 한다.
   - 발열 팩(손난로 · 산화 칼슘 + 물 · 염화 칼슘 + 물)이 하나라도 들어가면 열을 방출해 음료가 데워진다 → 0시간.
   - 음료에 닿는 안쪽 칸: 열이 음료 → 팩으로 잘 이동. 바깥 주머니: 팩이 바깥 공기의 열을 주로 흡수해 음료는 덜 차가워진다.
   기록 = 60초 동안 만든 가방들에서 음료가 10 ℃ 아래로 지켜진 시간의 합(시간, 예로 든 값). 높을수록 위. 열량 숫자는 쓰지 않는다. */
const BG_P = [
  // [물질, 무엇이 일어나나, 흡열이면 true]
  ['질산 암모늄', '물에 녹을 때', true],
  ['철 가루', '산소와 반응', false],
  ['산화 칼슘', '물과 반응', false],
  ['염화 칼슘', '물에 녹을 때', false]
];
const BAGG = { gate: true, id: 'bag', n: 11, title: '냉장 가방 만들기', link: '11차시 열에너지가 출입하는 반응 이용',
  how: '아래 판의 팩을 끌어 가방 칸에 넣고 [가방 닫기]를 눌러요. 음료가 10 ℃ 아래로 지켜진 시간이 쌓여요. 팩에 적힌 「무엇이 일어나는지」를 읽고 골라요. 60초 동안 가방을 여러 개 만들어요.',
  note: '기록 기준: 음료가 10 ℃ 아래로 지켜진 시간의 합이에요(예로 든 값, 시간은 빠르게). 높을수록 위예요. 칸에 넣은 팩을 판으로 끌어 빼면 다시 고를 수 있어요.',
  better: 'high', fmt: (v) => v.toFixed(1) + '시간', ph: '예) 질산 암모늄은 물에 녹을 때 음료의 열을 흡수하니까 음료에 닿는 칸에 넣었어요.',
  ui() { return '<button class="gb" data-r="bgclose" style="min-width:200px">가방 닫기</button>'; },
  bind() { CTL.querySelector('[data-r=bgclose]').onclick = () => this.close(); },
  init() { this.sum = 0; this.bags = 0; this.left = 60; this.res = null; this.hold = 0; this.dr = null; this.newBag(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      if (this.res) { this.res.t += dt; if (this.res.t > this.res.hold) this.newBag(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(Math.round(this.sum * 10) / 10, '가방 ' + this.bags + '개 · 10 ℃ 아래 ' + this.sum.toFixed(1) + '시간'); return false; } this.draw(); }); },
  newBag() {
    // 판: 팩 5개, 냉각 팩 2~3개 + 발열 팩 (색은 모두 같음)
    const nc = 2 + (Math.random() < .5 ? 1 : 0), tray = [];
    for (let i = 0; i < nc; i++) tray.push(0);
    while (tray.length < 5) tray.push(1 + Math.floor(Math.random() * 3));
    tray.sort(() => Math.random() - .5);
    this.tray = tray.map((p) => ({ p, at: null }));   // at: null = 판, 0~1 = 안쪽 칸, 2~3 = 바깥 주머니
    this.res = null; msg('');
  },
  geo() { const k = W / 1100, cxm = W * .5, cy = H * .40;
    const S = [[cxm - 190 * k, cy - 5 * k, 1], [cxm + 190 * k, cy - 5 * k, 1], [cxm - 400 * k, cy - 50 * k, 0], [cxm + 400 * k, cy - 50 * k, 0]];
    const T = this.tray.map((_, i) => [W * (.14 + i * .18), H * .82]);
    return { k, cxm, cy, S, T, pw: 176 * k, ph: 108 * k }; },
  posOf(i, g) { const t = this.tray[i]; return t.at == null ? g.T[i] : g.S[t.at]; },
  hitPack(p, g) { for (let i = this.tray.length - 1; i >= 0; i--) { const q = this.posOf(i, g); if (Math.abs(p.x - q[0]) < g.pw / 2 && Math.abs(p.y - q[1]) < g.ph / 2) return i; } return -1; },
  down(e) { if (this.res || this.done) return; const p = pt(e), g = this.geo(), i = this.hitPack(p, g); if (i >= 0) this.dr = { i, x: p.x, y: p.y }; },
  move(e) { if (!this.dr) return; const p = pt(e); this.dr.x = p.x; this.dr.y = p.y; },
  up() { if (!this.dr) return; const g = this.geo(), d = this.dr, t = this.tray[d.i]; this.dr = null;
    let best = -1, bd = 1e9; g.S.forEach((s, j) => { const dd = Math.hypot(d.x - s[0], d.y - s[1]); if (dd < bd) { bd = dd; best = j; } });
    if (bd < 110 * g.k) { const o = this.tray.findIndex((x) => x.at === best); if (o >= 0 && o !== d.i) this.tray[o].at = t.at; t.at = best; }
    else if (d.y > H * .62) t.at = null; },
  close() { if (this.res || this.done) return;
    const inn = this.tray.filter((t) => t.at != null);
    if (!inn.length) { msg('팩을 끌어 가방 칸에 넣어요', ''); return; }
    const hot = inn.filter((t) => !BG_P[t.p][2]), cold = inn.filter((t) => BG_P[t.p][2]);
    const C = cold.reduce((s, t) => s + (t.at < 2 ? 1 : .3), 0);
    let hrs = hot.length ? 0 : Math.max(0, 2.2 * C - 1.2); hrs = Math.round(hrs * 10) / 10;
    this.sum += hrs; this.bags++;
    // 음료 온도 곡선 (25 ℃에서 시작, 바깥 30 ℃, 예로 든 값)
    const tmin = hot.length ? 25 + 9 * hot.length : 25 - 8.5 * C, curve = [];
    for (let h = 0; h <= 8; h += .25) { const dip = h < 1 ? h : 1, rec = Math.max(0, h - 1 - hrs * .5) * 1.6; curve.push([h, Math.min(30, (25 + (tmin - 25) * dip) + (hot.length ? 0 : rec))]); }
    let line;
    if (hot.length) line = BG_P[hot[0].p][0] + ' 팩은 열을 방출해요. 열이 팩에서 음료로 가서 음료가 데워졌어요.';
    else if (hrs <= 0) line = cold.some((t) => t.at < 2) ? '열을 흡수하는 팩이 더 있어야 10 ℃ 아래로 내려가요.' : '바깥 주머니의 팩은 바깥 공기의 열을 주로 흡수해요. 음료에 닿게 넣어요.';
    else line = '음료의 열이 질산 암모늄 팩으로 이동했어요. 10 ℃ 아래 ' + hrs.toFixed(1) + '시간!';
    this.res = { hrs, hot: hot.length > 0, curve, t: 0, hold: hot.length || hrs <= 0 ? 2.6 : 1.6 };
    msg(line, hrs > 0 ? 'ok' : 'no'); },
  pack(x, y, i, g, lift) { const k = g.k, P = BG_P[this.tray[i].p];
    cx.save(); if (lift) { cx.shadowColor = 'rgba(0,0,0,.5)'; cx.shadowBlur = 16; }
    cx.fillStyle = '#d9dee4'; cx.beginPath(); cx.roundRect(x - g.pw / 2, y - g.ph / 2, g.pw, g.ph, 14); cx.fill(); cx.restore();
    cx.strokeStyle = '#8e98a3'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(x - g.pw / 2, y - g.ph / 2, g.pw, g.ph, 14); cx.stroke();
    text(P[0], x, y - 8 * k, '#1d1d1f', Math.round(30 * k), 'center');
    text(P[1], x, y + 32 * k, '#3a3a3c', Math.round(23 * k), 'center'); },
  wrap(s, x, y, maxW, size, col) { cx.font = '600 ' + size + 'px system-ui'; const ws = s.split(' '); let line = '', out = [];
    ws.forEach((w) => { const tt = line ? line + ' ' + w : w; if (cx.measureText(tt).width > maxW && line) { out.push(line); line = w; } else line = tt; }); out.push(line);
    out.forEach((l, i) => text(l, x, y + i * size * 1.2, col, size, 'center')); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.tray) return;
    const g = this.geo(), k = g.k, HC = '#ff9f43';
    // 가방: 바깥 주머니(위 양쪽) + 안쪽 칸
    cx.fillStyle = '#2b3440'; cx.beginPath(); cx.roundRect(g.cxm - 500 * k, g.cy - 130 * k, 1000 * k, 230 * k, 26); cx.fill();
    cx.fillStyle = '#1d2630'; cx.beginPath(); cx.roundRect(g.cxm - 300 * k, g.cy - 100 * k, 600 * k, 190 * k, 20); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 3; cx.setLineDash([10, 8]); cx.beginPath(); cx.moveTo(g.cxm - 300 * k, g.cy - 130 * k); cx.lineTo(g.cxm - 300 * k, g.cy + 100 * k); cx.moveTo(g.cxm + 300 * k, g.cy - 130 * k); cx.lineTo(g.cxm + 300 * k, g.cy + 100 * k); cx.stroke(); cx.setLineDash([]);
    text('바깥 주머니', g.cxm - 400 * k, g.cy + 50 * k, '#c8d2dc', Math.round(26 * k), 'center'); text('바깥 주머니', g.cxm + 400 * k, g.cy + 50 * k, '#c8d2dc', Math.round(26 * k), 'center');
    text('안쪽 칸 · 음료에 닿아요', g.cxm, g.cy + 132 * k, '#c8d2dc', Math.round(26 * k), 'center');
    // 빈 칸
    g.S.forEach((s) => { cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 2; cx.setLineDash([6, 6]); cx.beginPath(); cx.roundRect(s[0] - g.pw / 2, s[1] - g.ph / 2, g.pw, g.ph, 14); cx.stroke(); cx.setLineDash([]); });
    // 음료 캔
    cx.fillStyle = '#b9c3cc'; cx.beginPath(); cx.roundRect(g.cxm - 55 * k, g.cy - 85 * k, 110 * k, 150 * k, 16); cx.fill();
    cx.fillStyle = '#6f7d8a'; cx.fillRect(g.cxm - 55 * k, g.cy - 40 * k, 110 * k, 50 * k);
    text('음료', g.cxm, g.cy - 6 * k, '#fff', Math.round(26 * k), 'center');
    // 팩
    this.tray.forEach((t, i) => { if (this.dr && this.dr.i === i) return; const q = this.posOf(i, g); this.pack(q[0], q[1], i, g); });
    if (this.dr) this.pack(this.dr.x, this.dr.y, this.dr.i, g, true);
    text('팩 판 · 끌어서 가방 칸에 넣어요', W * .5, H * .69, '#a1a1a8', Math.round(22 * k), 'center');
    // 결과: 열 화살표 + 음료 온도 곡선
    if (this.res) {
      const R = this.res;
      this.tray.forEach((t, i) => { if (t.at == null) return; const q = g.S[t.at], cold = BG_P[t.p][2], toward = q[0] < g.cxm ? 1 : -1;
        const x1 = g.cxm + (-toward) * 62 * k, x2 = q[0] + toward * (g.pw / 2 + 6 * k);
        if (t.at < 2) { if (cold) arrow(x1, q[1] - 60 * k, x2, q[1] - 60 * k, HC, 6); else arrow(x2, q[1] - 60 * k, x1, q[1] - 60 * k, HC, 6); }
        else { const ox = q[0] - toward * 70 * k; if (cold) arrow(ox - toward * 40 * k, q[1] - 70 * k, q[0] - toward * 10 * k, q[1] - 70 * k, HC, 5); } });
      text('열', g.cxm, g.cy - 110 * k, HC, Math.round(26 * k), 'center');
      const gx = W * .62, gy = H * .66, gw = W * .32, gh = H * .22;
      cx.fillStyle = 'rgba(12,24,36,.95)'; cx.beginPath(); cx.roundRect(gx - 14 * k, gy - 40 * k, gw + 28 * k, gh + 70 * k, 14); cx.fill();
      text('음료 온도 (시간은 빠르게)', gx, gy - 12 * k, '#d6dde4', Math.round(18 * k), 'left');
      const Y = (v) => gy + gh - (v - 0) / 40 * gh, X = (h) => gx + h / 8 * gw, n = Math.min(R.curve.length, Math.ceil(R.t / 1.2 * R.curve.length));
      cx.strokeStyle = 'rgba(255,255,255,.4)'; cx.setLineDash([6, 6]); cx.beginPath(); cx.moveTo(gx, Y(10)); cx.lineTo(gx + gw, Y(10)); cx.stroke(); cx.setLineDash([]);
      text('10 ℃', gx + gw, Y(10) - 6 * k, '#d6dde4', Math.round(16 * k), 'right');
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); for (let j = 0; j < n; j++) { const p = R.curve[j]; j ? cx.lineTo(X(p[0]), Y(p[1])) : cx.moveTo(X(p[0]), Y(p[1])); } cx.stroke();
      text(R.hot ? '0시간 · 데워짐' : R.hrs.toFixed(1) + '시간', gx + gw / 2, gy + gh + 22 * k, R.hrs > 0 ? '#30d158' : '#ff6b6b', Math.round(24 * k), 'center');
    }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '가방 <b>' + this.bags + '</b>개 · 10 ℃ 아래 <b>' + this.sum.toFixed(1) + '</b>시간');
  } };
