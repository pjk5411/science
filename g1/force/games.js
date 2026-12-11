/* 힘 단원 기록 게임 (수업 화면 안 게임 장면)
   - 장면 안 <div class="gm" data-game="goal|bal|sling|curl|ship|surv"> 에 게임을 그림
   - 학생 혼자 해 보기(solo)에서는 한 판이 끝날 때마다 기록을 학생 앱으로 보냄 → TV 순위표 · 수업 기록
   - 주소의 tries=N 이면 N판까지만 (선생님이 보낼 때 고른 기회 수)
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var root = document.querySelector('.gm[data-game]'); if (!root) return;
var css = document.createElement('style');
css.textContent = ".gm{display:flex;gap:24px;color:#fff;align-items:flex-start}.gm *{box-sizing:border-box}" +
  ".gm .gst{position:relative;width:1100px;height:619px;background:#000;border-radius:18px;overflow:hidden;flex:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 0 0 2px #2c2c2e}" +
  ".gm canvas{position:absolute;inset:0;width:100%;height:100%}.gm .ghud{position:absolute;left:16px;top:12px;right:16px;display:flex;justify-content:space-between;font-size:22px;pointer-events:none}.gm .ghud b{font-size:26px}" +
  ".gm .gside{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;font-size:22px;max-height:760px;overflow:auto;padding-right:4px}" +
  ".gm .ghow{line-height:1.5;color:#d6d6db}.gm .gnote{font-size:20px;font-weight:700;color:#FFD60A;line-height:1.45}" +
  ".gm .gctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gm .gb{min-height:60px;padding:10px 22px;border-radius:16px;border:0;background:#0A84FF;color:#fff;font-size:24px;font-weight:700;line-height:1.2;font-family:inherit;cursor:pointer}" +
  ".gm .gb.gh{background:transparent;border:2px solid #0A84FF;color:#64aaff;min-width:60px}.gm .gb:disabled{opacity:.4;cursor:default}" +
  ".gm input[type=range]{flex:1;min-width:150px;height:50px;accent-color:#0A84FF}.gm .val{font-weight:800;font-size:28px;font-variant-numeric:tabular-nums}" +
  ".gm .gmsg{min-height:30px;font-weight:700;line-height:1.45}.gm .gmsg.ok{color:#30d158}.gm .gmsg.no{color:#ff6b6b}" +
  ".gm .gres{background:#1c1c1f;border-radius:16px;padding:16px 18px;line-height:1.45}.gm .gres:empty{display:none}.gm .gres textarea{width:100%;min-height:90px;font-size:22px;line-height:1.4;font-family:inherit;border-radius:12px;background:#000;color:#fff;border:1px solid #3a3a3c;padding:10px;margin-top:8px}" +
  ".gm .chipb{background:#FFD60A;color:#000;border-radius:12px;padding:8px 14px;font-weight:800;font-size:24px}.gm .qtx{font-size:26px;font-weight:600;line-height:1.45;margin:0 0 12px}" +
  ".gm .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gm .opts .gb{background:#2c2c2e;border:2px solid #48484a}.gm .new{background:#FFD60A;color:#000;border-radius:8px;padding:0 8px;margin-left:8px;font-weight:800}" +
  ".gm .grow{display:flex;gap:10px;align-items:center;width:100%}.gm .mute{color:#a1a1a8}.gm .small{font-size:19px}";
document.head.appendChild(css);
root.innerHTML = '<div class="gst"><canvas></canvas><div class="ghud"><span class="hl"></span><span class="hr"></span></div></div>' +
  '<div class="gside"><div class="ghow"></div><div class="gctl"></div><div class="gmsg"></div><div class="gres"></div><div class="gnote"></div></div>';
var $ = function (s) { return root.querySelector(s); };
var stage = $('.gst'), cv = $('canvas'), cx = cv.getContext('2d'), CTL = $('.gctl');
var W = stage.clientWidth || 1100, H = stage.clientHeight || 619, RW = 0;
var UQ = new URLSearchParams(location.search), SOLO = UQ.get('s') === '1' && UQ.get('solo') === '1', LIM = SOLO && UQ.has('tries'), T = +UQ.get('tries') || 0, used = 0;
// 무대는 1920×1080 장면 안에서 축소되어 보이므로, 그리기는 장면 좌표(1100×619)로 하고 화면 크기에 맞춰 선명하게
function fit() { var r = cv.getBoundingClientRect(); if (!r.width) return; RW = r.width; W = stage.clientWidth; H = stage.clientHeight; var k = r.width / W * (devicePixelRatio || 1); cv.width = Math.round(W * k); cv.height = Math.round(H * k); cx.setTransform(k, 0, 0, k, 0, 0); }
function ensureFit() { var r = cv.getBoundingClientRect(); if (r.width && Math.abs(r.width - RW) > .5) fit(); }
addEventListener('resize', function () { RW = 0; if (G && G.ready) G.draw(); });
const g = 9.8, esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hud = (l, r) => { $('.hl').innerHTML = l; $('.hr').innerHTML = r || ''; };
const msg = (t, k) => { const m = $('.gmsg'); m.textContent = t; m.className = 'gmsg ' + (k || ''); };
function arrow(x1, y1, x2, y2, col, w, label) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
  cx.strokeStyle = cx.fillStyle = col; cx.lineWidth = w || 4; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2 - Math.cos(a) * 10, y2 - Math.sin(a) * 10); cx.stroke();
  cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - Math.cos(a - .45) * 16, y2 - Math.sin(a - .45) * 16); cx.lineTo(x2 - Math.cos(a + .45) * 16, y2 - Math.sin(a + .45) * 16); cx.fill();
  if (label) { cx.font = '600 15px system-ui'; cx.textAlign = 'center'; const nx = -Math.sin(a), ny = Math.cos(a); cx.fillText(label, (x1 + x2) / 2 + nx * 18, (y1 + y2) / 2 + ny * 18 + 5); }
}
const text = (t, x, y, col, size, al) => { cx.fillStyle = col || '#fff'; cx.font = (size ? '600 ' + size : '600 15') + 'px system-ui'; cx.textAlign = al || 'left'; cx.fillText(t, x, y); };
let raf = 0; const loop = (f) => { cancelAnimationFrame(raf); let t0 = performance.now(); const step = (t) => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (f(dt) !== false) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
const post = (o) => { try { parent.postMessage(o, '*'); } catch (e) {} };

/* 한 판이 끝났을 때: 기록 보내기 · 돌아보기 · 다시 하기 */
function finish(v, line) {
  const R = $('.gres'), low = G.better === 'low';
  if (SOLO) { used++; post({ type: 'game', game: G.id, v: v, low: low, txt: G.fmt(v) }); }
  const left = LIM ? T - used : null, more = !LIM || left > 0;
  R.innerHTML = '<b style="font-size:26px">내 기록 ' + esc(G.fmt(v)) + '</b><div class="mute small">' + esc(line) + '</div>' +
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="예) 얼음에서는 너무 멀리 가서 미는 속력을 줄여 볼래요. 마찰력이 작으니까요."></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}
/* ---------- 1차시 한 방 골인 ---------- */
const G1 = { id: 'goal', n: 1, title: '한 방 골인', link: '1차시 힘의 표현',
  how: '퍽에서 손가락을 끌어 힘 화살표를 그려요. 화살표 방향이 힘의 방향, 길이가 힘의 크기예요(최대 40 N). 손을 떼면 퍽이 밀려 나가요. 퍽이 노란 원에 조금이라도 걸친 채로 멈추면 성공이에요.',
  note: '기록 기준: 성공한 단계가 많을수록 위예요. 성공한 단계 수가 같으면 시도 횟수가 적을수록 위예요. 단계마다 기회는 3번이에요.',
  better: 'high', fmt: (v) => { const ok = Math.max(0, Math.ceil(v / 100)), used = ok * 100 - v; return '성공 ' + ok + '단계 · 시도 ' + used + '번'; },
  levels: [{ s: [1.2, 2.8], t: [7.5, 2.8], w: [] }, { s: [1.2, 4.6], t: [8.2, 1.4], w: [] }, { s: [1.2, 2.8], t: [8.4, 2.8], w: [[4.6, 1.2, 5.0, 4.4]] }],
  init() { this.lv = 0; this.tries = 0; this.used = 0; this.ok = 0; this.reset(); },
  reset() { const L = this.levels[this.lv]; this.p = { x: L.s[0], y: L.s[1], vx: 0, vy: 0 }; this.drag = null; this.moving = false; },
  S() { return W / 10; },
  F(d) { return Math.min(40, Math.round(d / this.S() / 0.05 * 2) / 2); },   // 화살표 0.5 m(한 칸) = 10 N
  down(e) { if (this.moving || this.done) return; const q = pt(e), S = this.S(); if (Math.hypot(q.x - this.p.x * S, q.y - this.p.y * S) < 60) this.drag = q; },
  move(e) { if (this.drag) { this.drag = pt(e); this.draw(); } },
  up() {
    if (!this.drag) return; const S = this.S(), dx = this.drag.x - this.p.x * S, dy = this.drag.y - this.p.y * S, d = Math.hypot(dx, dy), F = this.F(d); this.drag = null;
    if (F < 0.5) { this.draw(); return; }
    const v0 = F * 0.1 / 0.5; this.p.vx = v0 * dx / d; this.p.vy = v0 * dy / d; this.moving = true; this.tries++; this.used++;
    loop((dt) => { for (let k = 0; k < 4; k++) this.step(dt / 4); this.draw(); if (!this.moving) { this.check(); return false; } });
  },
  step(dt) {
    const p = this.p, v = Math.hypot(p.vx, p.vy); if (v < 0.01) { p.vx = p.vy = 0; this.moving = false; return; }
    const dv = 0.1 * g * dt, k = Math.max(0, v - dv) / v; p.vx *= k; p.vy *= k;
    p.x += p.vx * dt; p.y += p.vy * dt; const r = 0.18, Hm = H / this.S();
    if (p.x < r) { p.x = r; p.vx = -p.vx * .8; } if (p.x > 10 - r) { p.x = 10 - r; p.vx = -p.vx * .8; }
    if (p.y < r) { p.y = r; p.vy = -p.vy * .8; } if (p.y > Hm - r) { p.y = Hm - r; p.vy = -p.vy * .8; }
    this.levels[this.lv].w.forEach(([x1, y1, x2, y2]) => { if (p.x > x1 - r && p.x < x2 + r && p.y > y1 - r && p.y < y2 + r) { const o = [p.x - (x1 - r), x2 + r - p.x, p.y - (y1 - r), y2 + r - p.y], m = Math.min(...o), i = o.indexOf(m); if (i < 2) { p.x += i ? m : -m; p.vx = -p.vx * .8; } else { p.y += i === 3 ? m : -m; p.vy = -p.vy * .8; } } });
  },
  check() {
    const L = this.levels[this.lv], d = Math.hypot(this.p.x - L.t[0], this.p.y - L.t[1]);
    if (d < 0.4 + 0.18) { this.ok++; msg(this.lv + 1 + '단계 성공! ' + this.tries + '번 만에 넣었어요.', 'ok'); this.next(); }
    else if (this.tries >= 3) { msg(this.lv + 1 + '단계는 실패했어요. 다음 단계로 가요.', 'no'); this.next(); }
    else { msg('원까지 ' + Math.round(d * 100 - 58) + ' cm 모자라거나 지나쳤어요. 남은 기회 ' + (3 - this.tries) + '번', ''); this.reset(); this.draw(); }
  },
  next() { this.lv++; this.tries = 0; if (this.lv >= 3) { this.done = true; this.draw(); finish(this.ok * 100 - this.used, '성공한 단계 ' + this.ok + '개, 쓴 기회 ' + this.used + '번'); return; } setTimeout(() => { this.reset(); this.draw(); }, 900); },
  draw() {
    const S = this.S(), L = this.levels[Math.min(this.lv, 2)]; cx.clearRect(0, 0, W, H);
    cx.strokeStyle = '#1d2a36'; cx.lineWidth = 1; for (let x = 0; x <= 10; x += 0.5) { cx.beginPath(); cx.moveTo(x * S, 0); cx.lineTo(x * S, H); cx.stroke(); } for (let y = 0; y * S <= H; y += 0.5) { cx.beginPath(); cx.moveTo(0, y * S); cx.lineTo(W, y * S); cx.stroke(); }
    cx.fillStyle = 'rgba(255,204,0,.25)'; cx.strokeStyle = '#ffcc00'; cx.lineWidth = 3; cx.beginPath(); cx.arc(L.t[0] * S, L.t[1] * S, 0.4 * S, 0, 7); cx.fill(); cx.stroke();
    cx.fillStyle = '#5b6b7b'; L.w.forEach(([x1, y1, x2, y2]) => cx.fillRect(x1 * S, y1 * S, (x2 - x1) * S, (y2 - y1) * S));
    const p = this.p; cx.fillStyle = '#e8eef5'; cx.beginPath(); cx.arc(p.x * S, p.y * S, 0.18 * S, 0, 7); cx.fill();
    if (this.drag) { let ex = this.drag.x, ey = this.drag.y; const d = Math.hypot(ex - p.x * S, ey - p.y * S), F = this.F(d), Lmax = 40 * 0.05 * S; if (d > Lmax) { ex = p.x * S + (ex - p.x * S) * Lmax / d; ey = p.y * S + (ey - p.y * S) * Lmax / d; } arrow(p.x * S, p.y * S, ex, ey, '#ff5a4f', 5, '힘 ' + F + ' N' + (F >= 40 ? ' (최대)' : '')); }
    text('한 칸 0.5 m · 화살표 한 칸 = 10 N', 12, H - 12, '#7d8b99', 13);
    hud(this.done ? '<b>끝!</b>' : '<b>' + (this.lv + 1) + ' / 3단계</b> · 기회 ' + (3 - this.tries) + '번', '성공 ' + this.ok + '단계');
  } };

