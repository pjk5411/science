/* ---------- 날씨와 기후 변화 13차시 · 저기압 보내기 (손맛 조준) ----------
   위에서 본 지도: 중위도 저기압(앞 온난 전선, 뒤 한랭 전선)과 마을 세 곳. 주문은 「나 마을에 소나기」처럼 마을 + 날씨.
   보내기 단추를 누르는 동안 저기압이 편서풍 따라 동쪽으로 움직이고, 손을 떼면 그 마을 하늘이 보임(떼기 전에는 구름·비를 그리지 않음).
   마을 날씨 = 두 전선과의 거리: 온난 전선 앞 180 안 → 약한 비 · 두 전선 사이 → 맑고 따뜻함 · 한랭 전선 뒤 60 안 → 강한 비(소나기) · 그 뒤 → 맑고 쌀쌀함.
   점수: 첫 번에 맞히면 3, 두 번째 2, 세 번째 1. 세 번 틀리면 비 구역을 보여 주고 다음 주문. 60초. 맨 처음 한 판은 연습(두 번 맞히면 끝).
   크기·빠르기는 과장(실제로는 하루~이틀). */
const LS_TOWNS = [{ n: '가', x: 520 }, { n: '나', x: 680 }, { n: '다', x: 840 }], LS_TY = 300, LS_LY = 140, LS_X0 = 0, LS_V = 200;
const LS_WZ = 180, LS_CZ = 60, LS_CLD = 340;
const LS_WX = [{ k: 'light', o: '약한 비가 오래 내리게', s: '약한 비' }, { k: 'warm', o: '맑고 따뜻하게', s: '맑고 따뜻함' }, { k: 'heavy', o: '소나기가 세게 쏟아지게', s: '강한 비(소나기)' }, { k: 'cold', o: '맑고 쌀쌀하게', s: '맑고 쌀쌀함' }];
const LS_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const LS_BT = [720, 440, 360, 150];
const LS_FR = (lx) => ({ W: [[lx + 18, LS_LY + 8], [lx + 80, LS_LY + 46], [lx + 150, LS_LY + 96], [lx + 205, LS_LY + 150], [lx + 250, LS_LY + 214], [lx + 280, LS_LY + 270]],
  C: [[lx - 4, LS_LY + 16], [lx - 30, LS_LY + 70], [lx - 70, LS_LY + 130], [lx - 104, LS_LY + 190], [lx - 140, LS_LY + 250], [lx - 170, LS_LY + 300]] });
