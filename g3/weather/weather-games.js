/* 날씨와 기후 변화 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* 시드 고정 난수(mulberry32): 게임 입자 자리를 격자점(i*.618, i*.377) 대각선 줄 대신 고른 랜덤 분포로 */
const seedRnd = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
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
/* ---------- 날씨와 기후 변화 1차시 · 탐사선 배치 ----------
   단서 카드를 읽고 탐사선을 알맞은 권역으로 끌어 놓는다. 맞으면 +1, 틀리면 −1 · 60초
   해설은 놓은 뒤에만 보인다. 권역 그림은 높이 비율 아님 */
const PRB_Q = [
  ['높이 올라갈수록 기온이 낮아지고, 비와 눈이 내려요', 0, '대류권은 위로 갈수록 기온이 낮아지고 기상 현상이 나타나요.'],
  ['대기 전체 공기의 대부분이 모여 있어요', 0, '공기의 약 80 %가 대류권에 있어요.'],
  ['대류가 활발하고 수증기가 있어요', 0, '대류권은 대류가 활발하고 수증기가 있어 구름이 생겨요.'],
  ['높이 올라갈수록 기온이 높아지고, 오존층이 있어요', 1, '성층권의 오존층이 자외선을 흡수해 위로 갈수록 기온이 높아져요.'],
  ['오존이 자외선을 흡수해 공기를 데워요', 1, '오존층은 성층권에 있어요.'],
  ['이곳의 오존이 줄면 땅에 닿는 자외선이 늘어나요', 1, '성층권의 오존층이 자외선을 막아 생물을 보호해요.'],
  ['유성이 빛을 내요', 2, '유성은 주로 중간권에서 빛나요.'],
  ['높이 올라갈수록 기온이 낮아지지만 구름이 생기지 않아요', 2, '중간권은 대류는 있어도 수증기가 거의 없어 기상 현상이 없어요.'],
  ['대기권에서 가장 낮은 기온이 나타나요', 2, '중간권 꼭대기 부근의 기온이 가장 낮아요.'],
  ['오로라가 빛나요', 3, '오로라는 열권에서 나타나요.'],
  ['높이 올라갈수록 기온이 높아지고, 공기가 매우 희박해요', 3, '열권은 태양 에너지를 직접 흡수해 기온이 높아지고 공기는 아주 희박해요.'],
  ['낮과 밤의 기온 차가 매우 커요', 3, '열권은 공기가 희박해 낮과 밤의 기온 차가 커요.'],
];
const PRB_N = ['대류권', '성층권', '중간권', '열권'];
const PRB_C = ['#1c3a5c', '#3a2456', '#4a3218', '#4a1c1c'];
const PRB = { gate: true, id: 'probe', n: 1, title: '탐사선 배치', link: '1차시 대기권',
  how: '단서 카드를 읽고, 탐사선을 끌어 알맞은 층에 놓아요. 60초 동안 계속돼요. 층 그림은 높이 비율이 아니에요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 기온이 높아지는 층이 두 개라서 헷갈렸어요. 다음엔 오존층인지 공기가 희박한지를 먼저 볼래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = PRB_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.k > 0 && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.px = 800; this.py = 470; this.drag = null; msg(this.fb, this.good ? 'ok' : 'no'); },
  band(y) { const T = [[436, 600], [300, 436], [178, 300], [40, 178]]; for (let i = 0; i < 4; i++) if (y >= T[i][0] && y < T[i][1]) return i; return -1; },
  down(e) { if (this.done) return; const p = pt(e); if (Math.hypot(p.x - this.px, p.y - this.py) < 70) this.drag = { dx: this.px - p.x, dy: this.py - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.px = p.x + this.drag.dx; this.py = p.y + this.drag.dy; },
  up() { if (!this.drag) return; this.drag = null; const b = this.px < 480 ? this.band(this.py) : -1;
    if (b < 0) { this.px = 800; this.py = 470; return; }
    const good = b === this.q[1]; good ? this.ok++ : this.no++; this.good = good;
    this.fb = (good ? '정답! ' : '아쉬워요. 정답은 ' + PRB_N[this.q[1]] + ' · ') + this.q[2]; this.next(); },
  probe(x, y) {
    cx.fillStyle = '#d7dee6'; cx.beginPath(); cx.ellipse(x, y, 30, 22, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#0a84ff'; cx.fillRect(x - 68, y - 9, 34, 18); cx.fillRect(x + 34, y - 9, 34, 18);
    cx.strokeStyle = '#d7dee6'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y - 22); cx.lineTo(x, y - 40); cx.stroke();
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x, y - 42, 5, 0, 6.2832); cx.fill();
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const T = [[436, 600], [300, 436], [178, 300], [40, 178]], hb = this.drag && this.px < 480 ? this.band(this.py) : -1;
    for (let i = 0; i < 4; i++) { cx.fillStyle = hb === i ? '#5c4a00' : PRB_C[i]; cx.fillRect(30, T[i][0], 440, T[i][1] - T[i][0]); if (hb === i) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 4; cx.strokeRect(32, T[i][0] + 2, 436, T[i][1] - T[i][0] - 4); }
      text(PRB_N[i], 52, T[i][0] + 44, '#fff', 32, 'left'); }
    cx.setLineDash([8, 6]); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2;
    [[436, '약 11 km'], [300, '약 50 km'], [178, '약 80 km']].forEach(([y, s]) => { cx.beginPath(); cx.moveTo(30, y); cx.lineTo(470, y); cx.stroke(); text(s, 462, y - 8, '#d6d6db', 20, 'right'); });
    cx.setLineDash([]); cx.fillStyle = '#3f6a28'; cx.fillRect(30, 600, 440, 12);
    text('높이 비율 아님', 470, 32, '#a1a1a8', 18, 'right');
    // 단서 카드
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.roundRect(510, 70, 570, 230, 22); cx.fill();
    text('단서', 540, 112, '#6e6e73', 24, 'left');
    const words = this.q[0].split(' '), lines = []; let l = '';
    cx.font = '600 32px system-ui'; words.forEach((w) => { const tt = l ? l + ' ' + w : w; if (cx.measureText(tt).width > 500 && l) { lines.push(l); l = w; } else l = tt; }); if (l) lines.push(l);
    lines.forEach((s, j) => text(s, 795, 168 + j * 44, '#1d1d1f', 32, 'center'));
    if (!this.drag) { text('탐사선을 끌어 층에 놓아요', 800, 560, '#FFD60A', 24, 'center'); }
    this.probe(this.px, this.py);
    cx.fillStyle = '#3a3a3c'; cx.fillRect(510, 596, 570, 14); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(510, 596, 570 * this.left / 60, 14);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 날씨와 기후 변화 10차시 · 바람개비 세기 맞추기 (손맛 조준) ----------
   바닷가에 바람개비가 있음. 목표 카드는 바람의 방향(해풍·육풍 또는 「바다 → 육지」처럼 방향)과 세기 칸.
   낮(햇빛으로 데우기) 또는 밤(식히기)을 고른 뒤 큰 단추를 꾹 누르는 동안 육지와 바다의 온도가 변함(육지가 훨씬 빨리 변함).
   손을 떼면 그 온도 차로 바람이 불어 바람개비가 돎: 방향은 기압이 높은 쪽(덜 데워진·더 차가운 쪽) → 낮은 쪽,
   세기는 온도 차가 클수록 셈(세기 = 온도 차 × 1.4, 10칸 막대). 매번 두 곳 온도가 같은 데서 다시 시작.
   점수: 한 번에 맞히면 3, 두 번째 2, 그 뒤 1 · 세기 칸 한가운데(±0.3)면 +1. 60초. 맨 처음 한 판은 연습(기록 없음).
   온도 변화 빠르기·바람개비 세기 눈금은 꾸민 예시(실제 값 아님). */
const WM_DAY = { land: 9, sea: 2.2 }, WM_NIGHT = { land: -7, sea: -1.6 }, WM_TAU = 2.2, WM_K = 1.4;
const WM_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WM_IN = (b, p) => p.x >= b[0] && p.x <= b[0] + b[2] && p.y >= b[1] && p.y <= b[1] + b[3];
const WM_BD = [40, 470, 210, 130], WM_BN = [264, 470, 210, 130], WM_BH = [500, 470, 560, 130];
const WMD = { gate: true, id: 'windmill', n: 10, title: '바람개비 세기 맞추기', link: '10차시 기압과 바람',
  how: '목표 바람을 보고 낮(데우기)이나 밤(식히기)을 고른 뒤, 큰 단추를 꾹 눌렀다 떼요. 누르는 동안 육지와 바다의 온도가 변하고, 손을 떼면 바람이 불어요. 바람의 방향과 세기를 목표에 맞추면 점수예요. 매번 두 곳의 온도가 같을 때부터 다시 시작해요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 한 번에 맞히면 3점, 두 번째 2점, 그 뒤 1점, 세기 칸 한가운데면 +1점. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 육풍을 만들려고 낮을 골랐다가 바람이 반대로 불었어요. 밤에는 육지가 더 빨리 식어서 바다 쪽 기압이 낮아지니까, 다음엔 밤을 고르고 조금 더 오래 누를래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  init() {
    this.prac = !WMD._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    this.pts = 0; this.hits = 0; this.left = 60; this.t = 0; this.mode = null; this.hold = 0; this.holding = false; this.res = null; this.resT = 0;
    this.ang = 0; this.spin = 0; this.flag = 0; this.tries = 0; this.flash = 0; this.tip = ''; this.newTarget(); msg(this.prac ? '연습이에요(기록 없음). ① 낮이나 밤을 고르고 ② 큰 단추를 꾹 눌렀다 떼요.' : '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.pts, '맞춘 바람 ' + this.hits + '번 · ' + this.pts + '점'); return false; } }
      this.tick(dt); this.draw(); });
  },
  endPrac() { if (WMD._pracDone) return; WMD._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newTarget() {
    const prev = this.tg; let wantSea, s;
    for (let k = 0; k < 20; k++) { wantSea = Math.random() < .5; s = wantSea ? 2 + Math.random() * 6.5 : 2 + Math.random() * 5; s = Math.round(s * 2) / 2; if (!prev || prev.wantSea !== wantSea || Math.abs(prev.s - s) >= 2) break; }
    const byName = Math.random() < .55;
    this.tg = { wantSea: wantSea, s: s, byName: byName, seaLeft: Math.random() < .5 };
    this.tries = 0; this.res = null; this.mode = null; this.hold = 0; this.tip = '';
  },
  temps() { const m = this.mode === 'day' ? WM_DAY : this.mode === 'night' ? WM_NIGHT : { land: 0, sea: 0 }, u = 1 - Math.exp(-this.hold / WM_TAU); return { land: 20 + m.land * u, sea: 20 + m.sea * u }; },
  tick(dt) {
    if (this.flash > 0) this.flash -= dt;
    if (this.holding && this.mode) this.hold += dt;
    const T = this.temps(), d = T.land - T.sea;
    if (this.res) { this.resT += dt; const target = this.res.s * (this.res.sea ? 1 : -1); this.flag += (target / 10 - this.flag) * Math.min(1, dt * 3); this.spin += (this.res.s - this.spin) * Math.min(1, dt * 2.5);
      if (this.resT > (this.res.ok ? 1.6 : 2.0)) { if (this.res.ok) this.newTarget(); else { this.res = null; this.hold = 0; } } }
    else { this.flag += (0 - this.flag) * Math.min(1, dt * 2); this.spin += (0 - this.spin) * Math.min(1, dt * 2); }
    this.ang += this.spin * 1.2 * dt;
    this.d = d;
  },
  release() {
    const T = this.temps(), d = T.land - T.sea, s = Math.min(10, Math.abs(d) * WM_K), sea = d > 0, tg = this.tg; this.tries++;
    const dirOk = s >= .5 && sea === tg.wantSea, lo = tg.s - .8, hi = tg.s + .8, inBand = s >= lo && s <= hi;
    let ok = dirOk && inBand, tip = '';
    if (s < .5) tip = '온도 차가 거의 없어 바람이 거의 안 불어요. 조금 더 오래 눌러요.';
    else if (!dirOk) tip = '바람이 반대로 불었어요. 어느 쪽 기압이 낮았을까요? 낮과 밤을 바꿔 봐요.';
    else if (s < lo) tip = '방향은 맞아요! 조금 약해요. 조금 더 오래 눌러요.';
    else if (s > hi) tip = '방향은 맞아요! 조금 세요. 조금 짧게 눌러요.';
    let gain = 0;
    if (ok) { gain = Math.max(1, 4 - this.tries); const mid = Math.abs(s - tg.s) <= .3; if (mid) gain++; this.hits++; if (!this.prac) this.pts += gain; this.flash = 1;
      tip = (sea ? '해풍(바다 → 육지)' : '육풍(육지 → 바다)') + ' 세기 ' + s.toFixed(1) + (mid ? ' · 한가운데! ' : ' · ') + (this.prac ? '연습 성공!' : '+' + gain + '점');
      if (this.prac && this.hits >= 2) setTimeout(() => this.endPrac(), 1700); }
    this.res = { s: s, sea: sea, ok: ok, T: T, gain: gain }; this.resT = 0; this.tip = tip;
    msg(tip, ok ? 'ok' : 'no');
  },
  sc() { return W / 1100; },
  lp(e) { const p = pt(e), k = this.sc(); return { x: p.x / k, y: p.y / k }; },
  down(e) { if (this.done) return; const p = this.lp(e);
    if (this.res) return;
    if (WM_IN(WM_BD, p)) { this.mode = 'day'; this.hold = 0; return; }
    if (WM_IN(WM_BN, p)) { this.mode = 'night'; this.hold = 0; return; }
    if (WM_IN(WM_BH, p)) { if (!this.mode) { this.tip = '먼저 낮(데우기)이나 밤(식히기)을 골라요.'; msg(this.tip, 'no'); return; } this.hold = 0; this.holding = true; this.tip = ''; msg(''); }
  },
  move() {},
  up() { if (!this.holding) return; this.holding = false; if (this.hold < .08) { this.hold = 0; return; } this.release(); },
  pin(x, y, r) {
    cx.save(); cx.translate(x, y); cx.rotate(this.ang);
    const cols = ['#ff453a', '#ffd60a', '#30d158', '#0a84ff'];
    for (let i = 0; i < 4; i++) { cx.rotate(Math.PI / 2); cx.fillStyle = cols[i]; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(r, -r * .15); cx.quadraticCurveTo(r * .9, r * .55, r * .2, r * .2); cx.closePath(); cx.fill(); }
    cx.restore(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, 7, 0, 6.2832); cx.fill();
  },
  btn(b, s, sub, on, col) { WM_RR(b[0], b[1], b[2], b[3], 20); cx.fillStyle = on ? col : 'rgba(255,255,255,.08)'; cx.fill(); cx.strokeStyle = col; cx.lineWidth = 4; cx.stroke();
    text(s, b[0] + b[2] / 2, b[1] + (sub ? 62 : 78), on ? '#111' : '#fff', 38, 'center'); if (sub) text(sub, b[0] + b[2] / 2, b[1] + 104, on ? '#222' : '#c7c7cc', 24, 'center'); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    const tg = this.tg, sl = tg.seaLeft, T = this.temps(), night = this.mode === 'night';
    /* 하늘 */
    const g = cx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, night ? '#0b1530' : '#3d8fd6'); g.addColorStop(1, night ? '#1f2f55' : '#9fd3f5'); cx.fillStyle = g; cx.fillRect(0, 0, 1100, 460);
    if (this.mode === 'day') { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(1000, 90, 32, 0, 6.2832); cx.fill(); if (this.holding) { cx.strokeStyle = 'rgba(255,214,10,.6)'; cx.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832 + this.t; cx.beginPath(); cx.moveTo(1000 + Math.cos(a) * 40, 90 + Math.sin(a) * 40); cx.lineTo(1000 + Math.cos(a) * 52, 90 + Math.sin(a) * 52); cx.stroke(); } } }
    if (night) { cx.fillStyle = '#f2f2f7'; cx.beginPath(); cx.arc(1000, 90, 28, 0, 6.2832); cx.fill(); cx.fillStyle = '#0b1530'; cx.beginPath(); cx.arc(1013, 80, 26, 0, 6.2832); cx.fill(); }
    /* 바다 · 육지 */
    const SX = sl ? 0 : 560, LX = sl ? 560 : 0, GY = 380;
    cx.fillStyle = '#2a6fb0'; cx.fillRect(SX, GY, 540, 80); cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 3;
    for (let r = 0; r < 2; r++) { cx.beginPath(); for (let x = SX + 6; x < SX + 534; x += 6) { const y = GY + 16 + r * 26 + Math.sin(x * .05 + this.t * 2 + r) * 3; x === SX + 6 ? cx.moveTo(x, y) : cx.lineTo(x, y); } cx.stroke(); }
    cx.fillStyle = '#6f8f4a'; cx.fillRect(LX, GY - 14, 540, 94); cx.fillStyle = '#d9bf7f'; cx.fillRect(sl ? 540 : 520, GY - 6, 40, 86);
    const hx = sl ? 900 : 200; cx.fillStyle = '#b5651d'; cx.fillRect(hx - 50, GY - 74, 100, 60); cx.fillStyle = '#7a3e12'; cx.beginPath(); cx.moveTo(hx - 60, GY - 72); cx.lineTo(hx, GY - 116); cx.lineTo(hx + 60, GY - 72); cx.closePath(); cx.fill();
    text('바다', SX + 270, GY + 46, '#dff1ff', 30, 'center'); text('육지', LX + 270, GY + 46, '#1e2a12', 30, 'center');
    /* 온도 */
    const lx = LX + (sl ? 380 : 160), sx = SX + (sl ? 160 : 380);
    [[sx, T.sea, '바다'], [lx, T.land, '육지']].forEach((a) => { cx.fillStyle = 'rgba(10,14,22,.82)'; WM_RR(a[0] - 92, 146, 184, 66, 14); cx.fill(); text(a[2], a[0] - 78, 190, '#c7c7cc', 24, 'left'); text(a[1].toFixed(1) + ' ℃', a[0] + 80, 192, '#ffd60a', 32, 'right'); });
    /* 바람개비 · 깃발 */
    cx.strokeStyle = '#e5e5ea'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(550, GY - 6); cx.lineTo(550, 262); cx.stroke();
    this.pin(550, 262, 52);
    const f = this.flag, fx = 610, fy = 280; cx.strokeStyle = '#e5e5ea'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(fx, GY - 8); cx.lineTo(fx, fy); cx.stroke();
    const dirX = (f >= 0) === sl ? 1 : -1, L = 16 + 58 * Math.min(1, Math.abs(f) * 1.4), dr = 40 * (1 - Math.min(1, Math.abs(f) * 1.4));
    cx.fillStyle = '#ff453a'; cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(fx + dirX * L, fy + 8 + dr); cx.lineTo(fx + dirX * L * .9, fy + 30 + dr); cx.lineTo(fx, fy + 30); cx.closePath(); cx.fill();
    /* 결과: 땅 가까이 바람 · 기압 */
    if (this.res && this.res.s >= .5) { const toLand = this.res.sea, dx = (toLand === sl) ? 1 : -1, n = Math.min(1, this.res.s / 8);
      for (let i = 0; i < 4; i++) { const x0 = 180 + i * 220 + ((this.resT * 90 * n) % 120) * dx; arrow(x0 - dx * (30 + 30 * n), 344, x0 + dx * (30 + 30 * n), 344, 'rgba(255,255,255,.9)', 5); }
      const warm = toLand ? lx : sx, cool = toLand ? sx : lx;
      cx.fillStyle = 'rgba(10,14,22,.78)'; WM_RR(warm - 76, 220, 152, 38, 10); cx.fill(); text('기압 낮음', warm, 247, '#ffb340', 22, 'center');
      cx.fillStyle = 'rgba(10,14,22,.78)'; WM_RR(cool - 76, 220, 152, 38, 10); cx.fill(); text('기압 높음', cool, 247, '#64d2ff', 22, 'center'); }
    /* 목표 카드 */
    cx.fillStyle = this.flash > 0 ? 'rgba(48,209,88,.35)' : 'rgba(10,14,22,.85)'; WM_RR(300, 50, 500, 86, 18); cx.fill();
    const dirTxt = tg.byName ? (tg.wantSea ? '해풍' : '육풍') : (tg.wantSea ? '바다 → 육지 바람' : '육지 → 바다 바람');
    text((this.prac ? '연습 목표 · ' : '목표 · ') + dirTxt, 320, 88, '#fff', 30, 'left');
    /* 세기 막대 (목표 칸) */
    const BX = 320, BW = 460, BY = 104; cx.fillStyle = 'rgba(255,255,255,.16)'; cx.fillRect(BX, BY, BW, 20);
    cx.fillStyle = 'rgba(255,214,10,.75)'; cx.fillRect(BX + BW * Math.max(0, tg.s - .8) / 10, BY - 4, BW * 1.6 / 10, 28);
    for (let i = 0; i <= 10; i += 2) { cx.fillStyle = 'rgba(255,255,255,.6)'; cx.fillRect(BX + BW * i / 10 - 1, BY + 20, 2, 6); }
    text('약', BX - 8, BY + 18, '#c7c7cc', 18, 'right'); text('셈', BX + BW + 8, BY + 18, '#c7c7cc', 18, 'left');
    if (this.res) { const mx = BX + BW * this.res.s / 10; cx.fillStyle = this.res.ok ? '#30d158' : '#ff9f0a'; cx.beginPath(); cx.moveTo(mx, BY - 6); cx.lineTo(mx - 10, BY - 20); cx.lineTo(mx + 10, BY - 20); cx.closePath(); cx.fill(); cx.fillRect(mx - 2, BY - 6, 4, 32); }
    /* 단추 */
    this.btn(WM_BD, '☀ 낮', '데우기', this.mode === 'day', '#ffb340');
    this.btn(WM_BN, '☾ 밤', '식히기', this.mode === 'night', '#8e9cff');
    const on = this.holding; WM_RR(WM_BH[0], WM_BH[1], WM_BH[2], WM_BH[3], 24); cx.fillStyle = on ? '#30d158' : (this.mode ? 'rgba(48,209,88,.28)' : 'rgba(255,255,255,.06)'); cx.fill(); cx.strokeStyle = '#30d158'; cx.lineWidth = 4; cx.stroke();
    text(on ? '누르는 중… 떼면 바람!' : '꾹 누르기', 780, 548, on ? '#04210d' : '#fff', 40, 'center');
    if (on) { cx.fillStyle = 'rgba(4,33,13,.35)'; cx.fillRect(WM_BH[0] + 20, 572, (WM_BH[2] - 40) * Math.min(1, this.hold / 6), 12); }
    else text(this.mode ? (this.mode === 'day' ? '햇빛으로 데워요' : '해가 진 뒤 식어요') : '먼저 낮이나 밤을 골라요', 780, 584, '#c7c7cc', 22, 'center');
    text('온도 변화 빠르기·세기 눈금은 꾸민 예시', 1090, 452, 'rgba(255,255,255,.75)', 16, 'right');
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(40, 606, 1020, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(40, 606, 1020 * this.left / 60, 10); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞춘 바람 <b>' + this.hits + '</b>/2' : '점수 <b>' + this.pts + '</b>');
  } };

