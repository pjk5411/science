/* 지권의 변화 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
   - 장면 안 <div class="gm" data-game="fric|induc|circuit|rank|ohm"> 에 게임을 그림
   - 학생 혼자 해 보기(solo)에서는 한 판이 끝날 때마다 기록을 학생 앱으로 보냄 → TV 순위표 · 수업 기록
   - 주소의 tries=N 이면 N판까지만 (선생님이 보낼 때 고른 기회 수)
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var root = document.querySelector('.gm[data-game]'); if (!root) return;
var css = document.createElement('style');
css.textContent = ".gm{display:flex;gap:24px;color:#fff;align-items:flex-start}.gm *{box-sizing:border-box}" +
  ".gm .gst{position:relative;width:1100px;height:619px;background:#000;border-radius:18px;overflow:hidden;flex:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 0 0 2px #2c2c2e}" +
  ".gm canvas{position:absolute;inset:0;width:100%;height:100%}.gm .ghud{position:absolute;left:16px;top:12px;right:16px;display:flex;justify-content:space-between;font-size:22px;pointer-events:none}.gm .ghud b{font-size:26px}" +
  ".gm .gside{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;font-size:22px;max-height:622px;overflow:auto;padding-right:4px}" +
  ".gm .ghow{line-height:1.5;color:#d6d6db}.gm .gnote{font-size:20px;font-weight:700;color:#FFD60A;line-height:1.45}" +
  ".gm .gctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gm .gb{min-height:60px;padding:10px 22px;border-radius:16px;border:0;background:#0A84FF;color:#fff;font-size:24px;font-weight:700;line-height:1.2;font-family:inherit;cursor:pointer}" +
  ".gm .gb.gh{background:transparent;border:2px solid #0A84FF;color:#64aaff;min-width:60px}.gm .gb:disabled{opacity:.4;cursor:default}" +
  ".gm input[type=range]{flex:1;min-width:150px;height:50px;accent-color:#0A84FF}.gm .val{font-weight:800;font-size:28px;font-variant-numeric:tabular-nums}" +
  ".gm .gmsg{min-height:30px;font-weight:700;line-height:1.45}.gm .gmsg.ok{color:#30d158}.gm .gmsg.no{color:#ff6b6b}" +
  ".gm .gres{background:#1c1c1f;border-radius:16px;padding:16px 18px;line-height:1.45}.gm .gres:empty{display:none}.gm .gres textarea{width:100%;min-height:90px;font-size:22px;line-height:1.4;font-family:inherit;border-radius:12px;background:#000;color:#fff;border:1px solid #3a3a3c;padding:10px;margin-top:8px}" +
  ".gm .chipb{background:#FFD60A;color:#000;border-radius:12px;padding:8px 14px;font-weight:800;font-size:24px}.gm .qtx{font-size:26px;font-weight:600;line-height:1.45;margin:0 0 12px}" +
  ".gm .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gm .opts .gb{background:#2c2c2e;border:2px solid #48484a}.gm .new{background:#FFD60A;color:#000;border-radius:8px;padding:0 8px;margin-left:8px;font-weight:800}" +
  ".gm .grow{display:flex;gap:10px;align-items:center;width:100%}.gm .mute{color:#a1a1a8}.gm .small{font-size:19px}";
// data-big="1" (글자를 키운 차시): 무대를 줄이고(960×540) 옆 칸 글자를 키움. 글자 크기는 !important 로 고정해 bigtext 가 다시 키우지 않게.
// 게임이 시작되면 게임 방법(.ghow)은 접어 두고, 시작 전 화면에서만 보임.
var BIG = root.dataset.big === '1';
if (BIG) css.textContent += ".gm .gst{width:960px;height:540px}.gm .ghud,.gm .ghud *{font-size:30px!important}.gm .ghud b{font-size:34px!important}" +
  ".gm .gside,.gm .gside *{font-size:30px!important}.gm .gside .gnote{font-size:26px!important}.gm .gside .small{font-size:24px!important}" +
  ".gm .gside .gres b{font-size:32px!important}.gm .gside textarea{font-size:26px!important}.gm .gside .val{font-size:34px!important}" +
  ".gm .gb{min-height:72px;padding:10px 24px}.gm .gside{gap:16px}.gm.playing .ghow{display:none}";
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
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="' + esc(G.ph || '예) 얼음에서는 너무 멀리 가서 미는 속력을 줄여 볼래요. 마찰력이 작으니까요.') + '"></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}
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

/* ---------- 지권의 변화 2차시 · 광물 수사대 (사건 추리) ----------
   이름 모르는 광물 X 가 나옴. 왼쪽 후보의 특성표(겉색·조흔색·염산·클립·굳기)를 보고, 오른쪽 실험 카드 중 후보를 갈라 주는 것만 골라 연 뒤 후보를 고름.
   맞히면 5 − 연 실험 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트. 겉색이 같은 후보만 모아 두어 「어떤 특성이 구별에 쓸모 있는가」를 써야 점수가 남.
   특성표를 주므로 이름·값 암기는 필요 없음. 굳기 카드는 석영·방해석 / 장석·방해석 사건에만 나옴(방해석에 흠집이 나는지).
   과학 약속: 조흔색 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색, 금 노란색, 황철석 검은색. 거품은 방해석, 클립은 자철석만.
   X 는 같은 겉색 무리면 같은 모양으로 그려 모양으로 맞힐 수 없음. 60초. 맨 처음 한 판은 연습(기록 없음). */