const LS_XAT = (P, y) => { for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (y >= a[1] && y <= b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return P[P.length - 1][0]; };
/* 마을 날씨: dw = 마을 - 온난 전선(>0 아직 안 옴), dc = 한랭 전선 - 마을(>0 지나감) */
const LS_AT = (lx, tx) => { const f = LS_FR(lx), dw = tx - LS_XAT(f.W, LS_TY), dc = LS_XAT(f.C, LS_TY) - tx;
  const k = dc > 0 ? (dc < LS_CZ ? 'heavy' : 'cold') : dw <= 0 ? 'warm' : dw < LS_WZ ? 'light' : dw < LS_CLD ? 'cloudy' : 'before'; return { k: k, dw: dw, dc: dc }; };
const LSD = { gate: true, id: 'lowsend', n: 13, title: '저기압 보내기', link: '13차시 고기압과 저기압',
  how: '주문에 적힌 마을이 주문한 날씨가 되게 해요. 큰 단추를 누르고 있는 동안 저기압이 동쪽으로 움직이고, 손을 떼면 그 마을 하늘이 보여요. 구름과 비는 손을 뗄 때까지 보이지 않으니, 온난 전선과 한랭 전선이 마을에 어디쯤 왔는지 보고 떼요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 첫 번에 맞히면 3점, 두 번째 2점, 세 번째 1점. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 소나기는 한랭 전선 바로 뒤에서 오니까, 한랭 전선이 나 마을을 막 지나갔을 때 뗐어요. 처음엔 너무 오래 눌러서 쌀쌀해졌는데, 다음엔 조금 일찍 뗄래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  init() {
    this.prac = !LSD._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    this.pts = 0; this.hits = 0; this.left = 60; this.t = 0; this.lx = LS_X0; this.holding = false; this.res = null; this.resT = 0; this.tg = null; this.flash = 0;
    this.newTarget(); msg(this.prac ? '연습이에요(기록 없음). 큰 단추를 꾹 눌러 저기압을 보내고, 알맞은 때 손을 떼요.' : '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.pts, '맞춘 주문 ' + this.hits + '번 · ' + this.pts + '점'); return false; } }
      this.tick(dt); this.draw(); });
  },
  endPrac() { if (LSD._pracDone) return; LSD._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newTarget() { const prev = this.tg; let ti, wi;
    for (let k = 0; k < 20; k++) { ti = Math.floor(Math.random() * 3); wi = Math.random() < .3 ? 2 : Math.floor(Math.random() * 4); if (!prev || prev.ti !== ti || prev.wi !== wi) break; }
    if (this.prac && !this.hits && !prev) { ti = 1; wi = 0; }
    this.tg = { ti: ti, wi: wi }; this.tries = 0; this.res = null; this.lx = LS_X0; this.show = false; },
  tick(dt) { if (this.flash > 0) this.flash -= dt;
    if (this.holding) this.lx = Math.min(1150, this.lx + LS_V * dt);
    if (this.res) { this.resT += dt; if (this.resT > (this.res.ok ? 1.5 : 2.2)) { if (this.res.ok || this.res.over) this.newTarget(); else { this.res = null; this.lx = LS_X0; } } } },
  tip(want, got) {
    if (got === 'before' || got === 'cloudy') return '아직 온난 전선이 마을에 오지 않았어요. 더 오래 눌러요.';
    const i = { light: 0, warm: 1, heavy: 2, cold: 3 }, d = i[got] - i[want];
    if (want === 'light') return '너무 멀리 갔어요. 약한 비는 온난 전선이 오기 전, 앞쪽 넓은 곳에서 와요.';
    if (want === 'warm') return d < 0 ? '아직 온난 전선 앞이라 비가 와요. 온난 전선이 마을을 지나가게 해요.' : '한랭 전선까지 지나갔어요. 두 전선 사이에서 떼요.';
    if (want === 'heavy') return d < 0 ? (got === 'warm' ? '아직 두 전선 사이예요. 한랭 전선이 마을을 막 지나가게 해요.' : '아직 한랭 전선이 멀어요. 더 보내요.') : '한랭 전선이 너무 멀리 갔어요. 소나기는 한랭 전선 바로 뒤 좁은 곳이에요.';
    return got === 'heavy' ? '한랭 전선 바로 뒤라 아직 소나기가 와요. 조금 더 보내요.' : '한랭 전선이 마을을 지나 한참 가야 쌀쌀하고 맑아져요.';
  },
  release() {
    const tg = this.tg, tw = LS_TOWNS[tg.ti], want = LS_WX[tg.wi].k, at = LS_AT(this.lx, tw.x), ok = at.k === want; this.tries++;
    let gain = 0, tip;
    if (ok) { gain = Math.max(1, 4 - this.tries); this.hits++; if (!this.prac) this.pts += gain; this.flash = 1;
      tip = tw.n + ' 마을 · ' + LS_WX[tg.wi].s + '! ' + (this.prac ? '연습 성공!' : '+' + gain + '점');
      if (this.prac && this.hits >= 2) setTimeout(() => this.endPrac(), 1600); }
    else { tip = this.tip(want, at.k); if (this.tries >= 3) tip = '세 번 다 썼어요. 비 구역을 보고 다음 주문으로 가요.'; }
    this.res = { ok: ok, k: at.k, over: !ok && this.tries >= 3 }; this.resT = 0; this.show = true;
    msg(tip, ok ? 'ok' : 'no');
  },
  sc() { return W / 1100; },
  lp(e) { const p = pt(e), k = this.sc(); return { x: p.x / k, y: p.y / k }; },
  down(e) { if (this.done || this.res) return; const p = this.lp(e), b = LS_BT;
    if (p.x >= b[0] && p.x <= b[0] + b[2] && p.y >= b[1] && p.y <= b[1] + b[3]) { this.holding = true; this.lx = LS_X0; this.show = false; msg(''); } },
  move() {},
  up() { if (!this.holding) return; this.holding = false; if (this.lx - LS_X0 < 8) return; this.release(); },
  front(P, kind) { const col = kind === 'C' ? '#3d9bff' : '#ff5a4f'; cx.strokeStyle = col; cx.lineWidth = 5; cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.beginPath(); P.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.stroke(); cx.fillStyle = col; let acc = 0, next = 22;
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; let nx = uy, ny = -ux; if (nx < 0) { nx = -nx; ny = -ny; }
      while (next <= acc + L) { const s = next - acc, x = a[0] + ux * s, y = a[1] + uy * s; cx.beginPath();
        if (kind === 'C') { cx.moveTo(x - ux * 11, y - uy * 11); cx.lineTo(x + nx * 17, y + ny * 17); cx.lineTo(x + ux * 11, y + uy * 11); } else { const g = Math.atan2(ny, nx); cx.arc(x, y, 10, g - Math.PI / 2, g + Math.PI / 2); }
        cx.fill(); next += 38; } acc += L; } },
  band(P, o0, o1, col) { cx.fillStyle = col; cx.beginPath(); P.forEach((p, j) => j ? cx.lineTo(p[0] + o0, p[1]) : cx.moveTo(p[0] + o0, p[1])); for (let j = P.length - 1; j >= 0; j--) cx.lineTo(P[j][0] + o1, P[j][1]); cx.closePath(); cx.fill(); },
  drops(x0, x1, y0, y1, heavy) { const n = heavy ? 22 : 9; cx.strokeStyle = heavy ? '#7fc4ff' : 'rgba(190,225,255,.85)'; cx.lineWidth = heavy ? 3 : 2;
    for (let i = 0; i < n; i++) { const x = x0 + ((i * 53.7) % (x1 - x0)), y = y0 + ((i * 37.3 + this.t * (heavy ? 260 : 120)) % (y1 - y0)); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - (heavy ? 4 : 2), y + (heavy ? 16 : 10)); cx.stroke(); } },
  puff(x, y, r, col) { cx.fillStyle = col; [[0, 0, 1], [-.9, .25, .7], [.9, .25, .75], [-.4, -.4, .7], [.45, -.35, .65]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * r, y + p[1] * r, p[2] * r, 0, 6.2832); cx.fill(); }); },
  sky(k, x, y, w, h) { const dark = k === 'light' || k === 'heavy'; const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, dark ? '#38414d' : '#2f7fcf'); g.addColorStop(1, dark ? '#74808e' : '#a9d4f5'); cx.fillStyle = g; LS_RR(x, y, w, h, 14); cx.fill();
    cx.save(); LS_RR(x, y, w, h, 14); cx.clip(); const GY = y + h - 26;
    if (k === 'light') { cx.fillStyle = 'rgba(210,216,224,.95)'; cx.fillRect(x, y + 14, w, 34); this.drops(x + 6, x + w - 6, y + 50, GY, false); }
    else if (k === 'heavy') { this.puff(x + w / 2, y + 40, 34, '#e4e8ee'); this.puff(x + w / 2 + 10, y + 16, 26, '#f2f4f7'); cx.fillStyle = 'rgba(60,66,76,.9)'; cx.fillRect(x + w / 2 - 70, y + 52, 140, 10); this.drops(x + w / 2 - 80, x + w / 2 + 80, y + 62, GY, true); }
    else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x + w - 46, y + 38, 18, 0, 6.2832); cx.fill(); if (k === 'cloudy') { cx.fillStyle = 'rgba(235,240,245,.75)'; cx.fillRect(x, y + 20, w, 14); } }
    cx.fillStyle = '#4e6e36'; cx.fillRect(x, GY, w, 30); cx.restore();
    if (k === 'warm' || k === 'cold') { cx.fillStyle = 'rgba(10,14,22,.8)'; LS_RR(x + 10, y + 10, 128, 40, 10); cx.fill(); text(k === 'warm' ? '따뜻해요' : '쌀쌀해요', x + 74, y + 38, k === 'warm' ? '#ffb37a' : '#8fd0ff', 22, 'center'); } },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    /* 지도 */
    const MX = 20, MY = 50, MW = 1060, MH = 378, lx = this.lx, f = LS_FR(lx), tg = this.tg;
    LS_RR(MX, MY, MW, MH, 16); cx.fillStyle = '#4f6e38'; cx.fill(); cx.save(); LS_RR(MX, MY, MW, MH, 16); cx.clip();
    cx.globalAlpha = .14; cx.fillStyle = '#ff8a3d'; cx.beginPath(); cx.moveTo(lx, LS_LY); f.W.forEach((p) => cx.lineTo(p[0], p[1])); cx.lineTo(f.W[5][0], 500); cx.lineTo(f.C[5][0], 500); for (let i = 5; i >= 0; i--) cx.lineTo(f.C[i][0], f.C[i][1]); cx.closePath(); cx.fill(); cx.globalAlpha = 1;
    if (this.show || (this.res && this.res.over)) { this.band(f.W, 6, LS_WZ, 'rgba(150,200,255,.35)'); this.band(f.C, -6, -LS_CZ, 'rgba(70,140,255,.6)'); }
    cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 2; [46, 92, 140].forEach((r) => { cx.beginPath(); cx.ellipse(lx + r * .25, LS_LY + r * .2, r * 1.25, r * .95, .2, 0, 6.2832); cx.stroke(); });
    this.front(f.W, 'W'); this.front(f.C, 'C');
    cx.fillStyle = 'rgba(10,14,22,.85)'; cx.beginPath(); cx.arc(lx, LS_LY, 26, 0, 6.2832); cx.fill(); text('저', lx, LS_LY + 9, '#ffb37a', 26, 'center');
    LS_TOWNS.forEach((tw, i) => { const hi = tg && tg.ti === i; cx.fillStyle = hi ? '#ffd60a' : '#fff'; cx.beginPath(); cx.arc(tw.x, LS_TY, hi ? 12 : 9, 0, 6.2832); cx.fill(); cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 2; cx.stroke();
      cx.fillStyle = 'rgba(10,14,22,.82)'; LS_RR(tw.x - 34, LS_TY + 18, 68, 34, 9); cx.fill(); text(tw.n, tw.x, LS_TY + 44, hi ? '#ffd60a' : '#fff', 24, 'center'); });
    cx.restore(); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 2; LS_RR(MX, MY, MW, MH, 16); cx.stroke();
    cx.fillStyle = 'rgba(10,14,22,.78)'; LS_RR(400, MY + 10, 300, 36, 10); cx.fill(); text('편서풍 → (서쪽 → 동쪽)', 550, MY + 36, '#fff', 20, 'center');
    text('서', MX + 12, MY + MH - 12, 'rgba(255,255,255,.85)', 18, 'left'); text('동', MX + MW - 12, MY + MH - 12, 'rgba(255,255,255,.85)', 18, 'right');
    text('위에서 본 지도 · 크기·빠르기 과장', 550, MY + MH - 12, 'rgba(255,255,255,.8)', 16, 'center');
    /* 주문 카드 */
    cx.fillStyle = this.flash > 0 ? 'rgba(48,209,88,.35)' : 'rgba(255,255,255,.08)'; LS_RR(20, 440, 360, 150, 18); cx.fill();
    if (tg) { text((this.prac ? '연습 주문' : '주문') + (this.tries ? ' · ' + (this.tries + 1) + '번째' : ''), 40, 476, '#c7c7cc', 22, 'left');
      text(LS_TOWNS[tg.ti].n + ' 마을에', 40, 522, '#ffd60a', 34, 'left'); text(LS_WX[tg.wi].o, 40, 566, '#fff', 28, 'left'); }
    /* 마을 하늘 */
    if (this.show && this.res && tg) { this.sky(this.res.k, 400, 440, 300, 150); const nm = { before: '아직 맑음', cloudy: '구름이 끼기 시작', light: '약한 비', warm: '맑고 따뜻함', heavy: '강한 비(소나기)', cold: '맑고 쌀쌀함' }[this.res.k];
      cx.fillStyle = 'rgba(10,14,22,.85)'; LS_RR(410, 548, 280, 34, 10); cx.fill(); text(LS_TOWNS[tg.ti].n + ' 마을 · ' + nm, 550, 573, this.res.ok ? '#30d158' : '#ff9f0a', 21, 'center'); }
    else { cx.fillStyle = 'rgba(255,255,255,.05)'; LS_RR(400, 440, 300, 150, 18); cx.fill(); cx.strokeStyle = 'rgba(255,255,255,.2)'; cx.setLineDash([8, 8]); cx.stroke(); cx.setLineDash([]); text('마을 하늘', 550, 502, '#c7c7cc', 24, 'center'); text('손을 떼면 보여요', 550, 540, '#8e8e93', 20, 'center'); }
    /* 보내기 단추 */
    const b = LS_BT, on = this.holding; LS_RR(b[0], b[1], b[2], b[3], 24); cx.fillStyle = on ? '#30d158' : this.res ? 'rgba(255,255,255,.05)' : 'rgba(48,209,88,.28)'; cx.fill(); cx.strokeStyle = '#30d158'; cx.lineWidth = 4; cx.stroke();
    text(on ? '보내는 중' : '꾹 눌러 보내기', b[0] + b[2] / 2, b[1] + 70, on ? '#04210d' : '#fff', 34, 'center'); if (on) text('손을 떼면 멈춰요', b[0] + b[2] / 2, b[1] + 108, '#04210d', 21, 'center');
    text(on ? '' : '누르는 동안 저기압이 동쪽으로', b[0] + b[2] / 2, b[1] + 112, '#c7c7cc', 20, 'center');
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(20, 604, 1060, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(20, 604, 1060 * this.left / 60, 10); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞춘 주문 <b>' + this.hits + '</b>/2' : '점수 <b>' + this.pts + '</b>');
  } };