/* ---------- 2차시 밸런스 타임어택 ---------- */
const G2 = { gate: true, id: 'bal', n: 2, title: '밸런스 타임어택', link: '2차시 힘의 평형',
  how: '상자에 이미 힘이 작용하고 있어요. 상자 둘레에서 손가락을 끌어 내 힘(파랑)을 정하고 놓기를 누르세요. 상자가 그대로 있으면 성공, 움직이면 그쪽으로 힘이 남은 거예요. 5단계를 빨리 깰수록 좋아요.',
  note: '기록 기준: 5단계를 모두 깨는 데 걸린 시간이에요. 놓았는데 상자가 움직이면 5초가 더해져요. 칸 하나가 1 N이에요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  stages: [[[3, 0]], [[2, 0], [-5, 0]], [[0, -4], [3, 0], [-1, 0]], [[3, 0], [0, -4]], [[4, 1], [-1, -3], [0, 4]]],
  init() { this.st = 0; this.t = 0; this.pen = 0; this.me = [0, 0]; this.pos = [0, 0]; this.run = false; this.timer(); },
  timer() { const t0 = performance.now() - this.t * 1000; loop(() => { if (this.done) return false; if (!this.run) this.t = (performance.now() - t0) / 1000; this.draw(); }); },
  ui() { return '<div class="grow"><span class="val" id="meTxt"></span></div><div class="grow"><button class="gb" id="go" style="min-width:200px">놓기</button></div>'; },
  bind() { $('#go').onclick = () => this.release(); },
  C() { return Math.min(W, H) / 13; },
  down(e) { if (!this.run && !this.done) { this.dr = true; this.set(e); } }, move(e) { if (this.dr) this.set(e); }, up() { this.dr = false; },
  set(e) { const q = pt(e), C = this.C(); this.me = [Math.max(-6, Math.min(6, Math.round((q.x - W / 2) / C))), Math.max(-5, Math.min(5, Math.round((H / 2 - q.y) / C)))]; this.draw(); },
  release() {
    if (this.run || this.done) return; const F = this.stages[this.st], nx = F.reduce((s, f) => s + f[0], 0) + this.me[0], ny = F.reduce((s, f) => s + f[1], 0) + this.me[1];
    this.run = true; this.pos = [0, 0]; let v = [0, 0], el = 0, t0 = this.t;
    loop((dt) => { el += dt; v[0] += nx * dt; v[1] += ny * dt; this.pos[0] += v[0] * dt; this.pos[1] += v[1] * dt; this.draw();
      if (el > 1.2) { this.run = false; if (!nx && !ny) { msg(this.st + 1 + '단계 성공! 알짜힘 0 N', 'ok'); this.st++; this.me = [0, 0]; this.pos = [0, 0]; if (this.st >= 5) { this.done = true; this.draw(); finish(Math.round((t0 + this.pen) * 10) / 10, '5단계 걸린 시간 + 실패 벌칙'); return false; } }
        else { this.pen += 5; msg('움직였어요. 남은 힘이 있어요. +5초', 'no'); this.pos = [0, 0]; } this.t = t0; this.timer(); return false; } });
  },
  draw() {
    const C = this.C(), ox = W / 2 + this.pos[0] * C, oy = H / 2 - this.pos[1] * C; cx.clearRect(0, 0, W, H);
    cx.strokeStyle = '#1d2a36'; cx.lineWidth = 1; for (let i = -8; i <= 8; i++) { cx.beginPath(); cx.moveTo(W / 2 + i * C, 0); cx.lineTo(W / 2 + i * C, H); cx.stroke(); cx.beginPath(); cx.moveTo(0, H / 2 + i * C); cx.lineTo(W, H / 2 + i * C); cx.stroke(); }
    const F = this.stages[Math.min(this.st, 4)], lab = (f) => { const m = Math.hypot(f[0], f[1]); return (Number.isInteger(m) ? m : m.toFixed(1)) + ' N'; };
    if (!this.done) { F.forEach((f) => arrow(ox, oy, ox + f[0] * C, oy - f[1] * C, '#ff5a4f', 5, lab(f))); if (this.me[0] || this.me[1]) arrow(ox, oy, ox + this.me[0] * C, oy - this.me[1] * C, '#4da3ff', 5, lab(this.me)); }
    cx.fillStyle = '#e8eef5'; cx.fillRect(ox - C * .6, oy - C * .6, C * 1.2, C * 1.2);
    const mt = $('#meTxt'); if (mt) mt.textContent = '내 힘: ' + (this.me[0] || this.me[1] ? lab(this.me) : '없음');
    text('칸 하나 = 1 N', 12, H - 12, '#7d8b99', 13);
    hud('<b>' + Math.min(this.st + 1, 5) + ' / 5단계</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (벌칙 ' + this.pen + '초)' : ''));
  } };

