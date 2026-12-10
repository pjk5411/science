/* ---------- 전기 7차시 소비 전력 · 우리 집 전기요금 고지서 ----------
   가전을 끌어 집에 놓고, 시계를 돌려 하루 사용 시간을 정한 뒤, 요금을 예상하고 한 달을 돌린다.
   봄 → 한여름(누진 구간이 넓어짐) → 겨울. 필요한 생활을 모두 지키고 목표 요금 안이면 다음 달.
   기록 = 세 달 요금의 합 (낮을수록 위). 사용량·요금은 「한 달 돌리기」를 누른 뒤에만 보인다.
   가전 수치는 대표 예시값. 냉장고 등 늘 켜는 것은 라벨의 월간 소비전력량을 그대로 쓴다. 요금 계산은 bill7-core.js */
const BILL_APP = {
  led: { nm: 'LED등 4개', icon: 'lamp', w: 48 }, bulb: { nm: '백열전구 4개', icon: 'bulb', w: 240 },
  tv: { nm: '텔레비전', icon: 'tv', w: 100 }, laptop: { nm: '노트북', icon: 'laptop', w: 50 }, desktop: { nm: '데스크톱', icon: 'desktop', w: 250 },
  pot: { nm: '밥솥 보온', icon: 'cooker', w: 150, max: 24, step: 1 }, micro: { nm: '전자레인지', icon: 'micro', w: 1100, max: 60, step: 5, min: true },
  dryer: { nm: '드라이어', icon: 'dryer', w: 1500 }, fan: { nm: '선풍기', icon: 'fan', w: 50 },
  acin: { nm: '인버터 에어컨', icon: 'aircon', w: 700, avg: true }, acold: { nm: '오래된 에어컨', icon: 'stand', w: 1600, avg: true },
  mat: { nm: '전기장판', icon: 'mat', w: 150 }, heater: { nm: '전기난로', icon: 'heater', w: 1500 }
};
const BILL_SLOT = {
  light: { room: '거실·방', need: '전등 켜기', apps: ['led', 'bulb'], max: 12, step: 1, lo: 5 },
  tv: { room: '거실', need: 'TV 보기', apps: ['tv'], max: 8, step: 1, lo: 3 },
  pc: { room: '내 방', need: '숙제하기', apps: ['laptop', 'desktop'], max: 8, step: 1, lo: 2 },
  rice: { room: '주방', need: '밥 따뜻하게', apps: ['pot', 'micro'], lo: { pot: 10, micro: 10 } },
  hair: { room: '욕실', need: '머리 말리기', apps: ['dryer'], max: 60, step: 5, lo: 10, min: true },
  ac: { room: '거실', need: '에어컨', apps: ['acin', 'acold'], max: 24, step: 1, lo: 6 },
  fan: { room: '내 방', need: '선풍기', apps: ['fan'], max: 24, step: 1, lo: 0 },
  warm: { room: '침실', need: '따뜻하게 자기', apps: ['mat', 'heater'], max: 12, step: 1, lo: 7 }
};
const BILL_MONTH = [
  { nm: '4월 · 봄', slots: ['light', 'tv', 'pc', 'rice', 'hair'], light: 5, summer: false, goal: 24000,
    story: '새 학기! 우리 가족의 4월이에요. 필요한 생활은 모두 하면서 요금을 줄여 보세요.' },
  { nm: '8월 · 폭염', slots: ['light', 'tv', 'pc', 'rice', 'hair', 'ac', 'fan'], light: 5, summer: true, goal: 45000,
    story: '폭염 경보! 하루 10시간은 시원해야 해요. 그중 6시간 이상은 에어컨이 꼭 필요해요.' },
  { nm: '1월 · 한겨울', slots: ['light', 'tv', 'pc', 'rice', 'hair', 'warm'], light: 6, summer: false, goal: 29000,
    story: '해가 짧아 전등을 더 오래 켜고, 잘 때는 따뜻해야 해요.' }
];
const BILL_FIX = [{ nm: '냉장고', kwh: 40 }, { nm: '김치냉장고·세탁기·공유기 등', kwh: 72 }];
const E7 = { id: 'bill', n: 7, title: '우리 집 전기요금 고지서', link: '7차시 전기 에너지의 전환과 소비 전력',
  how: '① 아래 가전을 끌어 필요한 곳에 놓기  ② 시계를 돌려 하루 사용 시간 정하기  ③ 요금 예상하고 한 달 돌리기',
  note: '기록: 필요한 생활을 모두 지킨 세 달 요금의 합 (낮을수록 위). 가전 수치는 예시예요.',
  better: 'low', fmt: (v) => v.toLocaleString('ko-KR') + '원', ph: '예) 보온 대신 전자레인지로 데울래요. 소비 전력은 커도 쓰는 시간이 훨씬 짧으니까요.',
  ui() { return '<div class="grow" data-r="body" style="flex-direction:column;align-items:stretch;gap:10px"></div>'; },
  init() {
    const side = CTL.parentNode; side.style.height = '760px'; side.querySelector('.ghow').style.fontSize = '20px';
    CTL.style.marginTop = 'auto'; CTL.style.order = '3'; side.querySelector('.gres').style.order = '4'; side.querySelector('.gnote').style.order = '5';
    this.m = 0; this.set = {}; this.paid = []; this.drag = null; this.t = 0; this.newMonth();
    loop((dt) => { this.t += dt; if (this.mode === 'run') this.rt += dt; this.draw(); if (this.mode === 'run' && !this.shown && this.rt > 3.4) { this.shown = true; this.after(); } return !this.done; });
  },
  month() { return BILL_MONTH[this.m]; },
  newMonth() { this.mode = 'plan'; this.sel = null; this.guess = null; msg(this.month().story); this.panel(); },
  S(id) { return this.set[id] || (this.set[id] = { app: null, v: 0 }); },
  lo(id) { const s = BILL_SLOT[id]; if (id === 'light') return this.month().light; if (id === 'rice') { const a = this.S(id).app; return a ? s.lo[a] : 0; } return s.lo; },
  dialSpec(id) { const s = BILL_SLOT[id], a = BILL_APP[this.S(id).app] || {}; return { max: a.max || s.max || 24, step: a.step || s.step || 1, min: !!(a.min || s.min) }; },
  hours(id) { const o = this.S(id); return this.dialSpec(id).min ? o.v / 60 : o.v; },
  kwh(id) { const o = this.S(id); return o.app ? BILL_APP[o.app].w * this.hours(id) * 30 / 1000 : 0; },
  unit(id) { return this.dialSpec(id).min ? '분' : '시간'; },
  needText(id) {
    if (id === 'ac') return '6시간 이상';
    if (id === 'fan') return '에어컨과 합쳐 10시간';
    if (id === 'rice') { const a = this.S(id).app; return a === 'pot' ? '보온 10시간 이상' : a === 'micro' ? '데우기 10분 이상' : '보온 또는 데우기'; }
    return '하루 ' + this.lo(id) + (BILL_SLOT[id].min ? '분' : '시간') + ' 이상';
  },
  met(id) {
    const o = this.S(id);
    if (id === 'fan') { const ac = this.S('ac'); return (ac.app ? ac.v : 0) + (o.app ? o.v : 0) >= 10; }
    return !!o.app && o.v >= this.lo(id) && o.v > 0;
  },
  unmet() { return this.month().slots.filter((id) => !this.met(id)); },
  total() { return BILL_FIX.reduce((a, f) => a + f.kwh, 0) + this.month().slots.reduce((a, id) => a + this.kwh(id), 0); },
  /* ----- 화면 배치 ----- */
  slotRect(i) { return { x: 10 + (i % 4) * 196, y: 62 + Math.floor(i / 4) * 195, w: 188, h: 187 }; },
  cards() { return this.month().slots.concat(['fix']); },
  shelf() { const out = []; this.month().slots.forEach((id) => BILL_SLOT[id].apps.forEach((a) => out.push({ app: a, slot: id }))); const w = Math.min(120, 1090 / out.length); out.forEach((o, i) => { o.x = 5 + i * w; o.w = w - 4; o.y = 470; o.h = 144; }); return out; },
  turner() { if (!this.sel || !this.S(this.sel).app) return null; const d = this.dialSpec(this.sel), k = EEBill7.turner(945, 230, d.max, d.step); k.v = this.S(this.sel).v; return k; },
  place(slot, app) { const o = this.S(slot); if (o.app !== app) { o.app = app; o.v = 0; } this.sel = slot; msg(BILL_APP[app].nm + ' · 오른쪽 시계를 돌려 하루 사용 시간을 정해요.'); this.panel(); },
  down(e) {
    if (this.mode !== 'plan' || this.done) return; const p = pt(e);
    const it = this.shelf().find((o) => p.x >= o.x && p.x <= o.x + o.w && p.y >= o.y);
    if (it) { this.drag = { app: it.app, slot: it.slot, x: p.x, y: p.y, x0: p.x, y0: p.y }; return; }
    const k = this.turner(); if (k && Math.hypot(p.x - k.x, p.y - k.y) < 150) { k.start(p.x, p.y); this.kn = k; return; }
    this.cards().forEach((id, i) => { const r = this.slotRect(i); if (id !== 'fix' && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) { this.sel = id; if (!this.S(id).app) msg('아래 선반에서 「' + BILL_SLOT[id].need + '」에 쓸 가전을 골라 끌어 놓아요.'); } });
  },
  move(e) { const p = pt(e); if (this.drag) { this.drag.x = p.x; this.drag.y = p.y; } else if (this.kn) { this.kn.move(p.x, p.y); this.S(this.sel).v = this.kn.v; } },
  up(e) {
    if (this.kn) { this.kn = null; this.panel(); return; }
    const d = this.drag; if (!d) return; this.drag = null;
    if (Math.hypot(d.x - d.x0, d.y - d.y0) < 12) { this.place(d.slot, d.app); return; }
    let hit = null; this.cards().forEach((id, i) => { const r = this.slotRect(i); if (d.x >= r.x && d.x <= r.x + r.w && d.y >= r.y && d.y <= r.y + r.h) hit = id; });
    if (hit === d.slot) this.place(d.slot, d.app); else if (hit) msg('그 자리의 일은 ' + BILL_APP[d.app].nm + '(으)로 하기 어려워요.', 'no');
  },
  /* ----- 오른쪽 패널 ----- */
  panel() {
    const body = CTL.querySelector('[data-r=body]'); if (!body) return;
    if (this.mode === 'plan') {
      const left = this.unmet(), empty = this.month().slots.filter((id) => !(this.S(id).app && (this.S(id).v > 0 || id === 'fan')));
      body.innerHTML = '<div class="small">목표: 필요한 생활을 모두 하고 <b style="color:#FFD60A">' + this.month().goal.toLocaleString('ko-KR') + '원</b> 안으로!</div>' +
        '<div class="small mute">' + (left.length ? '아직 못 한 생활: ' + left.map((id) => BILL_SLOT[id].need).join(', ') : '필요한 생활을 모두 할 수 있어요 ✓') + '</div>' +
        '<div>이번 달 요금은 얼마쯤 나올까?</div><div class="grow">' + ['3만 원 아래', '3~6만 원', '6만 원 넘게'].map((g, i) => '<button class="gb gh" data-g="' + i + '" style="flex:1;font-size:21px;padding:8px 4px' + (this.guess === i ? ';background:#0A84FF;color:#fff' : '') + '">' + g + '</button>').join('') + '</div>' +
        '<button class="gb" data-r="run"' + (!empty.length && this.guess !== null ? '' : ' disabled') + '>한 달 돌리기 ▶</button>' +
        (empty.length ? '<div class="small mute">모든 자리에 가전과 시간을 정하면 돌릴 수 있어요.</div>' : '');
      body.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { this.guess = +b.dataset.g; this.panel(); }; });
      body.querySelector('[data-r=run]').onclick = () => this.run();
    } else if (!this.shown) body.innerHTML = '<div class="mute">계량기가 돌아가요…</div>';
  },
  run() {
    const mo = this.month(); this.res = EEBill7.bill(this.total(), { summer: mo.summer }); this.resHigh = EEBill7.bill(this.total(), { summer: mo.summer, volt: 'high' });
    this.mode = 'run'; this.rt = 0; this.shown = false; this.drag = null; this.kn = null; msg(''); this.panel();
  },
  hint() {
    const H = { bulb: '같은 밝기를 더 작은 소비 전력으로 낼 수 있는 전등은 없을까?', desktop: '같은 숙제를 더 작은 소비 전력으로 할 수 있는 기계는 없을까?', pot: '하루 종일 보온하는 것과 먹을 때만 데우는 것, 전기를 쓰는 시간이 어떻게 다를까?',
      acold: '같은 시원함을 더 작은 소비 전력으로 낼 수 없을까?', acin: '에어컨이 꼭 필요한 시간은 몇 시간일까?', heater: '방 전체를 데우는 것과 몸만 데우는 것, 소비 전력은 어떻게 다를까?' };
    const list = this.month().slots.map((id) => ({ id: id, k: this.kwh(id), app: this.S(id).app })).sort((a, b) => b.k - a.k);
    for (const x of list) {
      if (H[x.app] && x.app !== 'acin') return H[x.app];
      if (x.id !== 'fan' && this.S(x.id).v > this.lo(x.id)) return '「' + BILL_SLOT[x.id].need + '」은(는) 필요한 시간보다 오래 켜지 않았을까?';
      if (x.id === 'fan' && this.S('ac').v + this.S('fan').v > 10) return '시원한 시간은 10시간이면 돼요. 남는 시간은 없을까?';
    }
    return '더 줄일 곳이 거의 없어요. 훌륭해요!';
  },
  after() {
    const mo = this.month(), b = this.res, bad = this.unmet(), pass = !bad.length && b.total <= mo.goal;
    const g = b.total < 30000 ? 0 : b.total <= 60000 ? 1 : 2, last = this.m === BILL_MONTH.length - 1;
    msg(bad.length ? '필요한 생활을 지키지 못했어요: ' + bad.map((id) => BILL_SLOT[id].need).join(', ') : pass ? '성공! 목표 안이에요.' : '목표보다 ' + (b.total - mo.goal).toLocaleString('ko-KR') + '원 많아요.', pass ? 'ok' : 'no');
    const body = CTL.querySelector('[data-r=body]');
    body.innerHTML = '<div class="small">' + (g === this.guess ? '요금 예상이 맞았어요!' : '예상과 달랐어요. 무엇 때문일까요?') + '</div>' +
      '<div class="small" style="background:#1c1c1f;border-radius:14px;padding:12px 14px"><b style="color:#FFD60A">힌트</b> · ' + this.hint() + '</div>' +
      '<button class="gb gh" data-r="back">다시 설계하기</button>' +
      (pass ? '<button class="gb" data-r="next">' + (last ? '세 달 기록 올리기' : '다음 달로 ▶') + '</button>' : '');
    body.querySelector('[data-r=back]').onclick = () => { this.mode = 'plan'; this.guess = null; msg('가전이나 시간을 바꿔 보세요.'); this.panel(); };
    const nx = body.querySelector('[data-r=next]');
    if (nx) nx.onclick = () => {
      this.paid.push(b.total);
      if (!last) { this.m++; this.newMonth(); return; }
      this.done = true; CTL.innerHTML = ''; msg('');
      CTL.parentNode.querySelector('.ghow').textContent = '';
      this.draw();
      finish(this.paid.reduce((a, v) => a + v, 0), BILL_MONTH.map((x, i) => x.nm.split(' ')[0] + ' ' + this.paid[i].toLocaleString('ko-KR') + '원').join(' · '));
    };
  },
  /* ----- 그림 ----- */
  tx(s, x, y, col, px, al, wt) { cx.fillStyle = col || '#fff'; cx.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, Pretendard, system-ui'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  bx(x, y, w, h, r, fill, stroke, lw) { cx.beginPath(); cx.roundRect(x, y, w, h, r); if (fill) { cx.fillStyle = fill; cx.fill(); } if (stroke) { cx.strokeStyle = stroke; cx.lineWidth = lw || 2; cx.stroke(); } },
  draw() {
    if (!window.EEBill7 || !this.set) return; cx.clearRect(0, 0, W, H); this.bx(0, 0, W, H, 0, '#0c1824');
    hud('<b>' + this.month().nm + '</b>', (this.m + 1) + ' / 3 번째 달');
    if (this.mode === 'plan') this.drawPlan(); else this.drawRun();
  },
  drawPlan() {
    const t = this.t, mo = this.month();
    this.cards().forEach((id, i) => {
      const r = this.slotRect(i), cxm = r.x + r.w / 2;
      if (id === 'fix') { this.bx(r.x, r.y, r.w, r.h, 16, '#101d2a', 'rgba(255,255,255,.14)'); this.tx('늘 켜 두는 것', cxm, r.y + 30, '#9fb0c2', 18); EEBill7.icon(cx, 'fridge', cxm, r.y + 98, 86, true, t); this.tx('냉장고·세탁기 등', cxm, r.y + 164, '#9fb0c2', 17); this.tx('(자동으로 계산)', cxm, r.y + 182, '#6f8297', 15, 'center', 600); return; }
      const s = BILL_SLOT[id], o = this.S(id), ok = this.met(id), on = this.sel === id, hot = this.drag && this.drag.slot === id;
      this.bx(r.x, r.y, r.w, r.h, 16, on ? '#1d3147' : '#132232', hot ? '#FFD60A' : on ? '#64D2FF' : 'rgba(255,255,255,.18)', hot || on ? 4 : 2);
      this.tx(s.room + ' · ' + s.need, cxm, r.y + 26, '#fff', 18);
      this.tx(this.needText(id), cxm, r.y + 49, ok ? '#30D158' : '#FFB36B', 16);
      if (!o.app) { cx.setLineDash([7, 7]); this.bx(cxm - 52, r.y + 62, 104, 84, 14, null, 'rgba(255,255,255,.3)'); cx.setLineDash([]); this.tx('여기에', cxm, r.y + 100, '#8da0b5', 18); this.tx('끌어 놓기', cxm, r.y + 124, '#8da0b5', 18); return; }
      EEBill7.icon(cx, BILL_APP[o.app].icon, cxm, r.y + 100, 82, o.v > 0, t);
      this.tx(BILL_APP[o.app].nm, cxm, r.y + 160, '#cfd8e2', 16, 'center', 600);
      this.tx('하루 ' + o.v + this.unit(id) + (ok ? ' ✓' : ''), cxm, r.y + 182, o.v ? '#fff' : '#FF8A6B', 18);
    });
    /* 시계 */
    this.bx(796, 66, 296, 384, 18, '#101d2a', 'rgba(255,255,255,.14)');
    const k = this.turner();
    if (k) {
      const o = this.S(this.sel), a = BILL_APP[o.app];
      this.tx(a.nm, 945, 98, '#fff', 22); this.tx((a.avg ? '평균 ' : '') + '소비 전력 ' + a.w + ' W', 945, 124, '#FF9A6B', 18);
      EEBill7.dial(cx, k.x, k.y + 26, 92, o.v, k.max, 'rgba(255,214,10,.28)', !!this.kn);
      this.tx('하루 ' + o.v + this.unit(this.sel), 945, 390, '#FFD60A', 32); this.tx('바늘을 끌어 돌려요 (한 바퀴 ' + k.max + this.unit(this.sel) + ')', 945, 426, '#9fb0c2', 15, 'center', 600);
    } else { this.tx('가전을 놓으면', 945, 240, '#8da0b5', 20); this.tx('여기서 시간을 정해요', 945, 270, '#8da0b5', 20); }
    /* 선반 */
    this.tx('우리 집 가전 · 숫자는 라벨의 소비 전력', 10, 464, '#9fb0c2', 15, 'left', 600);
    this.shelf().forEach((o) => {
      const a = BILL_APP[o.app], used = this.S(o.slot).app === o.app;
      this.bx(o.x, o.y, o.w, o.h, 14, used ? '#213a52' : '#162433', used ? '#64D2FF' : 'rgba(255,255,255,.14)');
      EEBill7.icon(cx, a.icon, o.x + o.w / 2, o.y + 50, Math.min(72, o.w - 14), false, t);
      const fs = o.w < 100 ? 13 : 15, parts = a.nm.split(' ');
      if (parts.length > 1) { this.tx(parts[0], o.x + o.w / 2, o.y + 100, '#fff', fs); this.tx(parts.slice(1).join(' '), o.x + o.w / 2, o.y + 117, '#fff', fs); } else this.tx(a.nm, o.x + o.w / 2, o.y + 109, '#fff', fs);
      this.tx(a.w + ' W', o.x + o.w / 2, o.y + 137, '#FF9A6B', 16);
    });
    if (this.drag) EEBill7.icon(cx, BILL_APP[this.drag.app].icon, this.drag.x, this.drag.y - 20, 96, false, t);
  },
  drawRun() {
    const b = this.res, mo = this.month(), u = Math.min(1, this.rt / 2.4), kwh = b.kwh * u;
    /* 계량기 */
    this.bx(16, 66, 250, 180, 18, '#dfe5ec', '#8fa3b8', 3); this.tx('전기 계량기', 141, 100, '#1c2430', 20);
    this.bx(46, 114, 190, 60, 8, '#111a24'); this.tx(String(Math.round(kwh)).padStart(3, '0') + ' kWh', 141, 155, '#7CFFB2', 32);
    this.bx(66, 192, 150, 34, 8, '#9dacbb'); const sp = u < 1 ? (this.t * 260) % 150 : 70; this.bx(66 + Math.min(sp, 132), 192, 18, 34, 4, '#C0261C');
    /* 누진 물탱크 */
    const max = Math.max(600, Math.ceil(b.kwh / 100) * 100), yb = 600, ht = 316, yy = (v) => yb - v / max * ht, lim = [0, b.th[0], b.th[1], max], col = ['#30D158', '#FFD60A', '#FF6A3D'];
    this.tx('누진 구간', 141, 270, '#cfd8e2', 18);
    for (let i = 0; i < 3; i++) {
      cx.globalAlpha = .14; this.bx(66, yy(lim[i + 1]), 90, yy(lim[i]) - yy(lim[i + 1]), 0, col[i]); cx.globalAlpha = 1;
      if (kwh > lim[i]) this.bx(66, yy(Math.min(kwh, lim[i + 1])), 90, yy(lim[i]) - yy(Math.min(kwh, lim[i + 1])), 0, col[i]);
      this.tx((i + 1) + '단계 ' + EEBill7.RATE.low.unit[i] + '원', 164, (yy(lim[i]) + yy(lim[i + 1])) / 2 + 6, col[i], 16, 'left');
    }
    this.bx(66, yy(max), 90, ht, 4, null, '#dfe8f2', 3); [lim[1], lim[2]].forEach((v) => this.tx(v + '', 58, yy(v) + 6, '#9fb0c2', 15, 'right'));
    /* 어디에 썼을까 */
    this.bx(290, 66, 420, 540, 18, '#101d2a', 'rgba(255,255,255,.14)'); this.tx('어디에 가장 많이 썼을까?', 500, 100, '#fff', 21);
    if (this.rt < 2.6) { this.tx('?', 500, 360, 'rgba(255,255,255,.25)', 100); }
    else {
      const list = mo.slots.map((id) => ({ nm: BILL_APP[this.S(id).app] ? BILL_APP[this.S(id).app].nm : BILL_SLOT[id].need, k: this.kwh(id), id: id })).filter((x) => x.k > 0)
        .concat(BILL_FIX.map((f, i) => ({ nm: i ? '세탁기 등' : f.nm, k: f.kwh, fix: true }))).sort((a, c) => c.k - a.k);
      const top = list[0].k, rh = Math.min(54, 480 / list.length);
      list.forEach((x, i) => { const y = 118 + i * rh; this.tx(x.nm, 306, y + 26, '#cfd8e2', 17, 'left', 600); this.bx(438, y + 8, Math.max(3, 170 * x.k / top), rh - 20, 6, x.fix ? '#5d6f82' : i === 0 ? '#FF6A3D' : '#3FA9FF'); this.tx(EEBill7.num(x.k) + ' kWh', 700, y + 26, '#fff', 17, 'right'); });
    }
    /* 고지서 */
    this.bx(730, 66, 356, 540, 14, '#f6f3ea'); this.tx(mo.nm.split(' ')[0] + ' 전기요금 고지서', 908, 104, '#1c2430', 23);
    const rows = [['사용량', b.kwh + ' kWh'], ['기본요금 (' + (b.tier + 1) + '단계)', EEBill7.won(b.base)], ['전력량요금', EEBill7.won(b.energy)], ['기후환경·연료비', EEBill7.won(b.climate + b.fuel)], ['부가가치세', EEBill7.won(b.vat)], ['전력산업기반기금', EEBill7.won(b.fund)]];
    rows.forEach((r, i) => { if (this.rt > .8 + i * .35) { this.tx(r[0], 750, 148 + i * 44, '#2b3442', 19, 'left', 600); this.tx(r[1], 1066, 148 + i * 44, '#111', 21, 'right'); } });
    if (this.rt > 3.1) {
      cx.fillStyle = '#1c2430'; cx.fillRect(750, 416, 316, 3);
      this.tx('청구 금액', 750, 462, '#1c2430', 22, 'left'); this.tx(EEBill7.won(b.total), 1066, 468, '#C0261C', 40, 'right');
      this.tx('목표 ' + EEBill7.won(mo.goal), 1066, 506, '#2b3442', 18, 'right');
      this.tx('아파트(고압)라면 ' + EEBill7.won(this.resHigh.total), 908, 552, '#6d7480', 17, 'center', 600);
      this.tx('2026년 12월 단가 · 할인 제외', 908, 586, '#6d7480', 14, 'center', 600);
    }
  } };