const MN_STAT = { useless: 0, miss: 0, hit: 0, open: 0 };
const MN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MN_INFO = {
  quartz: { n: '석영', cn: '무색·흰색', st: '흰색', acid: false, mag: false, hard: true },
  calcite: { n: '방해석', cn: '무색·흰색', st: '흰색', acid: true, mag: false, hard: false },
  feld: { n: '장석', cn: '흰색', st: '흰색', acid: false, mag: false, hard: true },
  biotite: { n: '흑운모', cn: '검은색', st: '흰색', acid: false, mag: false },
  magnetite: { n: '자철석', cn: '검은색', st: '검은색', acid: false, mag: true },
  hematite: { n: '적철석', cn: '검은색', st: '적갈색', acid: false, mag: false },
  gold: { n: '금', cn: '노란색', st: '노란색', acid: false, mag: false },
  pyrite: { n: '황철석', cn: '노란색', st: '검은색', acid: false, mag: false } };
const MN_CASES = [
  { c: ['magnetite', 'hematite', 'biotite'] }, { c: ['quartz', 'calcite'], hard: true }, { c: ['feld', 'calcite'], hard: true },
  { c: ['gold', 'pyrite'] }, { c: ['quartz', 'calcite', 'magnetite', 'hematite'] }, { c: ['feld', 'calcite', 'biotite', 'magnetite'] }, { c: ['quartz', 'hematite', 'gold', 'pyrite'] }];