/* ---------- 4차시 용수철 새총 ---------- */
const G4 = { id: 'sling', n: 4, title: '용수철 새총', link: '4차시 탄성력',
  how: '화면 아무 곳이나 누른 채 왼쪽 아래로 끌면 용수철이 늘어나고, 손을 떼면 발사돼요. 많이 늘일수록 탄성력이 커져서 공이 세게 나가요. 기회 3번 안에 과녁에 가장 가깝게 떨어뜨리세요.',
  note: '기록 기준: 3번 가운데 과녁과 가장 가까웠던 거리예요. 공은 실제와 같은 빠르기로 날아가요.',
  better: 'low', fmt: (v) => v + ' cm',
  init() { this.tries = 0; this.best = null; this.x = 0; this.tgt = 5 + Math.round(Math.random() * 50) / 10; this.ball = null; this.fly = false; this.trails = []; this.hit = null; },
  S() { return (W - 150) / 13.5; }, base() { return { x: 130, y: H - 46 }; }, h0: 1.5,   // 발사대 높이 1.5 m
  // 화면 아무 곳이나 누른 뒤 발사 반대 방향(왼쪽 아래)으로 끈 만큼만 늘어남. 앞으로 끌면 늘어나지 않음
  down(e) { if (this.fly || this.tries >= 3) return; this.q0 = pt(e); this.dr = true; this.ball = null; this.hit = null; this.x = 0; this.draw(); },
  move(e) { if (!this.dr) return; const q = pt(e), back = (-(q.x - this.q0.x) + (q.y - this.q0.y)) * Math.SQRT1_2, full = Math.max(160, Math.min(W, H) * 0.6); this.x = Math.max(0, Math.min(0.24, Math.round(back / full * 240) / 1000)); this.draw(); },
  up() { if (!this.dr) return; this.dr = false; if (this.x < 0.01) { this.draw(); return; } this.fire(); },
  fire() {
    const x0 = this.x, v = x0 * Math.sqrt(200 / 0.1), a = Math.PI / 4, h0 = this.h0, T = (v * Math.sin(a) + Math.sqrt((v * Math.sin(a)) ** 2 + 2 * g * h0)) / g, land = v * Math.cos(a) * T, tr = { pts: [], land, top: v * v / (4 * g) };
    this.trails.push(tr); this.tries++; this.fly = true; this.x = 0; let t = 0, after = 0;
    loop((dt) => {
      if (this.fly) { t = Math.min(T, t + dt); const X = v * Math.cos(a) * t, Y = Math.max(0, h0 + v * Math.sin(a) * t - g * t * t / 2); this.ball = { x: X, y: Y }; tr.pts.push([X, Y, t]);
        if (t >= T) { this.ball = { x: land, y: 0 }; this.fly = false; this.hit = { x: land, k: 0 }; const d = Math.round(Math.abs(land - this.tgt) * 100); if (this.best == null || d < this.best) this.best = d; tr.d = d;
          msg('늘인 길이 ' + (x0 * 100).toFixed(1) + ' cm · 탄성력 ' + (200 * x0).toFixed(1) + ' N → ' + land.toFixed(2) + ' m 날아감 · 과녁과 ' + d + ' cm', d < 20 ? 'ok' : ''); } }
      else { after += dt; this.hit.k = after / 0.7; }
      this.draw();
      if (!this.fly && after >= 0.7) { this.hit = null; this.draw(); if (this.tries >= 3) setTimeout(() => finish(this.best, '3번 가운데 과녁과 가장 가까웠던 거리'), 400); return false; } });
  },
  draw() {
    const S = this.S(), b0 = this.base(), X = (m) => b0.x + m * S, Y = (m) => b0.y - m * S; cx.clearRect(0, 0, W, H);
    const sky = cx.createLinearGradient(0, 0, 0, b0.y); sky.addColorStop(0, '#05070d'); sky.addColorStop(1, '#14233a'); cx.fillStyle = sky; cx.fillRect(0, 0, W, b0.y);
    cx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 40; i++) cx.fillRect((i * 173.3) % W, (i * 61.7) % (b0.y * .6), 1.5, 1.5);   // 별
    cx.strokeStyle = 'rgba(255,255,255,.06)'; cx.lineWidth = 1; for (let m = 1; m <= 4; m++) { cx.beginPath(); cx.moveTo(0, Y(m)); cx.lineTo(W, Y(m)); cx.stroke(); text(m + ' m', 8, Y(m) - 4, 'rgba(255,255,255,.3)', 11); }
    const gr = cx.createLinearGradient(0, b0.y, 0, H); gr.addColorStop(0, '#2f6b2f'); gr.addColorStop(1, '#16331a'); cx.fillStyle = gr; cx.fillRect(0, b0.y, W, H - b0.y);
    for (let m = 0; m <= 13; m++) { cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fillRect(X(m) - 1, b0.y, 2, 8); if (W >= 600 || m % 2 === 0) text(m + 'm', X(m), H - 10, 'rgba(255,255,255,.75)', 12, 'center'); }
    // 과녁 매트 (땅 위 타원 고리)
    const tx = X(this.tgt); [[0.9, '#d93025'], [0.6, '#fff'], [0.3, '#ffcc00']].forEach(([r, c]) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(tx, b0.y + 2, r * S, r * S * .18, 0, 0, 7); cx.fill(); });
    cx.fillStyle = '#ffcc00'; cx.fillRect(tx - 1, b0.y - 46, 2, 46); cx.beginPath(); cx.moveTo(tx + 1, b0.y - 46); cx.lineTo(tx + 26, b0.y - 39); cx.lineTo(tx + 1, b0.y - 32); cx.fill(); text('과녁 ' + this.tgt.toFixed(1) + ' m', tx, b0.y - 54, '#ffcc00', 16, 'center');
    // 날아간 길: 이전 시도는 흐리게, 이번 시도는 빛나는 선 + 0.1초 간격 잔상
    this.trails.forEach((tr, i) => { const last = i === this.trails.length - 1, P = tr.pts; if (P.length < 2) return;
      cx.save(); if (last) { cx.shadowColor = '#ff8a3d'; cx.shadowBlur = 12; } cx.strokeStyle = last ? '#ffb070' : 'rgba(255,255,255,.18)'; cx.lineWidth = last ? 3 : 1.5; cx.lineCap = 'round'; cx.beginPath(); P.forEach(([x, y], k) => { k ? cx.lineTo(X(x), Y(y)) : cx.moveTo(X(x), Y(y)); }); cx.stroke(); cx.restore();
      if (last) { let next = 0.1; P.forEach(([x, y, t]) => { if (t >= next) { next += 0.1; cx.fillStyle = 'rgba(255,138,61,.35)'; cx.beginPath(); cx.arc(X(x), Y(y) - 12, 12, 0, 7); cx.fill(); } }); }
      if (tr.d != null) { const lx = X(tr.land); cx.fillStyle = last ? '#fff' : 'rgba(255,255,255,.4)'; cx.fillRect(lx - 1, b0.y - 18, 2, 18); if (last) text(tr.land.toFixed(2) + ' m', lx, b0.y - 24, '#fff', 14, 'center'); } });
    if (this.hit) { const k = this.hit.k; cx.strokeStyle = 'rgba(255,220,180,' + (1 - k) + ')'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(X(this.hit.x), b0.y + 2, 10 + k * 50, (10 + k * 50) * .25, 0, 0, 7); cx.stroke(); }
    // 발사대: 45도 레일 + 코일 용수철
    const dx = Math.SQRT1_2, pull = this.x * 360, ax = b0.x, ay = Y(this.h0), px = ax - dx * pull, py = ay + dx * pull;
    const st = cx.createLinearGradient(ax - 80, 0, ax + 20, 0); st.addColorStop(0, '#2b3540'); st.addColorStop(1, '#4b5b6b'); cx.fillStyle = st; cx.beginPath(); cx.moveTo(ax - 95, b0.y); cx.lineTo(ax + 22, b0.y); cx.lineTo(ax + 8, ay + 14); cx.lineTo(ax - 60, ay + 40); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(ax + 30, ay); cx.lineTo(ax + 30, b0.y); cx.stroke(); text('높이 ' + this.h0 + ' m', ax + 36, (ay + b0.y) / 2 + 4, 'rgba(255,255,255,.7)', 12);
    cx.save(); cx.translate(ax, ay); cx.rotate(-Math.PI / 4);
    const rail = cx.createLinearGradient(0, -14, 0, 14); rail.addColorStop(0, '#8fa3b8'); rail.addColorStop(1, '#465566'); cx.fillStyle = rail; cx.fillRect(-130, 12, 170, 8); cx.fillRect(-130, -20, 170, 8);
    const len = 30 + pull, n = 11; for (let i = 0; i <= n; i++) { const u = -len * i / n; cx.strokeStyle = i % 2 ? '#cfe0f0' : '#7f95ab'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(u, 0, 4, 13, 0, 0, 7); cx.stroke(); }
    cx.fillStyle = '#9fb3c8'; cx.fillRect(-4, -16, 8, 32); cx.restore();
    // 공과 그림자
    const B = this.ball, bx = B ? X(B.x) : px - dx * 20, by = B ? Y(B.y) - 13 : py + dx * 20;
    if (B) { const h = B.y; cx.fillStyle = 'rgba(0,0,0,' + Math.max(.12, .45 - h * .08) + ')'; cx.beginPath(); cx.ellipse(X(B.x), b0.y + 2, 14 - Math.min(8, h * 2), 4, 0, 0, 7); cx.fill(); }
    const ball = cx.createRadialGradient(bx - 4, by - 5, 2, bx, by, 14); ball.addColorStop(0, '#ffd2a8'); ball.addColorStop(1, '#e8641e'); cx.fillStyle = ball; cx.beginPath(); cx.arc(bx, by, 13, 0, 7); cx.fill();
    if (this.dr) { const L = 24 + this.x * 520; arrow(ax + 28, ay - 6, ax + 28 + dx * L, ay - 6 - dx * L, '#4da3ff', 5);
      cx.fillStyle = 'rgba(0,0,0,.55)'; const bxp = ax + 60, byp = Math.max(70, ay - 170); cx.fillRect(bxp, byp, 190, 58); text('탄성력 ' + (this.x * 200).toFixed(1) + ' N', bxp + 12, byp + 26, '#7fc1ff', 20); text('늘인 길이 ' + (this.x * 100).toFixed(1) + ' cm', bxp + 12, byp + 49, '#fff', 15); }
    if (!this.dr && !this.fly && !this.trails.length) text('화면을 누른 채 ↙ 왼쪽 아래로 끌었다 놓기', W / 2, H * .3, 'rgba(255,255,255,.8)', 18, 'center');
    hud('<b>기회 ' + (3 - this.tries) + '번</b>', this.best == null ? '' : '최고 <b>' + this.best + ' cm</b>');
  } };

