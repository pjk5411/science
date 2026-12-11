/* 기체의 성질 단원 기록 게임 (수업 화면 안 게임 장면) · games.js 와 같은 틀
   - 장면 안 <div class="gm" data-game="pee|ice|marsh|rocket|balloon|gsurv"> 에 게임을 그림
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
/* 입자 상자(캔버스 좌표) : 속도 벡터 + 움직이는 벽(피스톤)과의 탄성 충돌(v' = 2u - v). 속력은 천천히 처음 값으로 돌아가 부피를 줄이면 잠깐 빨라진다 */
function mkPG(b, n, v, r, rel) {
  var g = { b: b.slice(), pb: b.slice(), p: [], v: v, r: r, rel: rel == null ? .008 : rel, pt: 0 };
  for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, k = .8 + Math.random() * .4; g.p.push({ x: b[0] + r + Math.random() * (b[2] - b[0] - 2 * r), y: b[1] + r + Math.random() * (b[3] - b[1] - 2 * r), vx: Math.cos(a) * v * k, vy: Math.sin(a) * v * k, k: k }); }
  function cl2(x, a, c) { return Math.max(a, Math.min(c, x)); }
  g.once = function () {
    var B = g.b, P = g.pb, u = [0, 1, 2, 3].map(function (i) { return cl2(B[i] - P[i], -5, 5); }); g.pb = B.slice();
    g.p.forEach(function (q) { q.x += q.vx; q.y += q.vy;
      if (q.x < B[0] + r) { q.x = B[0] + r; if (q.vx < u[0]) q.vx = 2 * u[0] - q.vx; } if (q.x > B[2] - r) { q.x = B[2] - r; if (q.vx > u[2]) q.vx = 2 * u[2] - q.vx; }
      if (q.y < B[1] + r) { q.y = B[1] + r; if (q.vy < u[1]) q.vy = 2 * u[1] - q.vy; } if (q.y > B[3] - r) { q.y = B[3] - r; if (q.vy > u[3]) q.vy = 2 * u[3] - q.vy; }
      var tg = g.v * q.k, sp = Math.hypot(q.vx, q.vy) || 1e-6; if (sp > tg * 2.6) { q.vx *= tg * 2.6 / sp; q.vy *= tg * 2.6 / sp; sp = tg * 2.6; } var f = 1 + (tg / sp - 1) * g.rel; q.vx *= f; q.vy *= f; });
  };
  /* 그릴 때마다 지난 시간만큼(60프레임/초 기준) 나아간다 */
  g.step = function () { var now = performance.now(), m = g.pt ? Math.round((now - g.pt) / 16.7) : 1; g.pt = now; m = Math.max(0, Math.min(3, m)); for (var i = 0; i < m; i++) g.once(); };
  g.draw = function (col) { cx.fillStyle = col; g.p.forEach(function (q) { cx.beginPath(); cx.arc(q.x, q.y, r, 0, 7); cx.fill(); }); };
  return g;
}
/* 쉬는 동안에도 입자가 움직이도록 가끔 다시 그린다 */
setInterval(function () { if (G && G.ready && G.ambient && root.offsetParent && !G.go) G.draw(); }, 33);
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
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="예) 다음엔 피스톤을 조금 덜 당겨 볼래요. 압력이 작아지면 부피가 커지니까요."></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}