/* ---------- 날씨와 기후 변화 11차시 · 날씨 수사대 (사건 추리) ----------
   날씨 사건 하나가 나옴(예: 「밤새 선풍기를 틀어도 잠을 못 잤어요」). 왼쪽 증거 카드 4장(온도계 · 빨래와 유리창 · 달력 · 지역)이 엎어져 있음.
   필요한 카드만 눌러 열고, 오른쪽 이름 없는 지도에서 이 공기가 온 곳(북쪽 대륙 · 북쪽 바다 · 남쪽 대륙 · 남쪽 바다)에 공기 덩어리를 끌어다 놓음.
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −2점과 힌트(기온이 틀렸는지, 습도가 틀렸는지). 60초. 맨 처음 한 판은 연습(기록 없음).
   사건 문장은 기온이나 습도 중 하나만 귀띔하므로, 나머지 성질은 증거를 열어 합쳐야 함. 황사는 기단 성질이 아니라 넣지 않음.
   지도는 실제 해안선, 증거는 꾸민 예시. 기단 이름은 맞힌 뒤에만 보임. */
/* 해안선: Natural Earth 1:10m(퍼블릭 도메인), 11차시 지도(wx11-core.js)와 같은 투영 */
const WD_LANDS = [[752,-12,752,45,750.5,44,748,46.5,739,47.5,736.5,43.5,747,43,750,41.5,743.5,40.5,743,38.5,739.5,36,734,37,734.5,38,732.5,38.5,732.5,38,729.5,38,732.5,36.5,716.5,33.5,713,35.5,715,38,711,38,710.5,37,709.5,38.5,709.5,39.5,712.5,39.5,711.5,41.5,706,41,705.5,39.5,703.5,39,699.5,39.5,699,41,696.5,40.5,696,41.5,684,38,682,39,682,42.5,679,43,676.5,41.5,678,39,667,39.5,654.5,39,649.5,40.5,646,39.5,635.5,43,628,51,620.5,54,618,56.5,615.5,62.5,610.5,64,607.5,67.5,605.5,68,603.5,70.5,598,73,597.5,74.5,594,75.5,594,78,593.5,77,592.5,77,590,80.5,588.5,81,590,83.5,586.5,84.5,584,87.5,581,89,580.5,90.5,579,90,573.5,94.5,569.5,96,566.5,100,558.5,103.5,555,106.5,556,109,560.5,109.5,561.5,111,570.5,110.5,572,109,572,110.5,574,110,574,113,573,113,573.5,117,572,120.5,573,122.5,578,121.5,579,119,577.5,118.5,576.5,117,580.5,115,584,114.5,581.5,118,581,117,579.5,117.5,579.5,118.5,582.5,120,585.5,120,582.5,122,581.5,124.5,578.5,125.5,579.5,126.5,589,124.5,591.5,120.5,594,119.5,594,122,589.5,127,592.5,126.5,596,119.5,596,118,595,118,595,114.5,602,116.5,607.5,115,608,116,612.5,118.5,614,120,613,121.5,616.5,124.5,622.5,127,620.5,128,624,129.5,626,129.5,625.5,131,626.5,132,623.5,134.5,618,132.5,624.5,136.5,623.5,137.5,625,139.5,623,143,626,146,627.5,146,627.5,147,625.5,147.5,625,149,626,150,620.5,154.5,620,157,619,157,620,158.5,618,159.5,618,163.5,616,166,615,171,616,173.5,616,176.5,618,177.5,614.5,180.5,616,182,616.5,185,615,189.5,614,189.5,614,193,612.5,193.5,614.5,194,612.5,197,612,201.5,601.5,211.5,598.5,218.5,593.5,223,591,230,587.5,236,577.5,247.5,573.5,250,569.5,256.5,568.5,256.5,566.5,260.5,562.5,262.5,560,267.5,558.5,268.5,559,270,558,271.5,555,272.5,554.5,275.5,544,281.5,541,284.5,538.5,285.5,537,285,532,287.5,530.5,287.5,531,286.5,530,285.5,528,286.5,527.5,284,525.5,285,523.5,283.5,522.5,285,523,278.5,518,282,517,281.5,519.5,278,518.5,279,516.5,278,514,283,512,283.5,513,284.5,510.5,286,510,289.5,509,288,506.5,289,505.5,288.5,507,288,504,287.5,504.5,289,506,290,504,293.5,501,293,500.5,294,497,296.5,493.5,301.5,492,304.5,494,307,493,315,491.5,315,488,317.5,487.5,317,485.5,320.5,480.5,323,481,324.5,477,327,473.5,326.5,472,329,468,331.5,468.5,337.5,467.5,336,466.5,336.5,467.5,337,466.5,337,466.5,339.5,470.5,340.5,473.5,344.5,477.5,347,480.5,355,485.5,362,489.5,371,489,386,490,387,491,385.5,491.5,386.5,490,394,489.5,394.5,489,394,489,396.5,486,400,485,401,484.5,399.5,482,400.5,480,398.5,481,401,479,400,477.5,401,479,401.5,478,404,477,402.5,475.5,403.5,474,402.5,474,400.5,472,402.5,470,402,469.5,403,468.5,402.5,469.5,404.5,471,404,469.5,407.5,468,403.5,466,404.5,467.5,408,466,408,467,408.5,466,410,463.5,408.5,464.5,407,464,408,465,407.5,465,406,465.5,407,466,406,465,405,462,407.5,461,410.5,459.5,408,459,410,456.5,412,456,409.5,457,408,454,408,454,405.5,456,408,455,406,457.5,407,454.5,405.5,458,404.5,457,403,456.5,405,455,405,455.5,402,454,402.5,455,401,453.5,400,454.5,399.5,455.5,401.5,456,400,454,398.5,456,396.5,456,394,458.5,394,456,392,458,390,459.5,390.5,458.5,389,460,388.5,457.5,388.5,456.5,387.5,460.5,386,458.5,387,457.5,385,456,385,457.5,384.5,456.5,380.5,457.5,380,456.5,380,456,376,455.5,378,454.5,376,454,378,453.5,376,452.5,377,452,375.5,454,372.5,454,375,454.5,375,455.5,373,454.5,372,455.5,372,456,374.5,456.5,373,457,373.5,456.5,371,458,373.5,458.5,372,459.5,372.5,460.5,375.5,460.5,374,462.5,372.5,460.5,373,461,370.5,460.5,371.5,459,371,460.5,369.5,458,369.5,458.5,368,460.5,368,457.5,366.5,456.5,361,458,360.5,459,362.5,458.5,359.5,457,360.5,455,358.5,452.5,359.5,452,361,451.5,359,450,358.5,450.5,360,449.5,359.5,448.5,357,446,356.5,447.5,358,446.5,358,446.5,360.5,445,360,443,362,443.5,360,445,360,445,358.5,444,358.5,444.5,359.5,442.5,360,442,358,441,359,439,358,441,357.5,440.5,356.5,442,357,442.5,356,435.5,355.5,439,354,438,353.5,438,352,439.5,349.5,439,348.5,440.5,348.5,440.5,347,444.5,346.5,446.5,348,444.5,345.5,442.5,346.5,441,345,443,341,442.5,340,444,339,444.5,336.5,443,335.5,444.5,333.5,442.5,334.5,442,333.5,440.5,334,436.5,330.5,436.5,332.5,435,333.5,434.5,330,431.5,328.5,432.5,327,433.5,327,432,326,431.5,328.5,429,330,425.5,330,424,328.5,423,330.5,421.5,331.5,421,330,419.5,330,419.5,332,416.5,332,408.5,337,405.5,341.5,403,341.5,403.5,343,402,342,400.5,343,401.5,344.5,396.5,345.5,395.5,346.5,395,343,401.5,341,400.5,338.5,404.5,336.5,399.5,337,398.5,334.5,396,334.5,400,333,399,330,403.5,327.5,403,327,408.5,320,407,318.5,407,317,403.5,315,403.5,312.5,402,315,398,313.5,395.5,313.5,394.5,315.5,393.5,315,393,316.5,394,316.5,391.5,317.5,388.5,321.5,387.5,324,377,329,373.5,334,374,333.5,374,336.5,370,340.5,370.5,339.5,369.5,339,365.5,340,363.5,342,360,339,356.5,340.5,357,342.5,356,342.5,354.5,348,356.5,351.5,360.5,355,365.5,356,369,355,370.5,355.5,374,361.5,371.5,361,370.5,363,370.5,367.5,372.5,369.5,379.5,369.5,381,368.5,380.5,366.5,385.5,363,385,362,390.5,359.5,395.5,361.5,395.5,363.5,398,363,400,365.5,401.5,365.5,400.5,365.5,401,365,405,365.5,406.5,363.5,407,366,413,366,411.5,367,412.5,369,410,369.5,409.5,371.5,411,371.5,411,373,409.5,373,409,374.5,407,374,408,373.5,407,372,405.5,373.5,405.5,372.5,404.5,372,404.5,373,401,374.5,401,376,399.5,375.5,400.5,374.5,394,378,391,377.5,391,379,392,378,393.5,378.5,393,380,392,381,391.5,380,390.5,380.5,390.5,382,389.5,382,390.5,384.5,389.5,385,386.5,386,386,383,385.5,384,383.5,383.5,384.5,387,385.5,387.5,383.5,388.5,382.5,391,381.5,390.5,381,392.5,378.5,393,375,400.5,373,401.5,373,406,376,405.5,378,408.5,385,412,388,422,392.5,431,392,436,397.5,440,398.5,444.5,403,447,404.5,450.5,401.5,450.5,397,448,395,449.5,393.5,449,391.5,446,389.5,445,384,447,382,446,380.5,442,378,441,378.5,442,378,443.5,380,443.5,379.5,444.5,382.5,447,385,447.5,387.5,446,391,446.5,391.5,449,390.5,448.5,390.5,449,395.5,451,402,457,405,462.5,400,464,394,467.5,391.5,471.5,390,470,388,470,386.5,472,385,471.5,384,473,385.5,472,386.5,472.5,387.5,470.5,389.5,470.5,390.5,472.5,389.5,474,391.5,475,389.5,474,391,472.5,392.5,473.5,396.5,471,398.5,471.5,402,476.5,406.5,477.5,401.5,482.5,398.5,483,399,485,402,483,403,483.5,402.5,482,405,482,404.5,488,402.5,488.5,402.5,485.5,402,488,401,486.5,401,488,400,486.5,398.5,488.5,398.5,489.5,401,489,400,490.5,401.5,490.5,401.5,492,399.5,492,401.5,493.5,401,495,397.5,495,395.5,493,397,495,396.5,495.5,399.5,496,401,501.5,398.5,501,397.5,503.5,396.5,502,396.5,500.5,395.5,500,394,501,395,502,393.5,506,389,505,388.5,504,392,507.5,390.5,510,389.5,509,389,512,390,513.5,388,515.5,388,517.5,387,518,386,516,384.5,516,384.5,517.5,386.5,517,387,518.5,385,518.5,385,520.5,384,521,385,522,382.5,522,384,526,380.5,527.5,383,523.5,381.5,523.5,381,525.5,380,525,380.5,523,379.5,524.5,378.5,523.5,379,525,378,523.5,377,524.5,377.5,527,380,527,380,529.5,378.5,528,377.5,528.5,378.5,530.5,380.5,529,382,530,378.5,531.5,376,535.5,372,533.5,374.5,536.5,377,535,379,535.5,377.5,537.5,377.5,540,376,540,378.5,545,377.5,545,377.5,543.5,376.5,545,376.5,543.5,376,544,374.5,541.5,372,544,373,546.5,374,545.5,375,546.5,374,547.5,372.5,547,372,548.5,371.5,547,370.5,547,371,546,369.5,546.5,370.5,547.5,369,549,370.5,550.5,371,549.5,371,551,370,551,370.5,552.5,367.5,552.5,367,551,367,552,366,552,367,553.5,368,554,366.5,557,366,557.5,364.5,555,364,556,362,557,361.5,555,361,556.5,360,556,359.5,557,360,557.5,360,558.5,357,558,358.5,559.5,360,559,359.5,560.5,361,561.5,358.5,562.5,358.5,565,356.5,566.5,357.5,565,355.5,564,355,569,354.5,566.5,353,566,353.5,567.5,351.5,568.5,351,571,351,569.5,349,572,349,570.5,347.5,571,347,570,345.5,575,342.5,574,343.5,575,345.5,575,346,576.5,344.5,576,344,577.5,343.5,576.5,342.5,576.5,343.5,577,342.5,581,339,580.5,340,580.5,338,582.5,337.5,581,337.5,582,334.5,584,333.5,582.5,333.5,581,332,582.5,330,581,330.5,582.5,332.5,582,331.5,583.5,332,585,329.5,584.5,330,583,328,583,329,581.5,325.5,584.5,324,583.5,325,585,324,587,322.5,586,323.5,583,322,583,320,584.5,320.5,585.5,319.5,586.5,321,587.5,320,588,318.5,586,316.5,587,318,587.5,316,588,316.5,589,317.5,588,318.5,588.5,318,590,317,589.5,317.5,591,315,589.5,313,589.5,315,587,313.5,587,313,588,311.5,583.5,309.5,582.5,310,579.5,309.5,581.5,309.5,579.5,309,581,308.5,579,312,578.5,307.5,578.5,308,581,305,581.5,308,583.5,307,583.5,309.5,586.5,309.5,591.5,308,592.5,304.5,586.5,307,592,306,592,304.5,594.5,303.5,592,303,595.5,301.5,597,300.5,595.5,297.5,598.5,296,597,297,595.5,295.5,595.5,296,594,296,597.5,294.5,599,293.5,598.5,293.5,597,291.5,598,291.5,596.5,291,597.5,290,596,291,598,290,599.5,289.5,598.5,287.5,598,289,600.5,287,602,286.5,601,285.5,602,285,601,283,603,283,602,281.5,603,280,601.5,280,603.5,277,604,276,606,275.5,604.5,277,603,275.5,604,275.5,606.5,273.5,607,274,605,273.5,605,272.5,603.5,273,607,270.5,608.5,270.5,612,272.5,612,273,614,272.5,612.5,272,615,274.5,617.5,271.5,621,269,620,267.5,621,267,618.5,268.5,619.5,268.5,618.5,266.5,617,267,616,265.5,615,267,614,266,614.5,265.5,612,265.5,612.5,264.5,611.5,266,604.5,267.5,604.5,268,602.5,266.5,603,266,601,266,602.5,264.5,602,263.5,598.5,262.5,600,263.5,601,263,602.5,260,603.5,260,602.5,258.5,604,257.5,603,258.5,601,256.5,600.5,255.5,599.5,256,598.5,255,597.5,255.5,600,254,601,253.5,597.5,253,598.5,252,598,253,596.5,252,595.5,251,597,251,595.5,251,598.5,252,599.5,251,601.5,250,601,251,600,249.5,599,248,602.5,248.5,600,245.5,601.5,246.5,602.5,245.5,603.5,244.5,602,243,602,243.5,603,241,605.5,239,605,238.5,609.5,236.5,610.5,235,610.5,236,609,234.5,609.5,234.5,610.5,232.5,610,233.5,611,233,611.5,232,609.5,230.5,609.5,231.5,610.5,231,611.5,232,614.5,229.5,615,230,615.5,229,616.5,229.5,616.5,229,618,229.5,618,229.5,620.5,228.5,620,229.5,621,227.5,621.5,225,624.5,224,625,224,624,222.5,625.5,220.5,630.5,221,635.5,218.5,639.5,220,644.5,220.5,643,224,650.5,226.5,652,91.5,652,90,650.5,91,649.5,88,643.5,89.5,643.5,88,641.5,87.5,642,87,641.5,87,633.5,86.5,636.5,85.5,636.5,85.5,641.5,82.5,639,80.5,634.5,81.5,633,84.5,636,86,633.5,86,632.5,83.5,630.5,84,628.5,83.5,629.5,83.5,628,82,629,83.5,626,81.5,626.5,79.5,623.5,79,624,79,623,78,624,76.5,623,77.5,627.5,76.5,624.5,76.5,627,74.5,622.5,76.5,621.5,75,622.5,76,616.5,74,622.5,72.5,621.5,74.5,620,73,617.5,72.5,618,71,614.5,72,621,68,614,66.5,609,67.5,613.5,64,607,63,603,64,599.5,63.5,600,63.5,598,62.5,598,63,596.5,61.5,592,62.5,588.5,61,591.5,60,587,57.5,583.5,58,581.5,56,584.5,54.5,584,55,585.5,54.5,587,53,587,52.5,584.5,52.5,586,51.5,586,48,579,47.5,573.5,49,572,47.5,573,48,571,46.5,571.5,47.5,572,47,574.5,43.5,573,47.5,576.5,47.5,579,46,579,47,581.5,45,583.5,46.5,585.5,46,587.5,46,586.5,47,586.5,48,589.5,46,594,45.5,590.5,43.5,597.5,42,597.5,42,596,41,597,43.5,592,41.5,595,41.5,592.5,40.5,595.5,40,594,39.5,591,41,587.5,39.5,588.5,39,591,39.5,593.5,38.5,594,39.5,596.5,37.5,597.5,37,596,37.5,598,36,599.5,35.5,597.5,36.5,590,35.5,595,35,590.5,35.5,595.5,34,599,33.5,595.5,33,599.5,32,600,30,593,30,596,28.5,595.5,30.5,600.5,28,600,28,598.5,28,600.5,27.5,599.5,26.5,601.5,26.5,593,25,595.5,25.5,592,24.5,601.5,23.5,601.5,23.5,595.5,23.5,600,22.5,601,22,599,21.5,600.5,21,598,21,601.5,19.5,595.5,20.5,592.5,18,591.5,17,588.5,17.5,591.5,20,593.5,16,599,9,601.5,5.5,605,5,608.5,6.5,612.5,5.5,613,7,614.5,4,617.5,3.5,619,4.5,618.5,3,620.5,4,620,1,621.5,0,625,-3,622.5,-0.5,625,-3.5,627,-11,629.5,-9.5,628.5,-9.5,626.5,-11,626,-12,630.5,-9.5,629,-12,631,-12,-12],[535,410,533.5,412,533,410,532.5,412.5,531,412.5,532,411.5,531.5,411,526.5,413.5,525,413.5,525,411.5,523,411.5,521.5,413,521,419,519.5,420,520,418.5,517,416.5,516.5,417,517,416,516,416,512.5,417,512,416,510.5,417.5,508,416,506.5,417.5,506,412.5,508,411,507,410.5,509.5,411,509.5,410,510.5,410.5,510,411,512,410.5,514.5,407,517.5,406,526,397.5,526,395,531.5,393,534,393.5,533.5,394.5,535,395,537,394,544.5,393.5,548,391.5,552,392,555.5,390,556.5,391.5,555,393.5,556,393,556.5,395,558.5,393,559,394.5,560.5,393.5,560,394.5,561.5,394.5,561.5,393,562.5,394,562.5,392,564,392.5,564.5,390.5,565,392,565.5,390,564,387,566,383,569,381,572.5,376,573,373.5,572,370,573,366.5,579.5,364.5,579,367.5,576,369.5,575,368.5,574,371,576.5,370.5,576,374.5,579.5,375.5,581,373,590,369.5,593.5,366.5,597,359.5,603.5,355,604,350.5,607.5,345,610.5,335,610.5,330,609,329,607,329.5,606.5,328,608.5,327.5,610,324,608.5,318.5,610.5,316,613,315.5,613.5,312,614.5,312,613,310.5,614,308.5,615,310,617,309.5,618,314.5,619,315,620,312.5,623,314.5,624.5,310.5,623.5,308.5,618.5,310.5,620.5,304.5,624.5,307.5,626.5,306,626,310,626.5,317.5,631,324,633,331,632.5,333.5,633,333,633.5,334,632,335.5,633.5,335.5,631.5,337.5,632.5,337.5,631,340,631.5,341,630.5,341,631,342,629.5,341.5,629.5,343,628.5,342.5,629,344.5,628,344,628,346.5,626.5,347.5,627.5,347.5,626.5,348.5,627.5,349.5,626.5,351,627.5,353,625,351,623.5,352.5,622.5,352,621,354.5,621.5,370,621,372.5,619,373.5,616.5,382.5,617.5,386.5,620,391,615.5,393.5,614.5,399,611.5,400,609,403,607,402.5,608.5,401.5,608.5,398,607.5,397,611,393.5,610,392,607.5,393,607.5,392,607.5,394,606,395,606,397.5,607,398,606.5,399.5,605.5,399.5,605,397,600.5,398,599.5,401,600,403.5,598.5,407,596.5,407.5,595.5,406.5,596,402,597.5,401.5,596.5,400,593.5,400.5,589.5,406,590,407.5,582,406.5,576,408,576.5,406.5,579.5,406.5,579.5,405,576,405,575.5,403,575.5,406,574,405.5,574,400.5,572,402,570.5,406.5,575,410.5,574.5,412.5,572.5,411.5,568.5,414,567,415.5,567.5,417,565.5,418,564,422.5,561.5,425,558,423.5,557,421.5,557.5,421,553.5,418.5,555,414.5,554,412.5,557.5,409.5,558,406.5,553.5,407.5,550,405,547.5,405,545.5,406,544,406,545,406,543,408,541,408,542,408,541,410,539.5,410,538.5,409],[639,115,639,116,640,115.5,641,113,644.5,117.5,642.5,121.5,645,125.5,644,126,645.5,126.5,645,128.5,646.5,129,648,136,647.5,142.5,646.5,144,647,140.5,645.5,144,645.5,149.5,648,153.5,646.5,156,648,156.5,648.5,154.5,649,156.5,649.5,159,648.5,159,649.5,161,650,159.5,650.5,160.5,653,174,655.5,178.5,660,192.5,663.5,195.5,664,199,661.5,194.5,656,190,647,188,648,189,651.5,189,646,190,644,192,644,195,639,208.5,639,212,641,217,644.5,219.5,646,227.5,648.5,227.5,646.5,226.5,646.5,226,650,226.5,651.5,232.5,649,238,648.5,230,642,229.5,641,227.5,640,227.5,637.5,230,633.5,239.5,632,237.5,630.5,230.5,633.5,222.5,632.5,214.5,635,209,634.5,203.5,631,197,632.5,194.5,634,187,634.5,177.5,633,170.5,636,162,633.5,157,629,153,630.5,153,628.5,151,628.5,144.5,631,140.5,632,134,630,128.5,635.5,126.5,636,128.5,638,128.5,640.5,126.5,638.5,126,638.5,124.5,642,124,641,121.5,639.5,124,641,120,636,115],[675.5,277,673,280.5,668.5,281,669,281.5,667,282,667,283,664.5,282,664,284,659,283,654,285,648,293,647,299,630.5,289,626.5,289.5,621,293.5,618.5,289.5,615.5,289,613.5,291.5,613.5,294,616,296,618,295.5,623.5,300.5,621.5,302,618,301.5,617.5,300.5,615,302.5,615,304.5,612.5,306.5,610.5,305.5,609.5,304,611.5,298,607.5,294,608,288.5,612,285.5,613,286.5,616,283,613.5,279,615.5,277.5,619,280,621.5,279.5,623.5,281,626,278,625,272,628.5,269,629,264,630.5,259,630,255,628,250,629,246.5,630.5,247,632,245.5,644,259.5,648.5,263,653,265,652,265.5,652.5,266.5,657,266,657.5,267.5,658.5,266,660,268.5,664.5,269,671,263,671,264.5,667.5,271.5,671.5,278.5,670,278,673,279.5,673.5,278],[515,439,511.5,455.5,508.5,454.5,507.5,456,509,457,503.5,461,505,456.5,504,453,503,452.5,505,453,505,450.5,503.5,450.5,502,453.5,503.5,457,503,459,501.5,457.5,498.5,457.5,497.5,455,499,455.5,500,453,498,449.5,499,449,498,445,500,444.5,502,441.5,504,436.5,501.5,437,503.5,436,503,434.5,501,432.5,501,430,499,428.5,497.5,429.5,498.5,432,497.5,433.5,500,433.5,500,436,498,437.5,498.5,435,497,434.5,493,438,494.5,435.5,492,432.5,492.5,430,494,431.5,494,433.5,496,433.5,495.5,431,491,428.5,491.5,426,492.5,425.5,494.5,427.5,493.5,424.5,494.5,425,494.5,423,496.5,425,498,423.5,497,423,498.5,421.5,499.5,423,500.5,422.5,500.5,421.5,499.5,421.5,501,421,501.5,418.5,504.5,417.5,506.5,418,507.5,417,507,419.5,508.5,422,511.5,423,513.5,421.5,515,421.5,516,424,514.5,426,513.5,426,513.5,427.5,518,427.5,517,429.5,519,430,518,431.5,520,432.5],[404,551,403,553.5,403.5,556.5,400.5,564,398,578,393,587,392,596.5,390.5,595.5,389.5,590.5,385.5,586.5,384,579.5,383,579.5,384,570,394.5,549.5,398.5,548.5,398.5,546.5,400.5,546,401.5,548,404,548.5,405,550.5],[280,629.5,278.5,631.5,277.5,630.5,275,637,274,637,275,638,275,637,273.5,642,274,642.5,274,641,274.5,642.5,269,646.5,269,648.5,268,648.5,268.5,647.5,265.5,648.5,265,651.5,263.5,652,263.5,650.5,262.5,651.5,262,650,259,650,258.5,649,253.5,646.5,253,635.5,257.5,630.5,260.5,629,260,627.5,259,628.5,260.5,626,262.5,627,263.5,627,263,625.5,265.5,624.5,266.5,625.5,268,624.5,268.5,626,270.5,623.5,272.5,624,273,625.5,273,623.5,275.5,626,275,623.5,276,622,277.5,624.5,279,624.5],[549.5,419,545,423,543.5,428,541,424,538.5,423.5,533.5,426,533,429,530.5,431.5,530.5,435.5,529.5,434.5,526,435,527,433,524.5,433,524.5,431,523.5,431,524.5,429.5,523.5,428.5,524.5,429,525,428,525,427,523,426.5,523.5,425,519,426.5,526.5,421,529,414.5,532,417.5,536,417,537.5,415.5,536.5,412.5,538.5,413,541,411,543.5,411,546.5,413.5,549,413,548.5,416],[408.5,648.5,407.5,652,388,652,388.5,647,391.5,645,392.5,646,395.5,645,401,649.5,401,649,405,650,407,646.5],[710,247,710.5,248,704,250,700,253.5,697,253,697,254.5,692,259.5,689,261.5,688,261.5,689,258.5,689.5,259.5,689.5,258,691,258.5,692,257.5,691,255.5,692,256,695,253.5,695.5,252,696.5,252,700,250,700.5,247,702,249.5,704.5,249,709.5,245.5,711,246],[587.5,103.5,589.5,104,584,110,581.5,106.5,578.5,108,582.5,101.5,586.5,102.5,586,104.5],[461.5,424.5,460,427,457.5,428,453.5,428.5,452.5,427.5,453.5,425,456,423.5,459.5,423],[683.5,261.5,685,261.5,684.5,262.5,679.5,264,673.5,270,673,273,673,272,672,272,671.5,270.5,675.5,267,679.5,260.5],[727.5,235,730.5,235,726,239.5,719.5,244,717.5,244.5,720,240.5],[403.5,452,405,453.5,403,454.5,395.5,449.5,398,449],[477,523.5,475,527,471.5,529,472.5,531,471.5,530.5,471,533.5,469.5,534,470,529,473,527,472,525,474,526,476.5,522.5],[50,587.5,50.5,592.5,48,595,48.5,588.5,47,586,47.5,583.5,48,583],[592.5,356,594,356,593,358.5,589.5,360,591,357.5,590,357,591,354.5,593,352.5],[493,499,490,501.5,489,504,486.5,502,488,502,487.5,501,492,498.5,492,499.5,492.5,498],[553,407.5,552,411,552.5,412.5,550,413.5,549.5,411.5],[498,438,498.5,441.5,496,443.5,495.5,442.5,497,441.5,496,441,496,438.5],[578,103,576.5,105.5,572,106],[86,633.5,84,635.5,82.5,632,83.5,631],[504,470.5,501.5,472.5,500.5,470,502,469],[490,407.5,488.5,412,488.5,411,487.5,411.5,488,408,489.5,406],[749,221.5,745,226.5,743.5,226.5],[508,463.5,508,467,507,470.5,506,471,506,469],[409,475.5,408.5,477,405.5,476,404.5,474],[83.5,642.5,83.5,644,82.5,644,80.5,641.5,82,641],[482,403.5,480,406,480.5,404,479.5,404.5,479,403.5,480.5,403.5,481.5,401],[483.5,436.5,482,438,480,437,481,434.5,482.5,434.5],[455,409,453,411.5,452,410.5,453.5,408],[474,404.5,474,406,472.5,405,472,406,471.5,403.5,472.5,402.5,472.5,404],[688.5,270,688.5,271,685,272,685,271],[54,589.5,54.5,591.5,52.5,593.5,53,589],[456.5,363,455,362.5,455,360,456.5,360.5],[63,598.5,63.5,602,62,602.5,62,599,62.5,599.5],[488.5,412.5,488,414.5,486.5,415,487,411.5],[534.5,383,534,384.5,532.5,384,533.5,382],[425.5,559.5,427,559.5,426.5,561.5,424,561],[380.5,542.5,380.5,543.5,379,544,378.5,543,380,542.5,379.5,540.5],[274.5,609,274.5,610.5,273.5,609.5,271.5,610,273,608.5],[484.5,508.5,484,510.5,483.5,507.5],[625,250.5,624,251.5,623,250,623.5,249.5],[501,438.5,500.5,440.5,499,440.5,498.5,439.5],[241,606.5,238.5,609,239.5,605.5],[18.5,599.5,19.5,597,19.5,600.5],[431.5,556.5,430.5,560,429.5,560,428.5,558.5,430,558.5],[486,431.5,487,431.5,485.5,434,484.5,432,486,429],[491,425.5,490,428.5,488.5,429]].map((f) => { const P = []; for (let i = 0; i < f.length; i += 2) P.push([f[i], f[i + 1]]); return P; });
const WD_LAND = WD_LANDS[0], WD_ISL = WD_LANDS.slice(1);
const WD_LL = (lon, lat) => [Math.round(462 + (lon - 127) * 14.86 * Math.cos(40 * Math.PI / 180)), Math.round(372 + (37 - lat) * 14.86)];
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
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 증거는 꾸민 예시예요.',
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
    if (fx > 425 && fx < 505 && fy > 330 && fy < 440) return 'KOR'; return (fy < WD_MID ? 'N' : 'S') + (WD_LANDAT(fx, fy) ? 'L' : 'S'); },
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
    const kp = M(WD_LL(124.2, 35.6)); text('한반도', kp[0], kp[1], '#fff', 15, 'center');
    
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