/* ---------- 5차시 컬링 ---------- */
const G5 = { id: 'curl', n: 5, title: '마찰력 컬링', link: '5차시 마찰력',
  how: '세 판을 해요. 판마다 바닥이 나무 → 얼음 → 사포로 바뀌어요! 미는 속력을 정하고 밀기를 누르면 스톤이 미끄러지다 멈춰요. 5 m 지점 과녁 중심에 가깝게 세우세요.',
  note: '기록 기준: 세 판에서 과녁 중심과 떨어진 거리를 더한 값이에요. 작을수록 좋아요.',
  better: 'low', fmt: (v) => v + ' cm',
  surf: [{ n: '나무', mu: 0.15, c: '#4a3524', k: '#6b4c33' }, { n: '얼음', mu: 0.02, c: '#16384a', k: '#9fd3ef' }, { n: '사포', mu: 0.40, c: '#3a3a3a', k: '#8a8a8a' }],
  init() { this.r = 0; this.sum = 0; this.x = 0; this.v = 0; this.go = false; this.res = []; this.flash = 1.5; },
  ui() { return '<div class="grow"><span class="chipb" id="surfChip"></span></div><div class="grow"><span>미는 속력</span><span class="val" id="spv">3.00 m/s</span></div><div class="grow"><button class="gb gh" id="spm">−</button><input type="range" id="sp" min="0.5" max="8" step="0.05" value="3"><button class="gb gh" id="spp">+</button></div><div class="grow"><button class="gb" id="push" style="min-width:200px">밀기</button></div>'; },
  bind() { const u = () => { $('#spv').textContent = (+$('#sp').value).toFixed(2) + ' m/s'; }; $('#sp').oninput = u; $('#spm').onclick = () => { $('#sp').stepDown(); u(); }; $('#spp').onclick = () => { $('#sp').stepUp(); u(); }; $('#push').onclick = () => this.push(); this.chip(); },
  chip() { const c = $('#surfChip'); if (c) c.textContent = '지금 바닥: ' + this.surf[Math.min(this.r, 2)].n; },
  push() {
    if (this.go || this.r >= 3) return; this.flash = 0; this.chip(); const s = this.surf[this.r]; this.v = +$('#sp').value; this.x = 0; this.go = true; $('#push').disabled = true;
    loop((dt) => { this.v = Math.max(0, this.v - s.mu * g * dt); this.x += this.v * dt; this.draw(); if (this.v <= 0 || this.x > 12) { this.go = false; const d = Math.round(Math.abs(this.x - 5) * 100); this.sum += d; this.res.push(s.n + ' ' + d + ' cm'); this.r++;
      msg(s.n + ' 바닥: ' + this.x.toFixed(2) + ' m에서 멈춤 · 중심과 ' + d + ' cm' + (this.r < 3 ? ' → 다음 판은 ' + this.surf[this.r].n + ' 바닥이에요!' : ''), d < 30 ? 'ok' : ''); $('#push').disabled = this.r >= 3;
      this.draw(); if (this.r >= 3) finish(this.sum, this.res.join(' · ')); else setTimeout(() => { if (this.go) return; this.x = 0; this.chip(); this.flash = 1.5; loop((dt) => { this.flash -= dt; this.draw(); if (this.flash <= 0) { this.draw(); return false; } }); }, 1000); return false; } });
  },
  draw() {
    const s = this.surf[Math.min(this.r, 2)], S = W / 7.5, y = H * .56, top = y - H * .26, hh = H * .52; cx.clearRect(0, 0, W, H); cx.fillStyle = s.c; cx.fillRect(0, top, W, hh);
    cx.fillStyle = s.k; if (s.n === '나무') for (let i = 1; i < 6; i++) cx.fillRect(0, top + hh * i / 6, W, 2); else if (s.n === '얼음') { cx.globalAlpha = .25; for (let i = 0; i < 14; i++) cx.fillRect((i * 97) % W, top + (i * 53) % hh, 60, 2); cx.globalAlpha = 1; } else for (let i = 0; i < 500; i++) cx.fillRect((i * 37.3) % W, top + (i * 17.7) % hh, 2, 2);
    for (let m = 0; m <= 7; m++) { cx.fillStyle = 'rgba(255,255,255,.15)'; cx.fillRect(.4 * S + m * S, top, 1, hh); text(m + 'm', .4 * S + m * S, top + hh + 18, '#7d8b99', 12, 'center'); }
    [[.9, '#d93025'], [.55, '#fff'], [.22, '#0066cc']].forEach(([r, c]) => { cx.fillStyle = c; cx.beginPath(); cx.arc(.4 * S + 5 * S, y, r * S * .6, 0, 7); cx.fill(); });
    const X = .4 * S + Math.min(this.x, 7.2) * S; cx.fillStyle = '#c9ced6'; cx.beginPath(); cx.arc(X, y, .16 * S, 0, 7); cx.fill(); cx.fillStyle = '#d93025'; cx.fillRect(X - 4, y - .22 * S, 8, .12 * S);
    if (this.go && this.v > 0) arrow(X, y + .32 * S, X - Math.min(80, 20 + s.mu * 150), y + .32 * S, '#ff5a4f', 4, '마찰력');
    text(Math.min(this.r + 1, 3) + '판 · ' + s.n + ' 바닥', W / 2, top - 14, this.flash > 0 ? '#ffcc00' : '#fff', this.flash > 0 ? 34 : 26, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3판</b>', '합계 <b>' + this.sum + ' cm</b>');
  } };

/* ---------- 6차시 침몰 직전 화물선 ---------- */
const G6 = { id: 'ship', n: 6, title: '침몰 직전 화물선', link: '6차시 부력',
  how: '배 세 척에 차례로 짐을 실어요. 배마다 크기(부피)와 무게가 달라요! 물에 띄우기 전에 짐을 얼마나 실을지 정하세요. 많이 실을수록 좋지만 너무 많으면 가라앉아요. 힌트: 물 1 L의 무게는 약 1 kg이고, 바닷물은 조금 더 무거워요.',
  note: '기록 기준: 가라앉지 않은 배에 실은 짐을 모두 더한 값이에요. 가라앉은 배는 0 kg이에요.',
  better: 'high', fmt: (v) => v + ' kg',
  ships: [{ V: 300, m: 50, w: '민물', rho: 1 }, { V: 520, m: 120, w: '민물', rho: 1 }, { V: 400, m: 80, w: '바닷물', rho: 1.03 }],
  init() { this.k = 0; this.sum = 0; this.load = 100; this.fl = null; this.res = []; this.flash = 1.5; },
  ui() { return '<div class="grow"><span>실을 짐</span><span class="val" id="ldv">100 kg</span></div><div class="grow"><button class="gb gh" id="ldm">−</button><input type="range" id="ld" min="0" max="600" step="5" value="100"><button class="gb gh" id="ldp">+</button></div><div class="grow"><button class="gb" id="float" style="min-width:200px">물에 띄우기</button></div>'; },
  bind() { const u = () => { this.load = +$('#ld').value; $('#ldv').textContent = this.load + ' kg'; this.draw(); }; $('#ld').oninput = u; $('#ldm').onclick = () => { $('#ld').stepDown(); u(); }; $('#ldp').onclick = () => { $('#ld').stepUp(); u(); }; $('#float').onclick = () => this.go(); },
  go() {
    if (this.fl || this.k >= 3) return; const s = this.ships[this.k], tot = s.m + this.load, cap = s.V * s.rho, sink = tot > cap, frac = Math.min(1.15, tot / cap); this.fl = { f: 0, target: frac, sink, t: 0 }; $('#float').disabled = true;
    loop((dt) => { const F = this.fl; F.t += dt; F.f += (F.target - F.f) * Math.min(1, dt * 2.5); if (F.sink && F.t > 1.2) F.f += dt * 0.6; this.draw();
      if (F.t > 2.2) { const got = sink ? 0 : this.load; this.sum += got; this.res.push(sink ? '침몰' : this.load + ' kg'); this.k++;
        const nx = this.ships[this.k];
        msg((sink ? '가라앉았어요. 배와 짐이 너무 무거웠어요.' : '떴어요! 여유 ' + Math.round(cap - tot) + ' kg 남았어요.') + (nx ? ' 다음 배는 부피 ' + nx.V + ' L, 무게 ' + nx.m + ' kg, ' + nx.w + '이에요!' : ''), sink ? 'no' : 'ok');
        $('#float').disabled = this.k >= 3; setTimeout(() => { this.fl = null; this.flash = 1.5; if (this.k >= 3) { this.draw(); finish(this.sum, this.res.join(' · ')); return; } loop((dt) => { this.flash -= dt; this.draw(); if (this.flash <= 0) return false; }); }, 1100); return false; } });
  },
  draw() {
    const s = this.ships[Math.min(this.k, 2)], wl = H * .6; cx.clearRect(0, 0, W, H); cx.fillStyle = s.w === '바닷물' ? '#0b3b5c' : '#0f3d4a'; cx.fillRect(0, wl, W, H - wl);
    const sc = Math.sqrt(s.V / 520), bw = W * .36 * sc, bh = H * .22 * sc, F = this.fl, f = F ? F.f : 0, sub = Math.min(1.6, f) * bh, top = F ? wl - bh + sub : wl - bh - 30, x0 = W * .62 - bw / 2;
    cx.fillStyle = '#c9ced6'; cx.beginPath(); cx.moveTo(x0, top); cx.lineTo(x0 + bw, top); cx.lineTo(x0 + bw - bh * .4, top + bh); cx.lineTo(x0 + bh * .4, top + bh); cx.closePath(); cx.fill();
    const boxes = Math.round(this.load / 25); cx.fillStyle = '#ff8a3d'; for (let i = 0; i < boxes; i++) { const col = i % 8, row = Math.floor(i / 8); cx.fillRect(x0 + 10 + col * (bw - 20) / 8, top - 14 - row * 14, (bw - 20) / 8 - 3, 11); }
    cx.fillStyle = 'rgba(15,61,74,.55)'; cx.fillRect(0, wl, W, H - wl);
    if (F && !F.sink && F.t > .8) arrow(x0 + bw / 2, top + bh + 50, x0 + bw / 2, top + bh + 6, '#4da3ff', 5, '부력');
    const big = this.flash > 0 ? 1.15 : 1, fs = Math.max(15, Math.min(24, W / 36)) * big;   // 배 정보: 크게
    cx.fillStyle = 'rgba(255,255,255,.08)'; cx.fillRect(14, 44, fs * 11, fs * 5.6);
    text('배 ' + Math.min(this.k + 1, 3) + ' / 3', 26, 44 + fs * 1.3, '#ffcc00', fs * 1.1);
    text('부피 ' + s.V + ' L', 26, 44 + fs * 2.6, '#fff', fs); text('배 무게 ' + s.m + ' kg', 26, 44 + fs * 3.8, '#fff', fs); text(s.w, 26, 44 + fs * 5, s.w === '바닷물' ? '#7fd1ff' : '#cfe3ee', fs);
    hud('', '실은 짐 합계 <b>' + this.sum + ' kg</b>');
  } };

/* ---------- 7차시 단원 서바이벌 ---------- */
// 문제마다 상황 그림(답은 그림에 없음). [문제, 답, 그림]
const Q = [['그림의 용수철저울 눈금 단위 N(뉴턴)은 힘의 단위이다.', 'O', 'scale'],
  ['지구에서 질량이 1 kg인 추를 달에 가져가면 질량이 1 kg보다 작아진다.', 'X', 'moon'],
  ['같은 추를 용수철저울에 달아 무게를 재면, 달에서 잰 값은 지구에서 잰 값의 약 6분의 1이다.', 'O', 'weigh'],
  ['오른쪽으로 미끄러지고 있는 상자에 작용하는 마찰력의 방향은 오른쪽이다.', 'X', 'fric'],
  ['같은 용수철에 추를 1개 달 때보다 2개 달 때 용수철이 더 많이 늘어나고, 용수철의 탄성력도 더 크다.', 'O', 'spring2'],
  ['물속에 잠긴 물체가 받는 부력의 방향은 아래쪽(중력과 같은 방향)이다.', 'X', 'buoy'],
  ['한 물체에 크기가 같고 방향이 반대인 두 힘이 같은 직선 위에서 작용하면, 두 힘은 평형을 이룬다.', 'O', 'bal'],
  ['오른쪽으로 움직이는 수레를 오른쪽으로 계속 밀면 수레의 속력이 빨라진다.', 'O', 'push']];
const BOSS = ['공기 중에서 10 N이던 추를 물속에 완전히 잠기게 했더니 용수철저울이 7 N을 가리켰다. 추가 받는 부력의 크기는?', ['17 N', '10 N', '7 N', '3 N'], 3, 'boss'];
function hang(x, y, n, len, lab) {   // 용수철(저울)에 추 n개
  cx.strokeStyle = '#9fb3c8'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y); for (let i = 1; i <= 12; i++) cx.lineTo(x + (i % 2 ? 10 : -10) * (i < 12 ? 1 : 0), y + len * i / 12); cx.stroke();
  cx.fillStyle = '#c9ced6'; for (let i = 0; i < n; i++) cx.fillRect(x - 16, y + len + 4 + i * 26, 32, 22);
  if (lab) text(lab, x, y - 10, '#fff', 16, 'center');
}
const PIC = {
  scale(w, h) { cx.fillStyle = '#2a3441'; cx.fillRect(w / 2 - 30, h * .12, 60, h * .6); for (let i = 0; i <= 5; i++) { const y = h * .16 + i * h * .1; cx.fillStyle = '#fff'; cx.fillRect(w / 2 - 30, y, 14, 2); text(i + ' N', w / 2 + 6, y + 5, '#fff', 14); } cx.fillStyle = '#ff8a3d'; cx.fillRect(w / 2 - 34, h * .16 + 2.4 * h * .1, 68, 3); cx.fillStyle = '#c9ced6'; cx.fillRect(w / 2 - 16, h * .76, 32, 24); },
  moon(w, h) { cx.fillStyle = '#2f6fb0'; cx.beginPath(); cx.arc(w * .28, h * .62, h * .26, 0, 7); cx.fill(); cx.fillStyle = '#b9b9b9'; cx.beginPath(); cx.arc(w * .72, h * .66, h * .16, 0, 7); cx.fill(); text('지구', w * .28, h * .97, '#fff', 15, 'center'); text('달', w * .72, h * .97, '#fff', 15, 'center'); cx.fillStyle = '#c9ced6'; cx.fillRect(w * .28 - 16, h * .3, 32, 24); cx.fillRect(w * .72 - 16, h * .44, 32, 24); text('1 kg', w * .28, h * .27, '#ffcc00', 14, 'center'); text('?', w * .72, h * .41, '#ffcc00', 18, 'center'); arrow(w * .4, h * .25, w * .6, h * .25, '#7fb3ff', 3); },
  weigh(w, h) { hang(w * .3, h * .14, 1, h * .42, '지구'); hang(w * .7, h * .14, 1, h * .16, '달'); },
  fric(w, h) { cx.fillStyle = '#4a3524'; cx.fillRect(0, h * .7, w, 8); cx.fillStyle = '#c9ced6'; cx.fillRect(w * .42, h * .44, w * .16, h * .26); arrow(w * .42, h * .3, w * .66, h * .3, '#7fb3ff', 4, '움직이는 방향'); text('마찰력의 방향은?', w / 2, h * .9, '#ffcc00', 16, 'center'); },
  spring2(w, h) { cx.fillStyle = '#5b6b7b'; cx.fillRect(w * .2, h * .1, w * .6, 6); hang(w * .38, h * .12, 1, h * .25, ''); hang(w * .62, h * .12, 2, h * .4, ''); text('추 1개', w * .38, h * .97, '#fff', 14, 'center'); text('추 2개', w * .62, h * .97, '#fff', 14, 'center'); },
  buoy(w, h) { cx.fillStyle = '#0f3d4a'; cx.fillRect(w * .25, h * .2, w * .5, h * .72); cx.fillStyle = '#c9ced6'; cx.fillRect(w * .44, h * .48, w * .12, h * .16); arrow(w * .5, h * .64, w * .5, h * .86, '#ff5a4f', 4); text('중력', w * .5 + 36, h * .8, '#ff5a4f', 14); text('부력은 어느 쪽?', w / 2, h * .14, '#ffcc00', 16, 'center'); },
  bal(w, h) { cx.fillStyle = '#c9ced6'; cx.fillRect(w * .44, h * .4, w * .12, h * .22); arrow(w * .44, h * .51, w * .22, h * .51, '#ff5a4f', 4, '5 N'); arrow(w * .56, h * .51, w * .78, h * .51, '#ff5a4f', 4, '5 N'); },
  push(w, h) { cx.fillStyle = '#4a3524'; cx.fillRect(0, h * .76, w, 6); cx.fillStyle = '#c9ced6'; cx.fillRect(w * .4, h * .5, w * .2, h * .2); cx.fillStyle = '#5b6b7b'; [[.44], [.56]].forEach(([x]) => { cx.beginPath(); cx.arc(w * x, h * .72, 10, 0, 7); cx.fill(); }); arrow(w * .4, h * .34, w * .64, h * .34, '#7fb3ff', 3, '움직이는 방향'); arrow(w * .2, h * .6, w * .39, h * .6, '#ff5a4f', 4, '미는 힘'); },
  boss(w, h) { hang(w * .3, h * .16, 1, h * .34, '공기 중 10 N'); cx.fillStyle = 'rgba(15,61,74,.9)'; cx.fillRect(w * .56, h * .44, w * .28, h * .5); hang(w * .7, h * .16, 1, h * .26, '물속 7 N'); }
};
const G7 = { gate: true, id: 'surv', n: 8, title: '단원 서바이벌', link: '8차시 단원 정리',
  how: '그림을 보고 문제마다 10초 안에 답해요. 틀리면 탈락! 끝까지 살아남으면 마지막에 보스 문제가 나와요.',
  note: '기록 기준: 맞힌 문제마다 10점과 남은 초를 더해요. 보스 문제는 30점과 남은 초예요.',
  better: 'high', fmt: (v) => v + '점',
  init() { this.i = 0; this.pts = 0; this.ask(); },
  ask() {
    const boss = this.i >= Q.length, q = boss ? BOSS : Q[this.i]; this.t = 10; this.q = q;
    CTL.innerHTML = '<div style="width:100%"><p class="qtx">' + (boss ? '<b style="color:#d93025">보스 문제</b> ' : '<b>' + (this.i + 1) + ' / ' + Q.length + '</b> ') + esc(q[0]) + '</p><div class="opts">' + (boss ? q[1].map((o, k) => '<button class="gb" data-a="' + k + '">' + esc(o) + '</button>') : ['O', 'X'].map((o) => '<button class="gb" data-a="' + o + '" style="font-size:44px;text-align:center">' + o + '</button>')).join('') + '</div></div>';
    CTL.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => this.answer(b.dataset.a); });
    loop((dt) => { if (this.q !== q) return false; this.t -= dt; this.draw(); if (this.t <= 0) { this.answer(null); return false; } });
  },
  answer(a) {
    if (!this.q) return; const boss = this.i >= Q.length, q = this.q, ok = boss ? +a === q[2] : a === q[1]; this.q = null;
    if (ok) { this.pts += (boss ? 30 : 10) + Math.max(0, Math.round(this.t)); msg(boss ? '보스 문제까지 통과! 최종 생존' : '정답! 살아남았어요', 'ok'); }
    else msg((a == null ? '시간 초과! ' : '탈락! ') + '정답: ' + (boss ? q[1][q[2]] : q[1]), 'no');
    if (!ok || boss) { CTL.innerHTML = ''; this.end = true; this.draw(); finish(this.pts, (ok ? '끝까지 생존' : (this.i + 1) + '번째 문제에서 탈락') + ' · 맞힌 문제 ' + (this.i + (ok ? 1 : 0)) + '개'); return; }
    this.i++; setTimeout(() => this.ask(), 700);
  },
  draw() {
    cx.clearRect(0, 0, W, H); const q = this.q;
    if (q) { cx.fillStyle = this.i >= Q.length ? '#2a0b0b' : '#0b1b2b'; cx.fillRect(0, 0, W, H); PIC[q[q.length - 1]](W, H * .92); cx.fillStyle = '#ffcc00'; cx.fillRect(W * .1, H * .95, W * .8 * Math.max(0, this.t) / 10, 8); }
    else if (this.end) text('기록 ' + this.pts + '점', W / 2, H / 2, '#fff', 32, 'center');
    hud('<b>점수 ' + this.pts + '</b>', q ? '<b>' + Math.max(0, Math.ceil(this.t)) + '초</b>' : '');
  } };


const GAMES = { goal: G1, bal: G2, sling: G4, curl: G5, ship: G6, surv: G7 }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + 34, '#a1a1a8', 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text(G.title, W / 2, H / 2, '#fff', 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + 44, '#a1a1a8', 20, 'center'); hud('');
    CTL.querySelector('[data-r=go]').onclick = () => { G._go = true; start(); }; return; }
  G._go = false; CTL.innerHTML = G.ui ? G.ui() : ''; G.ready = false; fit(); G.init(); G.ready = true; if (G.bind) G.bind(); G.draw();
}
cv.addEventListener('pointerdown', (e) => { if (!G.ready) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); G.down && G.down(e); });
cv.addEventListener('pointermove', (e) => G.ready && G.move && G.move(e));
cv.addEventListener('pointerup', (e) => G.ready && G.up && G.up(e));
cv.addEventListener('pointercancel', (e) => G.ready && G.up && G.up(e));
// 장면에 들어올 때 다시 그리기 (축소 배율이 바뀌었을 수 있음)
const sc = root.closest('section');
if (window.LESSON && LESSON.onChange) LESSON.onChange.push(function (i) { if (LESSON.scenes[i] === sc) { RW = 0; if (G.ready) G.draw(); else start(); } });
start();
})();