/* ---------- 기체 4차시 에어 로켓 (보일 법칙) ---------- */
const GR = { id: 'rocket', n: 4, title: '에어 로켓', link: '4차시 생활 속 압력과 부피',
  how: '페트병을 얼마나 세게 밟을지(병 속 공기의 부피)와 발사 각도를 정하고 발사를 누르세요. 병을 많이 눌러 부피가 작아질수록 병 속 공기의 압력이 커져서 로켓이 세게 나가요. 세 판 동안 과녁에 가깝게 떨어뜨리세요.',
  note: '기록 기준: 세 판에서 과녁 중심과 떨어진 거리를 더한 값이에요. 작을수록 좋아요. (온도는 일정, 병 속 공기는 처음 1.5 L · 1기압)',
  better: 'low', fmt: (v) => v.toFixed(1) + ' m',
  targets: [12, 21, 30], V0: 1.5, MAXX: 40,
  init() { this.r = 0; this.sum = 0; this.res = []; this.fly = null; this.trails = []; this.squash = 0; this.parts = []; for (let i = 0; i < 16; i++) this.parts.push({ u: Math.random(), w: Math.random(), a: Math.random() * 6.28 }); },
  ui() { return '<div class="grow"><span class="chipb" id="rkChip"></span></div>' +
    '<div class="grow"><span>밟은 뒤 병 속 공기 부피</span><span class="val" id="vvO"></span></div><div class="grow"><button class="gb gh" id="vm">−</button><input type="range" id="vv" min="0.75" max="1.45" step="0.01" value="1.2"><button class="gb gh" id="vp">+</button></div>' +
    '<div class="grow"><span>발사 각도</span><span class="val" id="anO"></span></div><div class="grow"><button class="gb gh" id="am">−</button><input type="range" id="an" min="20" max="70" step="1" value="45"><button class="gb gh" id="ap">+</button></div>' +
    '<div class="grow"><button class="gb" id="fire" style="min-width:200px">밟아서 발사</button></div>'; },
  P() { return this.V0 / +$('#vv').value; },
  bind() {
    const u = () => { $('#vvO').textContent = (+$('#vv').value).toFixed(2) + ' L → ' + this.P().toFixed(2) + ' 기압'; $('#anO').textContent = $('#an').value + '°'; if (!this.fly) this.draw(); };
    [['vv', 'vm', 'vp'], ['an', 'am', 'ap']].forEach(([s, m, p]) => { $('#' + s).oninput = u; $('#' + m).onclick = () => { $('#' + s).stepDown(); u(); }; $('#' + p).onclick = () => { $('#' + s).stepUp(); u(); }; });
    $('#fire').onclick = () => this.fire(); u(); this.chip();
  },
  chip() { const c = $('#rkChip'); if (c) c.textContent = (Math.min(this.r, 2) + 1) + '판 과녁: ' + this.targets[Math.min(this.r, 2)] + ' m'; },
  fire() {
    if (this.fly || this.r >= 3) return; const P = this.P(), th = +$('#an').value * Math.PI / 180;
    /* 발사 빠르기: 병 속 압력이 대기압보다 큰 만큼에 따라 정해짐 (단순 모형) */
    const v0 = 21 * Math.sqrt(Math.max(0, P - 1)); $('#fire').disabled = true; this.squash = 0;
    let t = 0, phase = 0; this.fly = { x: 0, y: 0, vx: v0 * Math.cos(th), vy: v0 * Math.sin(th), pts: [[0, 0]], P: P };
    loop((dt) => {
      if (phase === 0) { this.squash = Math.min(1, this.squash + dt * 4); this.draw(); if (this.squash >= 1) phase = 1; return; }
      const f = this.fly; t += dt * 1.6; const s = dt * 1.6; f.x += f.vx * s; f.vy -= g * s; f.y += f.vy * s; f.pts.push([f.x, Math.max(0, f.y)]); this.squash = Math.max(0, this.squash - dt * 3);
      if (f.y <= 0 && t > .05) { f.y = 0; const tg = this.targets[this.r], d = Math.round(Math.abs(f.x - tg) * 10) / 10; this.sum = Math.round((this.sum + d) * 10) / 10; this.res.push(tg + ' m 과녁 ' + d + ' m');
        this.trails.push(f.pts); this.fly = null; this.r++;
        msg(f.x.toFixed(1) + ' m에 떨어짐 · 과녁과 ' + d + ' m' + (this.r < 3 ? ' → 다음 과녁은 ' + this.targets[this.r] + ' m' : ''), d < 1.5 ? 'ok' : '');
        this.chip(); $('#fire').disabled = this.r >= 3; this.draw(); if (this.r >= 3) finish(this.sum, this.res.join(' · ')); return false; }
      if (f.x > this.MAXX + 4) { f.vx = 0; }
      this.draw();
    });
  },
  draw() {
    const gy = H - 70, x0 = 230, S = (W - x0 - 40) / this.MAXX; cx.clearRect(0, 0, W, H);
    const sky = cx.createLinearGradient(0, 0, 0, gy); sky.addColorStop(0, '#0b1b2b'); sky.addColorStop(1, '#1d3b52'); cx.fillStyle = sky; cx.fillRect(0, 0, W, gy);
    cx.fillStyle = '#2d4a2a'; cx.fillRect(0, gy, W, H - gy);
    for (let m = 0; m <= this.MAXX; m += 5) { cx.fillStyle = 'rgba(255,255,255,.25)'; cx.fillRect(x0 + m * S, gy, 1, 10); text(m + 'm', x0 + m * S, gy + 28, '#9fb3c8', 13, 'center'); }
    const tg = this.targets[Math.min(this.r, 2)]; [[1.5, '#d93025'], [.9, '#fff'], [.4, '#0066cc']].forEach(([r, c]) => { cx.fillStyle = c; cx.beginPath(); cx.ellipse(x0 + tg * S, gy + 4, r * S, 6, 0, 0, 7); cx.fill(); });
    text('과녁 ' + tg + ' m', x0 + tg * S, gy - 14, '#FFD60A', 16, 'center');
    this.trails.forEach((p) => { cx.strokeStyle = 'rgba(255,255,255,.25)'; cx.setLineDash([5, 6]); cx.lineWidth = 2; cx.beginPath(); p.forEach((q, i) => { const X = x0 + q[0] * S, Y = gy - q[1] * S; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.stroke(); cx.setLineDash([]); });
    /* 발사대와 관 */
    const th = +($('#an') ? $('#an').value : 45) * Math.PI / 180, lx = x0, ly = gy - 6;
    cx.strokeStyle = '#8e8e93'; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(lx, ly); cx.lineTo(lx + Math.cos(th) * 46, ly - Math.sin(th) * 46); cx.stroke();
    cx.strokeStyle = '#636366'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(lx, ly); cx.quadraticCurveTo(lx - 50, gy + 8, 150, gy - 10); cx.stroke();
    /* 페트병 (밟으면 납작해짐) + 병 속 공기 입자 */
    const V = $('#vv') ? +$('#vv').value : 1.5, k = 1 - (1 - V / 1.5) * this.squash;
    const bw = 120 * k, bh = 46, bx = 150 - bw, by = gy - bh;
    cx.fillStyle = 'rgba(100,210,255,.18)'; cx.strokeStyle = '#c7d3e0'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect ? cx.roundRect(bx, by, bw, bh, 12) : cx.rect(bx, by, bw, bh); cx.fill(); cx.stroke();
    cx.fillStyle = '#34c759'; cx.fillRect(148, by + 14, 12, 18);
    this.parts.forEach((p) => { p.a += .15; const X = bx + 8 + (bw - 16) * ((p.u + Math.sin(p.a) * .05 + 1) % 1), Y = by + 8 + (bh - 16) * ((p.w + Math.cos(p.a * 1.3) * .08 + 1) % 1); cx.fillStyle = '#64D2FF'; cx.beginPath(); cx.arc(X, Y, 4, 0, 7); cx.fill(); });
    /* 발 */
    const fy = by - 26 + (this.squash > 0 ? 6 : 0); cx.fillStyle = '#e8e8ed'; cx.beginPath(); cx.roundRect ? cx.roundRect(bx + bw / 2 - 40, fy, 80, 24, 10) : cx.rect(bx + bw / 2 - 40, fy, 80, 24); cx.fill(); cx.fillStyle = '#3a3a3c'; cx.fillRect(bx + bw / 2 - 18, fy - 60, 36, 62);
    /* 압력계 */
    const P = $('#vv') ? 1 + (this.P() - 1) * this.squash : 1, gx = 80, gyy = 170, R = 52;
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.arc(gx, gyy, R + 10, 0, 7); cx.fill(); cx.strokeStyle = '#3a3a3c'; cx.lineWidth = 10; cx.beginPath(); cx.arc(gx, gyy, R, Math.PI * .8, Math.PI * 2.2); cx.stroke();
    const fr = Math.min(1, (P - 1) / 1); cx.strokeStyle = '#FFD60A'; cx.beginPath(); cx.arc(gx, gyy, R, Math.PI * .8, Math.PI * (.8 + 1.4 * fr)); cx.stroke();
    const na = Math.PI * (.8 + 1.4 * fr); cx.strokeStyle = '#ff453a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(gx, gyy); cx.lineTo(gx + Math.cos(na) * (R - 8), gyy + Math.sin(na) * (R - 8)); cx.stroke();
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.arc(gx, gyy, 6, 0, 7); cx.fill(); text(P.toFixed(2) + ' 기압', gx, gyy + R + 34, '#fff', 16, 'center'); text('병 속 공기', gx, gyy - R - 20, '#a1a1a8', 13, 'center');
    /* 로켓 */
    const f = this.fly; let rx = lx + Math.cos(th) * 46, ry = ly - Math.sin(th) * 46, ra = -th;
    if (f) { rx = x0 + f.x * S; ry = gy - Math.max(0, f.y) * S; ra = Math.atan2(-f.vy, f.vx); cx.strokeStyle = 'rgba(255,214,10,.6)'; cx.lineWidth = 2; cx.beginPath(); f.pts.forEach((q, i) => { const X = x0 + q[0] * S, Y = gy - q[1] * S; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.stroke(); }
    if (this.r < 3 || f) { cx.save(); cx.translate(rx, ry); cx.rotate(ra); cx.fillStyle = '#f5f5f7'; cx.fillRect(-26, -6, 40, 12); cx.fillStyle = '#ff453a'; cx.beginPath(); cx.moveTo(14, -6); cx.lineTo(28, 0); cx.lineTo(14, 6); cx.fill(); cx.fillStyle = '#0a84ff'; cx.beginPath(); cx.moveTo(-26, -6); cx.lineTo(-34, -14); cx.lineTo(-18, -6); cx.fill(); cx.beginPath(); cx.moveTo(-26, 6); cx.lineTo(-34, 14); cx.lineTo(-18, 6); cx.fill(); cx.restore(); }
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3판</b>', '합계 <b>' + this.sum.toFixed(1) + ' m</b>');
  } };

/* ---------- 기체 8차시 열기구 (샤를 법칙) ---------- */
const GB = { id: 'balloon', n: 8, title: '열기구 띄우기', link: '8차시 생활 속 온도와 부피',
  how: '버너 단추를 누르고 있으면 풍선 속 공기가 데워져요. 데워진 공기는 부피가 커져 일부가 아래로 빠져나가고, 열기구가 가벼워져 떠올라요. 손을 떼면 공기가 식어요. 노란 띠 높이에 3초 동안 머무르면 다음 단계예요.',
  note: '기록 기준: 3단계를 모두 깨는 데 걸린 시간이에요. 짧을수록 좋아요. (실제 열기구 크기·무게로 계산해요. 시간은 4배 빠르게 흘러요.)',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  goals: [60, 160, 100], V: 2800, M: 700, TO: 288, BAND: 12, HOLD: 3, MAXH: 200,
  init() { this.st = 0; this.h = 0; this.v = 0; this.T = 343; this.burn = false; this.t = 0; this.hold = 0; this.done = false; this.esc = []; this.go = false;
    this.parts = []; for (let i = 0; i < 26; i++) this.parts.push({ a: Math.random() * 6.28, r: Math.random(), s: Math.random() * 6.28 }); },
  ui() { return '<div class="grow"><span class="chipb" id="hbChip"></span></div><div class="grow"><button class="gb" id="burn" style="min-width:260px;min-height:90px;font-size:28px">버너 켜기 (누르고 있기)</button></div><div class="grow small mute">키보드 스페이스 바를 눌러도 돼요.</div>'; },
  bind() {
    const b = $('#burn'), on = (e) => { e.preventDefault(); this.burn = true; b.style.background = '#ff6b2c'; if (!this.go) this.run(); }, off = () => { this.burn = false; b.style.background = ''; };
    b.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach((k) => b.addEventListener(k, off));
    this._kd = (e) => { if (e.code === 'Space' && root.offsetParent) { e.preventDefault(); e.stopPropagation(); if (!this.burn) on(e); } }; this._ku = (e) => { if (e.code === 'Space') off(); };
    addEventListener('keydown', this._kd, true); addEventListener('keyup', this._ku, true); this.chip();
  },
  chip() { const c = $('#hbChip'); if (c) c.textContent = (this.st + 1) + '단계 목표: ' + this.goals[Math.min(this.st, 2)] + ' m'; },
  run() { this.go = true; loop((dt) => {
    const k = dt * 4; for (let i = 0; i < 4; i++) this.phys(k / 4); this.t += dt; this.draw(); if (this.done) { this.go = false; return false; }
  }); },
  phys(dt) {
    const rho = 1.2 * Math.exp(-this.h / 8500), Tin = this.T;
    /* 샤를 법칙: 압력이 같을 때 데워진 공기는 부피가 커지므로, 같은 풍선 부피 안에 남는 공기는 바깥 공기보다 TO/Tin 만큼 가벼움 */
    const lift = rho * this.V * g * (1 - this.TO / Tin), mIn = rho * this.V * this.TO / Tin, mEff = this.M + mIn;
    const drag = .5 * rho * .5 * 250 * this.v * Math.abs(this.v); let a = (lift - this.M * g - drag) / mEff;
    this.v += a * dt; this.h += this.v * dt; if (this.h <= 0) { this.h = 0; if (this.v < 0) this.v = 0; }
    this.T += (this.burn ? 1.6 : 0) * dt - (this.T - this.TO) * .006 * dt; this.T = Math.min(this.T, 393);
    const gl = this.goals[this.st]; if (Math.abs(this.h - gl) <= this.BAND) { this.hold += dt / 4; if (this.hold >= this.HOLD) { this.st++; this.hold = 0; ding0(); if (this.st >= 3) { this.done = true; this.burn = false; const v = Math.round(this.t * 10) / 10; msg('성공! 3단계를 ' + v.toFixed(1) + '초에 깼어요', 'ok'); finish(v, '목표 높이 ' + this.goals.join(' m → ') + ' m'); } else { msg((this.st) + '단계 성공! 다음 목표는 ' + this.goals[this.st] + ' m', 'ok'); this.chip(); } } } else this.hold = 0;
    if (Math.random() < (this.burn ? .5 : .05) * dt * 10) this.esc.push({ x: (Math.random() - .5) * 30, y: 0, a: 1 });
  },
  draw() {
    cx.clearRect(0, 0, W, H); const top = 40, gy = H - 50, S = (gy - top) / this.MAXH;
    const sky = cx.createLinearGradient(0, top, 0, gy); sky.addColorStop(0, '#0d2a4a'); sky.addColorStop(1, '#5b9bd5'); cx.fillStyle = sky; cx.fillRect(0, 0, W, gy);
    cx.fillStyle = '#3d6b35'; cx.fillRect(0, gy, W, H - gy);
    for (let m = 0; m <= this.MAXH; m += 20) { const y = gy - m * S; cx.fillStyle = 'rgba(255,255,255,.3)'; cx.fillRect(60, y, 14, 1); text(m + 'm', 52, y + 5, '#dce8f5', 13, 'right'); }
    if (!this.done) { const gl = this.goals[this.st]; cx.fillStyle = 'rgba(255,214,10,.22)'; cx.fillRect(80, gy - (gl + this.BAND) * S, W - 300, 2 * this.BAND * S); cx.fillStyle = '#FFD60A'; cx.fillRect(80, gy - gl * S, W - 300, 2); text('목표 ' + gl + ' m', W - 230, gy - gl * S + 5, '#FFD60A', 16); }
    /* 열기구 (그림 크기는 보기 좋게 줄였음) */
    const bx = W * .45, by = gy - this.h * S - 70, Rb = 52, u = (this.T - 288) / 105;
    const col = 'rgb(' + Math.round(200 + 55 * u) + ',' + Math.round(120 - 40 * u) + ',' + Math.round(70 - 30 * u) + ')';
    cx.fillStyle = col; cx.beginPath(); cx.arc(bx, by - 20, Rb, Math.PI * .85, Math.PI * 2.15); cx.lineTo(bx + 14, by + 40); cx.lineTo(bx - 14, by + 40); cx.closePath(); cx.fill();
    cx.strokeStyle = 'rgba(0,0,0,.25)'; cx.lineWidth = 2; [-.5, 0, .5].forEach((o) => { cx.beginPath(); cx.moveTo(bx + o * Rb * .9, by - 20 - Rb * .85); cx.quadraticCurveTo(bx + o * Rb * 1.2, by, bx + o * 24, by + 40); cx.stroke(); });
    /* 풍선 속 공기 입자: 데워질수록 빨라지고 개수가 줄어듦(일부가 빠져나감) */
    const n = Math.round(26 * 343 / this.T); this.parts.forEach((p, i) => { if (i >= n) return; p.a += .02 + .08 * u; const rr = Rb * .75 * Math.sqrt(p.r), X = bx + Math.cos(p.a + p.s) * rr, Y = by - 22 + Math.sin(p.a * 1.3 + p.s) * rr * .9; cx.fillStyle = '#fff'; cx.globalAlpha = .85; cx.beginPath(); cx.arc(X, Y, 3.2, 0, 7); cx.fill(); cx.globalAlpha = 1; });
    this.esc.forEach((e) => { e.y += 1.2; e.a -= .02; cx.fillStyle = 'rgba(255,255,255,' + Math.max(0, e.a) + ')'; cx.beginPath(); cx.arc(bx + e.x, by + 44 + e.y, 3, 0, 7); cx.fill(); }); this.esc = this.esc.filter((e) => e.a > 0);
    cx.strokeStyle = '#5c3b1e'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(bx - 12, by + 40); cx.lineTo(bx - 10, by + 56); cx.moveTo(bx + 12, by + 40); cx.lineTo(bx + 10, by + 56); cx.stroke();
    cx.fillStyle = '#8b5e34'; cx.fillRect(bx - 12, by + 56, 24, 16);
    if (this.burn) { cx.fillStyle = '#ffb02e'; cx.beginPath(); cx.moveTo(bx - 6, by + 42); cx.quadraticCurveTo(bx, by + 18 - Math.random() * 8, bx + 6, by + 42); cx.fill(); }
    /* 온도계 */
    const tx = W - 70, tT = this.T - 273; cx.fillStyle = '#1c1c1f'; cx.fillRect(tx - 14, 80, 28, 280); cx.fillStyle = '#ff453a'; const fh = 260 * Math.min(1, Math.max(0, (tT) / 120)); cx.fillRect(tx - 8, 350 - fh, 16, fh); cx.beginPath(); cx.arc(tx, 370, 20, 0, 7); cx.fill();
    text('풍선 속', tx, 70, '#fff', 14, 'center'); text(tT.toFixed(0) + ' °C', tx, 410, '#fff', 18, 'center'); text('바깥 15 °C', tx, 432, '#c7d3e0', 12, 'center');
    if (Math.abs(this.v) > .1) arrow(bx + 80, by, bx + 80, by - this.v * 18, '#30d158', 4, '');
    text('높이 ' + this.h.toFixed(0) + ' m · ' + (this.v >= 0 ? '오르는 중 ' : '내려가는 중 ') + Math.abs(this.v).toFixed(1) + ' m/s', bx + 100, by + 10, '#fff', 15);
    if (this.hold > 0 && !this.done) { cx.fillStyle = '#FFD60A'; cx.fillRect(bx - 50, by + 82, 100 * this.hold / this.HOLD, 6); }
    if (!this.go && !this.done && this.t === 0) text('버너를 눌러 풍선 속 공기를 데워 보세요', W * .45, 120, '#fff', 20, 'center');
    hud('<b>' + Math.min(this.st + 1, 3) + ' / 3단계</b>', '<b>' + this.t.toFixed(1) + '초</b>');
  } };
function ding0() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), gg = a.createGain(); o.frequency.value = 988; gg.gain.value = .12; o.connect(gg); gg.connect(a.destination); o.start(); gg.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .35); o.stop(a.currentTime + .4); } catch (e) {} }