/* ---------- 날씨와 기후 변화 12차시 · 비 오는 마을 찍기 (확신 걸기) ----------
   위에서 본 지도에 전선 하나와 마을 8곳이 나옴. 지금 비가 오는 마을을 모두 눌러 고르고 [확인]을 누름.
   진행 방향은 화살표 없이 기호(삼각형 · 반원)가 가리키는 쪽으로 읽어야 함. 방향 · 위치는 판마다 바뀜.
   한랭 전선: 전선 뒤쪽 좁은 곳(가까운 마을)에 강한 비 · 온난 전선: 전선 앞쪽 넓은 곳에 약한 비.
   모두 맞히면 +2점, 하나라도 틀리면 −1점(0점 아래로는 안 내려감). 확인하면 그 판의 단면 그림이 지도 아래에 나와 왜 그런지 보여 줌.
   60초. 맨 처음 한 판은 연습(기록 없음).
   확신 카드(맞으면 크게 얻고 틀리면 더 잃음)는 공통 틀(games-head.js) 반영 대기라, 지금은 걸지 않고 기본 점수만 셈.
   지도와 단면은 간단히 그렸고, 단면의 높이는 크게 과장함. 비 구역의 폭은 비교용 모형. */
const RN_TX = [100, 228, 356, 484, 612, 740, 868, 996];   /* 마을 x 자리 (지도와 단면이 같은 가로 눈금) */
const RN_MY0 = 58, RN_MY1 = 330, RN_TY = 236;              /* 지도 위아래 · 마을 줄 높이 */
const RN_SY0 = 346, RN_GY = 596;                           /* 단면 판 위 · 땅 */
const RN_CW = 170, RN_WW = 420;                            /* 비 구역 폭: 한랭(뒤쪽) · 온난(앞쪽) */
const RN_STAT = { c: 0, cx: 0, w: 0, wx: 0 };               /* 판 수 · 틀린 수 (결과 카드 약한 유형) */
const RN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const RNS = { gate: true, id: 'rain', n: 12, title: '비 오는 마을 찍기', link: '12차시 전선',
  how: '지도에 전선 하나와 마을 8곳이 있어요. 기호의 삼각형이나 반원이 가리키는 쪽이 전선이 움직이는 쪽이에요. 지금 비가 오는 마을을 모두 눌러 고르고 [확인]을 눌러요. 모두 맞히면 2점, 틀리면 1점이 깎이고 그 판의 단면이 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 지도와 단면은 간단히 그렸고, 단면의 높이는 크게 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기호가 가리키는 쪽을 먼저 보고, 한랭 전선이면 뒤쪽 가까운 마을만 골랐다. 온난 전선은 앞쪽으로 넓게 골라야 해서 다음엔 더 멀리까지 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  btn() { return { x: 896, y: 520, w: 176, h: 68 }; },
  init() {
    this.prac = !RNS._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { RN_STAT.c = RN_STAT.cx = RN_STAT.w = RN_STAT.wx = 0; }
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.lastK = null;
    this.newRound(); msg(this.prac ? '연습이에요(기록 없음). 비가 오는 마을을 모두 눌러 고르고 [확인]을 눌러요.' : '기호가 가리키는 쪽이 전선이 움직이는 쪽이에요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000), dt = Math.min(.05, raw); last = now; this.t += dt;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newRound(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '모두 맞힌 판 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '판'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RNS._pracDone) return; RNS._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  ans(x) { const d = (x - this.xf) * this.dir; return this.k === 'C' ? (d <= 0 && d >= -RN_CW) : (d >= 0 && d <= RN_WW); },
  newRound() {
    /* 종류는 섞되 같은 판이 세 번 이어지지 않게 · 마을이 비 구역 경계에 너무 가깝지 않게 */
    let k = Math.random() < .5 ? 'C' : 'W'; if (this.lastK && this.lastK[0] === k && this.lastK[1] === k) k = k === 'C' ? 'W' : 'C';
    this.lastK = [k, (this.lastK || [])[0]];
    let xf, dir, ok = false, n = 0;
    while (!ok && n++ < 200) {
      dir = Math.random() < .5 ? 1 : -1; xf = 170 + Math.random() * 760;
      const edge = k === 'C' ? [xf, xf - dir * RN_CW] : [xf, xf + dir * RN_WW];
      const clear = RN_TX.every((x) => Math.abs(x - xf) > 46 && Math.abs(x - edge[1]) > 30);
      this.k = k; this.dir = dir; this.xf = xf;
      const m = RN_TX.filter((x) => this.ans(x)).length;
      ok = clear && m >= 1 && m <= 5 && RN_TX.some((x) => !this.ans(x));
    }
    this.sel = RN_TX.map(() => false); this.res = null; this.pause = 0; this.round++;
  },
  check() {
    if (this.res || this.pause > 0) return;
    if (!this.sel.some(Boolean)) { msg('비가 오는 마을을 한 곳 이상 눌러 고르고 [확인]을 눌러요.', 'no'); return; }
    const right = RN_TX.map((x) => this.ans(x)), good = right.every((a, i) => a === this.sel[i]);
    const name = this.k === 'C' ? '한랭 전선' : '온난 전선', why = this.k === 'C' ? '뒤쪽 좁은 곳에 강한 비' : '앞쪽 넓은 곳에 약한 비';
    this.res = { good: good, right: right };
    if (!this.prac) { if (this.k === 'C') { RN_STAT.c++; if (!good) RN_STAT.cx++; } else { RN_STAT.w++; if (!good) RN_STAT.wx++; } }
    if (good) { if (!this.prac) { this.score += 2; this.hit++; } msg('정답! ' + name + ' · ' + why + (this.prac ? '' : ' +2점'), 'ok'); this.pause = 1.9; }
    else {
      const miss = right.some((a, i) => a && !this.sel[i]), extra = right.some((a, i) => !a && this.sel[i]);
      let h = name + '이에요. ' + why + '가 와요.';
      if (extra && !miss) h += this.k === 'C' ? ' 너무 넓게 골랐어요.' : ' 전선 뒤쪽은 비가 그쳤어요.';
      else if (miss && !extra) h += this.k === 'C' ? ' 가까운 뒤쪽 마을을 더 봐요.' : ' 앞쪽으로 더 멀리까지 와요.';
      if (!this.prac) this.score = Math.max(0, this.score - 1);
      msg((this.prac ? '아쉬워요. ' : '아쉬워요, −1점. ') + h + ' 아래 단면을 봐요.', 'no'); this.pause = 3.4;
    }
  },
  down(e) {
    if (this.done) return; const p = this.p(e);
    if (this.res || this.pause > 0) return;
    const b = this.btn(); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.check(); return; }
    if (p.y > RN_MY0 && p.y < RN_MY1 + 6) { let bi = -1, bd = 64; RN_TX.forEach((x, i) => { const d = Math.abs(p.x - x); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0) this.sel[bi] = !this.sel[bi]; }
  },
  move() {}, up() {},
  front(x, y0, y1) { /* 위에서 본 지도의 전선 기호: 기호가 붙은 쪽 = 움직이는 쪽 */
    const C = this.k === 'C', col = C ? '#3d9bff' : '#ff5a4f', d = this.dir;
    cx.strokeStyle = col; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath();
    for (let y = y0; y <= y1; y += 6) { const xx = x + Math.sin(y * .03) * 6; if (y === y0) cx.moveTo(xx, y); else cx.lineTo(xx, y); } cx.stroke();
    cx.fillStyle = col;
    for (let y = y0 + 24; y < y1 - 10; y += 46) { const xx = x + Math.sin(y * .03) * 6;
      cx.beginPath();
      if (C) { cx.moveTo(xx, y - 13); cx.lineTo(xx + d * 22, y); cx.lineTo(xx, y + 13); }
      else cx.arc(xx, y, 13, d > 0 ? -Math.PI / 2 : Math.PI / 2, d > 0 ? Math.PI / 2 : Math.PI * 1.5);
      cx.closePath(); cx.fill(); }
  },
  house(x, y, i) {
    const s = this.sel[i], r = this.res;
    if (r && r.right[i]) { /* 정답 비 */
      const strong = this.k === 'C'; cx.fillStyle = 'rgba(200,210,222,.95)'; cx.beginPath(); cx.arc(x - 18, y - 70, 18, 0, 6.283); cx.arc(x + 4, y - 78, 22, 0, 6.283); cx.arc(x + 24, y - 68, 16, 0, 6.283); cx.fill();
      cx.strokeStyle = '#7fc4ff'; cx.lineWidth = strong ? 3 : 2; for (let j = 0; j < (strong ? 7 : 4); j++) { const rx = x - 26 + j * (strong ? 8.5 : 15), ry = y - 52 + ((this.t * 160 + j * 23) % 36); cx.beginPath(); cx.moveTo(rx, ry); cx.lineTo(rx - 3, ry + 10); cx.stroke(); } }
    cx.fillStyle = '#f3e6cf'; cx.fillRect(x - 22, y - 18, 44, 30); cx.fillStyle = '#c95a48'; cx.beginPath(); cx.moveTo(x - 28, y - 16); cx.lineTo(x, y - 40); cx.lineTo(x + 28, y - 16); cx.closePath(); cx.fill();
    cx.fillStyle = '#6b4a2f'; cx.fillRect(x - 6, y - 4, 12, 16);
    /* 번호 원 · 고른 마을은 노란 테와 「비!」 (색만으로 구분하지 않음) */
    cx.fillStyle = s ? '#ffd60a' : '#2c2c2e'; cx.beginPath(); cx.arc(x, y + 38, 20, 0, 6.283); cx.fill(); cx.strokeStyle = s ? '#fff' : '#636366'; cx.lineWidth = 3; cx.stroke();
    text(String(i + 1), x, y + 46, s ? '#000' : '#fff', 22, 'center');
    if (s) { cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; RN_RR(x - 52, y - 100, 104, 172, 16); cx.stroke(); text('비!', x + 34, y - 82, '#ffd60a', 18, 'center'); }
    if (r) { const a = r.right[i];
      if (s && !a) { cx.strokeStyle = '#ff6b6b'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(x - 20, y - 20); cx.lineTo(x + 20, y + 20); cx.moveTo(x + 20, y - 20); cx.lineTo(x - 20, y + 20); cx.stroke(); }
      if (!s && a) { cx.setLineDash([8, 6]); cx.strokeStyle = '#ffb347'; cx.lineWidth = 4; RN_RR(x - 52, y - 100, 104, 172, 16); cx.stroke(); cx.setLineDash([]); text('놓침', x, y - 106, '#ffb347', 17, 'center'); } }
  },
  hsec(x) { /* 단면에서 땅 위 찬 공기 두께 (높이 크게 과장) */
    const d = (x - this.xf) * this.dir;
    if (this.k === 'C') { const b = -d; return b <= 0 ? 0 : 150 * (1 - Math.exp(-b * 2.6 / 150)); }
    return d <= 0 ? 0 : 175 * (1 - Math.exp(-d * .42 / 175));
  },
  section() {
    const C = this.k === 'C', y0 = RN_SY0, gy = RN_GY;
    cx.save(); RN_RR(16, y0, 1068, gy - y0 + 14, 14); cx.clip();
    const sg = cx.createLinearGradient(0, y0, 0, gy); sg.addColorStop(0, '#3a2b2b'); sg.addColorStop(1, '#5b4440'); cx.fillStyle = sg; cx.fillRect(16, y0, 1068, gy - y0);
    /* 찬 공기 */
    cx.beginPath(); cx.moveTo(16, gy); for (let x = 16; x <= 1084; x += 4) cx.lineTo(x, gy - this.hsec(x)); cx.lineTo(1084, gy); cx.closePath(); cx.fillStyle = 'rgba(60,125,225,.9)'; cx.fill();
    cx.setLineDash([9, 7]); cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.beginPath(); let st = false; for (let x = 16; x <= 1084; x += 4) { const h = this.hsec(x); if (h > .5) { if (!st) { cx.moveTo(x, gy - h); st = true; } else cx.lineTo(x, gy - h); } } cx.stroke(); cx.setLineDash([]);
    /* 구름과 비 */
    const rx0 = C ? Math.min(this.xf, this.xf - this.dir * RN_CW) : Math.min(this.xf, this.xf + this.dir * RN_WW), rx1 = C ? Math.max(this.xf, this.xf - this.dir * RN_CW) : Math.max(this.xf, this.xf + this.dir * RN_WW);
    if (C) { const cxm = this.xf - this.dir * 70; cx.fillStyle = 'rgba(214,220,230,.95)'; [[0, -170, 46], [-36, -140, 40], [34, -138, 40], [-10, -110, 44], [22, -92, 34], [-30, -96, 30], [0, -200, 30], [44, -184, 28]].forEach((b) => { cx.beginPath(); cx.arc(cxm + b[0], gy + b[1] - 40, b[2], 0, 6.283); cx.fill(); }); }
    else { cx.fillStyle = 'rgba(214,220,230,.9)'; for (let x = rx0; x <= rx1; x += 26) { const h = this.hsec(x); cx.beginPath(); cx.arc(x, gy - h - 30, 22, 0, 6.283); cx.fill(); } }
    cx.strokeStyle = 'rgba(160,210,255,.9)'; cx.lineWidth = C ? 3 : 2;
    for (let x = rx0 + 6; x < rx1; x += C ? 12 : 22) { const top = C ? gy - 150 : gy - this.hsec(x) - 14; for (let y = top + ((this.t * 220 + x * 3) % 34); y < gy - 4; y += 34) { cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 3, y + (C ? 14 : 9)); cx.stroke(); } }
    /* 따뜻한 공기 오르는 화살표 */
    const ax = C ? this.xf + this.dir * 30 : this.xf + this.dir * 120, ah = this.hsec(ax); arrow(ax + this.dir * 40, gy - ah - 26, ax - this.dir * (C ? -6 : 20), gy - ah - (C ? 120 : 70), '#ffb37a', 4);
    cx.restore();
    cx.fillStyle = '#5f8a46'; cx.fillRect(16, gy, 1068, 14);
    RN_TX.forEach((x) => { cx.fillStyle = '#f3e6cf'; cx.fillRect(x - 7, gy - 10, 14, 10); });
    const cold = this.k === 'C' ? this.xf - this.dir * 330 : this.xf + this.dir * 330, warm = this.xf + (this.k === 'C' ? 1 : -1) * this.dir * 300;
    text('찬 공기', Math.max(80, Math.min(1020, cold)), gy - 16, '#e6f2ff', 20, 'center');
    text('따뜻한 공기', Math.max(90, Math.min(1010, warm)), y0 + 84, '#ffd0a8', 20, 'center');
    text((C ? '한랭 전선' : '온난 전선') + ' 단면 · ' + (C ? '뒤쪽 좁은 곳에 강한 비' : '앞쪽 넓은 곳에 약한 비'), 30, y0 + 28, '#fff', 19, 'left');
    text('옆에서 본 단면 · 높이 크게 과장', 1072, y0 + 28, 'rgba(255,255,255,.75)', 15, 'right');
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '판 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    /* 위에서 본 지도 */
    cx.fillStyle = '#4f7a45'; RN_RR(16, RN_MY0, 1068, RN_MY1 - RN_MY0, 14); cx.fill();
    cx.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 9; i++) { cx.beginPath(); cx.ellipse(60 + i * 128, 110 + (i % 3) * 60, 50, 18, 0, 0, 6.283); cx.fill(); }
    text('위에서 본 지도', 30, RN_MY0 + 28, 'rgba(255,255,255,.85)', 17, 'left');
    this.front(this.xf, RN_MY0 + 8, RN_MY1 - 8);
    RN_TX.forEach((x, i) => this.house(x, RN_TY, i));
    if (this.res) { const nm = this.k === 'C' ? '한랭 전선' : '온난 전선', lx = Math.max(110, Math.min(990, this.xf + this.dir * 70)); RN_RR(lx - 76, RN_MY0 + 12, 152, 38, 10); cx.fillStyle = 'rgba(10,14,22,.9)'; cx.fill(); text(nm, lx, RN_MY0 + 38, this.k === 'C' ? '#9fd0ff' : '#ffb3a8', 20, 'center'); }
    /* 아래: 확인 전에는 안내와 [확인], 확인 뒤에는 단면 */
    if (this.res) this.section();
    else {
      cx.fillStyle = '#1c1c1f'; RN_RR(16, RN_SY0, 1068, RN_GY - RN_SY0 + 14, 14); cx.fill();
      text('지금 비가 오는 마을을 모두 눌러 고른 뒤 [확인]을 눌러요.', 40, RN_SY0 + 56, '#fff', 26, 'left');
      text('기호의 삼각형이나 반원이 가리키는 쪽이 전선이 움직이는 쪽이에요.', 40, RN_SY0 + 104, '#c7c7cc', 21, 'left');
      text('한 번 더 누르면 고르기를 풀어요.', 40, RN_SY0 + 142, '#8e8e93', 19, 'left');
      const nsel = this.sel.filter(Boolean).length; text('고른 마을 ' + nsel + '곳', 40, RN_SY0 + 214, '#ffd60a', 24, 'left');
      const b = this.btn(); cx.fillStyle = nsel ? '#0A84FF' : '#3a3a3c'; RN_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); text('확인', b.x + b.w / 2, b.y + 45, '#fff', 30, 'center');
    }
    cx.restore();
  }
};
/* 결과 카드: 어느 전선에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rain = function () {
  const rc = RN_STAT.c ? RN_STAT.cx / RN_STAT.c : 0, rw = RN_STAT.w ? RN_STAT.wx / RN_STAT.w : 0;
  if (!RN_STAT.cx && !RN_STAT.wx) return { hint: '기호를 먼저 보고 움직이는 쪽을 정한 뒤, 앞쪽인지 뒤쪽인지 확인해요.' };
  return rc >= rw ? { weak: '한랭 전선 · 뒤쪽 좁은 곳', hint: '한랭 전선은 전선면이 가팔라서, 전선이 지나간 뒤쪽 가까운 마을에만 강한 비가 와요.' }
    : { weak: '온난 전선 · 앞쪽 넓은 곳', hint: '온난 전선은 전선면이 완만해서, 전선이 오기 전 앞쪽 넓은 곳에 약한 비가 오래 와요.' };
};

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

/* ---------- 날씨와 기후 변화 14차시 · 내일 소풍 예보 대작전 (반 협동 보스전) ----------
   반 전체가 「먹구름 대왕」 한 마리와 싸운다. 한 문제 = 예시 날씨 자료 한 장(일기도 · 위성 영상(가시) · 레이더 영상 중 하나)과 도시 네 곳.
   자료에서 물음에 맞는 도시를 고르면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 위성 영상과 레이더 영상을 함께 보는 문제가 나온다:
   「두꺼운 구름이 덮였지만 비는 오지 않는 도시는?」 → 구름은 위성, 비는 레이더로 읽어야 풀린다.
   모둠(가 ▲ · 나 ● · 다 ■)마다 첫 자료가 달라서, 반 전체가 세 자료를 고루 읽는다(한 문제마다 자료가 돌아감).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수(마지막 한 방 문제는 2점). 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   자료는 모두 꾸민 예시 날씨 · 지도는 실제 해안선. 풍향·풍속 기호, 강수량 수치, 전선은 다루지 않음. */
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
  how: '반 전체가 먹구름 대왕과 싸워요. 왼쪽 자료(일기도 · 위성 영상 · 레이더 영상 중 하나)를 읽고, 질문에 맞는 도시를 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 위성과 레이더를 함께 보는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 날씨 자료는 꾸민 예시예요.',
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

