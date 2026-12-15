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

const GAMES = { probe: PRB }; let G = GAMES[root.dataset.game]; if (!G) return;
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