/* ---------- 기체 1차시 얇은 얼음 건너기 (압력) ---------- */
const GI = { id: 'ice', n: 1, title: '얇은 얼음 건너기', link: '1차시 기체의 압력',
  how: '세 개의 얼음판을 차례로 건너요. 신발(바닥에 닿는 면적)을 고르고, 실을 짐의 무게를 정한 다음 건너기를 누르세요. 압력계 바늘이 빨간 구역(이쯤에서 얼음이 깨져요)에 가까울수록 위험해요. 정확히 어디서 깨지는지는 건너 봐야 알아요!',
  note: '기록 기준: 깨지지 않고 건넌 얼음판에서 실은 짐을 모두 더한 값이에요. 깨진 판은 0 kg이에요. 사람의 질량은 50 kg이에요.',
  better: 'high', fmt: (v) => v + ' kg',
  stages: [{ L: 15000, opts: ['bare', 'shoe'] }, { L: 3000, opts: ['shoe', 'sled'] }, { L: 2000, opts: ['bare', 'shoe', 'sled'] }],
  shoes: { bare: { n: '맨발', A: 0.015 }, shoe: { n: '설피', A: 0.09 }, sled: { n: '썰매에 엎드리기', A: 0.5 } },
  init() { this.r = 0; this.sum = 0; this.res = []; this.go = false; this.x = 0; this.fall = 0; this.crack = false; this.newStage(); },
  newStage() { const st = this.stages[Math.min(this.r, 2)]; this.trueL = st.L * (0.9 + Math.random() * 0.2); this.shoe = st.opts[st.opts.length - 1]; },
  ui() { return '<div class="grow"><span class="chipb" id="icChip"></span></div><div class="grow" id="icShoes" style="flex-wrap:wrap"></div>' +
    '<div class="grow"><span>짐의 무게</span><span class="val" id="cgO"></span></div><div class="grow"><button class="gb gh" id="cm">−</button><input type="range" id="cg" min="0" max="120" step="1" value="20"><button class="gb gh" id="cp">+</button></div>' +
    '<div class="grow"><button class="gb" id="cross" style="min-width:200px">건너기</button></div>'; },
  P() { return (50 + +$('#cg').value) * g / this.shoes[this.shoe].A; },
  bind() {
    const u = () => { $('#cgO').textContent = $('#cg').value + ' kg'; if (!this.go) this.draw(); };
    $('#cg').oninput = u; $('#cm').onclick = () => { $('#cg').stepDown(); u(); }; $('#cp').onclick = () => { $('#cg').stepUp(); u(); };
    $('#cross').onclick = () => this.cross(); this.shoeBtns(); u();
  },
  shoeBtns() {
    const st = this.stages[Math.min(this.r, 2)], box = $('#icShoes'); if (!box) return;
    box.innerHTML = st.opts.map((k) => '<button class="gb ' + (k === this.shoe ? '' : 'gh') + '" data-s="' + k + '">' + this.shoes[k].n + '</button>').join('');
    box.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { if (this.go) return; this.shoe = b.dataset.s; this.shoeBtns(); this.draw(); }; });
    $('#icChip').textContent = (Math.min(this.r, 2) + 1) + '번째 얼음판' + (this.r === 2 ? ' (가장 얇아요)' : '');
  },
  cross() {
    if (this.go || this.r >= 3) return; this.go = true; this.x = 0; this.fall = 0; this.crack = false; $('#cross').disabled = true;
    const P = this.P(), ok = P <= this.trueL, cg = +$('#cg').value;
    loop((dt) => {
      if (!this.crack) { this.x += dt * .35; if (!ok && this.x > .45) this.crack = true; }
      else this.fall += dt;
      this.draw();
      if (this.x >= 1 || this.fall > 1.2) {
        this.go = false; const got = ok ? cg : 0; this.sum += got; this.res.push(this.shoes[this.shoe].n + ' ' + (ok ? cg + ' kg' : '깨짐'));
        msg(ok ? '건넜어요! 짐 ' + cg + ' kg' : '얼음이 깨졌어요! 이 판은 0 kg', ok ? 'ok' : 'no');
        this.r++; if (this.r >= 3) { $('#cross').disabled = true; finish(this.sum, this.res.join(' · ')); }
        else { setTimeout(() => { this.newStage(); this.x = 0; this.fall = 0; this.crack = false; $('#cross').disabled = false; this.shoeBtns(); this.draw(); }, 900); }
        return false;
      }
    });
  },
  draw() {
    cx.clearRect(0, 0, W, H); const st = this.stages[Math.min(this.r, 2)], gy = H * .58, thick = [26, 16, 10][Math.min(this.r, 2)];
    const sky = cx.createLinearGradient(0, 0, 0, gy); sky.addColorStop(0, '#0b2238'); sky.addColorStop(1, '#3d6f94'); cx.fillStyle = sky; cx.fillRect(0, 0, W, gy);
    cx.fillStyle = '#123a52'; cx.fillRect(0, gy, W, H - gy);
    cx.fillStyle = '#e8f6ff'; cx.fillRect(0, gy - 30, 120, 40); cx.fillRect(W - 120, gy - 30, 120, 40);
    const x0 = 120, x1 = W - 120, px = x0 + (x1 - x0) * Math.min(1, this.x);
    cx.fillStyle = 'rgba(200,235,255,.8)';
    if (this.crack) { cx.fillRect(x0, gy - 10, px - x0 - 40, thick); cx.fillRect(px + 40, gy - 10, x1 - px - 40, thick); cx.save(); cx.translate(px, gy - 10 + this.fall * 60); cx.rotate(this.fall * .5); cx.fillRect(-38, 0, 76, thick); cx.restore(); }
    else cx.fillRect(x0, gy - 10, x1 - x0, thick);
    const sh = this.shoes[this.shoe], A = sh.A, y = gy - 10 + (this.crack ? this.fall * 80 : 0);
    /* 사람 (실제 비율, 키 약 1.6 m를 약 150 px로) */
    cx.save(); cx.translate(px, y);
    const limb = (x1, y1, x2, y2, w, c) => { cx.strokeStyle = c; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); };
    const head = (hx, hy) => { cx.fillStyle = '#f2c49b'; cx.beginPath(); cx.ellipse(hx, hy, 13, 15, 0, 0, 7); cx.fill(); cx.fillStyle = '#3b2a20'; cx.beginPath(); cx.moveTo(hx - 14, hy - 2); cx.bezierCurveTo(hx - 16, hy - 20, hx + 14, hy - 24, hx + 14, hy - 4); cx.bezierCurveTo(hx + 6, hy - 12, hx - 6, hy - 12, hx - 14, hy - 2); cx.fill(); cx.fillStyle = '#3b2a20'; cx.beginPath(); cx.arc(hx + 6, hy - 1, 1.8, 0, 7); cx.fill(); };
    if (this.shoe === 'sled') { cx.fillStyle = '#8b5e34'; cx.beginPath(); cx.roundRect(-72, -12, 144, 12, 6); cx.fill(); cx.fillStyle = '#6b4526'; cx.fillRect(-60, -4, 120, 4);
      limb(-6, -26, 52, -24, 15, '#2f3b57'); limb(52, -24, 60, -18, 12, '#3a2e2a'); cx.fillStyle = '#ff6a3d'; cx.beginPath(); cx.moveTo(-30, -18); cx.bezierCurveTo(-34, -48, -30, -66, -18, -72); cx.bezierCurveTo(-8, -76, 6, -70, 8, -54); cx.lineTo(10, -20); cx.closePath(); cx.fill(); head(-14, -88);
      cx.fillStyle = '#c9a27a'; cx.fillRect(14, -54, 32, 28); cx.fillStyle = '#a98456'; cx.fillRect(28, -54, 4, 28); limb(0, -56, 18, -42, 9, '#ff6a3d'); }
    else { const step = Math.sin(this.x * 40) * 8;
      limb(-4, -74, -6 - step * .6, -40, 15, '#2f3b57'); limb(-6 - step * .6, -40, -8 - step, -6, 12, '#2f3b57'); limb(4, -74, 6 + step * .6, -40, 15, '#2f3b57'); limb(6 + step * .6, -40, 8 + step, -6, 12, '#2f3b57');
      cx.fillStyle = '#ff6a3d'; cx.beginPath(); cx.moveTo(-18, -72); cx.bezierCurveTo(-23, -98, -21, -120, -12, -130); cx.bezierCurveTo(-4, -136, 6, -136, 13, -130); cx.bezierCurveTo(22, -120, 23, -98, 18, -72); cx.closePath(); cx.fill(); cx.fillStyle = 'rgba(0,0,0,.14)'; cx.beginPath(); cx.moveTo(4, -130); cx.bezierCurveTo(22, -120, 23, -98, 18, -72); cx.lineTo(6, -72); cx.closePath(); cx.fill();
      cx.fillStyle = '#f2c49b'; cx.fillRect(-4, -136, 8, 8); head(0, -148); cx.fillStyle = '#c9a27a'; cx.fillRect(14, -118, 32, 30); cx.fillStyle = '#a98456'; cx.fillRect(28, -118, 4, 30); limb(10, -122, 30, -96, 10, '#e55a2e'); limb(30, -96, 38, -92, 9, '#f2c49b');
      if (this.shoe === 'shoe') { cx.fillStyle = '#5a3d22'; cx.beginPath(); cx.ellipse(-8 - step, -3, 26, 5, 0, 0, 7); cx.fill(); cx.beginPath(); cx.ellipse(8 + step, -3, 26, 5, 0, 0, 7); cx.fill(); }
      else { cx.fillStyle = '#f2c49b'; cx.beginPath(); cx.ellipse(-6 - step, -4, 8, 4, 0, 0, 7); cx.fill(); cx.beginPath(); cx.ellipse(10 + step, -4, 8, 4, 0, 0, 7); cx.fill(); } }
    cx.restore();
    /* 닿는 면적 표시 */
    cx.fillStyle = '#FFD60A'; const aw = this.shoe === 'sled' ? 140 : this.shoe === 'shoe' ? 52 : 12; cx.fillRect(px - aw / 2, gy - 12, aw, 4);
    /* 압력계: 바늘 = 지금 압력, 빨간 구역 = 깨질 수 있는 범위 */
    const P = this.go || this.r >= 3 ? this.lastP || this.P() : this.P(); this.lastP = P; const gx = W / 2, gyy = 110, R = 70, mx = st.L * 1.6;
    const ang = (v) => Math.PI * (1 + Math.min(1, v / mx));
    cx.lineWidth = 14; cx.strokeStyle = '#2c2c2e'; cx.beginPath(); cx.arc(gx, gyy, R, Math.PI, Math.PI * 2); cx.stroke();
    cx.strokeStyle = '#30d158'; cx.beginPath(); cx.arc(gx, gyy, R, Math.PI, ang(st.L * .9)); cx.stroke();
    cx.strokeStyle = '#ff453a'; cx.beginPath(); cx.arc(gx, gyy, R, ang(st.L * .9), ang(st.L * 1.1)); cx.stroke();
    cx.strokeStyle = '#7a1f1f'; cx.beginPath(); cx.arc(gx, gyy, R, ang(st.L * 1.1), Math.PI * 2); cx.stroke();
    const a = ang(P); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(gx, gyy); cx.lineTo(gx + Math.cos(a) * (R - 6), gyy + Math.sin(a) * (R - 6)); cx.stroke();
    text('얼음이 받는 압력', gx, gyy + 26, '#fff', 15, 'center'); text('빨간 구역 어딘가에서 깨져요', gx, gyy + 46, '#ff8a80', 13, 'center');
    text(sh.n + ' · 닿는 면적 ' + (A * 10000).toFixed(0) + ' cm²', px, gy + 50, '#cfeaf7', 15, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3판</b>', '짐 합계 <b>' + this.sum + ' kg</b>');
  } };