/* ---------- 날씨와 기후 변화 2차시 · 목표 온도 ----------
   적외선등을 끌어 컵과의 거리(10~50 cm)를 바꾼다. 컵 온도가 더 변하지 않을 때(흡수 = 방출, 복사 평형)
   그 온도가 목표 온도 ±0.6 ℃ 안이면 +1점. 60초. 등은 계속 켜져 있다.
   모형은 wx2-core.js 와 같음: 방출 ∝ (T(K))^4, 흡수 = 주변 1 + 등 0.083×(20/d)^1.5. 시간은 아주 빠르게(과장). */
const TG_K0 = 298.15, TG_E = (T) => Math.pow((T + 273.15) / TG_K0, 4), TG_L = (d) => 0.083 * Math.pow(20 / d, 1.5);
const TG_EQ = (d) => TG_K0 * Math.pow(1 + TG_L(d), .25) - 273.15;
const TGT = { gate: true, id: 'target', n: 2, title: '목표 온도', link: '2차시 복사 평형',
  how: '적외선등을 좌우로 끌어 컵과의 거리를 바꿔요. 컵의 온도가 더 변하지 않을 때(흡수 = 방출) 그 온도가 목표 온도와 같으면 1점이에요. 60초 동안 계속돼요. 시간은 아주 빠르게 돌아가요.',
  note: '기록 기준: 목표 온도에서 평형을 만든 횟수예요. 많을수록 위예요.',
  better: 'high', fmt: (v) => v + '번', ph: '예) 등을 너무 가까이 두면 평형 온도가 높아졌어요. 다음엔 목표가 낮으면 먼저 멀리 둘래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.left = 60; this.T = 25; this.d = 50; this.hold = 0; this.still = 0; this.flash = 0; this.miss = ''; this.tgt = TG_EQ(50); this.newTarget(); this.drag = null; this.t = 0; msg('');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok, '목표 온도 평형 ' + this.ok + '번'); return false; }
      this.tick(dt); this.draw(); }); },
  newTarget() { const prev = this.tgt; let v = prev; for (let k = 0; k < 30 && Math.abs(v - prev) < 2; k++) { const d = 11 + Math.floor(Math.random() * 35); v = Math.round(TG_EQ(d) * 2) / 2; } this.tgt = v; this.hold = 0; this.still = 0; this.miss = ''; },
  net() { return 1 + TG_L(this.d) - TG_E(this.T); },
  tick(dt) {
    const sp = 4.6, n = 6; for (let i = 0; i < n; i++) this.T += this.net() * 12.42 * sp * dt / n;     /* 시간 상수 약 1.3초 */
    const rate = Math.abs(this.net() * 12.42);           /* 1분에 몇 ℃ 변하는지(모형 시간) */
    if (this.flash > 0) this.flash -= dt;
    if (this.drag) { this.hold = 0; this.still = 0; return; }
    if (rate < .04) { this.still += dt;
      if (Math.abs(this.T - this.tgt) <= .6) { this.hold += dt; if (this.hold > .5) { this.ok++; this.flash = 1; msg('흡수 = 방출! ' + this.T.toFixed(1) + ' ℃에서 평형이에요. 다음 목표!', 'ok'); this.newTarget(); } }
      else if (this.still > .6 && !this.miss) { this.miss = this.T > this.tgt ? '높아요' : '낮아요'; msg('온도가 ' + this.T.toFixed(1) + ' ℃에서 일정해졌어요 · 목표보다 ' + this.miss, 'no'); }
    } else { this.still = 0; this.hold = 0; }
  },
  lampX() { return 520 - this.d * 8; },
  down(e) { if (this.done) return; const p = pt(e), lx = this.lampX(); if (p.x > lx - 110 && p.x < lx + 30 && p.y > 150 && p.y < 420) { this.drag = { dx: lx - p.x }; this.miss = ''; } },
  move(e) { if (!this.drag) return; const p = pt(e); this.d = Math.max(10, Math.min(50, Math.round((520 - (p.x + this.drag.dx)) / 8))); },
  up() { this.drag = null; },
  wave(x1, y1, x2, y2, col, w, ph) { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = 14, n = Math.floor((L - h) / 3);
    cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); for (let i = 0; i <= n; i++) { const s = i * (L - h) / n, o = Math.sin(s * .32 - ph) * 5 * Math.min(1, s / 12); const x = x1 + ux * s - uy * o, y = y1 + uy * s + ux * o; i ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke();
    const bx = x2 - ux * h, by = y2 - uy * h; cx.fillStyle = col; cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(bx - uy * 8, by + ux * 8); cx.lineTo(bx + uy * 8, by - ux * 8); cx.fill(); },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, W, H);
    const lx = this.lampX(), cy = 300, rate = this.net() * 12.42;
    // 탁자 · 자
    cx.fillStyle = '#7a5a3c'; cx.fillRect(40, 380, 600, 14);
    cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(120, 418); cx.lineTo(520, 418); cx.stroke();
    for (let k = 10; k <= 50; k += 10) { const x = 520 - k * 8; cx.beginPath(); cx.moveTo(x, 418); cx.lineTo(x, 406); cx.stroke(); text(String(k), x, 444, '#c8d2dc', 20, 'center'); }
    text('cm', 528, 444, '#c8d2dc', 20, 'left');
    // 적외선
    cx.globalAlpha = Math.min(1, .35 + TG_L(this.d) * 3); [-24, 0, 24].forEach((o, i) => this.wave(lx + 6, cy + o, 512, cy + o * .8, '#ff7a2a', 2 + TG_L(this.d) * 14, this.t * 6 + i)); cx.globalAlpha = 1;
    const e = TG_E(this.T), el = 30 + (e - 1) * 300; cx.globalAlpha = .85;
    [[0, -1], [1, -.5], [1, .2]].forEach((v, i) => { const L = Math.hypot(v[0], v[1]), sx = v[0] ? 590 : 555, sy = v[0] ? 300 + i * 20 : 232; this.wave(sx, sy, sx + v[0] / L * el, sy + v[1] / L * el, '#4fb4ff', 2 + (e - 1) * 30, this.t * 6 + i); });
    cx.globalAlpha = 1;
    // 컵
    cx.fillStyle = '#1b1c1f'; cx.beginPath(); cx.roundRect(520, 270, 70, 110, 8); cx.fill(); cx.fillStyle = '#2b2c30'; cx.beginPath(); cx.roundRect(514, 260, 82, 12, 5); cx.fill();
    cx.strokeStyle = '#c8ccd2'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(569, 340); cx.lineTo(569, 200); cx.stroke();
    cx.fillStyle = '#0d1117'; cx.beginPath(); cx.roundRect(500, 140, 140, 56, 12); cx.fill(); text(this.T.toFixed(1) + ' ℃', 570, 180, '#7cf29a', 32, 'center');
    // 등
    cx.fillStyle = '#5b6670'; cx.fillRect(lx - 56, cy + 10, 10, 380 - cy - 10); cx.fillRect(lx - 86, 370, 70, 10);
    cx.fillStyle = this.drag ? '#ffd60a' : '#8f9aa6'; cx.beginPath(); cx.moveTo(lx - 66, cy - 22); cx.lineTo(lx, cy - 56); cx.lineTo(lx, cy + 56); cx.lineTo(lx - 66, cy + 22); cx.closePath(); cx.fill();
    cx.fillStyle = '#ff5a2a'; cx.beginPath(); cx.ellipse(lx - 4, cy, 9, 52, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(10,14,22,.85)'; cx.beginPath(); cx.roundRect((lx + 520) / 2 - 50, 196, 100, 40, 10); cx.fill(); text(this.d + ' cm', (lx + 520) / 2, 225, '#ffd60a', 26, 'center');
    if (!this.drag && this.ok === 0 && this.t < 6) text('↔ 등을 끌어요', lx - 34, 130, '#FFD60A', 24, 'center');
    // 막대
    const X0 = 110, U = 180, K = 820, a1 = TG_L(this.d) * K, ew = U + (e - 1) * K;
    text('흡수', 40, 497, '#ffd9b0', 24, 'left'); cx.fillStyle = '#6b7682'; cx.fillRect(X0, 474, U, 32); cx.fillStyle = '#ff7a2a'; cx.fillRect(X0 + U + 2, 474, a1, 32);
    text('방출', 40, 547, '#bfe6ff', 24, 'left'); cx.fillStyle = '#3aa0e8'; cx.fillRect(X0, 524, ew, 32);
    const eq = Math.abs(rate) < .04, st = eq ? '흡수 = 방출 · 온도 일정' : rate > 0 ? '흡수 > 방출 · 온도 오름' : '흡수 < 방출 · 온도 내림';
    text(st, 40, 590, eq ? '#7cf29a' : rate > 0 ? '#ffb067' : '#8fd0ff', 24, 'left');
    text('막대 차이 과장 · 시간 아주 빠르게', 640, 590, '#a1a1a8', 18, 'right');
    // 목표 · 온도계
    cx.fillStyle = this.flash > 0 ? 'rgba(48,209,88,.3)' : '#1c1c1f'; cx.beginPath(); cx.roundRect(690, 60, 380, 120, 20); cx.fill();
    text('목표 온도', 720, 100, '#c8d2dc', 24, 'left'); text(this.tgt.toFixed(1) + ' ℃', 1050, 156, '#FFD60A', 56, 'right');
    const ty = (T) => 540 - (T - 24) / 18 * 320, tx = 880;
    cx.fillStyle = 'rgba(255,214,10,.28)'; cx.fillRect(tx - 60, ty(this.tgt + .6), 120, ty(this.tgt - .6) - ty(this.tgt + .6));
    cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(tx - 60, ty(this.tgt)); cx.lineTo(tx + 60, ty(this.tgt)); cx.stroke(); text('목표', tx + 66, ty(this.tgt) + 8, '#FFD60A', 20, 'left');
    cx.fillStyle = 'rgba(255,255,255,.14)'; cx.beginPath(); cx.roundRect(tx - 14, 206, 28, 350, 14); cx.fill();
    const tc = Math.max(24, Math.min(42, this.T)); cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.roundRect(tx - 8, ty(tc), 16, 556 - ty(tc), 8); cx.fill(); cx.beginPath(); cx.arc(tx, 566, 20, 0, 6.2832); cx.fill();
    for (let T = 25; T <= 40; T += 5) { cx.fillStyle = 'rgba(255,255,255,.6)'; cx.fillRect(tx - 34, ty(T) - 1, 14, 3); text(String(T), tx - 40, ty(T) + 7, '#c8d2dc', 18, 'right'); }
    if (eq) { cx.fillStyle = 'rgba(48,209,88,.9)'; cx.beginPath(); cx.roundRect(950, 300, 120, 50, 12); cx.fill(); text('평형', 1010, 335, '#04210d', 26, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(40, 606, 1020, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(40, 606, 1020 * this.left / 60, 10);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '평형 성공 <b>' + this.ok + '</b>');
  } };

/* ---------- 날씨와 기후 변화 3차시 · 더 따뜻한 세계는? ----------
   두 세계(대기 있음/없음, 태양까지 가까움/같음/멂)를 보고 평균 온도가 더 높은 쪽을 누른다. 똑같으면 「같아요」.
   맞으면 +1, 틀리면 −1 · 60초. 대기와 거리 판단이 엇갈려 답이 정해지지 않는 짝(가깝지만 대기 없음 ↔ 멀지만 대기 있음)은 내지 않음.
   온실 기체 양이 많아지는 경우(다음 차시)는 다루지 않음. 그림 크기·거리 비율 아님 */
const WRM = { gate: true, id: 'warm', n: 3, title: '더 따뜻한 세계는?', link: '3차시 온실 효과',
  how: '두 세계를 보고 평균 온도가 더 높은 쪽을 눌러요. 똑같다면 가운데 「같아요」를 눌러요. 60초 동안 계속돼요. 그림 크기와 거리는 실제 비율이 아니에요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 거리만 보고 골랐다가 틀렸어요. 다음엔 대기가 있는지 먼저 볼래요.',
  ui() { return ''; },
  /* 세계: a = 대기 있음(true/false), d = 태양까지 거리(0 가까움, 1 보통, 2 멂) */
  make() {
    const r = Math.random(), A = Math.random() < .5;
    let L, R, ans, why;
    if (r < .4) { const d = Math.floor(Math.random() * 3); L = { a: true, d }; R = { a: false, d }; ans = 0; why = '거리가 같으면 대기가 있는 쪽이 더 따뜻해요. 대기가 지표에서 나온 에너지를 흡수했다가 지표로도 다시 내보내니까요.'; }
    else if (r < .7) { const a = Math.random() < .5, d1 = Math.floor(Math.random() * 2); L = { a, d: d1 }; R = { a, d: d1 + 1 }; ans = 0; why = '대기 조건이 같으면 태양에 더 가까운 쪽이 태양 에너지를 더 많이 받아 더 따뜻해요.'; }
    else if (r < .85) { const d = Math.floor(Math.random() * 3), a = Math.random() < .5; L = { a, d }; R = { a, d }; ans = 2; why = '대기도 거리도 같으면 평균 온도도 같아요.'; }
    else { L = { a: true, d: 0 }; R = { a: false, d: 1 + Math.floor(Math.random() * 2) }; ans = 0; why = '더 가깝고 대기도 있으니 더 따뜻해요.'; }
    if (A && ans === 0) { const t = L; L = R; R = t; ans = 1; }
    return { L, R, ans, why };
  },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.flash = 0; this.q = this.make(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); this.left -= dt; last = now; if (this.flash > 0) this.flash -= dt;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  hit(x, y) { if (y > 110 && y < 520) { if (x > 30 && x < 450) return 0; if (x > 650 && x < 1070) return 1; } if (x > 465 && x < 635 && y > 260 && y < 380) return 2; return -1; },
  down(e) { if (this.done) return; const p = pt(e), k = this.hit(p.x, p.y); if (k < 0) return;
    const good = k === this.q.ans; good ? this.ok++ : this.no++; this.good = good; this.flash = .35; this.fk = k;
    this.fb = (good ? '정답! ' : '아쉬워요. ') + this.q.why; msg(this.fb, good ? 'ok' : 'no'); this.q = this.make(); },
  world(x0, w, o, hl) {
    cx.fillStyle = hl ? '#3a3200' : '#101a28'; cx.beginPath(); cx.roundRect(x0, 110, w, 410, 22); cx.fill();
    if (hl) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 4; cx.stroke(); }
    const sr = [70, 48, 30][o.d], sx = x0 + 70, sy = 200;
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(sx, sy, sr, 0, 6.2832); cx.fill();
    const px = x0 + w - 130, py = 300, pr = 62;
    if (o.a) { const g = cx.createRadialGradient(px, py, pr * .9, px, py, pr * 1.35); g.addColorStop(0, 'rgba(100,190,255,.6)'); g.addColorStop(1, 'rgba(100,190,255,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, pr * 1.4, 0, 6.2832); cx.fill(); }
    cx.fillStyle = o.a ? '#2f6db0' : '#8e8e96'; cx.beginPath(); cx.arc(px, py, pr, 0, 6.2832); cx.fill();
    if (!o.a) { cx.fillStyle = 'rgba(70,70,80,.5)'; [[-.3, -.2, .2], [.3, .25, .15], [.1, -.45, .12]].forEach(([a, b, r]) => { cx.beginPath(); cx.arc(px + a * pr, py + b * pr, r * pr, 0, 6.2832); cx.fill(); }); }
    text('대기 ' + (o.a ? '있음' : '없음'), x0 + w / 2, 440, o.a ? '#64d2ff' : '#ffb067', 30, 'center');
    text('태양까지 ' + ['가까움', '보통', '멂'][o.d], x0 + w / 2, 490, '#ffe680', 28, 'center');
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const f = this.flash > 0 ? this.fk : -1;
    text('평균 온도가 더 높은 쪽은?', 550, 82, '#fff', 34, 'center');
    this.world(30, 420, this.q.L, f === 0); this.world(650, 420, this.q.R, f === 1);
    cx.fillStyle = f === 2 ? '#3a3200' : '#2c2c2e'; cx.beginPath(); cx.roundRect(465, 260, 170, 120, 20); cx.fill(); cx.strokeStyle = f === 2 ? '#FFD60A' : '#48484a'; cx.lineWidth = 3; cx.stroke();
    text('같아요', 550, 332, '#fff', 32, 'center');
    text('그림 크기·거리 비율 아님', 1070, 556, '#a1a1a8', 18, 'right');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(30, 586, 1040, 14); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(30, 586, 1040 * this.left / 60, 14);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 날씨와 기후 변화 4차시 · 온난화 사슬 탐정 ----------
   사건 카드를 보고 원인 사슬 3칸(온실 기체 증가 → 평균 기온 상승 → 사건에 이어지는 변화)을 카드를 끌어 채운다.
   사슬을 다 채우면 +1, 함정 카드(태양이 가까워짐·오존층 구멍 등)를 칸에 놓으면 −1 · 60초 */
const CHN_EV = [
  ['해안 마을이 바닷물에 잠겨요', '빙하가 녹고 바닷물 부피가 늘어남', '바닷물이 증발해 줄어듦'],
  ['산호가 하얗게 변해요(백화)', '바닷물 온도가 높아짐', '바닷물이 차가워짐'],
  ['모기가 사는 곳이 넓어져요', '따뜻한 지역이 넓어짐', '겨울이 길고 추워짐'],
  ['가뭄과 큰 산불이 잦아져요', '증발이 늘어 땅이 메마름', '비가 고르게 자주 내림'],
  ['북극곰의 사냥터가 좁아져요', '극지방 바다 얼음이 녹음', '극지방에 눈이 많이 쌓임'],
  ['벚꽃이 피는 날이 빨라져요', '봄 기온이 일찍 올라감', '봄이 늦게 따뜻해짐'],
];
const CHN_TRAP = [
  ['태양이 지구에 가까워짐', '지구와 태양 사이 거리는 해마다 거의 같아요.'],
  ['오존층에 구멍이 생김', '오존층은 자외선을 막아요. 온난화의 주된 원인이 아니에요.'],
  ['태양에서 오는 에너지가 크게 늘어남', '태양에서 오는 에너지는 거의 그대로예요.'],
  ['지진이 자주 일어남', '지진은 땅속 힘 때문이에요. 기온과 관계없어요.'],
];
const CHN_A = '대기 중 온실 기체 증가', CHN_B = '지구 평균 기온 상승';
const CHN_SX = [24, 290, 556], CHN_SY = 250, CHN_SW = 236, CHN_SH = 110;
const CHN = { gate: true, id: 'chain', n: 4, title: '온난화 사슬 탐정', link: '4차시 지구 온난화와 환경 재난',
  how: '사건을 보고, 아래 카드를 끌어 원인 사슬 3칸을 순서대로 채워요. 함정 카드가 섞여 있어요. 60초 동안 계속돼요.',
  note: '기록 기준: 사슬을 다 채우면 +1, 함정 카드를 칸에 놓으면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 태양이 가까워짐 카드를 골랐어요. 다음엔 태양에서 오는 에너지는 그대로라는 걸 먼저 떠올릴래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = CHN_EV.slice().sort(() => Math.random() - .5); this.k = 0; this.wait = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '완성한 사슬 ' + this.ok + '개 · 함정 ' + this.no + '번'); return false; } this.draw(); }); },
  next() {
    if (this.k > 0 && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5);
    const e = this.pool[this.k++ % this.pool.length], tr = CHN_TRAP.slice().sort(() => Math.random() - .5).slice(0, 2);
    this.ev = e; this.slot = [null, null, null];
    const cards = [{ t: CHN_A, s: 0 }, { t: CHN_B, s: 1 }, { t: e[1], s: 2 }, { t: e[2], s: -1, why: '기온이 오르면 오히려 일어나기 어려운 일이에요.' }, { t: tr[0][0], s: -1, why: tr[0][1] }, { t: tr[1][0], s: -1, why: tr[1][1] }].sort(() => Math.random() - .5);
    cards.forEach((c, i) => { c.hx = 24 + (i % 3) * 360; c.hy = 430 + Math.floor(i / 3) * 86; c.x = c.hx; c.y = c.hy; c.used = false; });
    this.cards = cards; this.drag = null; msg(this.fb, this.good ? 'ok' : 'no');
  },
  hitSlot(x, y) { for (let i = 0; i < 3; i++) if (x > CHN_SX[i] - 20 && x < CHN_SX[i] + CHN_SW + 20 && y > CHN_SY - 30 && y < CHN_SY + CHN_SH + 30) return i; return -1; },
  down(e) { if (this.done || this.wait > 0) return; const p = pt(e); for (let i = this.cards.length - 1; i >= 0; i--) { const c = this.cards[i]; if (c.used) continue; if (p.x > c.x && p.x < c.x + 340 && p.y > c.y && p.y < c.y + 72) { this.drag = { c, dx: c.x - p.x, dy: c.y - p.y }; this.cards.splice(i, 1); this.cards.push(c); return; } } },
  move(e) { if (!this.drag) return; const p = pt(e); this.drag.c.x = p.x + this.drag.dx; this.drag.c.y = p.y + this.drag.dy; },
  up() { const d = this.drag; if (!d) return; this.drag = null; const c = d.c, s = this.hitSlot(c.x + 170, c.y + 36);
    const home = () => { c.x = c.hx; c.y = c.hy; };
    if (s < 0 || this.slot[s]) { home(); return; }
    if (c.s < 0) { this.no++; this.good = false; c.used = true; home(); msg('함정! 「' + c.t + '」 · ' + c.why, 'no'); return; }
    if (c.s !== s) { home(); msg('순서를 생각해요. 원인에서 결과 쪽으로 이어져요.', 'no'); return; }
    this.slot[s] = c; c.used = true; msg('');
    if (this.slot.every(Boolean)) { this.ok++; this.good = true; this.fb = '사슬 완성! ' + CHN_A + ' → ' + CHN_B + ' → ' + this.ev[1]; msg(this.fb, 'ok'); this.wait = .7; } },
  card(c, x, y, w, h, bg, fg) { cx.fillStyle = bg; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); cx.font = '600 24px system-ui'; const words = c.split(' '), L = []; let l = '';
    words.forEach((wd) => { const tt = l ? l + ' ' + wd : wd; if (cx.measureText(tt).width > w - 24 && l) { L.push(l); l = wd; } else l = tt; }); if (l) L.push(l);
    L.forEach((s, j) => text(s, x + w / 2, y + h / 2 + 9 - (L.length - 1) * 15 + j * 30, fg, 24, 'center')); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.ev) return;
    cx.fillStyle = '#4a1c1c'; cx.beginPath(); cx.roundRect(24, 52, 1052, 120, 20); cx.fill();
    text('사건', 50, 92, '#ff9a8a', 22, 'left'); text(this.ev[0], 550, 132, '#ffffff', 36, 'center');
    text('원인 사슬', 24, 232, '#c8d2dc', 22, 'left');
    for (let i = 0; i < 3; i++) { const x = CHN_SX[i], c = this.slot[i];
      if (c) this.card(c.t, x, CHN_SY, CHN_SW, CHN_SH, '#1f4d2e', '#ffffff');
      else { cx.setLineDash([10, 8]); cx.strokeStyle = this.drag && this.hitSlot(this.drag.c.x + 170, this.drag.c.y + 36) === i ? '#FFD60A' : 'rgba(255,255,255,.45)'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(x, CHN_SY, CHN_SW, CHN_SH, 14); cx.stroke(); cx.setLineDash([]); text((i + 1) + '', x + CHN_SW / 2, CHN_SY + 66, 'rgba(255,255,255,.4)', 40, 'center'); }
      arrow(x + CHN_SW + 4, CHN_SY + CHN_SH / 2, x + CHN_SW + 26, CHN_SY + CHN_SH / 2, '#FFD60A', 4); }
    cx.fillStyle = '#4a1c1c'; cx.beginPath(); cx.roundRect(830, CHN_SY, 246, CHN_SH, 14); cx.fill(); text('사건', 953, CHN_SY + 66, '#ff9a8a', 30, 'center');
    this.cards.forEach((c) => { if (c.used) { cx.strokeStyle = 'rgba(255,255,255,.12)'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(c.hx, c.hy, 340, 72, 14); cx.stroke(); return; } this.card(c.t, c.x, c.y, 340, 72, this.drag && this.drag.c === c ? '#0A84FF' : '#2c3a48', '#ffffff'); });
    cx.fillStyle = '#3a3a3c'; cx.fillRect(24, 604, 1052, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(24, 604, 1052 * this.left / 60, 10);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '사슬 <b>' + this.ok + '</b> · 함정 <b>' + this.no + '</b>');
  } };

/* ---------- 날씨와 기후 변화 5차시 · 바람 타고 배달 ----------
   범선을 위아래(남북)로 끌어 위도를 고르면 그 위도의 바람이 배를 동서로 민다. 바람 띠는 숨겨 둠.
   서쪽(아메리카)으로 갈 때는 무역풍(0~30°) 또는 극동풍, 동쪽(유럽)으로 갈 때는 편서풍(30~60°)을 타야 빨리 닿는다.
   배달 성공 횟수가 기록 · 60초. 바다·땅 모양은 간단히 그린 그림, 배 속력은 과장 */
const DLV_Y = (l) => 590 - l * 8, DLV_L = (y) => (590 - y) / 8;
const DLV_CL = [[-3, 172], [6, 137], [12, 147], [17, 201], [22, 211], [27, 181], [32, 157], [38, 147], [43, 186], [48, 226], [53, 186], [58, 147], [64, 128], [75, 167]];
const DLV_CR = [[-3, 972], [4, 933], [8, 889], [14, 869], [20, 889], [26, 918], [31, 938], [36, 957], [41, 943], [46, 967], [51, 987], [57, 957], [63, 982], [75, 992]];
const DLV_I = (T, l) => { l = Math.max(-3, Math.min(75, l)); for (let i = 0; i < T.length - 1; i++) if (l <= T[i + 1][0]) { const u = (l - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i][1] + (T[i + 1][1] - T[i][1]) * u; } return T[T.length - 1][1]; };
const DLV_SM = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const DLV_W = (lat) => { const a = Math.abs(lat); if (a < 30) return [-DLV_SM(a / 7) * DLV_SM((30 - a) / 5), -.45 * DLV_SM(a / 7) * DLV_SM((30 - a) / 5)];
  if (a < 60) { const k = DLV_SM((a - 30) / 5) * DLV_SM((60 - a) / 5); return [k, .35 * k]; } const k = DLV_SM((a - 60) / 5) * DLV_SM((90 - a) / 10); return [-.9 * k, -.35 * k]; };
const DLV = { gate: true, id: 'deliver', n: 5, title: '바람 타고 배달', link: '5차시 대기 대순환',
  how: '배를 위아래(남북)로 끌어 위도를 골라요. 바람이 배를 동서로 밀어요. 노란 해안에 닿으면 배달 성공! 60초 동안 계속돼요. 바람 띠는 숨겨져 있어요.',
  note: '기록 기준: 배달 성공 횟수예요. 많을수록 위예요. 바다·땅 모양은 간단히 그린 그림이에요.',
  better: 'high', fmt: (v) => v + '번 배달', ph: '예) 아메리카로 갈 때는 북위 20° 쯤의 무역풍을, 돌아올 때는 북위 45° 쯤의 편서풍을 탈래요.',
  ui() { return ''; },
  xl(l) { return DLV_I(DLV_CL, l) + 28; }, xr(l) { return DLV_I(DLV_CR, l) - 28; },
  init() {
    this.ok = 0; this.left = 60; this.t = 0; this.to = 'L'; this.lat = 38; this.x = this.xr(38); this.drag = null; this.trail = []; this.used = {};
    msg('유럽에서 아메리카(왼쪽 노란 해안)로 배달해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const u = Object.keys(this.used); finish(this.ok, '배달 ' + this.ok + '번' + (u.length ? ' · 탄 바람: ' + u.join(', ') : '')); return false; }
      this.tick(dt); this.draw(); });
  },
  tick(dt) {
    if (this.drag) return;
    const w = DLV_W(this.lat); this.x += w[0] * 150 * dt; this.lat = Math.max(1, Math.min(69, this.lat + w[1] * 1.2 * dt));
    const L = this.xl(this.lat), R = this.xr(this.lat); this.x = Math.max(L, Math.min(R, this.x));
    const lp = this.trail[this.trail.length - 1]; if (!lp || Math.hypot(lp[0] - this.x, (lp[1] - this.lat) * 8) > 6) this.trail.push([this.x, this.lat]); if (this.trail.length > 300) this.trail.shift();
    const arrived = this.to === 'L' ? this.x <= L + .5 : this.x >= R - .5;
    if (arrived) {
      const a = Math.round(this.lat / 5) * 5, belt = this.lat < 30 ? '무역풍' : this.lat < 60 ? '편서풍' : '극동풍'; this.ok++; this.used[belt] = 1;
      msg('배달 성공! 북위 약 ' + a + '°의 ' + belt + '을 탔어요. 이제 ' + (this.to === 'L' ? '유럽 쪽(오른쪽)' : '아메리카(왼쪽)') + '으로!', 'ok');
      this.to = this.to === 'L' ? 'R' : 'L'; this.trail = [];
    }
  },
  down(e) { if (this.done) return; const p = pt(e), sy = DLV_Y(this.lat); if (Math.abs(p.x - this.x) < 70 && p.y > sy - 80 && p.y < sy + 50) this.drag = { dy: sy - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.lat = Math.max(2, Math.min(68, DLV_L(p.y + this.drag.dy))); this.x = Math.max(this.xl(this.lat), Math.min(this.xr(this.lat), this.x)); },
  up() { this.drag = null; },
  draw() {
    cx.clearRect(0, 0, W, H);
    const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#173f63'); g.addColorStop(1, '#1f5f8a'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.setLineDash([6, 8]); cx.lineWidth = 1.5; for (let l = 0; l <= 70; l += 10) { cx.strokeStyle = l ? 'rgba(255,255,255,.22)' : 'rgba(255,214,10,.55)'; cx.beginPath(); cx.moveTo(0, DLV_Y(l)); cx.lineTo(W, DLV_Y(l)); cx.stroke(); } cx.setLineDash([]);
    cx.fillStyle = '#5b7a40';
    cx.beginPath(); cx.moveTo(0, H); for (let l = -3; l <= 75; l++) cx.lineTo(DLV_I(DLV_CL, l), DLV_Y(l)); cx.lineTo(0, 0); cx.closePath(); cx.fill();
    cx.beginPath(); cx.moveTo(W, H); for (let l = -3; l <= 75; l++) cx.lineTo(DLV_I(DLV_CR, l), DLV_Y(l)); cx.lineTo(W, 0); cx.closePath(); cx.fill();
    /* 배달할 해안: 노란 띠 */
    const T = this.to === 'L' ? DLV_CL : DLV_CR, pul = .55 + .45 * Math.sin(this.t * 5);
    cx.strokeStyle = 'rgba(255,214,10,' + pul + ')'; cx.lineWidth = 8; cx.beginPath(); for (let l = 0; l <= 70; l++) { const x = DLV_I(T, l), y = DLV_Y(l); if (l) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke();
    for (let l = 0; l <= 60; l += 10) text(l ? '북위 ' + l + '°' : '적도', 8, DLV_Y(l) + 6, l ? 'rgba(255,255,255,.85)' : '#ffd60a', 17, 'left');
    text('아메리카', 66, DLV_Y(44), '#f4f1de', 20, 'center'); text('유럽', W - 56, DLV_Y(47), '#f4f1de', 20, 'center'); text('아프리카', W - 60, DLV_Y(16), '#f4f1de', 20, 'center');
    if (this.trail.length > 1) { cx.setLineDash([4, 7]); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 3; cx.beginPath(); this.trail.forEach((p, i) => { if (i) cx.lineTo(p[0], DLV_Y(p[1])); else cx.moveTo(p[0], DLV_Y(p[1])); }); cx.stroke(); cx.setLineDash([]); }
    /* 배 */
    const x = this.x, y = DLV_Y(this.lat) + 14 + Math.sin(this.t * 2.4) * 2, w = DLV_W(this.lat);
    if (this.drag) { cx.fillStyle = 'rgba(255,214,10,.2)'; cx.beginPath(); cx.arc(x, y - 26, 50, 0, 6.2832); cx.fill(); }
    cx.fillStyle = '#8a5a2b'; cx.beginPath(); cx.moveTo(x - 30, y - 5); cx.lineTo(x + 30, y - 5); cx.lineTo(x + 21, y + 9); cx.lineTo(x - 21, y + 9); cx.closePath(); cx.fill();
    cx.strokeStyle = '#4a3016'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y - 5); cx.lineTo(x, y - 56); cx.stroke();
    cx.fillStyle = '#f4f1e6'; cx.beginPath(); cx.moveTo(x + 3, y - 52); cx.quadraticCurveTo(x + 23, y - 33, x + 3, y - 10); cx.closePath(); cx.fill(); cx.beginPath(); cx.moveTo(x - 3, y - 49); cx.quadraticCurveTo(x - 19, y - 31, x - 3, y - 12); cx.closePath(); cx.fill();
    const m = Math.hypot(w[0], w[1]); cx.fillStyle = '#ff453a';
    if (m > .05 && !this.drag) { const ux = w[0] / m, uy = -w[1] / m, L = 12 + 20 * m; cx.beginPath(); cx.moveTo(x, y - 56); cx.lineTo(x + ux * L - uy * 5, y - 56 + uy * L + ux * 5); cx.lineTo(x + ux * L * .9 + uy * 5, y - 56 + uy * L * .9 - ux * 5); cx.closePath(); cx.fill(); }
    else cx.fillRect(x - 2, y - 56, 5, 13);
    if (this.drag) text('북위 약 ' + Math.round(this.lat) + '°', x, y - 72, '#FFD60A', 22, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(200, 600, 700, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(200, 600, 700 * this.left / 60, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '배달 <b>' + this.ok + '</b>번');
  } };

/* ---------- 날씨와 기후 변화 6차시 · 위도 탐정 (사건 추리) ----------
   북반구 어느 땅에서 온 단서 카드 4장(햇빛 · 흡수·방출 · 바람 · 에너지 운반)이 엎어져 있음.
   카드를 열어 보고, 핀을 위도 띠(적도~30° / 30°~38° / 38°~60° / 60°~90°)에 끌어다 놓아 그 땅이 어디인지 맞힘.
   맞히면 5 − 연 카드 수(적어도 1장은 열어야 함), 틀리면 −1점. 60초 동안 사건이 이어짐. 점수가 기록.
   흡수·방출 카드는 38° 경계(남음/부족), 바람 카드는 5차시 바람 띠(무역풍·편서풍·극동풍)를 알아야 씀. 1년 평균 예시, 수치·단위 없음 */
const LDT_B = [[0, 30, '적도~30°'], [30, 38, '30°~38°'], [38, 60, '38°~60°'], [60, 90, '60°~90°']];
const LDT_A = (l) => { const x = Math.sin(l * Math.PI / 180); return 1 - .72 * x * x; };
const LDT_E = (l) => { const x = Math.sin(l * Math.PI / 180), X0 = Math.sin(38 * Math.PI / 180), P = 2.694; return LDT_A(l) - .5 * (Math.pow(X0, P) - Math.pow(x, P)); };
const LDT_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const LDT_CARD = [['sun', '햇빛'], ['bud', '흡수·방출'], ['wind', '바람'], ['carry', '에너지 운반']];
const LDT = { gate: true, id: 'latdet', n: 6, title: '위도 탐정', link: '6차시 위도별 에너지와 대기 대순환의 역할',
  how: '북반구 어느 땅의 단서 카드 4장이 엎어져 있어요. 카드를 눌러 열고, 빨간 핀을 끌어 그 땅의 위도 띠에 놓아요. 적게 열고 맞힐수록 점수가 커요(맞히면 5 − 연 카드 수, 틀리면 −1). 60초 동안 사건이 이어져요.',
  note: '기록 기준: 점수예요. 높을수록 위예요. 카드는 1년 평균 예시이고, 띠 칸 높이는 같게 그렸어요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 흡수가 방출보다 많고 서쪽에서 바람이 불면 30°~38° 띠라고 생각했어요. 다음엔 바람 카드부터 열래요.',
  ui() { return ''; },
  /* 카드 자리 (2×2) · 띠 자리 · 핀 처음 자리 */
  cr(i) { return { x: 24 + (i % 2) * 268, y: 64 + Math.floor(i / 2) * 272, w: 252, h: 256 }; },
  br(i) { const top = 64, h = 128; return { x: 640, y: top + (3 - i) * (h + 4), w: 440, h: h }; },
  home() { return { x: 588, y: 340 }; },
  init() {
    this.score = 0; this.left = 60; this.t = 0; this.case = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.last = -1;
    this.newCase(); msg('카드를 눌러 단서를 열고, 빨간 핀을 위도 띠에 놓아요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) this.newCase(); }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 사건 ' + this.hit + '개 / ' + this.case + '개' + (this.hit ? ' · 평균 연 카드 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; }
      this.draw(); });
  },
  newCase() {
    let b; do { b = Math.floor(Math.random() * 4); } while (b === this.last && Math.random() < .7); this.last = b;
    const lo = LDT_B[b][0] + 2, hi = LDT_B[b][1] - 2; this.lat = lo + Math.random() * (hi - lo); this.band = b;
    this.open = [false, false, false, false]; this.pin = this.home(); this.drag = null; this.res = null; this.case++; this.pause = 0;
  },
  down(e) { if (this.done || this.pause > 0) return; const p = pt(e);
    if (Math.hypot(p.x - this.pin.x, p.y - this.pin.y) < 44) { this.drag = { dx: this.pin.x - p.x, dy: this.pin.y - p.y }; return; }
    for (let i = 0; i < 4; i++) { const r = this.cr(i); if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h && !this.open[i]) { this.open[i] = true; this.draw(); return; } }
  },
  move(e) { if (!this.drag) return; const p = pt(e); this.pin = { x: Math.max(20, Math.min(W - 20, p.x + this.drag.dx)), y: Math.max(40, Math.min(H - 20, p.y + this.drag.dy)) }; },
  up() { if (!this.drag) return; this.drag = null; let z = -1;
    for (let i = 0; i < 4; i++) { const r = this.br(i); if (this.pin.x > r.x && this.pin.x < r.x + r.w && this.pin.y > r.y && this.pin.y < r.y + r.h) z = i; }
    if (z < 0) { this.pin = this.home(); return; }
    const n = this.open.filter(Boolean).length;
    if (!n) { this.pin = this.home(); msg('카드를 적어도 한 장 열고 골라요.', 'no'); return; }
    const why = this.why();
    if (z === this.band) { const s = 5 - n; this.score += s; this.hit++; this.opened += n; this.res = { ok: true, z: z }; msg('정답! +' + s + '점 · ' + why, 'ok'); this.pause = 1.6; }
    else { this.score -= 1; this.res = { ok: false, z: z }; msg('아쉬워요, −1점 · 답은 ' + LDT_B[this.band][2] + ' 띠 · ' + why, 'no'); this.pause = 2.4; }
  },
  why() { const l = this.lat, m = LDT_A(l) > LDT_E(l) ? '흡수 > 방출(남음)' : '흡수 < 방출(부족)', w = l < 30 ? '무역풍' : l < 60 ? '편서풍' : '극동풍'; return m + ', ' + w; },
  card(i) {
    const r = this.cr(i), o = this.open[i], k = LDT_CARD[i][0], l = this.lat;
    cx.fillStyle = o ? '#1c2b3c' : '#2c2c2e'; cx.strokeStyle = o ? '#64aaff' : '#48484a'; cx.lineWidth = 3; LDT_RR(r.x, r.y, r.w, r.h, 16); cx.fill(); cx.stroke();
    text(LDT_CARD[i][1], r.x + r.w / 2, r.y + 34, o ? '#fff' : '#d6d6db', 24, 'center');
    if (!o) { text('?', r.x + r.w / 2, r.y + 160, '#FFD60A', 80, 'center'); text('눌러서 열기', r.x + r.w / 2, r.y + r.h - 20, '#a1a1a8', 18, 'center'); return; }
    const cxm = r.x + r.w / 2, gy = r.y + 200;
    if (k === 'sun') { /* 정오(춘분·추분) 햇빛이 땅에 들어오는 기울기 · 숫자 없음 */
      const alt = (90 - l) * Math.PI / 180; cx.fillStyle = '#5b7a40'; cx.fillRect(r.x + 20, gy, r.w - 40, 14);
      cx.save(); cx.beginPath(); cx.rect(r.x + 6, r.y + 48, r.w - 12, gy - r.y - 46); cx.clip();
      for (let j = -2; j <= 2; j++) { const bx = cxm + 20 + j * 30; arrow(bx - Math.cos(alt) * 140, gy - Math.sin(alt) * 140, bx, gy - 2, '#ffd60a', 4); }
      cx.restore();
      text('정오 햇빛의 기울기', cxm, r.y + r.h - 16, '#a1a1a8', 17, 'center'); }
    if (k === 'bud') { /* 1년 평균 흡수 · 방출 막대 */
      const a = LDT_A(l), e = LDT_E(l), s = 150; cx.fillStyle = '#ffcf3f'; cx.fillRect(cxm - 70, gy - a * s, 50, a * s); cx.fillStyle = '#ff7a59'; cx.fillRect(cxm + 20, gy - e * s, 50, e * s);
      cx.fillStyle = 'rgba(255,255,255,.5)'; cx.fillRect(r.x + 30, gy, r.w - 60, 2);
      text('흡수', cxm - 45, gy + 24, '#ffcf3f', 18, 'center'); text('방출', cxm + 45, gy + 24, '#ff7a59', 18, 'center');
      text(a > e ? '흡수 > 방출' : '흡수 < 방출', cxm, r.y + 64, '#fff', 20, 'center'); }
    if (k === 'wind') { /* 지표 근처 바람이 불어오는 쪽 */
      const v = l < 30 ? [.707, -.707] : l < 60 ? [-1, 0] : [1, 0], word = l < 30 ? '북동쪽에서 불어와요' : l < 60 ? '서쪽에서 불어와요' : '동쪽에서 불어와요';
      /* 나침반 */ cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(cxm, r.y + 130, 62, 0, 6.283); cx.stroke();
      text('북', cxm, r.y + 62, '#a1a1a8', 16, 'center'); text('동', cxm + 76, r.y + 136, '#a1a1a8', 16, 'center'); text('서', cxm - 76, r.y + 136, '#a1a1a8', 16, 'center'); text('남', cxm, r.y + 212, '#a1a1a8', 16, 'center');
      /* 바람이 불어오는 쪽(화면 위 = 북)에서 가운데를 지나 반대쪽으로 */
      const fx = cxm + v[0] * 58, fy = r.y + 130 + v[1] * 58, tx = cxm - v[0] * 58, ty = r.y + 130 - v[1] * 58;
      arrow(fx, fy, tx, ty, '#7fd6ff', 6); text(word, cxm, r.y + r.h - 16, '#fff', 18, 'center'); }
    if (k === 'carry') { /* 대기 대순환이 이 땅의 에너지를 */
      const out = LDT_A(l) > LDT_E(l); cx.fillStyle = '#3a6a9a'; LDT_RR(cxm - 40, r.y + 100, 80, 60, 10); cx.fill(); text('이 땅', cxm, r.y + 137, '#fff', 18, 'center');
      if (out) arrow(cxm, r.y + 96, cxm, r.y + 58, '#ff9f0a', 7); else arrow(cxm, r.y + 58, cxm, r.y + 96, '#ff9f0a', 7);
      text(out ? '에너지를 내보내요' : '에너지를 받아요', cxm, r.y + r.h - 16, '#fff', 18, 'center'); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, W, H);
    hud('사건 <b>' + this.case + '</b> · 점수 <b>' + this.score + '</b>', '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    for (let i = 0; i < 4; i++) this.card(i);
    for (let i = 0; i < 4; i++) { const r = this.br(i), hit = this.res && (this.res.z === i || (!this.res.ok && this.band === i));
      cx.fillStyle = hit ? (this.band === i ? 'rgba(48,209,88,.28)' : 'rgba(255,107,107,.25)') : 'rgba(255,255,255,.06)'; cx.strokeStyle = hit && this.band === i ? '#30d158' : 'rgba(255,255,255,.3)'; cx.lineWidth = hit ? 4 : 2;
      LDT_RR(r.x, r.y, r.w, r.h, 14); cx.fill(); cx.stroke();
      text(LDT_B[i][2], r.x + 24, r.y + r.h / 2 + 10, '#fff', 28, 'left');
      if (hit && this.band === i) text('정답 띠', r.x + r.w - 20, r.y + r.h / 2 + 8, '#30d158', 22, 'right');
      else if (hit) text('고른 띠', r.x + r.w - 20, r.y + r.h / 2 + 8, '#ff6b6b', 22, 'right'); }
    text('북극 쪽', 860, 56, '#a1a1a8', 17, 'center'); text('적도 쪽', 860, H - 6, '#a1a1a8', 17, 'center');
    /* 핀 */ const p = this.pin; cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(p.x, p.y - 14, 18, 0, 6.283); cx.fill(); cx.beginPath(); cx.moveTo(p.x - 10, p.y - 6); cx.lineTo(p.x + 10, p.y - 6); cx.lineTo(p.x, p.y + 16); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(p.x, p.y - 14, 7, 0, 6.283); cx.fill();
  }
};

/* ---------- 날씨와 기후 변화 7차시 · 이슬점 조준 (손맛 조준) ----------
   컵 판: 공기 카드(기온·수증기압)를 보고 오른쪽 곡선에서 이슬점을 찾는다. [얼음 넣기]를 누르고 있으면 컵 표면 온도가
   계속 내려가고(오래 누를수록 빨라짐), 손을 떼면 그때 결과가 보인다. 컵이 이슬점 이하이면 물방울이 생김.
     이슬점 바로 아래(0~2 ℃ 아래) = 딱 맞음, 2~4 ℃ 아래 = 조금 지나침(+1), 그보다 아래이거나 이슬점보다 높으면 빗나감.
   가습 판: 방의 기온과 목표 상대 습도를 보고, [가습하기]를 누르고 있다가 뗀다. 상대 습도 = 수증기압 ÷ 포화 수증기압 × 100.
     목표 ±5 %p = 딱 맞음, ±10 %p = +1, 100 %에 닿으면 포화(빗나감).
   점수: 첫 번에 맞힘 +3, 빗나가면 한 번 더 → 맞힘 +2 · 조금 +1 · 빗나감 0 (빼는 점수 없음).
   연습 판 30초(기록 안 함) → 본 게임 60초 판. 이슬점과 결과는 손을 뗀 뒤에만 보임.
   포화 수증기압은 wx7-core.js 와 같은 식(Buck): 0 ℃ 6.1 · 20 ℃ 23.4 · 40 ℃ 73.8 hPa. 온도가 바뀌는 빠르기는 과장. */
const DW_ES = (T) => 6.1121 * Math.exp((18.678 - T / 234.5) * (T / (257.14 + T)));
const DW_RI = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const DEW = { gate: true, id: 'dew', n: 7, title: '이슬점 조준', link: '7차시 포화 수증기압과 상대 습도',
  how: '컵 판: 공기의 수증기압을 오른쪽 곡선에서 따라가 이슬점을 찾아요. [얼음 넣기]를 누르고 있다가 컵이 이슬점에 닿을 때 손을 떼요. 가습 판: 목표 상대 습도가 되는 수증기압을 곡선으로 구하고, [가습하기]를 누르고 있다가 떼요. 빗나가면 한 번 더 할 수 있어요. 첫 판은 연습(30초)이에요.',
  note: '기록 기준: 60초 동안 얻은 점수예요. 첫 번에 맞히면 3점, 다시 해서 맞히면 2점, 조금 지나치면 1점이에요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 수증기압 17 hPa을 곡선에서 따라가 보니 15 ℃여서 컵을 15 ℃까지만 식혔어요.',
  pracDone: false,
  /* 가습 판 수증기 입자 자리: 시드 고정 난수(mulberry32) — 격자점 대각선 줄 대신 고른 랜덤 분포 */
  vp: (() => { const r = seedRnd(7141), a = []; for (let i = 0; i < 110; i++) a.push([r(), r(), r() * 6.283]); return a; })(),
  ui() { return ''; },
  init() { this.prac = !this.pracDone; this.left = this.prac ? 30 : 60; this.sc = 0; this.k = 0; this.hits = 0; this.t = 0; this.hold = false; this.ht = 0; this.newCh(); msg(this.prac ? '연습 판이에요. 기록은 남지 않아요.' : '본 게임! 60초 동안 점수를 모아요.');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.hold = false; this.done = true; this.draw(); this.end(); return false; }
      this.tick(dt); this.draw(); }); },
  end() {
    if (this.prac) { this.pracDone = true; const R = $('.gres');
      R.innerHTML = '<b style="font-size:26px">연습 끝! ' + this.sc + '점 (기록 안 함)</b><div class="mute small">이제 본 게임 60초예요. 곡선에서 값을 먼저 찾고 누르세요.</div><div class="gctl" style="margin-top:10px"><button class="gb" data-r="go">본 게임 시작</button></div>';
      R.querySelector('[data-r=go]').onclick = () => { this._go = true; start(); }; return; }
    finish(this.sc, '맞힌 횟수 ' + this.hits + '번 · ' + this.k + '문제');
  },
  newCh() {
    this.k++; this.try = 1; this.st = 'aim'; this.res = null; this.ht = 0; this.hold = false;
    if (this.k % 2 === 1) { const Ta = DW_RI(26, 32), Td = DW_RI(8, Ta - 7); this.ch = { kind: 'cup', Ta, Td, e: Math.round(DW_ES(Td) * 10) / 10 }; this.Ts = Ta; }
    else { const T = DW_RI(16, 28), tg = [40, 50, 60, 70, 80][DW_RI(0, 4)]; this.ch = { kind: 'hum', T, tg, e0: Math.round(DW_ES(T) * .25 * 10) / 10 }; this.e = this.ch.e0; }
  },
  retry() { this.try = 2; this.st = 'aim'; this.res = null; this.ht = 0; if (this.ch.kind === 'cup') this.Ts = this.ch.Ta; else this.e = this.ch.e0; msg('한 번 더! 곡선을 다시 보고 해 봐요.'); },
  tick(dt) {
    if (this.st === 'aim' && this.hold) { this.ht += dt;
      if (this.ch.kind === 'cup') this.Ts = Math.max(-5, this.Ts - (1.4 + 2.2 * this.ht) * dt);
      else { const es = DW_ES(this.ch.T); this.e = Math.min(es, this.e + (1.0 + 1.8 * this.ht) * dt); if (this.e >= es) { this.hold = false; this.judge(); } } }
    if (this.st === 'show') { this.sh -= dt; if (this.sh <= 0) { if (this.res.again) this.retry(); else this.newCh(); } }
  },
  judge() {
    const c = this.ch; let ok, txt;
    if (c.kind === 'cup') { const d = c.Td - this.Ts;
      if (d < 0) { ok = 'miss'; txt = '물방울이 안 생겼어요 · 컵 ' + this.Ts.toFixed(1) + ' ℃ > 이슬점 ' + c.Td + ' ℃'; }
      else if (d <= 2) { ok = 'hit'; txt = '딱 맞아요! 이슬점 ' + c.Td + ' ℃ 바로 아래 ' + this.Ts.toFixed(1) + ' ℃에서 물방울'; }
      else if (d <= 4) { ok = 'slight'; txt = '물방울은 생겼지만 조금 더 식혔어요 · 이슬점 ' + c.Td + ' ℃'; }
      else { ok = 'miss'; txt = '너무 많이 식혔어요 · 이슬점은 ' + c.Td + ' ℃'; } }
    else { const es = DW_ES(c.T), r = this.e / es * 100, d = Math.abs(r - c.tg);
      if (r >= 99.5) { ok = 'miss'; txt = '포화! 안개가 생겼어요 · 목표 ' + c.tg + ' %에 맞는 수증기압은 ' + (es * c.tg / 100).toFixed(1) + ' hPa'; }
      else if (d <= 5) { ok = 'hit'; txt = '딱 맞아요! 상대 습도 ' + Math.round(r) + ' %'; }
      else if (d <= 10) { ok = 'slight'; txt = '거의 맞아요 · 상대 습도 ' + Math.round(r) + ' % (목표 ' + c.tg + ' %)'; }
      else { ok = 'miss'; txt = '상대 습도 ' + Math.round(r) + ' % · 목표 ' + c.tg + ' %에서 멀어요'; } }
    const pts = ok === 'hit' ? (this.try === 1 ? 3 : 2) : ok === 'slight' ? 1 : 0;
    this.sc += pts; if (ok === 'hit') this.hits++;
    this.res = { ok, txt, pts, again: ok === 'miss' && this.try === 1 }; this.st = 'show'; this.sh = this.res.again ? 2.0 : 2.2;
    msg(txt + (pts ? '  +' + pts : this.res.again ? '  · 한 번 더!' : ''), ok === 'miss' ? 'no' : 'ok');
  },
  BT: { x: 20, y: 492, w: 540, h: 96 },
  sp(e) { const p = pt(e); return { x: p.x * 1100 / W, y: p.y * 619 / H }; },
  down(e) { if (this.done || this.st !== 'aim') return; const p = this.sp(e), b = this.BT; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.ht = 0; } },
  up() { if (this.hold && this.st === 'aim') { this.hold = false; this.judge(); } this.hold = false; },
  draw() {
    cx.save(); cx.clearRect(0, 0, W, H); cx.scale(W / 1100, H / 619);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const c = this.ch, show = this.st === 'show';
    /* 오른쪽 곡선 */
    const X0 = 660, X1 = 1070, Y0 = 520, Y1 = 70, gx = (T) => X0 + (X1 - X0) * T / 35, gy = (e) => Y0 - (Y0 - Y1) * e / 50;
    cx.fillStyle = '#121f2d'; cx.beginPath(); cx.roundRect(586, 40, 506, 556, 16); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.13)'; cx.lineWidth = 1;
    for (let T = 0; T <= 35; T += 5) { cx.beginPath(); cx.moveTo(gx(T), Y1); cx.lineTo(gx(T), Y0); cx.stroke(); text(String(T), gx(T), Y0 + 26, '#c8d2dc', 18, 'center'); }
    for (let e = 10; e <= 50; e += 10) { cx.beginPath(); cx.moveTo(X0, gy(e)); cx.lineTo(X1, gy(e)); cx.stroke(); text(String(e), X0 - 8, gy(e) + 6, '#c8d2dc', 18, 'right'); }
    for (let e = 5; e <= 45; e += 10) { cx.strokeStyle = 'rgba(255,255,255,.06)'; cx.beginPath(); cx.moveTo(X0, gy(e)); cx.lineTo(X1, gy(e)); cx.stroke(); }
    text('0', X0 - 8, Y0 + 6, '#c8d2dc', 18, 'right');
    cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(X0, Y1 - 8); cx.lineTo(X0, Y0); cx.lineTo(X1 + 6, Y0); cx.stroke();
    text('수증기압(hPa)', 600, 62, '#c8d2dc', 18, 'left'); text('기온(℃)', X1, Y0 + 54, '#c8d2dc', 18, 'right');
    cx.strokeStyle = '#64d2ff'; cx.lineWidth = 4; cx.beginPath(); for (let T = 0; T <= 35; T += .25) { const y = gy(DW_ES(T)); T ? cx.lineTo(gx(T), y) : cx.moveTo(gx(T), y); } cx.stroke();
    text('포화 수증기압 곡선', gx(34), gy(DW_ES(34)) + 34, '#64d2ff', 18, 'right');
    if (c.kind === 'cup') {
      cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.arc(gx(c.Ta), gy(c.e), 9, 0, 6.2832); cx.fill(); text('공기', gx(c.Ta) + 12, gy(c.e) - 10, '#ffb067', 18, 'left');
      if (show) { cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.setLineDash([6, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx(c.Ta), gy(c.e)); cx.lineTo(gx(c.Td), gy(c.e)); cx.lineTo(gx(c.Td), Y0); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.moveTo(gx(c.Td), gy(c.e) - 10); cx.lineTo(gx(c.Td) + 9, gy(c.e)); cx.lineTo(gx(c.Td), gy(c.e) + 10); cx.lineTo(gx(c.Td) - 9, gy(c.e)); cx.fill();
        text('이슬점 ' + c.Td + ' ℃', gx(c.Td), gy(c.e) - 18, '#FFD60A', 20, 'center');
        const xs = gx(Math.max(0, Math.min(35, this.Ts))); cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(xs, Y0 - 2); cx.lineTo(xs - 9, Y0 - 18); cx.lineTo(xs + 9, Y0 - 18); cx.fill(); text('컵 ' + this.Ts.toFixed(1), xs, Y0 - 24, '#fff', 17, 'center'); }
    } else {
      cx.strokeStyle = 'rgba(255,159,67,.8)'; cx.setLineDash([6, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx(c.T), Y0); cx.lineTo(gx(c.T), Y1 + 10); cx.stroke(); cx.setLineDash([]); text(c.T + ' ℃', gx(c.T), Y1 + 4, '#ffb067', 18, 'center');
      if (show) { const es = DW_ES(c.T); cx.fillStyle = '#64d2ff'; cx.beginPath(); cx.arc(gx(c.T), gy(es), 7, 0, 6.2832); cx.fill(); cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.arc(gx(c.T), gy(this.e), 9, 0, 6.2832); cx.fill();
        cx.fillStyle = 'rgba(10,14,22,.9)'; cx.beginPath(); cx.roundRect(600, 440, 470, 70, 12); cx.fill();
        text(this.e.toFixed(1) + ' ÷ ' + es.toFixed(1) + ' × 100 ≈ ' + Math.round(this.e / es * 100) + ' %', 835, 486, '#fff', 24, 'center'); }
    }
    /* 왼쪽 카드 */
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(20, 44, 540, 108, 16); cx.fill();
    if (c.kind === 'cup') { text('컵 판 · 공기  기온 ' + c.Ta + ' ℃ · 수증기압 ' + c.e.toFixed(1) + ' hPa', 40, 88, '#fff', 22, 'left'); text('컵을 이슬점까지 식혀요', 40, 130, '#FFD60A', 24, 'left'); }
    else { text('가습 판 · 방  기온 ' + c.T + ' ℃ · 지금 ' + c.e0.toFixed(1) + ' hPa', 40, 88, '#fff', 22, 'left'); text('목표 상대 습도 ' + c.tg + ' %', 40, 130, '#FFD60A', 24, 'left'); }
    if (this.try === 2) text('두 번째', 540, 130, '#ff9f0a', 20, 'right');
    if (c.kind === 'cup') this.drawCup(show); else this.drawRoom(show);
    /* 누르는 단추 */
    const b = this.BT, on = this.st === 'aim';
    cx.fillStyle = !on ? '#2c2c2e' : this.hold ? '#c9a800' : '#FFD60A'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 22); cx.fill();
    if (on && this.hold) { cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w * Math.min(1, this.ht / 6), b.h, 22); cx.fill(); }
    text(on ? (this.hold ? '손을 떼면 결과!' : '누르고 있기 · ' + (c.kind === 'cup' ? '얼음 넣기' : '가습하기')) : (this.res && this.res.pts ? '+' + this.res.pts + '점' : this.res && this.res.again ? '한 번 더!' : '다음 문제'), b.x + b.w / 2, b.y + 60, on ? '#000' : '#fff', 32, 'center');
    if (this.prac) text('연습 판 · 기록 안 함', 560, 30, '#ff9f0a', 18, 'right');
    text('온도·수증기가 바뀌는 빠르기 과장', 1090, 30, '#a1a1a8', 16, 'right');
    const TT = this.prac ? 30 : 60; cx.fillStyle = '#3a3a3c'; cx.fillRect(20, 604, 1060, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(20, 604, 1060 * this.left / TT, 10);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>' + (this.prac ? ' · 연습' : ''), '점수 <b>' + this.sc + '</b>');
  },
  drawCup(show) {
    const c = this.ch, x = 190, y = 450;
    cx.fillStyle = '#7a5a3c'; cx.fillRect(40, y, 500, 12);
    cx.fillStyle = 'rgba(200,225,255,.14)'; cx.beginPath(); cx.moveTo(x - 70, y - 250); cx.lineTo(x + 70, y - 250); cx.lineTo(x + 56, y); cx.lineTo(x - 56, y); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(80,160,255,.45)'; cx.beginPath(); cx.moveTo(x - 64, y - 190); cx.lineTo(x + 64, y - 190); cx.lineTo(x + 56, y); cx.lineTo(x - 56, y); cx.closePath(); cx.fill();
    const n = Math.min(10, Math.floor(this.ht * 2.5) + (this.st === 'show' ? 0 : 0)); for (let i = 0; i < n; i++) { cx.fillStyle = 'rgba(235,248,255,.8)'; cx.beginPath(); cx.roundRect(x - 50 + (i % 3) * 34, y - 180 + Math.floor(i / 3) * 40, 30, 28, 6); cx.fill(); }
    cx.strokeStyle = 'rgba(230,240,255,.85)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 70, y - 250); cx.lineTo(x - 56, y); cx.lineTo(x + 56, y); cx.lineTo(x + 70, y - 250); cx.stroke();
    if (show && this.Ts <= c.Td) { const m = Math.min(40, 10 + Math.round((c.Td - this.Ts) * 8)); for (let i = 0; i < m; i++) { const a = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1), b2 = (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1), yy = y - 235 + b2 * 225, half = 70 - 14 * (yy - (y - 250)) / 250; cx.fillStyle = 'rgba(255,255,255,.9)'; cx.beginPath(); cx.arc(x - half + 8 + a * (2 * half - 16), yy, 3 + (i % 3), 0, 6.2832); cx.fill(); } }
    cx.fillStyle = '#0d1117'; cx.beginPath(); cx.roundRect(330, 220, 220, 110, 16); cx.fill();
    text('컵 표면', 440, 258, '#c8d2dc', 20, 'center'); text(this.Ts.toFixed(1) + ' ℃', 440, 310, '#7cf29a', 40, 'center');
    if (show) { const r = this.res; cx.fillStyle = r.ok === 'miss' ? 'rgba(255,69,58,.9)' : 'rgba(48,209,88,.9)'; cx.beginPath(); cx.roundRect(330, 350, 220, 60, 14); cx.fill(); text(this.Ts <= c.Td ? '물방울 생김' : '물방울 없음', 440, 390, '#fff', 24, 'center'); }
    else text('결과는 손을 뗀 뒤에', 440, 390, '#a1a1a8', 18, 'center');
  },
  drawRoom(show) {
    const c = this.ch, es = DW_ES(c.T);
    cx.fillStyle = 'rgba(255,255,255,.05)'; cx.beginPath(); cx.roundRect(20, 166, 330, 312, 16); cx.fill();
    const n = Math.min(110, Math.round(this.e * 2.2)); for (let i = 0; i < n; i++) { const p = this.vp[i], a = p[0], b2 = p[1], ph = p[2]; cx.fillStyle = '#9fe7ff'; cx.beginPath(); cx.arc(36 + a * 298 + Math.cos(this.t * 1.1 + ph) * 5, 182 + b2 * 220 + Math.sin(this.t * .9 + ph * 1.6) * 5, 4, 0, 6.2832); cx.fill(); }
    cx.fillStyle = '#c9ced6'; cx.beginPath(); cx.roundRect(40, 410, 90, 60, 14); cx.fill(); cx.fillStyle = '#7d8590'; cx.fillRect(74, 398, 22, 14);
    if (this.hold) for (let k = 0; k < 4; k++) { const ph = (this.t * 1.5 + k * .25) % 1; cx.fillStyle = 'rgba(230,245,255,' + (.6 * (1 - ph)) + ')'; cx.beginPath(); cx.arc(85 + Math.sin(k * 2 + this.t) * 8, 392 - ph * 90, 10 + ph * 16, 0, 6.2832); cx.fill(); }
    if (show && this.e >= es - .05) { cx.fillStyle = 'rgba(235,245,255,.45)'; cx.beginPath(); cx.roundRect(20, 166, 330, 312, 16); cx.fill(); }
    cx.fillStyle = '#0d1117'; cx.beginPath(); cx.roundRect(366, 200, 184, 120, 16); cx.fill();
    text('수증기압', 458, 238, '#c8d2dc', 20, 'center'); text(this.e.toFixed(1), 458, 290, '#9fe7ff', 40, 'center'); text('hPa', 458, 312, '#9fe7ff', 16, 'center');
    if (show) { const r = this.res, rr = this.e / es * 100; cx.fillStyle = r.ok === 'miss' ? 'rgba(255,69,58,.9)' : 'rgba(48,209,88,.9)'; cx.beginPath(); cx.roundRect(366, 340, 184, 70, 14); cx.fill(); text('습도 ' + Math.round(rr) + ' %', 458, 386, '#fff', 26, 'center'); }
    else text('습도는 손을 뗀 뒤에', 458, 386, '#a1a1a8', 17, 'center');
  } };