const MN_TINT = { '검은색': '#3a383f', '노란색': '#dcae38', '흰색': '#dfe4e4', '무색·흰색': '#dfe4e4' };
const MN_CARD = { st: { t: '조흔판에 긁기', sub: '가루 색을 확인' }, hard: { t: '방해석과 서로 긁기', sub: '방해석에 흠집이 나나?' }, acid: { t: '묽은 염산 떨어뜨리기', sub: '거품이 생기나?' }, mag: { t: '클립에 대기', sub: '클립이 붙나?' } };
const MN_VAL = { st: (o) => '가루 색 · ' + o.st, hard: (o) => (o.hard ? '방해석에 흠집이 남' : '비슷해서 흠집 비교 안 됨'), acid: (o) => (o.acid ? '거품이 생겨요' : '거품이 없어요'), mag: (o) => (o.mag ? '클립이 붙어요' : '클립이 안 붙어요') };
const MNG = { gate: true, id: 'mineral', n: 1, title: '광물 수사대', link: '2차시 광물의 특성',
  how: '광물 X의 정체를 밝혀요. 후보의 특성표를 보고, 오른쪽 실험 카드 중 후보를 갈라 주는 것만 눌러 열어요. 그다음 후보를 골라 [정체 확정]을 눌러요. 실험을 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 겉색이 같은 검은 광물에서 염산을 먼저 열었더니 모두 거품이 없어 쓸모가 없었어요. 결과가 서로 다른 조흔색을 먼저 열래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return this.cs.cards.map((k, i) => ({ x: 690, y: 104 + i * 97, w: 394, h: 89, k })); },
  cand(i) { return { x: 26 + (i % 2) * 320, y: 312 + Math.floor(i / 2) * 148, w: 312, h: 142, i }; },
  okB() { return { x: 690, y: 504, w: 394, h: 100 }; },
  init() {
    this.prac = !MNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; MN_STAT.useless = 0; MN_STAT.miss = 0; MN_STAT.hit = 0; MN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.bag = []; this.last = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 실험 카드를 열고 광물의 정체를 골라요.' : '실험을 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 실험 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (MNG._pracDone) return; MNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let cs;
    if (this.prac) cs = MN_CASES[0];
    else { if (!this.bag.length) this.bag = MN_CASES.slice().sort(() => Math.random() - .5); cs = this.bag.pop(); }
    const cands = cs.c.slice().sort(() => Math.random() - .5);
    let ans; let tries = 0; do { ans = cands[Math.floor(Math.random() * cands.length)]; tries++; } while (ans === this.last && tries < 8); this.last = ans;
    this.cs = { cands, ans, hard: !!cs.hard, cards: cs.hard ? ['st', 'hard', 'acid', 'mag'] : ['st', 'acid', 'mag'] };
    this.round++; this.open = {}; this.guess = -1; this.res = null;
  },
  nOpen() { return Object.keys(this.open).length; },
  useful(k) { const v = this.cs.cands.map((c) => MN_VAL[k](MN_INFO[c])); return v.some((x) => x !== v[0]); },
  confirm() {
    if (this.res || this.pause > 0) return;
    const n = this.nOpen();
    if (!n) { msg('실험 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽 후보 중 하나를 골라요.', 'no'); return; }
    const pick = this.cs.cands[this.guess], good = pick === this.cs.ans, gain = good ? 5 - n : -1, anyUseless = Object.keys(this.open).some((k) => !this.useful(k));
    this.res = { good, gain };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += n; MN_STAT.hit++; MN_STAT.open += n; } else MN_STAT.miss++; if (anyUseless) MN_STAT.useless++; }
    const why = good ? '' : (Object.keys(this.open).every((k) => !this.useful(k)) ? '연 실험은 후보가 모두 같은 결과예요. 특성표에서 값이 서로 다른 특성을 골라요.' : '실험 결과와 특성표를 비교해 맞지 않는 후보를 지워 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.4 : 4.4;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.k] = true; });
    for (let i = 0; i < this.cs.cands.length; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const c = this.cs, ans = MN_INFO[c.ans];
    cx.fillStyle = '#141c2a'; MN_RR(14, 66, 656, 548, 14); cx.fill();
    text('광물 X', 34, 112, '#fff', 36, 'left');
    text('겉색 · ' + ans.cn, 34, 156, '#ffd60a', 30, 'left');
    text('특성표를 보고 정체를 밝혀요', 34, 192, '#aeb8c6', 23, 'left');
    if (window.CR2) CR2.lump(cx, 510, 170, 88, MN_TINT[ans.cn] || '#cccccc', 9);
    if (this.res) text('정답: ' + ans.n, 34, 244, this.res.good ? '#7cf29a' : '#ffb4a8', 34, 'left');
    text('후보 특성표 (눌러서 고르기)', 34, 298, '#c7c7cc', 22, 'left');
    for (let i = 0; i < c.cands.length; i++) { const b = this.cand(i), s = MN_INFO[c.cands[i]], sel = this.guess === i, right = this.res && c.cands[i] === c.ans, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; MN_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(s.n, b.x + 14, b.y + 38, '#fff', 32, 'left');
      text('겉색 ' + s.cn + ' · 가루 ' + s.st, b.x + 14, b.y + 72, '#e4ebf3', 22, 'left');
      text('염산 거품 ' + (s.acid ? '○' : '×') + ' · 클립 ' + (s.mag ? '○' : '×'), b.x + 14, b.y + 103, '#c3cddb', 22, 'left');
      if (c.hard) text(s.hard ? '방해석에 흠집을 냄' : '방해석과 굳기 같음', b.x + 14, b.y + 132, '#c3cddb', 22, 'left'); }
    text('실험 카드 · 필요한 것만 열어요', 690, 92, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.open[b.k] || !!this.res, d = MN_CARD[b.k];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; MN_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text(d.t, b.x + 18, b.y + 37, on ? '#8cc2ff' : '#ffd60a', 26, 'left');
      text(on ? MN_VAL[b.k](ans) : d.sub, b.x + 18, b.y + 73, on ? '#fff' : '#aeaeb2', on ? 27 : 21, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.nOpen() > 0 && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; MN_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('정체 확정!', ob.x + ob.w / 2, ob.y + 62, ready ? '#fff' : '#aeaeb2', 34, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mineral = function () {
  const s = MN_STAT;
  if (!s.miss && !s.useless) return { hint: '구별에 쓸모 있는 특성을 잘 골랐어요.' };
  if (s.useless >= s.miss) return { weak: '후보가 같은 특성 고르기', hint: '겉색이 같은 광물은 결과가 서로 다른 특성을 골라야 해요. 염산과 클립은 방해석·자철석을 가릴 때만 쓸모 있어요.' };
  return { weak: '특성 결과 비교', hint: '조흔색, 염산 거품, 클립 결과를 특성표와 하나씩 맞춰 보고 맞지 않는 후보를 지워요.' };
};

const GAMES = { deep: DPG, mineral: MNG }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); root.classList.remove('playing'); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', BIG ? 42 : 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + (BIG ? 44 : 34), '#a1a1a8', BIG ? 28 : 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text(G.title, W / 2, H / 2, '#fff', BIG ? 50 : 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + (BIG ? 54 : 44), '#a1a1a8', BIG ? 28 : 20, 'center'); hud('');
    CTL.querySelector('[data-r=go]').onclick = () => { G._go = true; start(); }; return; }
  root.classList.add('playing'); G._go = false; CTL.innerHTML = G.ui ? G.ui() : ''; G.ready = false; fit(); G.init(); G.ready = true; if (G.bind) G.bind(); G.draw();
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