/* ---------- 기체 3차시 마시멜로 크기 맞추기 (보일 법칙) ---------- */
const GM = { id: 'marsh', n: 3, title: '마시멜로 크기 맞추기', link: '3차시 보일 법칙',
  how: '주사기 속 공기는 처음 10 mL예요. 피스톤 위치를 정한 뒤 「막고 움직이기」를 누르면 입구를 막은 채 피스톤이 그 위치로 움직여요. 마시멜로가 점선 목표 크기와 같아지게 해 보세요. 기회는 판마다 한 번!',
  note: '기록 기준: 세 판에서 목표 부피와 차이 난 정도(%)를 더한 값이에요. 작을수록 좋아요. (마시멜로 부피의 대부분은 작은 공기 방울이라고 보고, 온도는 일정해요.)',
  better: 'low', fmt: (v) => v + ' %',
  targets: [2, 0.5, 1.5], V0: 10,
  init() { this.r = 0; this.sum = 0; this.res = []; this.V = this.V0; this.k = 1; this.go = false; },
  ui() { return '<div class="grow"><span class="chipb" id="msChip"></span></div><div class="grow"><span>피스톤을 움직일 위치</span><span class="val" id="pvO"></span></div><div class="grow"><button class="gb gh" id="pm">−</button><input type="range" id="pv" min="4" max="25" step="0.5" value="10"><button class="gb gh" id="pp">+</button></div><div class="grow"><button class="gb" id="seal" style="min-width:220px">막고 움직이기</button></div>'; },
  bind() { const u = () => { $('#pvO').textContent = (+$('#pv').value).toFixed(1) + ' mL'; if (!this.go) this.draw(); }; $('#pv').oninput = u; $('#pm').onclick = () => { $('#pv').stepDown(); u(); }; $('#pp').onclick = () => { $('#pv').stepUp(); u(); }; $('#seal').onclick = () => this.seal(); this.chip(); u(); },
  chip() { const c = $('#msChip'); if (c) c.textContent = (Math.min(this.r, 2) + 1) + '판 목표: 마시멜로 부피 ' + ['2배로', '1/2로', '1.5배로'][Math.min(this.r, 2)]; },
  seal() {
    if (this.go || this.r >= 3) return; this.go = true; $('#seal').disabled = true; const to = +$('#pv').value, from = this.V0; let t = 0;
    loop((dt) => { t = Math.min(1, t + dt * .8); this.V = from + (to - from) * t; this.k = this.V / this.V0; /* 보일 법칙: 압력 = V0/V, 공기 방울 부피 ∝ 1/압력 */ this.draw();
      if (t >= 1) { this.go = false; const tg = this.targets[this.r], err = Math.round(Math.abs(this.k / tg - 1) * 100); this.sum += err; this.res.push(['2배', '1/2', '1.5배'][this.r] + ' ' + err + '%');
        msg('마시멜로 부피 ' + this.k.toFixed(2) + '배 · 목표와 ' + err + '% 차이' + (err === 0 ? ' 완벽!' : ''), err <= 5 ? 'ok' : ''); this.r++;
        if (this.r >= 3) finish(this.sum, this.res.join(' · ')); else setTimeout(() => { this.V = this.V0; this.k = 1; $('#seal').disabled = false; this.chip(); this.draw(); }, 1300); return false; } });
  },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0b1b2b'; cx.fillRect(0, 0, W, H);
    const x0 = 160, mlpx = 28, cy0 = H * .48, hh = 150, xp = x0 + this.V * mlpx;
    cx.fillStyle = 'rgba(255,255,255,.06)'; cx.strokeStyle = '#c7d3e0'; cx.lineWidth = 4; cx.fillRect(x0, cy0 - hh / 2, 26 * mlpx, hh); cx.strokeRect(x0, cy0 - hh / 2, 26 * mlpx, hh);
    for (let v = 0; v <= 25; v++) { cx.fillStyle = '#8e99a6'; cx.fillRect(x0 + v * mlpx, cy0 - hh / 2, 2, v % 5 ? 10 : 18); if (v % 5 === 0) text(v + '', x0 + v * mlpx, cy0 - hh / 2 - 8, '#8e99a6', 13, 'center'); }
    cx.fillStyle = '#c7d3e0'; cx.fillRect(x0 - 40, cy0 - 12, 40, 24); cx.fillStyle = '#f2c49b'; cx.beginPath(); cx.arc(x0 - 50, cy0, 26, 0, 7); cx.fill();
    cx.fillStyle = '#ff9f0a'; cx.fillRect(xp - 8, cy0 - hh / 2 + 4, 16, hh - 8); cx.fillStyle = '#b9b9c0'; cx.fillRect(xp + 8, cy0 - 5, 104, 10); cx.fillStyle = '#e5e5ea'; cx.beginPath(); cx.roundRect ? cx.roundRect(xp + 112, cy0 - 34, 14, 68, 7) : cx.rect(xp + 112, cy0 - 34, 14, 68); cx.fill();
    const want = +($('#pv') ? $('#pv').value : 10); if (!this.go && this.k === 1) { cx.strokeStyle = 'rgba(255,159,10,.6)'; cx.setLineDash([6, 6]); cx.strokeRect(x0 + want * mlpx - 8, cy0 - hh / 2 + 4, 16, hh - 8); cx.setLineDash([]); }
    /* 마시멜로 : 부피가 k배 → 반지름은 k의 세제곱근 배 */
    const r0 = 34, r = r0 * Math.cbrt(this.k), mx = x0 + 90;
    const tg = this.targets[Math.min(this.r, 2)], rt = r0 * Math.cbrt(tg);
    cx.strokeStyle = '#FFD60A'; cx.setLineDash([8, 6]); cx.lineWidth = 3; cx.beginPath(); cx.ellipse(mx, cy0, rt, rt * .85, 0, 0, 7); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = '#fff7ee'; cx.beginPath(); cx.ellipse(mx, cy0, r, r * .85, 0, 0, 7); cx.fill(); cx.fillStyle = '#efe0cc'; for (let i = 0; i < 7; i++) { cx.beginPath(); cx.arc(mx + Math.cos(i * 2.1) * r * .5, cy0 + Math.sin(i * 1.7) * r * .4, r * .09, 0, 7); cx.fill(); }
    text('공기 ' + this.V.toFixed(1) + ' mL · 압력 ' + (this.V0 / this.V).toFixed(2) + ' 기압', W / 2, H * .82, '#fff', 20, 'center');
    text('점선 = 목표 크기', mx, cy0 + hh / 2 + 30, '#FFD60A', 15, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3판</b>', '차이 합계 <b>' + this.sum + ' %</b>');
  } };