/* ---------- 날씨와 기후 변화 8차시 · 구름 생길까? (확신 걸기 방식, 확신 카드는 공통 틀 반영 뒤에 붙임) ----------
   왼쪽 장면을 보고 오른쪽 큰 단추로 답한다. 답하면 장면이 실제로 움직여(공기 덩어리가 올라가고, 뚜껑이 열리고…) 결과를 보여 준다.
   문항 4종류: ① 두 공기 덩어리 중 구름이 더 낮게 생기는 쪽(기온·이슬점 막대, 숫자 없음) ② 올라가는/내려가는 공기에서 구름이 생길까 사라질까
               ③ 상승 기류 세기 → 적운형/층운형 ④ 페트병(향 연기·뚜껑 열 때 온도)
   맞으면 +1, 틀리면 −1 · 50초. 비·빙정·병합(9차시)과 전선(12차시)은 다루지 않음. 높이·크기는 과장 */
const CLD = { gate: true, id: 'cloud', n: 8, title: '구름 생길까?', link: '8차시 구름 생성',
  how: '왼쪽 장면을 보고 오른쪽 단추로 답해요. 답하면 장면이 움직여 결과를 보여 줘요. 50초 동안 계속돼요. 높이와 크기는 과장했어요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 기온과 이슬점 차이가 작은 공기일수록 구름이 낮게 생긴다는 걸 알고 골랐더니 맞았어요.',
  ui() { return ''; },
  GY: 540, AN: 1.6,
  make() {
    const kinds = ['low', 'move', 'shape', 'bottle'].filter((k) => k !== this.lastK);
    const k = this.cnt < 4 ? ['low', 'move', 'shape', 'bottle'][this.cnt] : kinds[Math.floor(Math.random() * kinds.length)];
    this.lastK = k; this.cnt++;
    const R = (a) => a[Math.floor(Math.random() * a.length)];
    if (k === 'low') {
      const same = Math.random() < .15, gA = R([2, 4, 6, 8, 10]), gB = same ? gA : R([2, 4, 6, 8, 10].filter((g) => g !== gA)), TA = R([20, 22, 24, 26]), TB = R([20, 22, 24, 26]);
      return { k, A: { T: TA, Td: TA - gA }, B: { T: TB, Td: TB - gB }, q: '공기를 올리면 구름이 더 낮게 생기는 쪽은?', opts: [['A', '더 낮게'], ['B', '더 낮게'], ['같은', '높이']],
        ans: gA === gB ? 2 : gA < gB ? 0 : 1, why: '기온과 이슬점의 차이가 작을수록 조금만 올라가도 이슬점에 도달해서 구름이 낮게 생겨요.' };
    }
    if (k === 'move') {
      const v = R(['hillUp', 'hillDown', 'warmUp', 'sink']), up = v === 'hillUp' || v === 'warmUp';
      return { k, v, q: v === 'sink' ? '구름 속 공기가 아래로 내려가면?' : v === 'hillDown' ? '산을 넘어 내려가는 공기의 구름은?' : v === 'hillUp' ? '바람에 밀려 산을 오르는 공기는?' : '데워진 땅에서 올라가는 공기는?',
        opts: [['구름이', '생겨요'], ['구름이', '사라져요']], ans: up ? 0 : 1,
        why: up ? '올라가면 단열 팽창으로 온도가 낮아져요. 이슬점에 도달하면 수증기가 응결해 구름이 생겨요.' : '내려가면 단열 압축으로 온도가 높아져요. 이슬점보다 높아지면 물방울이 증발해 구름이 사라져요.' };
    }
    if (k === 'shape') {
      const s = Math.random() < .5;
      return { k, s, q: '이 상승 기류로 생기는 구름은?', opts: [['적운형', '위로 솟음'], ['층운형', '옆으로 퍼짐']], ans: s ? 0 : 1,
        why: s ? '공기가 강하게 올라가면 위로 높이 솟는 적운형 구름이 생겨요.' : '공기가 약하게 올라가면 옆으로 넓게 퍼지는 층운형 구름이 생겨요.' };
    }
    if (Math.random() < .55) { const sA = Math.random() < .5, same = Math.random() < .2;
      return { k, v: 'smoke', sA: same ? false : sA, sB: same ? false : !sA, q: '뚜껑을 열면 더 뿌옇게 흐려지는 병은?', opts: [['A', '병'], ['B', '병'], ['똑같아요', '']], ans: same ? 2 : sA ? 0 : 1,
        why: same ? '두 병 모두 향 연기가 없으니 흐려지는 정도도 같아요.' : '향 연기의 작은 알갱이가 응결핵이 되어 수증기가 더 잘 응결해요.' }; }
    return { k, v: 'temp', q: '눌러 둔 병의 뚜껑을 열면 병 속 공기 온도는?', opts: [['높아져요', ''], ['낮아져요', ''], ['그대로예요', '']], ans: 1,
      why: '뚜껑을 열면 병 속 공기가 갑자기 팽창해서 온도가 낮아져요. 이슬점에 이르면 병 속이 흐려져요.' };
  },
  init() { this.ok = 0; this.no = 0; this.left = 50; this.cnt = 0; this.lastK = ''; this.anim = 0; this.res = null; this.t = 0; this.q = this.make();
    loop((dt) => { if (this.done) return false; this.left -= dt; this.t += dt;
      if (this.anim > 0) { this.anim -= dt; if (this.anim <= 0) { this.anim = 0; this.res = null; this.q = this.make(); } }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; }
      this.draw(); }); },
  /* 오른쪽 단추 자리 */
  btn(i) { const n = this.q.opts.length, h = n === 2 ? 190 : 140, gap = 18, top = 100 + (450 - (n * h + (n - 1) * gap)) / 2; return { x: 740, y: top + i * (h + gap), w: 330, h }; },
  down(e) { if (this.done || this.anim > 0 || !this.q) return; const p = pt(e);
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) {
      const good = i === this.q.ans; good ? this.ok++ : this.no++; this.res = { k: i, good }; this.anim = this.AN;
      msg((good ? '정답! ' : '아쉬워요. ') + this.q.why, good ? 'ok' : 'no'); return; } } },
  /* 구름 덩이 */
  puff(x, y, r, a) { const g = cx.createRadialGradient(x - r * .25, y - r * .3, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(.7, 'rgba(232,237,244,' + a * .9 + ')'); g.addColorStop(1, 'rgba(225,230,238,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); },
  cloud(x, yb, s, a, k) { if (a < .02) return; k = k || 1; const w = (520 - 380 * s) * k, ht = (20 + 210 * s) * k;
    /* 구름 덩이 자리: 시드 고정 난수(mulberry32) — 격자점 대각선 줄 대신 돔 모양 안에 고른 랜덤 분포 */
    const rnd = seedRnd(7717 + Math.round(s * 1000) + Math.round(k * 100));
    for (let i = 0; i < 26; i++) { const u = rnd() * 2 - 1, v = rnd(), rr = rnd(), dome = 1 - u * u * (.25 + .75 * s); this.puff(x + u * w / 2, yb - 10 * k - v * ht * dome, (18 + 30 * s) * k * (.75 + .4 * rr), a); } },
  sky(x0, w) { const g = cx.createLinearGradient(0, 100, 0, this.GY); g.addColorStop(0, '#0d2340'); g.addColorStop(1, '#3a78ad'); cx.fillStyle = g; cx.beginPath(); cx.roundRect(x0, 100, w, 470, 20); cx.fill();
    cx.fillStyle = '#5b7a40'; cx.beginPath(); cx.roundRect(x0, this.GY, w, 30, [0, 0, 20, 20]); cx.fill(); },
  parcel(x, y, r, col) { cx.fillStyle = 'rgba(255,179,64,.2)'; cx.strokeStyle = col || '#ffb340'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.stroke(); cx.setLineDash([]); },
  sm(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); },
  scene(u) {
    const q = this.q, GY = this.GY;
    this.sky(20, 690);
    if (q.k === 'low') { const K = 200;
      [['A', q.A, 190], ['B', q.B, 520]].forEach(([nm, o, x]) => { const zc = (o.T - o.Td) / 8, top = Math.max((q.A.T - q.A.Td) / 8, (q.B.T - q.B.Td) / 8) + .35, z = u * top;
        if (z > zc) { this.cloud(x, GY - zc * K, .3, Math.min(1, (z - zc) * 4), .45); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 2; cx.setLineDash([6, 6]); cx.beginPath(); cx.moveTo(x - 110, GY - zc * K); cx.lineTo(x + 110, GY - zc * K); cx.stroke(); cx.setLineDash([]); }
        this.parcel(x, GY - 34 - z * K, 30 + 10 * u);
        text(nm, x, GY - 26 - z * K, '#fff', 30, 'center');
        /* 기온·이슬점 막대 (숫자 없음) */
        const bx = x + 60, s = 6; [[o.T, '#ff6b6b', '기온'], [o.Td, '#64d2ff', '이슬점']].forEach(([v, col, lb], j) => {
          cx.fillStyle = 'rgba(8,12,20,.7)'; cx.fillRect(bx + j * 52 - 4, GY - 30 * s - 4, 30, 30 * s + 4); cx.fillStyle = col; cx.fillRect(bx + j * 52, GY - v * s, 22, v * s);
          if (j === 1) { cx.fillStyle = 'rgba(255,255,255,.25)'; for (let yy = GY - v * s; yy < GY; yy += 8) cx.fillRect(bx + j * 52, yy, 22, 3); }
          text(lb, bx + j * 52 + 11, GY + 24, col, 15, 'center'); }); });
      text('막대: 빨강 = 기온, 줄무늬 파랑 = 이슬점', 34, 128, '#c7c7cc', 16, 'left');
    } else if (q.k === 'move') { const v = q.v, up = v === 'hillUp' || v === 'warmUp';
      if (v === 'hillUp' || v === 'hillDown') { cx.fillStyle = '#4f6e38'; cx.beginPath(); cx.moveTo(60, GY); cx.quadraticCurveTo(365, 40, 670, GY); cx.fill();
        const f = v === 'hillUp' ? .15 + .3 * u : .55 + .3 * u, x = 60 + 610 * f, y = GY - 2 * f * (1 - f) * (GY - 40) - 44;
        const tx = 610, ty = -2 * (1 - 2 * f) * (GY - 40), L = Math.hypot(tx, ty), ux = tx / L, uy = ty / L;
        const cl = v === 'hillUp' ? this.sm((u - .4) * 3) : 1 - this.sm(u * 2.2); this.parcel(x, y, 34);
        if (cl > .02) this.cloud(x, y + 24, .15, cl, .28);
        arrow(x + ux * 50, y + uy * 50 - 30, x + ux * 120, y + uy * 120 - 30, '#ffd60a', 5);
        text('바람', 40, 470, '#ffd60a', 22, 'left'); arrow(40, 495, 130, 495, '#ffd60a', 4);
      } else { const x = 365, z0 = v === 'warmUp' ? 0 : .9, z = v === 'warmUp' ? .2 + u * .9 : z0 - u * .7, y = GY - 60 - z * 300;
        if (v === 'warmUp') { cx.fillStyle = 'rgba(255,120,60,.35)'; cx.fillRect(20, GY, 690, 30); text('햇빛에 데워진 땅', 365, GY + 22, '#fff', 18, 'center'); }
        const zc = .55, cl = v === 'warmUp' ? this.sm((z - zc) * 4) : 1 - this.sm((zc + .2 - z) * 3);
        if (cl > .02) this.cloud(x, y + 20, .25, cl, .35); this.parcel(x, y, 38);
        arrow(x + 80, y + (up ? 50 : -50), x + 80, y + (up ? -50 : 50), '#ffd60a', 6); text(up ? '올라감' : '내려감', x + 100, y + 8, '#ffd60a', 22, 'left'); }
    } else if (q.k === 'shape') { const s = q.s, h = s ? 260 : 80, w = s ? 16 : 6;
      arrow(560, GY - 10, 560, GY - 10 - h, '#ff9f0a', w); text('상승 기류 ' + (s ? '강함' : '약함'), 560, GY + 24, '#ffd60a', 18, 'center');
      for (let i = 0; i < 5; i++) { const ph = (this.t * (s ? .9 : .25) + i / 5) % 1; cx.globalAlpha = .5 * Math.sin(ph * Math.PI); arrow(160 + i * 70, GY - 20 - ph * 160, 160 + i * 70, GY - 50 - ph * 160, '#fff', s ? 4 : 2); } cx.globalAlpha = 1;
      if (u > 0) this.cloud(300, 330, s ? .95 : .05, this.sm(u * 1.6), .9);
    } else { const pop = this.sm(u * 2), fog = this.sm((u - .3) * 2);
      const one = (x, smoke, lab) => { cx.fillStyle = 'rgba(200,230,255,.18)'; cx.strokeStyle = '#bfe6ff'; cx.lineWidth = 4; cx.beginPath(); cx.roundRect(x - 80, 250, 160, 286, 30); cx.fill(); cx.stroke();
        cx.fillStyle = 'rgba(100,180,255,.45)'; cx.fillRect(x - 76, 492, 152, 40);
        cx.fillStyle = '#ff9f0a'; cx.fillRect(x - 30, 214 - pop * 70, 60, 36); if (pop > .1) text('뻥', x + 40, 200 - pop * 40, '#ffd60a', 22, 'left');
        if (smoke) for (let i = 0; i < 18; i++) { cx.fillStyle = 'rgba(150,150,150,.8)'; cx.beginPath(); cx.arc(x - 60 + ((i * 47) % 120), 280 + ((i * 83) % 200), 3, 0, 6.2832); cx.fill(); }
        cx.fillStyle = 'rgba(240,244,250,' + fog * (smoke ? .85 : .3) + ')'; cx.beginPath(); cx.roundRect(x - 76, 254, 152, 238, 26); cx.fill();
        if (lab) text(lab, x - 104, 300, '#fff', 34, 'center'); text(smoke ? '향 연기 있음' : '향 연기 없음', x, 562, smoke ? '#ffd60a' : '#fff', 19, 'center'); };
      if (q.v === 'smoke') { one(200, q.sA, 'A'); one(520, q.sB, 'B'); text('두 병 모두 따뜻한 물이 조금 있고, 똑같이 눌러 두었어요', 365, 128, '#c7c7cc', 17, 'center'); }
      else { one(260, false, ''); const T = 22 + 2 - 5 * fog; cx.fillStyle = 'rgba(8,12,20,.8)'; cx.beginPath(); cx.roundRect(440, 250, 220, 120, 16); cx.fill();
        text('병 속 공기', 550, 290, '#c7c7cc', 18, 'center'); text(u > 0 ? T.toFixed(0) + ' ℃' : '? ℃', 550, 345, '#fff', 38, 'center'); text('간이 가압 장치로 여러 번 눌렀어요', 365, 128, '#c7c7cc', 17, 'center'); } }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const u = this.res ? 1 - this.anim / this.AN : 0;
    text(this.q.q, 365, 76, '#fff', 27, 'center');
    cx.save(); cx.beginPath(); cx.roundRect(20, 100, 690, 470, 20); cx.clip(); this.scene(u); cx.restore();
    this.q.opts.forEach((o, i) => { const b = this.btn(i), r = this.res, mine = r && r.k === i, right = r && i === this.q.ans;
      cx.fillStyle = mine ? (r.good ? '#0f3d1d' : '#4a1210') : right ? '#0f3d1d' : '#1c2a3d'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 22); cx.fill();
      cx.strokeStyle = mine ? (r.good ? '#30d158' : '#ff453a') : right ? '#30d158' : '#0a84ff'; cx.lineWidth = mine || right ? 5 : 3; cx.stroke();
      text(o[0], b.x + b.w / 2, b.y + b.h / 2 + (o[1] ? -4 : 12), '#fff', 36, 'center'); if (o[1]) text(o[1], b.x + b.w / 2, b.y + b.h / 2 + 34, '#c7c7cc', 22, 'center');
      if (mine) text(r.good ? '○ 정답' : '✕ 아쉬워요', b.x + b.w - 14, b.y + 30, r.good ? '#30d158' : '#ff453a', 20, 'right');
      else if (right && r && !r.good) text('○ 정답', b.x + b.w - 14, b.y + 30, '#30d158', 20, 'right'); });
    text('높이·크기 과장 · 간단히 그린 그림', 1070, 588, '#a1a1a8', 16, 'right');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(30, 598, 1040, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(30, 598, 1040 * this.left / 50, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 날씨와 기후 변화 9차시 · 고집 구름 (반 협동 보스전 · 학생 태블릿 판) ----------
   마을 위에서 비를 내리지 않는 「고집 구름」. 구름 속 그림을 보고 네 가지 물음(꼭대기 온도 → 병합/빙정, 얼음 알갱이가 자라는 층,
   지금 떨어질지 머무를지, 0 ℃ 높이 → 비/눈)에 답한다. 맞히면 구름 속 알갱이가 자라 비나 눈이 내리고 구름 힘이 줄어든다.
   틀리면 구름이 다시 뭉쳐 힘을 얻는다. 맞히면 +1, 틀리면 −1 · 60초. 운으로 얻는 점수 없음.
   TV 반 게이지·결과 카드는 공통 틀이 생기면 이어 붙임(지금은 개인 기록만). 크기·높이는 그림용 */
const BOSS_Q = {
  top() { const cold = Math.random() < .5; return { k: 'top', cold, q: '이 구름에서 알갱이는 어떻게 커질까?', opts: ['물방울끼리 부딪쳐 합쳐져요', '수증기가 얼음 알갱이에 달라붙어요'], ans: cold ? 1 : 0,
    why: cold ? '꼭대기가 0 ℃보다 차가워 얼음 알갱이와 물방울이 함께 있어요. 수증기가 얼음 알갱이에 달라붙어 커져요(빙정설).' : '꼭대기까지 0 ℃보다 따뜻해 얼음 알갱이가 없어요. 물방울끼리 부딪쳐 합쳐지며 커져요(병합설).' }; },
  layer() { const v = Math.floor(Math.random() * 3); const Q = ['얼음 알갱이가 가장 잘 커지는 층은?', '얼음 알갱이가 거의 자라지 않는 층은?', '떨어지던 얼음 알갱이가 녹는 층은?'], A = [1, 0, 2];
    const W = ['얼음 알갱이와 물방울이 함께 있는 층이에요. 물방울에서 증발한 수증기가 얼음 알갱이에 달라붙어요.', '맨 위층은 얼음 알갱이만 있어 둘레에 물방울이 없어요. 그래서 거의 자라지 않아요.', '0 ℃보다 따뜻한 아래층에서 얼음 알갱이가 녹아요.'];
    return { k: 'layer', q: Q[v], opts: ['맨 위층', '가운데 층', '아래층'], ans: A[v], why: W[v] }; },
  fall() { if (Math.random() < .5) { const big = Math.random() < .5; return { k: 'fall', big, q: '노란 테두리 물방울은 지금 어떻게 될까?', opts: ['구름 속에 머물러요', '떨어져요'], ans: big ? 1 : 0,
      why: big ? '구름 물방울보다 훨씬 커서 상승 기류보다 빨리 떨어져요.' : '구름 물방울만큼 작아서 아주 천천히 떨어지고, 상승 기류가 받쳐 구름에 머물러요.' }; }
    const left = Math.random() < .5; return { k: 'pair', left, q: '두 물방울 가운데 먼저 떨어지기 시작하는 쪽은?', opts: ['왼쪽', '오른쪽'], ans: left ? 0 : 1, why: '더 큰 물방울이 더 빨리 떨어져 상승 기류를 먼저 이겨요.' }; },
  zero() { const low = Math.random() < .5; return { k: 'zero', low, q: '마을에는 무엇이 내릴까?', opts: ['비', '눈'], ans: low ? 1 : 0,
    why: low ? '땅 근처까지 0 ℃보다 차가워 얼음 알갱이가 녹지 않아요. 눈이 내려요.' : '0 ℃보다 따뜻한 공기를 길게 지나며 얼음 알갱이가 다 녹아요. 비가 내려요.' }; }
};
const BOSS = { gate: true, id: 'boss', n: 9, title: '고집 구름', link: '9차시 강수',
  how: '마을 위에 비를 내리지 않는 고집 구름이 있어요. 오른쪽 구름 속 그림을 보고 아래 답을 눌러요. 맞히면 비나 눈이 내리고 구름 힘이 줄어요. 틀리면 구름이 다시 뭉쳐요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요. 그림 크기·높이는 실제 비율이 아니에요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 구름 꼭대기가 0 ℃보다 차가운지 먼저 봐야 했어요. 다음엔 꼭대기 온도부터 볼래요.',
  ui() { return ''; },
  next() { if (!this.bag || !this.bag.length) { this.bag = ['top', 'layer', 'fall', 'zero'].sort(() => Math.random() - .5); } return BOSS_Q[this.bag.pop()](); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hp = 6; this.max = 6; this.beat = 0; this.fx = []; this.pf = 0; this.flash = 0; this.bag = null; this.q = this.next(); this.t = 0; let last = performance.now();
    msg('', '');
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt; if (this.flash > 0) this.flash -= dt; if (this.pf > 0) this.pf -= dt;
      this.fx = this.fx.filter((f) => { f.y += f.v * dt; f.x += Math.sin(this.t * 2 + f.s) * (f.snow ? 18 : 0) * dt; return f.y < 330; });
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개 · 비를 내리게 한 구름 ' + this.beat + '개'); return false; }
      this.draw(); }); },
  btn(i) { const n = this.q.opts.length, gap = 16, w = (1040 - gap * (n - 1)) / n; return { x: 30 + i * (w + gap), y: 430, w, h: 110 }; },
  down(e) { if (this.done) return; const p = pt(e); for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const good = i === this.q.ans, q = this.q;
    if (good) { this.ok++; this.hp--; const snow = (q.k === 'zero' && q.low); for (let j = 0; j < 26; j++) this.fx.push({ x: 70 + Math.random() * 440, y: 160 + Math.random() * 40, v: snow ? 70 : 260, snow, s: Math.random() * 6 });
      if (this.hp <= 0) { this.beat++; this.max = Math.min(10, this.max + 1); this.hp = this.max; msg('정답! 구름이 비를 다 내렸어요. 새 고집 구름이 왔어요! ' + q.why, 'ok'); } else msg('정답! ' + q.why, 'ok'); }
    else { this.no++; this.hp = Math.min(this.max, this.hp + 1); this.pf = .5; msg('아쉬워요. ' + q.why, 'no'); }
    this.flash = .35; this.fk = i; this.good = good; this.q = this.next(); },
  cloud(x, y, w, h, col) { cx.fillStyle = col; cx.beginPath(); cx.roundRect(x, y + h * .35, w, h * .65, h * .3); cx.fill(); for (let i = 0; i < 3; i++) { cx.beginPath(); cx.arc(x + w * (i + .5) / 3, y + h * .4, h * (.34 + .08 * (i % 2)), 0, 6.2832); cx.fill(); } },
  drp(x, y, r, edge) { cx.fillStyle = '#7cc8ff'; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); if (edge) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.stroke(); } },
  flk(x, y, r) { cx.strokeStyle = '#fff'; cx.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); cx.stroke(); } },
  pic() { const q = this.q, X0 = 590, Y0 = 60, Wd = 480, Ht = 300;
    cx.fillStyle = '#0f1826'; cx.beginPath(); cx.roundRect(X0, Y0, Wd, Ht, 18); cx.fill(); text('구름 속', X0 + 16, Y0 + 30, '#a1a1a8', 18);
    if (q.k === 'top') { this.cloud(X0 + 60, Y0 + 50, 360, 200, 'rgba(200,210,224,.22)');
      if (q.cold) { [[0, 0], [120, 10], [240, -6]].forEach(([a, b]) => this.flk(X0 + 140 + a, Y0 + 110 + b, 10)); [[40, 70], [160, 80], [260, 60]].forEach(([a, b]) => this.drp(X0 + 120 + a, Y0 + 120 + b, 6)); text('꼭대기: 0 ℃보다 차가움', X0 + Wd / 2, Y0 + 280, '#9fd0ff', 24, 'center'); }
      else { [[0, 0], [90, 30], [190, 10], [260, 50], [60, 70], [150, 80]].forEach(([a, b], i) => this.drp(X0 + 130 + a, Y0 + 110 + b, 4 + (i % 3) * 2)); text('꼭대기까지 0 ℃보다 따뜻함', X0 + Wd / 2, Y0 + 280, '#ffb067', 24, 'center'); } }
    else if (q.k === 'layer') { const ys = [Y0 + 50, Y0 + 130, Y0 + 210, Y0 + 280];
      cx.fillStyle = 'rgba(120,180,255,.16)'; cx.fillRect(X0 + 30, ys[0], Wd - 60, 80); cx.fillStyle = 'rgba(120,180,255,.08)'; cx.fillRect(X0 + 30, ys[1], Wd - 60, 80); cx.fillStyle = 'rgba(255,170,90,.12)'; cx.fillRect(X0 + 30, ys[2], Wd - 60, 70);
      [0, 1, 2, 3].forEach((i) => this.flk(X0 + 90 + i * 90, ys[0] + 40, 9)); [0, 1].forEach((i) => this.flk(X0 + 120 + i * 180, ys[1] + 40, 9)); [0, 1, 2].forEach((i) => this.drp(X0 + 80 + i * 150, ys[1] + 30 + (i % 2) * 20, 6)); [0, 1, 2, 3].forEach((i) => this.drp(X0 + 80 + i * 100, ys[2] + 35, 6));
      cx.setLineDash([8, 6]); cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(X0 + 30, ys[2]); cx.lineTo(X0 + Wd - 30, ys[2]); cx.stroke(); cx.setLineDash([]); text('0 ℃', X0 + Wd - 34, ys[2] - 6, '#ff9f0a', 18, 'right');
      text('맨 위층', X0 + 40, ys[0] + 22, '#dbeeff', 18); text('가운데 층', X0 + 40, ys[1] + 22, '#dbeeff', 18); text('아래층', X0 + 40, ys[2] + 22, '#ffd2a8', 18); }
    else if (q.k === 'fall') { this.cloud(X0 + 40, Y0 + 40, 400, 220, 'rgba(200,210,224,.18)'); for (let i = 0; i < 3; i++) arrow(X0 + 110 + i * 130, Y0 + 250, X0 + 110 + i * 130, Y0 + 190, '#FFD60A', 4);
      [[60, 100], [330, 90], [120, 170], [300, 180]].forEach(([a, b]) => this.drp(X0 + 40 + a, Y0 + b, 5)); this.drp(X0 + 240, Y0 + 140, q.big ? 26 : 5, true); text('노란 화살표: 상승 기류', X0 + Wd / 2, Y0 + 285, '#ffe680', 18, 'center'); }
    else if (q.k === 'pair') { this.cloud(X0 + 40, Y0 + 40, 400, 220, 'rgba(200,210,224,.18)'); for (let i = 0; i < 3; i++) arrow(X0 + 110 + i * 130, Y0 + 250, X0 + 110 + i * 130, Y0 + 190, '#FFD60A', 4);
      this.drp(X0 + 150, Y0 + 140, q.left ? 22 : 9, true); this.drp(X0 + 330, Y0 + 140, q.left ? 9 : 22, true); text('왼쪽', X0 + 150, Y0 + 205, '#fff', 20, 'center'); text('오른쪽', X0 + 330, Y0 + 205, '#fff', 20, 'center'); }
    else if (q.k === 'zero') { this.cloud(X0 + 60, Y0 + 30, 360, 90, 'rgba(200,210,224,.25)'); cx.fillStyle = '#3c5a32'; cx.fillRect(X0 + 20, Y0 + 250, Wd - 40, 36);
      const ly = q.low ? Y0 + 282 : Y0 + 140; if (!q.low) { cx.fillStyle = 'rgba(255,150,70,.15)'; cx.fillRect(X0 + 20, ly, Wd - 40, Y0 + 250 - ly); }
      cx.setLineDash([10, 7]); cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(X0 + 20, ly); cx.lineTo(X0 + Wd - 20, ly); cx.stroke(); cx.setLineDash([]); text('0 ℃', X0 + 30, ly - 8, '#ff9f0a', 20);
      [[100, 0], [220, 20], [340, 6]].forEach(([a, b]) => this.flk(X0 + a, Y0 + 130 + b, 9)); text(q.low ? '땅 근처까지 0 ℃보다 차가움' : '0 ℃ 높이가 땅에서 높음', X0 + Wd / 2, Y0 + 240, q.low ? '#9fd0ff' : '#ffb067', 20, 'center'); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    /* 마을 */
    cx.fillStyle = '#2a3442'; cx.fillRect(30, 50, 520, 300); cx.fillStyle = '#5a4a32'; cx.fillRect(30, 320, 520, 30);
    [[110, 300], [250, 296], [400, 302]].forEach(([x, y]) => { cx.fillStyle = '#d9c8a8'; cx.fillRect(x - 26, y - 6, 52, 26); cx.fillStyle = '#9b4a3a'; cx.beginPath(); cx.moveTo(x - 34, y - 4); cx.lineTo(x, y - 30); cx.lineTo(x + 34, y - 4); cx.fill(); });
    text(this.beat ? '마을에 비가 내렸어요 · ' + this.beat + '번' : '가뭄이 든 마을', 290, 342, '#ffe680', 18, 'center');
    this.fx.forEach((f) => { if (f.snow) this.flk(f.x, f.y, 6); else { cx.strokeStyle = '#9fd0ff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - 2, f.y + 16); cx.stroke(); } });
    /* 고집 구름 */
    const sc = 1 + (this.pf > 0 ? .08 * Math.sin(this.pf * 30) : 0) + .03 * Math.sin(this.t * 2), gx = 290, gy = 130;
    cx.save(); cx.translate(gx, gy); cx.scale(sc, sc); this.cloud(-200, -80, 400, 160, '#6e7684'); cx.fillStyle = '#1d1d1f'; cx.beginPath(); cx.arc(-50, 10, 10, 0, 6.2832); cx.arc(50, 10, 10, 0, 6.2832); cx.fill();
    cx.strokeStyle = '#1d1d1f'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(-72, -16); cx.lineTo(-30, -6); cx.moveTo(72, -16); cx.lineTo(30, -6); cx.stroke(); cx.beginPath(); cx.moveTo(-24, 44); cx.lineTo(24, 44); cx.stroke(); cx.restore();
    text('고집 구름', 290, 76, '#fff', 22, 'center');
    cx.fillStyle = '#3a3a3c'; cx.beginPath(); cx.roundRect(90, 236, 400, 20, 10); cx.fill(); cx.fillStyle = '#FF9F0A'; cx.beginPath(); cx.roundRect(90, 236, 400 * this.hp / this.max, 20, 10); cx.fill(); text('구름 힘', 80, 253, '#ffd2a8', 16, 'right');
    this.pic();
    text(this.q.q, 550, 405, '#fff', 30, 'center');
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i), hl = this.flash > 0 && false; cx.fillStyle = hl ? '#3a3200' : '#2c2c2e'; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = '#48484a'; cx.lineWidth = 3; cx.stroke(); text(this.q.opts[i], b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', this.q.opts[i].length > 12 ? 26 : 32, 'center'); }
    if (this.flash > 0) { cx.fillStyle = this.good ? 'rgba(48,209,88,.25)' : 'rgba(255,69,58,.25)'; cx.fillRect(0, 0, W, H); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(30, 586, 1040, 14); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(30, 586, 1040 * this.left / 60, 14);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

const GAMES = { probe: PRB, windmill: WMD, wxdet: WDT, rain: RNS, lowsend: LSD, picnic: PIC, target: TGT, warm: WRM, chain: CHN, deliver: DLV, latdet: LDT, dew: DEW, cloud: CLD, boss: BOSS }; let G = GAMES[root.dataset.game]; if (!G) return;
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