/* ---------- 기체 8차시 단원 서바이벌 ---------- */
const GQ = [['기체의 압력은 기체 입자가 용기 벽에 충돌해서 생긴다.', 'O', 'box'],
  ['기체의 압력은 아래쪽으로만 작용한다.', 'X', 'balloon'],
  ['같은 힘이라도 면적이 좁을수록 압력이 크다.', 'O', 'press'],
  ['온도가 일정할 때 주사기를 누르면 기체 입자의 크기가 작아진다.', 'X', 'syringe'],
  ['온도가 일정할 때 기체의 압력과 부피는 반비례한다.', 'O', 'boyle'],
  ['잠수부가 내뿜은 공기 방울은 올라갈수록 작아진다.', 'X', 'bubble'],
  ['압력이 일정할 때 기체의 온도를 높이면 부피가 늘어난다.', 'O', 'heat'],
  ['기체의 온도를 높이면 입자의 개수가 늘어난다.', 'X', 'heat'],
  ['샤를 법칙 그래프는 0 °C에서 부피가 0인 직선이다.', 'X', 'charles'],
  ['열기구는 풍선 속 공기를 데워 떠오른다.', 'O', 'hab']];
const GBOSS = ['피스톤이 자유로운 주사기를 뜨거운 물에 넣었다. 변하지 않는 것은?', ['기체의 부피', '입자 운동의 빠르기', '입자의 개수', '입자의 충돌 세기'], 2, 'heat'];
const GPIC = {
  box(w, h) { cx.strokeStyle = '#8e99a6'; cx.lineWidth = 5; cx.strokeRect(w * .3, h * .2, w * .4, h * .6); for (let i = 0; i < 12; i++) { cx.fillStyle = '#64D2FF'; cx.beginPath(); cx.arc(w * (.34 + (i * 37 % 30) / 100), h * (.25 + (i * 53 % 50) / 100), 9, 0, 7); cx.fill(); } cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(w * .7, h * .5, 16, 0, 7); cx.stroke(); },
  balloon(w, h) { cx.fillStyle = 'rgba(255,55,95,.3)'; cx.strokeStyle = '#ff375f'; cx.lineWidth = 4; cx.beginPath(); cx.arc(w / 2, h * .48, h * .3, 0, 7); cx.fill(); cx.stroke(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; arrow(w / 2 + Math.cos(a) * h * .31, h * .48 + Math.sin(a) * h * .31, w / 2 + Math.cos(a) * h * .42, h * .48 + Math.sin(a) * h * .42, '#FFD60A', 3); } },
  press(w, h) { cx.fillStyle = '#ffe27a'; cx.fillRect(w * .15, h * .7, w * .7, h * .15); cx.fillStyle = '#c8553d'; cx.fillRect(w * .25, h * .5, w * .2, h * .2); cx.fillRect(w * .62, h * .3, w * .07, h * .45); text('넓은 면', w * .35, h * .95, '#fff', 15, 'center'); text('좁은 면', w * .655, h * .95, '#fff', 15, 'center'); },
  syringe(w, h) { cx.strokeStyle = '#c7d3e0'; cx.lineWidth = 4; cx.strokeRect(w * .2, h * .38, w * .5, h * .24); cx.fillStyle = '#ff9f0a'; cx.fillRect(w * .5, h * .4, 10, h * .2); cx.fillRect(w * .5, h * .48, w * .3, 10); for (let i = 0; i < 8; i++) { cx.fillStyle = '#64D2FF'; cx.beginPath(); cx.arc(w * (.23 + (i * 31 % 25) / 100), h * (.42 + (i * 17 % 16) / 100), 7, 0, 7); cx.fill(); } arrow(w * .9, h * .5, w * .82, h * .5, '#ff453a', 4, '누름'); },
  boyle(w, h) { cx.strokeStyle = '#8e99a6'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(w * .2, h * .1); cx.lineTo(w * .2, h * .85); cx.lineTo(w * .85, h * .85); cx.stroke(); cx.strokeStyle = '#64D2FF'; cx.lineWidth = 4; cx.beginPath(); for (let p = .25; p <= 1; p += .02) { const X = w * .2 + p * w * .62, Y = h * .85 - (.12 / p) * h * .62; p <= .25 ? cx.moveTo(X, Y) : cx.lineTo(X, Y); } cx.stroke(); text('압력', w * .85, h * .95, '#fff', 14, 'center'); text('부피', w * .15, h * .1, '#fff', 14, 'center'); },
  bubble(w, h) { const gd = cx.createLinearGradient(0, 0, 0, h); gd.addColorStop(0, '#5fb8e8'); gd.addColorStop(1, '#0a3d7a'); cx.fillStyle = gd; cx.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.beginPath(); cx.arc(w / 2 + (i % 2 ? 14 : -14), h * (.85 - i * .17), 8 + i * 3, 0, 7); cx.stroke(); } text('?', w * .7, h * .3, '#FFD60A', 30, 'center'); },
  heat(w, h) { cx.strokeStyle = '#c7d3e0'; cx.lineWidth = 4; cx.strokeRect(w * .35, h * .15, w * .3, h * .55); cx.fillStyle = '#ff9f0a'; cx.fillRect(w * .35, h * .25, w * .3, 8); for (let i = 0; i < 8; i++) { cx.fillStyle = '#ff6a3d'; cx.beginPath(); cx.arc(w * (.38 + (i * 31 % 24) / 100), h * (.33 + (i * 19 % 34) / 100), 7, 0, 7); cx.fill(); } cx.fillStyle = '#ff453a'; for (let i = 0; i < 3; i++) { cx.beginPath(); cx.moveTo(w * (.42 + i * .08), h * .9); cx.quadraticCurveTo(w * (.44 + i * .08), h * .72, w * (.46 + i * .08), h * .9); cx.fill(); } },
  charles(w, h) { const X = (t) => w * (.1 + .8 * (t + 300) / 400), Y = (v) => h * .82 - v * h * .42; cx.strokeStyle = '#8e99a6'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(X(0), h * .08); cx.lineTo(X(0), h * .82); cx.moveTo(w * .1, h * .82); cx.lineTo(w * .92, h * .82); cx.stroke(); cx.strokeStyle = '#64D2FF'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(X(-273), Y(0)); cx.lineTo(X(100), Y(373 / 273)); cx.stroke(); cx.setLineDash([5, 5]); cx.strokeStyle = '#8e99a6'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(X(0), Y(1)); cx.lineTo(X(-273), Y(1)); cx.stroke(); cx.setLineDash([]); text('온도(°C)', w * .92, h * .95, '#fff', 14, 'right'); text('부피', X(0) + 6, h * .08, '#fff', 14, 'left'); text('0', X(0), h * .93, '#fff', 14, 'center'); text('-273', X(-273), h * .93, '#fff', 14, 'center'); },
  hab(w, h) { cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.arc(w / 2, h * .35, h * .22, Math.PI * .85, Math.PI * 2.15); cx.lineTo(w / 2 + 12, h * .65); cx.lineTo(w / 2 - 12, h * .65); cx.fill(); cx.fillStyle = '#8b5e34'; cx.fillRect(w / 2 - 14, h * .72, 28, 18); cx.fillStyle = '#ff453a'; cx.beginPath(); cx.moveTo(w / 2 - 6, h * .66); cx.quadraticCurveTo(w / 2, h * .55, w / 2 + 6, h * .66); cx.fill(); }
};
const GS = { gate: true, id: 'gsurv', n: 8, title: '단원 서바이벌', link: '8차시 단원 정리',
  how: '그림을 보고 문제마다 10초 안에 답해요. 틀리면 탈락! 끝까지 살아남으면 마지막에 보스 문제가 나와요.',
  note: '기록 기준: 맞힌 문제마다 10점과 남은 초를 더해요. 보스 문제는 30점과 남은 초예요.',
  better: 'high', fmt: (v) => v + '점',
  init() { this.i = 0; this.pts = 0; this.ask(); },
  ask() {
    const boss = this.i >= GQ.length, q = boss ? GBOSS : GQ[this.i]; this.t = 10; this.q = q;
    CTL.innerHTML = '<div style="width:100%"><p class="qtx">' + (boss ? '<b style="color:#d93025">보스 문제</b> ' : '<b>' + (this.i + 1) + ' / ' + GQ.length + '</b> ') + esc(q[0]) + '</p><div class="opts">' + (boss ? q[1].map((o, k) => '<button class="gb" data-a="' + k + '">' + esc(o) + '</button>') : ['O', 'X'].map((o) => '<button class="gb" data-a="' + o + '" style="font-size:44px;text-align:center">' + o + '</button>')).join('') + '</div></div>';
    CTL.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => this.answer(b.dataset.a); });
    loop((dt) => { if (this.q !== q) return false; this.t -= dt; this.draw(); if (this.t <= 0) { this.answer(null); return false; } });
  },
  answer(a) {
    if (!this.q) return; const boss = this.i >= GQ.length, q = this.q, ok = boss ? +a === q[2] : a === q[1]; this.q = null;
    if (ok) { this.pts += (boss ? 30 : 10) + Math.max(0, Math.round(this.t)); msg(boss ? '보스 문제까지 통과! 최종 생존' : '정답! 살아남았어요', 'ok'); }
    else msg((a == null ? '시간 초과! ' : '탈락! ') + '정답: ' + (boss ? q[1][q[2]] : q[1]), 'no');
    if (!ok || boss) { CTL.innerHTML = ''; this.end = true; this.draw(); finish(this.pts, (ok ? '끝까지 생존' : (this.i + 1) + '번째 문제에서 탈락') + ' · 맞힌 문제 ' + (this.i + (ok ? 1 : 0)) + '개'); return; }
    this.i++; setTimeout(() => this.ask(), 700);
  },
  draw() {
    cx.clearRect(0, 0, W, H); const q = this.q;
    if (q) { cx.fillStyle = this.i >= GQ.length ? '#2a0b0b' : '#0b1b2b'; cx.fillRect(0, 0, W, H); GPIC[q[q.length - 1]](W, H * .92); cx.fillStyle = '#ffcc00'; cx.fillRect(W * .1, H * .95, W * .8 * Math.max(0, this.t) / 10, 8); }
    else if (this.end) text('기록 ' + this.pts + '점', W / 2, H / 2, '#fff', 32, 'center');
    hud('<b>점수 ' + this.pts + '</b>', q ? '<b>' + Math.max(0, Math.ceil(this.t)) + '초</b>' : '');
  } };


/* ---------- 기체 2차시 압력 센서 맞히기 (보일 법칙 · 압력 = 20 / 부피) ---------- */
const GP = { id: 'sensor', n: 2, title: '압력 센서 맞히기', link: '2차시 기체의 압력과 부피',
  how: '주사기 속 공기는 20 mL일 때 1.00 기압이에요. 센서가 목표 압력을 가리키려면 피스톤을 몇 mL에 놓아야 할까요? 피스톤을 끌거나 슬라이더로 위치를 정한 뒤 「측정하기」를 누르면 센서 값이 나타나요. 기회는 판마다 한 번!',
  note: '기록 기준: 세 판에서 목표 압력과 차이 난 정도(%)를 더한 값이에요. 작을수록 좋아요. (온도는 일정하고, 몸통은 쥐지 않아요.)',
  better: 'low', fmt: (v) => v + ' %',
  targets: [2, 1.25, 4], V0: 20, X0: 170, MP: 36,
  init() { this.pg = null; this.r = 0; this.sum = 0; this.res = []; this.V = this.V0; this.P = null; this.go = false; this.drag = false; },
  ui() { return '<div class="grow"><span class="chipb" id="spChip"></span></div><div class="grow"><span>피스톤을 놓을 위치</span><span class="val" id="spO"></span></div><div class="grow"><button class="gb gh" id="spm">−</button><input type="range" id="spv" min="4" max="20" step="0.5" value="20"><button class="gb gh" id="spp">+</button></div><div class="grow"><button class="gb" id="spgo" style="min-width:220px">측정하기</button></div>'; },
  sel() { return +$('#spv').value; },
  bind() { const u = () => { $('#spO').textContent = this.sel().toFixed(1) + ' mL'; if (!this.go) this.draw(); }; this.u = u; $('#spv').oninput = u; $('#spm').onclick = () => { $('#spv').stepDown(); u(); }; $('#spp').onclick = () => { $('#spv').stepUp(); u(); }; $('#spgo').onclick = () => this.measure(); this.chip(); u(); },
  chip() { const c = $('#spChip'); if (c) c.textContent = (Math.min(this.r, 2) + 1) + '판 목표: 센서 ' + this.targets[Math.min(this.r, 2)].toFixed(2) + ' 기압'; },
  down(e) { if (this.go) return; this.drag = true; this.move(e); },
  move(e) { if (!this.drag || this.go) return; const p = pt(e), v = Math.round((p.x - this.X0) / this.MP * 2) / 2; $('#spv').value = Math.max(4, Math.min(20, v)); this.u(); },
  up() { this.drag = false; },
  measure() {
    if (this.go || this.r >= 3) return; this.go = true; $('#spgo').disabled = true; const to = this.sel(), from = this.V0; let t = 0;
    loop((dt) => { t = Math.min(1, t + dt * .9); this.V = from + (to - from) * t; this.draw();
      if (t >= 1) { this.go = false; this.P = this.V0 / this.V; this.draw(); const tg = this.targets[this.r], err = Math.round(Math.abs(this.P / tg - 1) * 100); this.sum += err; this.res.push(tg.toFixed(2) + '기압 ' + err + '%');
        msg('센서 ' + this.P.toFixed(2) + ' 기압 (부피 ' + to.toFixed(1) + ' mL) · 목표와 ' + err + '% 차이' + (err === 0 ? ' 완벽!' : ''), err <= 5 ? 'ok' : ''); this.r++;
        if (this.r >= 3) finish(this.sum, this.res.join(' · ')); else setTimeout(() => { this.V = this.V0; this.P = null; $('#spgo').disabled = false; this.chip(); this.draw(); }, 1500); return false; } });
  },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0b1b2b'; cx.fillRect(0, 0, W, H);
    const x0 = this.X0, mp = this.MP, cy = H * .46, hh = 150, xp = x0 + this.V * mp;
    cx.fillStyle = 'rgba(255,255,255,.06)'; cx.strokeStyle = '#c7d3e0'; cx.lineWidth = 4; cx.fillRect(x0, cy - hh / 2, 20 * mp, hh); cx.strokeRect(x0, cy - hh / 2, 20 * mp, hh);
    for (let v = 0; v <= 20; v++) { cx.fillStyle = '#8e99a6'; cx.fillRect(x0 + v * mp, cy - hh / 2, 2, v % 5 ? 10 : 18); if (v % 5 === 0) text(v + ' mL', x0 + v * mp, cy - hh / 2 - 10, '#8e99a6', 14, 'center'); }
    /* 노즐 + 압력 센서 */
    cx.fillStyle = '#c7d3e0'; cx.fillRect(x0 - 34, cy - 10, 34, 20);
    cx.fillStyle = '#1f3347'; cx.strokeStyle = '#64D2FF'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(x0 - 154, cy - 46, 120, 92, 12); cx.fill(); cx.stroke();
    text('압력 센서', x0 - 94, cy - 22, '#8fb8d8', 14, 'center'); text(this.P === null ? '?' : this.P.toFixed(2), x0 - 94, cy + 14, this.P === null ? '#a1a1a8' : '#FFD60A', this.P === null ? 34 : 30, 'center'); text('기압', x0 - 94, cy + 36, '#8fb8d8', 14, 'center');
    /* 공기 입자: 같은 개수 14개, 공간이 줄면 촘촘해짐 */
    this.ambient = true; if (!this.pg) this.pg = mkPG([x0 + 2, cy - hh / 2 + 2, xp - 8, cy + hh / 2 - 2], 14, 2.2, 7, .008);
    this.pg.b = [x0 + 2, cy - hh / 2 + 2, xp - 8, cy + hh / 2 - 2]; this.pg.step(); this.pg.draw('#64D2FF');
    cx.fillStyle = '#ff9f0a'; cx.fillRect(xp - 8, cy - hh / 2 + 4, 16, hh - 8); cx.fillStyle = '#b9b9c0'; cx.fillRect(xp + 8, cy - 5, 104, 10); cx.fillStyle = '#e5e5ea'; cx.beginPath(); cx.roundRect ? cx.roundRect(xp + 112, cy - 34, 14, 68, 7) : cx.rect(xp + 112, cy - 34, 14, 68); cx.fill();
    if (!this.go && this.V === this.V0) { const gx = x0 + this.sel() * mp; cx.strokeStyle = 'rgba(255,159,10,.7)'; cx.setLineDash([6, 6]); cx.lineWidth = 3; cx.strokeRect(gx - 8, cy - hh / 2 + 4, 16, hh - 8); cx.setLineDash([]); text('여기에 놓기', gx, cy + hh / 2 + 30, '#ffb84d', 16, 'center'); }
    text('공기 ' + this.V.toFixed(1) + ' mL', x0 + 10 * mp, H * .8, '#fff', 22, 'center'); text('처음: 20 mL → 1.00 기압', x0 + 10 * mp, H * .8 + 34, '#a1a1a8', 18, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3판</b>', '차이 합계 <b>' + this.sum + ' %</b>');
  } };

/* ---------- 기체 6차시 물 온도 맞추기 (샤를 법칙 · 부피 = 27.2 × (t+273) / 293) ---------- */
const GW = { id: 'wtemp', n: 6, title: '물 온도 맞추기', link: '6차시 기체의 온도와 부피',
  how: '끝을 막은 주사기 속 공기는 20 °C에서 27.2 mL, 80 °C에서 32.8 mL였어요(탐구 2의 표). 피스톤이 목표 부피(노란 점선)에 오려면 물의 온도를 몇 °C로 해야 할까요? 온도를 정하고 「물에 넣기」를 누르세요. 기회는 판마다 한 번!',
  note: '기록 기준: 세 판에서 목표 온도와 차이 난 °C를 더한 값이에요. 작을수록 좋아요.',
  better: 'low', fmt: (v) => v + ' °C',
  targets: [30.0, 28.5, 31.5], V0: 27.2,
  vol(t) { return this.V0 * (t + 273) / 293; }, tOf(v) { return v * 293 / this.V0 - 273; },
  init() { this.pg = null; this.r = 0; this.sum = 0; this.res = []; this.V = this.V0; this.T = 20; this.go = false; },
  ui() { return '<div class="grow"><span class="chipb" id="wtChip"></span></div><div class="grow"><span>물의 온도</span><span class="val" id="wtO"></span></div><div class="grow"><button class="gb gh" id="wtm">−</button><input type="range" id="wtv" min="20" max="80" step="1" value="20"><button class="gb gh" id="wtp">+</button></div><div class="grow"><button class="gb" id="wtgo" style="min-width:220px">물에 넣기</button></div>'; },
  sel() { return +$('#wtv').value; },
  bind() { const u = () => { $('#wtO').textContent = this.sel() + ' °C'; if (!this.go) { this.T = this.sel() === 20 || this.V === this.V0 ? this.sel() : this.T; this.draw(); } }; this.u = u; $('#wtv').oninput = u; $('#wtm').onclick = () => { $('#wtv').stepDown(); u(); }; $('#wtp').onclick = () => { $('#wtv').stepUp(); u(); }; $('#wtgo').onclick = () => this.dip(); this.chip(); u(); },
  chip() { const c = $('#wtChip'); if (c) c.textContent = (Math.min(this.r, 2) + 1) + '판 목표: 피스톤을 ' + this.targets[Math.min(this.r, 2)].toFixed(1) + ' mL까지'; },
  dip() {
    if (this.go || this.r >= 3) return; this.go = true; $('#wtgo').disabled = true; const t1 = this.sel(); let t = 0;
    loop((dt) => { t = Math.min(1, t + dt * .6); this.T = 20 + (t1 - 20) * t; this.V = this.vol(this.T); this.draw();
      if (t >= 1) { this.go = false; const tg = this.targets[this.r], tc = this.tOf(tg), err = Math.round(Math.abs(t1 - tc)); this.sum += err; this.res.push(tg.toFixed(1) + ' mL ' + err + ' °C');
        msg('목표는 약 ' + Math.round(tc) + ' °C · ' + err + ' °C 차이' + (err === 0 ? ' 완벽!' : ''), err <= 3 ? 'ok' : ''); this.r++;
        if (this.r >= 3) finish(this.sum, this.res.join(' · ')); else setTimeout(() => { this.V = this.V0; this.T = 20; $('#wtv').value = 20; $('#wtgo').disabled = false; this.chip(); this.u(); }, 2200); return false; } });
  },
  draw() {
    cx.clearRect(0, 0, W, H); cx.fillStyle = '#0b1b2b'; cx.fillRect(0, 0, W, H);
    const bx = 250, bw = 340, by = 70, bh = 480, bx0 = 420, yb = 410, mp = 9, k = Math.max(0, Math.min(1, (this.T - 20) / 60));
    const lerpc = (a, b) => Math.round(a + (b - a) * k); const wc = 'rgb(' + lerpc(40, 205) + ',' + lerpc(120, 80) + ',' + lerpc(180, 50) + ')';
    cx.fillStyle = wc; cx.globalAlpha = .55; cx.fillRect(bx, by, bw, bh); cx.globalAlpha = 1; cx.strokeStyle = '#d1d1d6'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(bx, by - 14); cx.lineTo(bx, by + bh); cx.lineTo(bx + bw, by + bh); cx.lineTo(bx + bw, by - 14); cx.stroke();
    text('물 ' + Math.round(this.T) + ' °C', bx + bw / 2, by + bh + 34, '#fff', 22, 'center');
    /* 주사기: 아래 끝이 막혀 있고 몸통 전체가 물에 잠김 */
    const sx = bx0 - 45, sw = 90, top = yb - 36 * mp, yp = yb - this.V * mp;
    cx.fillStyle = 'rgba(255,255,255,.08)'; cx.strokeStyle = '#e5e5ea'; cx.lineWidth = 4; cx.fillRect(sx, top, sw, yb - top); cx.strokeRect(sx, top, sw, yb - top); cx.fillStyle = '#e5e5ea'; cx.fillRect(sx + sw / 2 - 8, yb, 16, 22);
    for (let v = 0; v <= 35; v++) { cx.fillStyle = '#c7d3e0'; cx.fillRect(sx + sw - (v % 5 ? 10 : 20), yb - v * mp, v % 5 ? 10 : 20, 2); if (v % 5 === 0 && v > 0) text(v, sx + sw + 8, yb - v * mp + 5, '#e5e5ea', 14, 'left'); }
    this.ambient = true; if (!this.pg) this.pg = mkPG([sx + 2, yp, sx + sw - 2, yb - 2], 16, 1.5, 6, .03);
    this.pg.b = [sx + 2, yp + 6, sx + sw - 2, yb - 2]; this.pg.v = 1.2 + 1.8 * Math.max(0, Math.min(1, this.T / 80)); this.pg.step(); this.pg.draw('#64D2FF');
    cx.fillStyle = '#ff9f0a'; cx.fillRect(sx + 4, yp - 8, sw - 8, 14); cx.fillStyle = '#b9b9c0'; cx.fillRect(bx0 - 4, yp - 66, 8, 60); cx.fillStyle = '#e5e5ea'; cx.beginPath(); cx.roundRect ? cx.roundRect(bx0 - 30, yp - 78, 60, 12, 6) : cx.rect(bx0 - 30, yp - 78, 60, 12); cx.fill();
    const tv = this.targets[Math.min(this.r, 2)]; cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(bx + 6, yb - tv * mp); cx.lineTo(sx + sw - 22, yb - tv * mp); cx.stroke(); cx.setLineDash([]);
    text('목표 ' + tv.toFixed(1) + ' mL', bx - 10, yb - tv * mp + 6, '#FFD60A', 18, 'right');
    /* 온도계 */
    const tx = 760, ty0 = 120, ty1 = 470, f = (this.T - 0) / 100; cx.fillStyle = '#2c2c2e'; cx.strokeStyle = '#d1d1d6'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(tx - 12, ty0, 24, ty1 - ty0, 12); cx.fill(); cx.stroke(); cx.fillStyle = '#ff453a'; cx.fillRect(tx - 6, ty1 - f * (ty1 - ty0 - 20) - 10, 12, f * (ty1 - ty0 - 20) + 10); cx.beginPath(); cx.arc(tx, ty1 + 20, 20, 0, 7); cx.fill();
    for (let t = 0; t <= 100; t += 20) { const y = ty1 - t / 100 * (ty1 - ty0 - 20) - 10; cx.fillStyle = '#d1d1d6'; cx.fillRect(tx + 14, y, 12, 2); text(t, tx + 32, y + 5, '#a1a1a8', 14, 'left'); }
    text('°C', tx, ty0 - 12, '#a1a1a8', 16, 'center'); text('공기 ' + this.V.toFixed(1) + ' mL', 930, 250, '#fff', 22, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3판</b>', '차이 합계 <b>' + this.sum + ' °C</b>');
  } };

/* ---------- 기체 5차시 물줄기 과녁 맞히기 (온도와 부피) ---------- */
const GD = { id: 'pee', n: 5, title: '물줄기 과녁 맞히기', link: '5차시 오줌싸개 인형의 비밀',
  how: '인형을 물에 담그면 그 물통 아래 시간 게이지가 차요. 시간을 조절한 뒤 선반에 올려 뜨거운 물을 부어요. 연습 1번, 본게임 3판!',
  note: '기록: 3판에서 과녁과 떨어진 거리의 합(작을수록 좋아요). 게임용 단순 모형이에요.',
  better: 'low', fmt: (v) => v.toFixed(2) + ' m',
  targets: [1.6, 1.2, 2.4, 1.8], PX: 265, SC: .74, GMAX: 10, ambient: true,
  SH: { x: 150, y: 260 }, HT: { x: 280, y: 552 }, CT: { x: 660, y: 552 },
  init() { this.r = 0; this.sum = 0; this.res = []; this.log = []; this.run = (this.run || 0) + 1; this.fresh(); },
  fresh() { this.d = window.DollCore.make(); this.pos = 'shelf'; this.held = null; this.pouring = false; this.rch = 0; this.th = 0; this.tc = 0; this.pt = 0; },
  ui() { return '<div class="grow"><span class="chipb" id="pChip"></span></div><div class="grow"><button class="gb" id="pgo" style="min-width:240px">머리에 뜨거운 물 붓기</button><button class="gb gh" id="pre">이번 판 다시 준비</button></div>'; },
  bind() { $('#pre').onclick = () => { if (!this.pouring && this.r < 4) { this.fresh(); msg(''); } }; $('#pgo').onclick = () => this.pour(); this.chip(); },
  name(r) { return r ? r + '판' : '연습'; },
  chip() { const c = $('#pChip'); if (c) c.textContent = this.name(Math.min(this.r, 3)) + ' 과녁: ' + this.targets[Math.min(this.r, 3)].toFixed(1) + ' m'; },
  /* 담근 시간 → 인형 상태. 뜨거운 물: 공기가 빠짐(2초 규모), 찬물: 공기가 줄며 물이 들어옴(3초 규모) */
  state() { const C = window.DollCore, Th = C.ROOM + (C.HOT - C.ROOM) * (1 - Math.exp(-this.th / 2)), T = this.tc > 0 ? C.COLD + (Th - C.COLD) * Math.exp(-this.tc / 3) : Th; this.d.n = C.ROOM / Th; this.d.T = T; this.d.w = this.tc > 0 ? Math.max(0, 1 - T / Th) : 0; },
  /* 물줄기 거리 : 들어온 물의 양에 비례 (가장 많이 들어오면 3.2 m) */
  dist() { const C = window.DollCore; return 3.2 * this.d.w / (1 - C.COLD / C.HOT); },
  where() { return this.held || (this.pos === 'hot' ? this.HT : this.pos === 'cold' ? this.CT : this.SH); },
  down(e) { if (this.pouring || this.r >= 4) return; const p = pt(e), w = this.where(); if (Math.abs(p.x - w.x) < 90 && p.y < w.y + 10 && p.y > w.y - 185) this.held = { x: p.x, y: p.y + 85 }; },
  move(e) { if (!this.held) return; const p = pt(e); this.held = { x: Math.max(70, Math.min(W - 70, p.x)), y: Math.max(200, Math.min(556, p.y + 85)) }; },
  up() { if (!this.held) return; const h = this.held; this.pos = h.y > 400 ? (h.x < 470 ? 'hot' : 'cold') : 'shelf'; this.held = null;
    /* 찬물에 담갔던 인형을 다시 뜨거운 물에 넣으면 들어온 물이 밀려 나가요 */
    if (this.pos === 'hot' && this.tc > 0) { this.tc = 0; msg('뜨거운 물에 다시 넣으니 물이 밀려 나가 찬물 게이지가 0이 됐어요.'); } },
  pour() {
    if (this.pouring || this.r >= 4 || this.held) return; if (this.pos !== 'shelf') { msg('인형을 선반에 올려놓고 부어요.'); return; }
    const v = this.dist(), r = this.r, run = this.run, tg = this.targets[r]; this.pouring = true; this.rch = v; this.t = 0; $('#pgo').disabled = true; msg('');
    setTimeout(() => {
      if (run !== this.run) return;
      const err = Math.round(Math.abs(v - tg) * 100) / 100, times = '뜨거운 물 ' + this.th.toFixed(1) + '초 · 찬물 ' + this.tc.toFixed(1) + '초';
      this.log.push(this.name(r) + ' : ' + times + ' → ' + v.toFixed(2) + ' m (과녁 ' + tg.toFixed(1) + ')');
      if (r) { this.sum = Math.round((this.sum + err) * 100) / 100; this.res.push(tg.toFixed(1) + ' m 과녁에서 ' + err.toFixed(2) + ' m'); }
      msg(v < .05 ? '물줄기가 안 나왔어요. 인형 속에 무엇이 들어 있어야 할까요?' : v.toFixed(2) + ' m에 떨어짐 · ' + (err < .1 ? '명중!' : v < tg ? '과녁보다 ' + err.toFixed(2) + ' m 짧아요' : '과녁보다 ' + err.toFixed(2) + ' m 멀어요'), err < .2 ? 'ok' : ''); this.r++;
      if (this.r >= 4) finish(this.sum, this.res.join(' · ')); else setTimeout(() => { if (run !== this.run) return; this.fresh(); $('#pgo').disabled = false; this.chip(); }, 2400);
    }, 1800);
  },
  gauge(x, v, col) { const w = 220, x0 = x - 140; let s = '<rect x="' + x0 + '" y="576" width="' + w + '" height="22" rx="11" fill="#fff" stroke="#8e99a6" stroke-width="2"/>';
    if (v > .05) s += '<rect x="' + (x0 + 3) + '" y="579" width="' + Math.max(16, (w - 6) * v / this.GMAX).toFixed(1) + '" height="16" rx="8" fill="' + col + '"/>';
    for (let k = 2; k < this.GMAX; k += 2) { const gx = x0 + 3 + (w - 6) * k / this.GMAX; s += '<line x1="' + gx + '" y1="599" x2="' + gx + '" y2="605" stroke="#6e6e73" stroke-width="2"/><text x="' + gx + '" y="617" font-size="13" text-anchor="middle" fill="#6e6e73">' + k + '</text>'; }
    return s + '<text x="' + (x0 + w + 12) + '" y="595" font-size="22" font-weight="800" fill="' + col + '">' + v.toFixed(1) + '초</text>'; },
  draw() {
    const C = window.DollCore, now = performance.now(), dt = Math.min(.05, this.pt ? (now - this.pt) / 1000 : .016); this.pt = now;
    const sub = !this.held && this.pos !== 'shelf';
    if (sub && !this.pouring && this.r < 4) { if (this.pos === 'hot') this.th = Math.min(this.GMAX, this.th + dt); else this.tc = Math.min(this.GMAX, this.tc + dt); this.state(); }
    const p = this.where(), SC = this.SC, yg = 340, x0 = this.SH.x + C.HOLE.x * SC + 2, y0 = this.SH.y + C.HOLE.y * SC, tg = this.targets[Math.min(this.r, 3)], X = x0 + tg * this.PX;
    let s = '<rect width="1100" height="619" fill="#f7f3ec"/><rect x="0" y="' + yg + '" width="1100" height="8" fill="#b9a58c"/><rect x="75" y="260" width="145" height="80" rx="8" fill="#d8c7ae"/>';
    for (let m = .5; m <= 3; m += .5) s += '<rect x="' + (x0 + m * this.PX) + '" y="' + yg + '" width="2" height="14" fill="#8a6f56"/><text x="' + (x0 + m * this.PX) + '" y="' + (yg + 30) + '" font-size="15" text-anchor="middle" fill="#6e6e73">' + m + ' m</text>';
    s += '<ellipse cx="' + X + '" cy="' + yg + '" rx="46" ry="10" fill="#d93025"/><ellipse cx="' + X + '" cy="' + yg + '" rx="28" ry="6" fill="#fff"/><ellipse cx="' + X + '" cy="' + yg + '" rx="11" ry="3" fill="#0066cc"/><text x="' + X + '" y="' + (yg - 18) + '" font-size="20" font-weight="700" text-anchor="middle" fill="#d93025">과녁 ' + tg.toFixed(1) + ' m</text>';
    s += C.tub(this.HT.x, 440, 556, 320, true, false) + C.tub(this.CT.x, 440, 556, 320, false, false) + C.svg(this.d, p.x, p.y, SC, {}) + C.tub(this.HT.x, 440, 556, 320, true, true) + C.tub(this.CT.x, 440, 556, 320, false, true);
    s += '<text x="' + (this.HT.x - 155) + '" y="412" font-size="20" font-weight="700" fill="#d93025">뜨거운 물</text><text x="' + (this.CT.x + 112) + '" y="412" font-size="20" font-weight="700" fill="#1a73e8">찬물</text>';
    s += this.gauge(this.HT.x, this.th, '#d93025') + this.gauge(this.CT.x, this.tc, '#1a73e8');
    if (this.log.length) s += '<rect x="630" y="52" width="455" height="' + (36 + this.log.length * 26) + '" rx="12" fill="#fff" stroke="#d8c7ae" stroke-width="2"/><text x="646" y="76" font-size="16" font-weight="800" fill="#1d1d1f">내 발사 기록</text>' + this.log.map((t, i) => '<text x="646" y="' + (102 + i * 26) + '" font-size="16" fill="#1d1d1f">' + t + '</text>').join('');
    if (sub && this.pos === 'hot' && this.th < 6) for (let j = 0; j < 4; j++) { const u = (now / 700 + j / 4) % 1; s += '<circle cx="' + (p.x + C.HOLE.x * SC + 6) + '" cy="' + (p.y + C.HOLE.y * SC - u * 90) + '" r="' + (4 + j) + '" fill="#fff" stroke="#6aa9d8" stroke-width="2"/>'; }
    if (this.pouring && this.r < 4) { s += '<path d="M' + (p.x + 62) + ' 66Q' + (p.x + 5) + ' 70 ' + p.x + ' ' + (p.y - 172) + '" fill="none" stroke="#ff9f7a" stroke-width="10" stroke-linecap="round"/>' + C.kettle(p.x + 120, 52, true); this.t += dt;
      if (this.rch > .05) s += C.jet(x0, y0, yg, this.rch * this.PX * Math.min(1, this.t * 1.6), now / 1000); }
    this.paint(s);
    hud('<b style="color:#1d1d1f">' + (this.r ? Math.min(this.r, 3) + ' / 3판' : '연습') + '</b>', '<span style="color:#1d1d1f">차이 합계 <b>' + this.sum.toFixed(2) + ' m</b></span>');
  },
  /* 인형 그림은 SVG라서 캔버스 위에 같은 크기의 SVG 층을 얹어 그려요 */
  paint(s) { if (!this.layer || !this.layer.isConnected) { this.layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.layer.setAttribute('viewBox', '0 0 1100 619'); this.layer.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; stage.insertBefore(this.layer, $('.ghud')); } this.layer.innerHTML = s; } };

const GAMES = { pee: GD, ice: GI, sensor: GP, wtemp: GW, marsh: GM, rocket: GR, balloon: GB, gsurv: GS }; let G = GAMES[root.dataset.game]; if (!G) return;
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
