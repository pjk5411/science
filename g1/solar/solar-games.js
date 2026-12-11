/* 태양계 단원 기록 게임 (수업 화면 안 게임 장면) · 힘 단원 games.js 와 같은 틀
   - 장면 안 <div class="gm" data-game="temp|..."> 에 게임을 그림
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
/* ---------- 태양계 1차시 천체 분류 레이스 ----------
   천체가 날아 들어오면 그림과 단서를 보고 태양 · 행성 · 왜소 행성 · 소행성 · 혜성 · 위성 중 고른다.
   10문제 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) · 정답을 보여 주는 동안은 시간이 멈춤
   그림은 수업 화면의 움직이는 천체 그림(window.SA)을 그대로 씀 */
const KIND_N = ['태양', '행성', '왜소 행성', '소행성', '혜성', '위성'];
// [이름, 단서, 정답 해설, 정답 번호, 그림]  그림: sun | p:행성 | as | co | m:행성:위성
const KIND_Q = [
  ['태양', '흑점과 플레어가 나타나는 뜨거운 기체 덩어리', '태양계에서 스스로 빛을 내는 천체는 태양뿐이에요.', 0, 'sun'],
  ['???', '스스로 빛을 내고, 태양계 질량의 대부분을 차지해요', '스스로 빛을 내는 천체는 태양뿐이에요.', 0, 'sun'],
  ['화성', '표면이 붉고, 극지방에 흰 극관이 있어요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:ma'],
  ['토성', '뚜렷한 고리와 줄무늬가 있는 아주 큰 천체', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:sa'],
  ['수성', '태양에 가장 가깝고 운석 구덩이가 많아요', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:me'],
  ['목성', '대적점이 있는 태양계에서 가장 큰 천체', '태양을 도는 크고 둥근 천체, 행성이에요.', 1, 'p:ju'],
  ['명왕성', '태양을 돌고 둥글지만, 달보다도 작아요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'p:pl'],
  ['세레스', '소행성이 많은 곳에 있지만 자기 중력으로 둥글어요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'p:ce'],
  ['에리스', '해왕성보다 먼 곳에서 태양을 도는 둥근 천체, 명왕성과 크기가 비슷해요', '둥글지만 행성보다 훨씬 작아 왜소 행성이에요.', 2, 'p:er'],
  ['이토카와', '길이 약 500 m, 땅콩처럼 울퉁불퉁해요', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['베누', '지구 근처를 지나는 지름 약 500 m의 돌덩이, 탐사선이 흙을 가져왔어요', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['???', '화성과 목성 궤도 사이에서 태양을 도는 울퉁불퉁한 천체', '작고 모양이 불규칙해서 소행성이에요.', 3, 'as'],
  ['핼리 혜성', '약 76년마다 태양 가까이 와서 긴 꼬리를 보여요', '태양에 가까워지면 꼬리가 생기는 천체는 혜성이에요.', 4, 'co'],
  ['???', '얼음과 먼지 덩어리, 태양에 다가오면 꼬리가 길어져요', '태양에 가까워지면 꼬리가 생기는 천체는 혜성이에요.', 4, 'co'],
  ['달', '노란 테두리 천체 · 지구 주위를 약 한 달에 한 바퀴 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'm:ea:mo'],
  ['타이탄', '노란 테두리 천체 · 수성보다 크지만 토성 주위를 돌아요', '크기와 상관없이 행성 주위를 돌면 위성이에요.', 5, 'm:sa:ti'],
  ['이오', '노란 테두리 천체 · 화산이 많고 목성 주위를 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'm:ju:io'],
  ['가니메데', '노란 테두리 천체 · 태양계에서 가장 큰 위성, 목성 주위를 돌아요', '행성 주위를 돌면 위성이에요.', 5, 'm:ju:ga']];
const S1 = { gate: true, id: 'kind', n: 1, title: '천체 분류 레이스', link: '1차시 태양계 구성 천체',
  how: '천체가 날아 들어오면 그림과 단서를 보고 태양 · 행성 · 왜소 행성 · 소행성 · 혜성 · 위성 중 알맞은 것을 빨리 눌러요. 무엇의 주위를 도는지, 모양이 어떤지 단서를 꼼꼼히 읽어요.',
  note: '기록 기준: 10문제를 푸는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 정답을 보여 주는 동안은 시간이 멈춰요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return KIND_N.map((n, i) => '<button class="gb" data-r="k' + i + '" style="min-width:150px">' + n + '</button>').join(''); },
  bind() { KIND_N.forEach((n, i) => { CTL.querySelector('[data-r=k' + i + ']').onclick = () => this.pick(i); }); },
  init() {
    const by = KIND_N.map((n, i) => KIND_Q.filter((q) => q[3] === i).sort(() => Math.random() - .5));
    const deck = by.map((a) => a.pop()); const rest = [].concat(...by).sort(() => Math.random() - .5);
    while (deck.length < 10) deck.push(rest.pop());
    this.deck = deck.sort(() => Math.random() - .5); this.i = 0; this.t = 0; this.pen = 0; this.no = 0; this.fb = null; this.lock = false;
    this.clk = 0; this.inT = 0; this.parts = []; this.streak = 0;
    let last = performance.now();
    loop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.clk += dt; this.inT += dt; if (!this.lock && !this.done) this.t += dt;
      this.parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt; p.life -= dt; }); this.parts = this.parts.filter((p) => p.life > 0);
      this.draw(); if (this.done && !this.parts.length) return false; });
  },
  pick(i) {
    if (this.done || this.lock || this.inT < .35) return; const q = this.deck[this.i], ok = q[3] === i;
    if (!ok) { this.pen += 5; this.no++; this.streak = 0; } else this.streak++;
    this.fb = { ok: ok, q: q, t: this.clk }; this.lock = true;
    if (ok) for (let k = 0; k < 46; k++) { const a = Math.random() * 6.2832, v = 120 + Math.random() * 320; this.parts.push({ x: 300, y: 300, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .6 + Math.random() * .6, c: ['#FFD60A', '#30D158', '#64D2FF', '#fff'][k % 4] }); }
    setTimeout(() => { this.fb = null; this.lock = false; this.i++; this.inT = 0;
      if (this.i >= this.deck.length) { this.done = true; const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀린 ' + this.no + '개 × 5초'); } }, ok ? 900 : 2000);
  },
  /* 천체 그림 (x,y 중심, s 배율) */
  art(kind, x, y, s, t) {
    const S = window.SA; if (!S) { text('?', x, y, '#fff', 80, 'center'); return; }
    const L = Math.PI * .85, k = kind.split(':');
    if (k[0] === 'sun') { S.sun(cx, x, y, 120 * s, t); return; }
    if (k[0] === 'as') { S.rock(cx, x, y, 62 * s, t * 1.6, 7, L); return; }
    if (k[0] === 'co') { const sx = x - 330, sy = y + 40; S.glow(cx, sx, sy, 90, 'rgba(255,200,80,.5)'); S.comet(cx, x, y, sx, sy, 230 * s, t, { vx: 0, vy: -1, w: 14 * s }); text('태양 쪽', sx + 40, sy + 70, '#FFD60A', 18); return; }
    if (k[0] === 'p') { const r = { ma: 70, sa: 62, me: 62, ju: 92, pl: 58, ce: 50, er: 56 }[k[1]] * s; S.body(cx, k[1], x, y, r, t, L, { tilt: -.3, per: 9 }); return; }
    if (k[0] === 'm') { const hr = { ea: 62, sa: 66, ju: 74 }[k[1]] * s, mr = { mo: 17, ti: 20, io: 15, ga: 19 }[k[2]] * s, ox = x - 40 * s, th = t * 1.3, R = hr + 85 * s, mx = ox + R * Math.cos(th), my = y + R * .3 * Math.sin(th);
      cx.strokeStyle = 'rgba(255,255,255,.25)'; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(ox, y, R, R * .3, 0, 0, 6.2832); cx.stroke();
      const moon = () => { S.body(cx, k[2], mx, my, mr, t, L); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(mx, my, mr + 8, 0, 6.2832); cx.stroke(); };
      if (Math.sin(th) < 0) moon(); S.body(cx, k[1], ox, y, hr, t, L, { tilt: -.3 }); if (Math.sin(th) >= 0) moon(); }
  },
  draw() {
    const t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H);
    if (window.SA) window.SA.stars(cx, W, H, t, 150, 3, t * 40);
    const q = this.deck && this.deck[Math.min(this.i, this.deck.length - 1)]; if (!q) return;
    if (!this.done) {
      /* 날아 들어오기 · 맞히면 커졌다 사라지기 · 틀리면 흔들기 */
      const u = Math.min(1, this.inT / .55), e = 1 - Math.pow(1 - u, 3); let x = 300 + (1 - e) * 900, y = 300 - (1 - e) * 120, s = .4 + .6 * e, a = 1;
      const f = this.fb; if (f) { const v = this.clk - f.t; if (f.ok) { s *= 1 + v * 1.2; a = Math.max(0, 1 - v * 1.4); } else x += Math.sin(v * 40) * 14 * Math.max(0, 1 - v * 2); }
      if (u < 1) { cx.strokeStyle = 'rgba(255,255,255,.18)'; cx.lineWidth = 2; for (let k = 0; k < 5; k++) { cx.beginPath(); cx.moveTo(x + 60 + k * 10, y - 40 + k * 20); cx.lineTo(x + 60 + k * 10 + (1 - e) * 400, y - 40 + k * 20 - (1 - e) * 50); cx.stroke(); } }
      cx.save(); cx.globalAlpha = a; this.art(q[4], x, y, s, t); cx.restore();
      if (f && !f.ok) { const g = cx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .7); g.addColorStop(0, 'rgba(255,60,40,0)'); g.addColorStop(1, 'rgba(255,60,40,.35)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }
      /* 단서 카드: 미끄러져 들어옴 */
      const cu = Math.min(1, Math.max(0, (this.inT - .2) / .4)), ce = 1 - Math.pow(1 - cu, 3), kx = 600 + (1 - ce) * 500;
      cx.globalAlpha = ce; cx.fillStyle = 'rgba(28,28,30,.92)'; cx.beginPath(); cx.roundRect(kx, 150, 470, 290, 24); cx.fill(); cx.strokeStyle = '#3a3a3c'; cx.lineWidth = 2; cx.stroke();
      text(q[0] === '???' ? '이름을 숨겼어요' : q[0], kx + 30, 205, q[0] === '???' ? '#8e8e93' : '#FFD60A', 32);
      const lines = []; let s2 = q[1]; while (s2.length) { let c = s2.length > 15 ? s2.lastIndexOf(' ', 15) : s2.length; if (c < 5) c = Math.min(15, s2.length); lines.push(s2.slice(0, c).trim()); s2 = s2.slice(c).trim(); }
      lines.slice(0, 5).forEach((l, k) => text(l, kx + 30, 262 + k * 42, '#f5f5f7', 29)); cx.globalAlpha = 1;
      if (f) { const v = Math.min(1, (this.clk - f.t) * 4); cx.globalAlpha = v; cx.fillStyle = f.ok ? 'rgba(48,209,88,.16)' : 'rgba(255,106,61,.16)'; cx.beginPath(); cx.roundRect(60, 488, W - 120, 104, 20); cx.fill();
        text(f.ok ? '정답!' + (this.streak > 1 ? '  ' + this.streak + '연속' : '') : '아쉬워요 · 답은 ' + KIND_N[f.q[3]] + ' (+5초)', W / 2, 530, f.ok ? '#30D158' : '#FF6A3D', 32, 'center'); text(f.q[2], W / 2, 572, '#e5e5ea', 24, 'center'); cx.globalAlpha = 1; }
    }
    if (this.done) { text('완주!', W / 2, H / 2 - 20, '#FFD60A', 56, 'center'); text('기록 ' + (this.t + this.pen).toFixed(1) + '초', W / 2, H / 2 + 40, '#fff', 34, 'center'); }
    this.parts.forEach((p) => { cx.globalAlpha = Math.min(1, p.life * 2); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 4, 0, 6.2832); cx.fill(); }); cx.globalAlpha = 1;
    hud('<b>' + (this.t + this.pen).toFixed(1) + '초</b>', '문제 <b>' + Math.min(this.i + 1, 10) + '</b> / 10 · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 태양계 2차시 탐사선 관제소 ----------
   탐사선이 행성으로 날아간다. 단서를 보고 지구형이면 「착륙」, 목성형이면 「대기 탐사」.
   10번 임무 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) · 결과를 보여 주는 동안은 시간이 멈춤 */
const LAND_C = {
  me: ['운석 구덩이가 많고 대기가 거의 없어요', '위성이 없고 반지름이 지구의 약 0.4배'],
  ve: ['두꺼운 이산화 탄소 대기 아래 뜨거운 암석 땅', '크기가 지구와 비슷하고 위성이 없어요'],
  ea: ['바다와 땅이 있는 행성', '위성 1개, 고리가 없어요'],
  ma: ['붉은 흙, 화산과 협곡이 있어요', '위성 2개, 고리가 없어요'],
  ju: ['줄무늬와 대적점, 위성이 아주 많아요', '질량이 지구의 약 300배, 주로 수소와 헬륨'],
  sa: ['뚜렷한 고리, 평균 밀도가 물보다 작아요', '위성이 200개가 넘어요'],
  ur: ['청록색, 누운 채로 자전해요', '희미한 고리, 반지름이 지구의 약 4배'],
  ne: ['푸른색, 대기에 큰 소용돌이(대흑점)', '희미한 고리, 반지름이 지구의 약 4배'] };
const S2 = { gate: true, id: 'land', n: 2, title: '탐사선 관제소', link: '2차시 행성 관측과 분류',
  how: '탐사선이 행성으로 날아가요. 단서를 보고 표면이 단단한 지구형 행성이면 「착륙」, 기체로 된 목성형 행성이면 「대기 탐사」를 눌러요. 이름이 숨겨진 행성도 있어요.',
  note: '기록 기준: 10번 임무를 마친 시간이에요. 틀리면 탐사선을 잃고 5초가 더해져요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return '<button class="gb" data-r="a">착륙 (지구형)</button><button class="gb" data-r="b">대기 탐사 (목성형)</button>'; },
  bind() { CTL.querySelector('[data-r=a]').onclick = () => this.pick(0); CTL.querySelector('[data-r=b]').onclick = () => this.pick(1); },
  init() {
    const ks = PL.map((p) => p.k), d = ks.slice().sort(() => Math.random() - .5); while (d.length < 10) d.push(ks[Math.floor(Math.random() * 8)]);
    this.deck = d.slice(0, 10).map((k) => ({ k: k, c: LAND_C[k][Math.floor(Math.random() * 2)], hide: Math.random() < .5 }));
    this.i = 0; this.t = 0; this.pen = 0; this.no = 0; this.fb = null; this.lock = false; this.clk = 0; this.inT = 0;
    let last = performance.now();
    loop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.clk += dt; this.inT += dt; if (!this.lock && !this.done) this.t += dt; this.draw(); if (this.done && this.clk - this.endT > 1.5) return false; });
  },
  pick(ch) {
    if (this.done || this.lock || this.inT < .3) return; const q = this.deck[this.i], gas = PLK[q.k].t === '목성형', ok = (ch === 1) === gas;
    if (!ok) { this.pen += 5; this.no++; } this.fb = { ok: ok, ch: ch, t: this.clk }; this.lock = true;
    setTimeout(() => { this.fb = null; this.lock = false; this.i++; this.inT = 0;
      if (this.i >= 10) { this.done = true; this.endT = this.clk; finish(Math.round((this.t + this.pen) * 10) / 10, '걸린 시간 ' + this.t.toFixed(1) + '초 + 잃은 탐사선 ' + this.no + '대 × 5초'); } }, 1700);
  },
  draw() {
    const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); if (S) S.stars(cx, W, H, t, 150, 5, t * 30);
    if (this.done) { text('임무 완료!', W / 2, H / 2 - 20, '#FFD60A', 56, 'center'); text('기록 ' + (this.t + this.pen).toFixed(1) + '초', W / 2, H / 2 + 40, '#fff', 34, 'center'); return; }
    const q = this.deck && this.deck[this.i]; if (!q || !S) return; const P = PLK[q.k], gas = P.t === '목성형', px = 840, py = 300, pr = gas ? 150 : 110;
    S.body(cx, q.k, px, py, pr, t, Math.PI * .95, { tilt: -.25, per: 10 });
    /* 탐사선: 왼쪽에서 날아옴 */
    const f = this.fb, u = Math.min(1, this.inT / 4), sx = 80 + u * (px - pr - 140), sy = 140 + u * 100;
    let qx = sx, qy = sy, show = true;
    if (f) { const v = this.clk - f.t;
      if (f.ok && f.ch === 0) { qx = sx + Math.min(1, v * 1.4) * (px - pr - 20 - sx) * .9; qy = sy + Math.min(1, v * 1.4) * (py - pr * .7 - sy); if (v > .7) { cx.fillStyle = 'rgba(210,170,130,' + Math.max(0, .6 - (v - .7)) + ')'; cx.beginPath(); cx.ellipse(qx + 10, qy + 14, 30 + v * 30, 8, -.5, 0, 6.2832); cx.fill(); } text('착륙 성공!', W / 2, 560, '#30D158', 34, 'center'); }
      else if (f.ok) { qx = sx + Math.min(1, v) * (px - sx - 40); qy = sy + Math.min(1, v) * (py - sy - 40); if (v > .8) show = false; text('대기 속 자료 수신!', W / 2, 560, '#30D158', 34, 'center'); }
      else { const k = Math.min(1, v * 1.5); qx = sx + k * (px - pr - sx); qy = sy + k * (py - sy - 30); if (v > .6) { show = false; S.glow(cx, qx, qy, 60, 'rgba(255,90,20,.8)'); }
        text(gas ? '앗! 목성형 행성은 착륙할 땅이 없어요 (+5초)' : '앗! 지구형 행성이에요. 착륙해야 해요 (+5초)', W / 2, 560, '#FF6A3D', 30, 'center'); } }
    if (show) { const g = cx.createLinearGradient(qx - 70, qy, qx, qy); g.addColorStop(0, 'rgba(255,160,60,0)'); g.addColorStop(1, 'rgba(255,190,90,.8)'); cx.fillStyle = g; cx.fillRect(qx - 70, qy - 3, 60, 6);
      cx.fillStyle = '#d8d8dc'; cx.beginPath(); cx.roundRect(qx - 14, qy - 9, 28, 18, 4); cx.fill(); cx.fillStyle = '#FFD60A'; cx.fillRect(qx - 40, qy - 2, 26, 4); cx.fillRect(qx + 14, qy - 2, 26, 4); }
    /* 단서 카드 */
    cx.fillStyle = 'rgba(28,28,30,.9)'; cx.beginPath(); cx.roundRect(40, 360, 540, 160, 20); cx.fill();
    text(q.hide ? '이름을 숨겼어요' : P.n, 64, 402, q.hide ? '#8e8e93' : '#FFD60A', 30); q.c.split(', ').forEach((l, k) => text(l + (k < q.c.split(', ').length - 1 ? ',' : ''), 64, 446 + k * 34, '#f5f5f7', 24));
    hud('<b>' + (this.t + this.pen).toFixed(1) + '초</b>', '임무 <b>' + Math.min(this.i + 1, 10) + '</b> / 10 · 잃은 탐사선 <b>' + this.no + '</b>');
  } };

/* ---------- 태양계 3차시 흑점 추적 ----------
   오늘 흑점 위치와 며칠 뒤를 보고, 그날 흑점이 있을 곳을 태양 위에 눌러 예상한다.
   흑점은 태양 자전으로 동(왼쪽)→서(오른쪽)로 이동, 위도가 높을수록 느림(13.7 − 2.4 sin²φ °/일)
   화면 x = R sin(경도) cos(위도) → 가장자리 가까이에서는 조금만 움직임
   5번 · 기록 = 평균 오차(태양 반지름의 %) · 작을수록 위 */
const S3 = { gate: true, id: 'spot', n: 3, title: '흑점 추적', link: '3차시 태양의 표면과 대기',
  how: '노란 원이 오늘 흑점이에요. 며칠 뒤 흑점이 어디에 있을지 태양 위를 눌러요. 흑점은 동쪽(왼쪽)에서 서쪽(오른쪽)으로 가고, 가장자리 가까이에서는 조금씩만 움직이는 것처럼 보여요.',
  note: '기록 기준: 5번의 평균 오차(태양 반지름을 100으로 했을 때)예요. 작을수록 좋아요.',
  better: 'low', fmt: (v) => v.toFixed(1),
  ui() { return ''; }, bind() {},
  init() { this.r = 0; this.errs = []; this.clk = 0; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { const lat = (Math.random() < .5 ? -1 : 1) * (5 + Math.random() * 30), d = 3 + Math.floor(Math.random() * 7), rate = 13.7 - 2.4 * Math.pow(Math.sin(lat * Math.PI / 180), 2);
    let lon0 = -75 + Math.random() * 60; if (lon0 + rate * d > 78) lon0 = 78 - rate * d; this.q = { lat: lat, lon0: lon0, d: d, rate: rate }; this.guess = null; this.rev = -1; },
  P(lat, lon) { const cxs = 330, cys = 300, R = 250, la = lat * Math.PI / 180, lo = lon * Math.PI / 180; return { x: cxs + R * Math.sin(lo) * Math.cos(la), y: cys - R * Math.sin(la), z: Math.cos(lo) }; },
  down(e) { if (this.done || this.guess) return; const p = pt(e); if (Math.hypot(p.x - 330, p.y - 300) > 255) return; this.guess = p; this.rev = this.clk;
    const a = this.P(this.q.lat, this.q.lon0 + this.q.rate * this.q.d), err = Math.hypot(p.x - a.x, p.y - a.y) / 250 * 100; this.errs.push(err);
    setTimeout(() => { this.r++; if (this.r >= 5) { this.done = true; this.endT = this.clk; const v = Math.round(this.errs.reduce((s, x) => s + x, 0) / 5 * 10) / 10; finish(v, '평균 오차 ' + v.toFixed(1) + ' (5번)'); } else this.next(); }, 2600); },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H);
    if (S) S.sun(cx, 330, 300, 250, t * .3, { noProm: 1, noSpots: 1 }); else { cx.fillStyle = '#FFB340'; cx.beginPath(); cx.arc(330, 300, 250, 0, 6.2832); cx.fill(); }
    text('동', 50, 306, '#fff', 26, 'center'); text('서', 610, 306, '#fff', 26, 'center');
    if (this.done) { text('추적 완료!', W / 2 + 120, H / 2, '#FFD60A', 46, 'center'); return; }
    const q = this.q; if (!q) return; const a = this.P(q.lat, q.lon0);
    cx.fillStyle = '#1d1208'; cx.beginPath(); cx.ellipse(a.x, a.y, 9 * a.z + 2, 9, 0, 0, 6.2832); cx.fill(); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(a.x, a.y, 18, 0, 6.2832); cx.stroke();
    text('오늘', a.x, a.y - 26, '#FFD60A', 20, 'center');
    cx.fillStyle = 'rgba(28,28,30,.9)'; cx.beginPath(); cx.roundRect(640, 150, 420, 200, 20); cx.fill();
    text((this.r + 1) + ' / 5번째', 670, 195, '#a1a1a6', 24); text(q.d + '일 뒤 흑점은 어디에?', 670, 250, '#fff', 34); text('태양 위를 눌러 예상해요', 670, 300, '#d1d1d6', 24);
    if (this.guess) { const v = Math.min(1, (this.clk - this.rev) / 1.4); for (let dd = 1; dd <= q.d * v; dd++) { const b = this.P(q.lat, q.lon0 + q.rate * dd); cx.fillStyle = 'rgba(100,210,255,.8)'; cx.beginPath(); cx.arc(b.x, b.y, 4, 0, 6.2832); cx.fill(); }
      const e = this.P(q.lat, q.lon0 + q.rate * q.d * v); cx.fillStyle = '#1d1208'; cx.beginPath(); cx.ellipse(e.x, e.y, 9 * e.z + 2, 9, 0, 0, 6.2832); cx.fill();
      cx.strokeStyle = '#FF453A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(this.guess.x - 10, this.guess.y - 10); cx.lineTo(this.guess.x + 10, this.guess.y + 10); cx.moveTo(this.guess.x + 10, this.guess.y - 10); cx.lineTo(this.guess.x - 10, this.guess.y + 10); cx.stroke();
      if (v >= 1) text('오차 ' + this.errs[this.errs.length - 1].toFixed(1), 670, 400, '#30D158', 32); }
    hud('<b>' + (this.errs.length ? (this.errs.reduce((s, x) => s + x, 0) / this.errs.length).toFixed(1) : '-') + '</b>', '평균 오차');
  } };

/* ---------- 태양계 4차시 우주 기상 예보관 ----------
   예보 문장이 위에서 떨어진다. 맞는 문장이면 O, 틀린 문장이면 X. 45초, 점점 빨라짐.
   기록 = 맞힌 수 − 틀린 수(놓친 것도 틀림) · 클수록 위 */
const S4 = { gate: true, id: 'wx', n: 4, title: '우주 기상 예보관', link: '4차시 태양 활동과 지구',
  how: '예보 문장이 위에서 떨어져요. 과학적으로 맞는 문장이면 O, 틀린 문장이면 X를 바닥에 닿기 전에 눌러요. 45초 동안 점점 빨라져요.',
  note: '기록 기준: 맞힌 수 − 틀린 수(바닥에 떨어뜨린 것도 틀린 것)예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '점',
  B: [['흑점 수가 많아지면 태양 활동이 활발하다', 1], ['흑점 수가 많아지면 태양 활동이 약해진다', 0], ['태양 활동이 활발하면 오로라가 자주 생긴다', 1], ['태양 활동이 활발하면 오로라가 사라진다', 0],
    ['플레어의 빛은 약 8분 만에 지구에 온다', 1], ['코로나 물질은 8분 만에 지구에 온다', 0], ['코로나 물질은 2~3일 뒤 지구에 온다', 1], ['태양풍은 태양에서 나오는 입자의 흐름이다', 1],
    ['태양풍은 지구의 바람이 태양으로 부는 것이다', 0], ['태양 활동이 활발하면 인공위성이 고장 날 수 있다', 1], ['태양 활동이 활발하면 무선 통신이 더 잘 된다', 0],
    ['강한 태양풍 때문에 정전이 일어날 수 있다', 1], ['흑점 수는 약 11년 주기로 변한다', 1], ['흑점 수는 해마다 똑같다', 0], ['태양 활동이 활발하면 코로나가 커진다', 1],
    ['태양 활동이 활발하면 홍염과 플레어가 줄어든다', 0], ['오로라는 주로 고위도 지방에서 보인다', 1], ['오로라는 적도에서 가장 잘 보인다', 0],
    ['태양 폭발 때 북극 항로 비행기가 길을 돌아갈 수 있다', 1], ['태양 폭발의 영향은 지구에 오지 않는다', 0]],
  ui() { return '<button class="gb" data-r="o" style="min-width:180px;font-size:34px">O</button><button class="gb" data-r="x" style="min-width:180px;font-size:34px">X</button>'; },
  bind() { CTL.querySelector('[data-r=o]').onclick = () => this.ans(1); CTL.querySelector('[data-r=x]').onclick = () => this.ans(0); },
  init() { this.sc = 0; this.ok = 0; this.bad = 0; this.clk = 0; this.fx = []; this.bag = []; this.spawn(); let last = performance.now();
    loop(() => { const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.clk += dt; this.step(dt); this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  spawn() { if (!this.bag.length) this.bag = this.B.slice().sort(() => Math.random() - .5); const b = this.bag.pop(); this.cur = { s: b[0], a: b[1], y: 40 }; },
  sp() { return 55 + this.clk * 3.2; },
  step(dt) { if (this.done) return; if (this.clk >= 45) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힘 ' + this.ok + ' · 틀림 ' + this.bad); return; }
    this.cur.y += this.sp() * dt; if (this.cur.y > H - 70) { this.res(false); } this.fx = this.fx.filter((f) => this.clk - f.t < .9); },
  ans(a) { if (this.done || !this.cur) return; this.res(a === this.cur.a); },
  res(good) { if (good) { this.ok++; this.sc++; } else { this.bad++; this.sc--; } this.fx.push({ t: this.clk, g: good, s: this.cur.s, y: this.cur.y, a: this.cur.a }); this.spawn(); },
  down(e) { const p = pt(e); this.ans(p.x < W / 2 ? 1 : 0); },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#02040a'; cx.fillRect(0, 0, W, H);
    if (S) { S.stars(cx, W, H, t, 90, 66, 0); S.sun(cx, -40, H / 2, 120, t, { noSpots: 1 }); }
    /* 바닥: 지구 대기와 오로라 */ const g = cx.createLinearGradient(0, H - 60, 0, H); g.addColorStop(0, 'rgba(70,255,140,0)'); g.addColorStop(1, 'rgba(70,255,140,' + (.25 + .1 * Math.sin(t * 3)) + ')'); cx.fillStyle = g; cx.fillRect(0, H - 60, W, 60);
    if (this.done) { text('예보 끝!', W / 2, H / 2, '#FFD60A', 50, 'center'); return; }
    const c = this.cur; if (c) { cx.font = '700 30px system-ui'; const w = Math.min(W - 120, cx.measureText(c.s).width + 60); cx.fillStyle = 'rgba(40,40,46,.95)'; cx.strokeStyle = '#FF9F0A'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(W / 2 - w / 2, c.y - 34, w, 64, 16); cx.fill(); cx.stroke(); text(c.s, W / 2, c.y + 10, '#fff', 30, 'center'); }
    this.fx.forEach((f) => { const k = (this.clk - f.t) / .9; cx.globalAlpha = 1 - k; text(f.g ? '정답!' : (f.a ? '맞는 문장이었어요' : '틀린 문장이었어요'), W / 2, f.y - 40 - k * 40, f.g ? '#30D158' : '#FF453A', 30, 'center'); cx.globalAlpha = 1; });
    text('화면 왼쪽 = O  ·  오른쪽 = X', W / 2, H - 20, '#a1a1a6', 20, 'center');
    hud('<b>' + this.sc + '</b>점 · ' + Math.max(0, Math.ceil(45 - t)) + '초', '맞힘 ' + this.ok + ' · 틀림 ' + this.bad);
  } };

/* ---------- 태양계 5차시 북두칠성 시계 ----------
   북쪽 하늘(북극성 중심 투영)에서 북두칠성은 북극성 둘레를 시계 반대 방향으로 1시간에 15° 돈다.
   N시간 뒤(또는 전) 노란 고리 별의 위치를 눌러 맞힌다. 5번 · 기록 = 평균 각도 오차(°) · 작을수록 위 */
const S5 = { gate: true, id: 'dipper', n: 5, title: '북두칠성 시계', link: '5차시 지구의 자전과 일주 운동',
  how: '북극성 둘레의 북두칠성을 보고, 몇 시간 뒤(또는 전) 노란 고리 별이 어디에 있을지 눌러요. 1시간에 15°, 북쪽 하늘은 시계 반대 방향!',
  note: '기록 기준: 5번의 평균 각도 오차(°)예요. 작을수록 좋아요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '°',
  /* 북극성 기준 [적경(시), 적위(°)] */
  D: [[11.06, 61.75], [11.03, 56.38], [11.9, 53.69], [12.26, 57.03], [12.9, 55.96], [13.4, 54.93], [13.79, 49.31]],
  ui() { return ''; }, bind() {},
  init() { this.r = 0; this.errs = []; this.clk = 0; this.stars = []; const q = window.SA ? window.SA.R(88) : Math.random; for (let i = 0; i < 160; i++) this.stars.push([q() * 6.2832, 30 + q() * 330, .5 + q() * 1.4]); this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { const opts = [-4, -3, -2, 2, 3, 4, 5, 6, 8]; this.q = { a0: Math.random() * 360, h: opts[Math.floor(Math.random() * opts.length)] }; this.guess = null; this.rev = -1; },
  C() { return { x: W * .36, y: H * .5, k: Math.min(W, H) * .0105 }; },
  /* 적경 ra, 적위 de, 회전각 a(°, 시계 반대 +) → 화면 */
  P(ra, de, a) { const c = this.C(), r = (90 - de) * Math.min(W, H) * .0102, th = (-ra * 15 + a) * Math.PI / 180; return { x: c.x + r * Math.cos(th), y: c.y - r * Math.sin(th) }; },
  down(e) { if (this.done || this.guess) return; const p = pt(e), c = this.C(); if (Math.hypot(p.x - c.x, p.y - c.y) < 20) return; this.guess = p; this.rev = this.clk;
    const tg = this.P(this.D[0][0], this.D[0][1], this.q.a0 + this.q.h * 15), at = Math.atan2(-(tg.y - c.y), tg.x - c.x), ag = Math.atan2(-(p.y - c.y), p.x - c.x);
    let d = Math.abs(at - ag) * 180 / Math.PI; if (d > 180) d = 360 - d; this.errs.push(d);
    setTimeout(() => { this.r++; if (this.r >= 5) { this.done = true; this.endT = this.clk; const v = Math.round(this.errs.reduce((s, x) => s + x, 0) / 5 * 10) / 10; finish(v, '평균 오차 ' + v.toFixed(1) + '° (5번)'); } else this.next(); }, 2600); },
  dip(a, col, lw) { const p = this.D.map((s) => this.P(s[0], s[1], a)); cx.strokeStyle = col; cx.lineWidth = lw; cx.beginPath(); [0, 1, 2, 3, 0].forEach((i, j) => j ? cx.lineTo(p[i].x, p[i].y) : cx.moveTo(p[i].x, p[i].y)); [3, 4, 5, 6].forEach((i) => cx.lineTo(p[i].x, p[i].y)); cx.stroke();
    p.forEach((q) => { cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(q.x, q.y, 5, 0, 6.2832); cx.fill(); }); return p; },
  draw() { const t = this.clk || 0, c = this.C(); cx.clearRect(0, 0, W, H); const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#020617'); g.addColorStop(1, '#0c1d3a'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    this.stars.forEach((s) => { const x = c.x + s[1] * Math.cos(s[0]), y = c.y - s[1] * Math.sin(s[0]); cx.fillStyle = 'rgba(220,230,255,.7)'; cx.fillRect(x, y, s[2], s[2]); });
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(c.x, c.y, 6, 0, 6.2832); cx.fill(); text('북극성', c.x + 12, c.y + 26, '#ffd479', 18);
    if (this.done) { text('관측 끝!', W * .78, H / 2, '#FFD60A', 46, 'center'); return; }
    const q = this.q; const p = this.dip(q.a0, 'rgba(255,255,255,.55)', 2); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 3; cx.beginPath(); cx.arc(p[0].x, p[0].y, 14, 0, 6.2832); cx.stroke(); text('지금', p[0].x, p[0].y - 22, '#FFD60A', 18, 'center');
    const bx = W * .7; cx.fillStyle = 'rgba(28,28,30,.9)'; cx.beginPath(); cx.roundRect(bx, 60, W * .27, 210, 20); cx.fill();
    text((this.r + 1) + ' / 5번째', bx + 24, 104, '#a1a1a6', 22); text(Math.abs(q.h) + '시간 ' + (q.h > 0 ? '뒤' : '전') + '에는?', bx + 24, 160, '#fff', 34); text('고리 별이 있을 곳을 눌러요', bx + 24, 208, '#d1d1d6', 20); text('1시간에 15°', bx + 24, 246, '#64D2FF', 20);
    if (this.guess) { const v = Math.min(1, (this.clk - this.rev) / 1.4), a = q.a0 + q.h * 15 * v, R0 = Math.hypot(p[0].x - c.x, p[0].y - c.y);
      cx.strokeStyle = 'rgba(100,210,255,.8)'; cx.lineWidth = 3; cx.beginPath(); const s0 = (this.D[0][0] * 15 - q.a0) * Math.PI / 180, s1 = (this.D[0][0] * 15 - a) * Math.PI / 180; cx.arc(c.x, c.y, R0, s0, s1, q.h > 0); cx.stroke();
      const e = this.dip(a, '#64D2FF', 3); cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(e[0].x, e[0].y, 7, 0, 6.2832); cx.fill();
      cx.strokeStyle = '#FF453A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(this.guess.x - 10, this.guess.y - 10); cx.lineTo(this.guess.x + 10, this.guess.y + 10); cx.moveTo(this.guess.x + 10, this.guess.y - 10); cx.lineTo(this.guess.x - 10, this.guess.y + 10); cx.stroke();
      if (v >= 1) text('오차 ' + this.errs[this.errs.length - 1].toFixed(1) + '°', bx + 24, 320, '#30D158', 32); }
    hud('<b>' + (this.errs.length ? (this.errs.reduce((s, x) => s + x, 0) / this.errs.length).toFixed(1) : '-') + '°</b>', '평균 오차');
  } };

/* ---------- 태양계 6차시 황도 12궁 찾기 ----------
   달과 질문(태양이 있는 별자리 / 한밤중 남쪽 하늘의 별자리)을 보고 고리에서 별자리를 누른다.
   태양 쪽: 1월 궁수 … 12월 전갈 · 한밤중: 그 반대쪽(6개 건너)
   45초 · 기록 = 맞힌 수 − 틀린 수 · 클수록 위 */
const S6 = { gate: true, id: 'zodiac', n: 6, title: '황도 12궁 찾기', link: '6차시 지구의 공전과 별자리 변화',
  how: '몇 월인지와 질문을 읽고, 고리에서 알맞은 별자리를 눌러요. 태양 쪽 별자리는 낮이라 안 보이고, 한밤중에는 반대쪽 별자리가 보여요.',
  note: '기록 기준: 45초 동안 맞힌 수 − 틀린 수예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '점',
  Z: ['궁수', '염소', '물병', '물고기', '양', '황소', '쌍둥이', '게', '사자', '처녀', '천칭', '전갈'],
  ui() { return ''; }, bind() {},
  init() { this.sc = 0; this.ok = 0; this.bad = 0; this.clk = 0; this.fb = null; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; if (!this.done && this.clk >= 45) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힘 ' + this.ok + ' · 틀림 ' + this.bad); } this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { let m; do { m = Math.floor(Math.random() * 12); } while (this.q && m === this.q.m); this.q = { m: m, night: Math.random() < .5 }; },
  G() { return { x: W * .36, y: H * .52, R: Math.min(W * .3, H * .4) }; },
  ang(i) { return Math.PI + (i + .5) * Math.PI / 6; },
  down(e) { if (this.done) return; const p = pt(e), g = this.G(); if (Math.hypot(p.x - g.x, p.y - g.y) < g.R * .6) return;
    let a = Math.atan2(-(p.y - g.y), p.x - g.x) - Math.PI; a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); const i = Math.floor(a / (Math.PI / 6)) % 12;
    const ans = this.q.night ? (this.q.m + 6) % 12 : this.q.m, good = i === ans; if (good) { this.ok++; this.sc++; } else { this.bad++; this.sc--; }
    this.fb = { t: this.clk, good: good, i: i, ans: ans, m: this.q.m, night: this.q.night }; this.next(); },
  draw() { const S = window.SA, t = this.clk || 0, g = this.G(); cx.clearRect(0, 0, W, H); const bg = cx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#020617'); bg.addColorStop(1, '#0c1d3a'); cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
    if (S) S.stars(cx, W, H, t, 80, 92, 0);
    for (let i = 0; i < 12; i++) { const a0 = this.ang(i) - Math.PI / 12, a1 = a0 + Math.PI / 6; cx.fillStyle = i % 2 ? 'rgba(90,120,200,.16)' : 'rgba(90,120,200,.26)';
      if (this.fb && this.clk - this.fb.t < 1.2) { if (i === this.fb.ans) cx.fillStyle = 'rgba(48,209,88,.5)'; else if (i === this.fb.i) cx.fillStyle = 'rgba(255,69,58,.5)'; }
      cx.beginPath(); cx.arc(g.x, g.y, g.R, -a0, -a1, true); cx.arc(g.x, g.y, g.R * .62, -a1, -a0, false); cx.closePath(); cx.fill();
      const am = this.ang(i); text(this.Z[i], g.x + Math.cos(am) * g.R * .81, g.y - Math.sin(am) * g.R * .81 + 8, '#e5e5ea', 22, 'center'); }
    if (S) S.sun(cx, g.x, g.y, g.R * .16, t, { noProm: 1 });
    if (this.fb && this.clk - this.fb.t < 1.2) { const f = this.fb, ea = this.ang(f.m) + Math.PI - Math.PI / 12, r = g.R * .42, ex = g.x + Math.cos(ea) * r, ey = g.y - Math.sin(ea) * r;
      cx.strokeStyle = f.night ? '#64D2FF' : '#FF9F0A'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ex, ey); const ta = f.night ? ea : ea + Math.PI; cx.lineTo(g.x + Math.cos(ta) * g.R * .6, g.y - Math.sin(ta) * g.R * .6); cx.stroke();
      if (S) S.body(cx, 'ea', ex, ey, 12, t, ea + Math.PI); else { cx.fillStyle = '#3b78c4'; cx.beginPath(); cx.arc(ex, ey, 12, 0, 6.2832); cx.fill(); } }
    if (this.done) { text('끝!', W * .8, H / 2, '#FFD60A', 50, 'center'); return; }
    const bx = W * .7, q = this.q; cx.fillStyle = 'rgba(28,28,30,.92)'; cx.beginPath(); cx.roundRect(bx, 70, W * .27, 230, 20); cx.fill();
    text((q.m + 1) + '월', bx + 24, 130, '#fff', 46); text(q.night ? '한밤중 남쪽 하늘에' : '태양이 있는 방향의', bx + 24, 190, q.night ? '#64D2FF' : '#FF9F0A', 26); text('보이는 별자리는?', bx + 24, 230, '#fff', 26);
    if (!q.night) text('(낮이라 실제로는 안 보여요)', bx + 24, 270, '#a1a1a6', 18);
    if (this.fb && this.clk - this.fb.t < 1.2) text(this.fb.good ? '정답!' : '정답은 ' + this.Z[this.fb.ans] + '자리', bx + 24, 350, this.fb.good ? '#30D158' : '#FF453A', 30);
    hud('<b>' + this.sc + '</b>점 · ' + Math.max(0, Math.ceil(45 - t)) + '초', '맞힘 ' + this.ok + ' · 틀림 ' + this.bad);
  } };

/* ---------- 태양계 7차시 달력 탐정 ----------
   세 가지 문제: 음력 날짜 → 달 모양 / 달 모양 → 이름 / 보이는 시각·방향 → 달 모양
   4개 중 하나를 누른다. 45초 · 기록 = 맞힌 수 − 틀린 수 · 클수록 위 */
const S7 = { gate: true, id: 'moon', n: 7, title: '달력 탐정', link: '7차시 달의 위상',
  how: '문제를 읽고 아래 네 칸 중 알맞은 달 모양이나 이름을 눌러요. 음력 날짜, 보이는 시각과 방향을 떠올려요.',
  note: '기록 기준: 45초 동안 맞힌 수 − 틀린 수예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '점',
  P: [['초승달', 3, '해 질 무렵 서쪽 하늘', '2~3일'], ['상현달', 7.5, '해 질 무렵 남쪽 하늘', '7~8일'], ['보름달', 15, '해 질 무렵 동쪽 하늘', '15일'], ['하현달', 22.5, '해 뜰 무렵 남쪽 하늘', '22~23일'], ['그믐달', 27, '해 뜰 무렵 동쪽 하늘', '27~28일']],
  ui() { return ''; }, bind() {},
  init() { this.sc = 0; this.ok = 0; this.bad = 0; this.clk = 0; this.fb = null; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; if (!this.done && this.clk >= 45) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힘 ' + this.ok + ' · 틀림 ' + this.bad); } this.draw(); if (this.done && this.clk - this.endT > 1) return false; }); },
  next() { let a; do { a = Math.floor(Math.random() * 5); } while (this.q && a === this.q.a && Math.random() < .8);
    const o = [a]; while (o.length < 4) { const k = Math.floor(Math.random() * 5); if (o.indexOf(k) < 0) o.push(k); } o.sort(() => Math.random() - .5); this.q = { a: a, o: o, ty: Math.floor(Math.random() * 3) }; },
  ph(d) { return (d - 1) / 29.53 * 6.2832; },
  tile(i) { const w = (W - 100) / 4; return { x: 40 + i * (w + 6.6), y: H * .42, w: w, h: H * .5 }; },
  down(e) { if (this.done || (this.fb && this.clk - this.fb.t < .9)) return; const p = pt(e); for (let i = 0; i < 4; i++) { const b = this.tile(i); if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { const good = this.q.o[i] === this.q.a; if (good) { this.ok++; this.sc++; } else { this.bad++; this.sc--; } this.fb = { t: this.clk, good: good, i: i, q: this.q }; this.next(); return; } } },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#05070f'; cx.fillRect(0, 0, W, H); if (S) S.stars(cx, W, H, t, 70, 106, 0);
    if (this.done) { text('수사 끝!', W / 2, H / 2, '#FFD60A', 50, 'center'); return; }
    const showFb = this.fb && this.clk - this.fb.t < .9, q = showFb ? this.fb.q : this.q, P = this.P[q.a];
    const qs = q.ty === 0 ? ['음력 ' + P[3] + ' 무렵의 달 모양은?', ''] : q.ty === 1 ? ['이 달의 이름은?', ''] : [P[2] + '에', '보이는 달 모양은?'];
    text(qs[0], W / 2, 70, '#fff', 34, 'center'); if (qs[1]) text(qs[1], W / 2, 116, '#fff', 34, 'center');
    if (q.ty === 1 && S) S.moon(cx, W / 2, H * .25, 56, this.ph(P[1]));
    for (let i = 0; i < 4; i++) { const b = this.tile(i), k = q.o[i]; cx.fillStyle = showFb && i === this.fb.i ? (this.fb.good ? 'rgba(48,209,88,.35)' : 'rgba(255,69,58,.35)') : showFb && k === q.a ? 'rgba(48,209,88,.25)' : 'rgba(44,44,50,.9)';
      cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 18); cx.fill();
      if (q.ty === 1) text(this.P[k][0], b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 32, 'center'); else if (S) S.moon(cx, b.x + b.w / 2, b.y + b.h / 2, Math.min(b.w, b.h) * .33, this.ph(this.P[k][1])); }
    if (showFb) text(this.fb.good ? '정답!' : '아쉬워요!', W / 2, H * .38, this.fb.good ? '#30D158' : '#FF453A', 28, 'center');
    hud('<b>' + this.sc + '</b>점 · ' + Math.max(0, Math.ceil(45 - t)) + '초', '맞힘 ' + this.ok + ' · 틀림 ' + this.bad);
  } };

/* ---------- 태양계 8차시 태양계 서바이벌 ----------
   단원 전체 OX. 왼쪽 = O, 오른쪽 = X. 목숨 3개, 제한 시간은 7초에서 점점 줄어 3초까지.
   기록 = 맞힌 개수 · 클수록 위 */
const S8 = { gate: true, id: 'surv', n: 8, title: '태양계 서바이벌', link: '8차시 일식과 월식 · 단원 정리',
  how: '태양계 단원 전체에서 문장이 나와요. 맞으면 왼쪽 O, 틀리면 오른쪽 X! 틀리거나 시간이 다 되면 목숨이 하나 줄어요. 목숨은 3개예요.',
  note: '기록 기준: 목숨 3개가 다 없어질 때까지 맞힌 개수예요. 클수록 좋아요.',
  better: 'high', fmt: (v) => v + '개',
  B: [['행성은 태양 둘레를 공전한다', 1], ['위성은 태양 둘레를 직접 공전한다', 0], ['혜성의 꼬리는 태양 반대쪽으로 생긴다', 1], ['목성은 지구형 행성이다', 0], ['화성은 지구형 행성이다', 1], ['목성형 행성은 모두 고리가 있다', 1],
    ['지구형 행성은 위성이 많다', 0], ['태양의 표면을 광구라고 한다', 1], ['흑점은 주위보다 온도가 높다', 0], ['흑점이 동쪽에서 서쪽으로 이동하는 것은 태양이 자전하기 때문이다', 1], ['쌀알 무늬는 광구 아래의 대류 때문에 생긴다', 1],
    ['코로나는 개기 일식 때 잘 볼 수 있다', 1], ['태양 활동이 활발하면 흑점 수가 줄어든다', 0], ['태양풍은 태양에서 나오는 입자의 흐름이다', 1], ['태양 활동이 활발하면 오로라가 자주 생긴다', 1],
    ['지구는 동쪽에서 서쪽으로 자전한다', 0], ['별은 1시간에 약 15°씩 일주 운동을 한다', 1], ['북쪽 하늘 별은 북극성을 중심으로 시계 방향으로 돈다', 0], ['태양은 별자리 사이를 하루에 약 1°씩 이동한다', 1],
    ['한밤중 남쪽 하늘에는 태양 쪽 별자리가 보인다', 0], ['달은 스스로 빛을 낸다', 0], ['상현달은 오른쪽 반이 밝다', 1], ['보름달은 음력 15일 무렵에 볼 수 있다', 1], ['그믐달은 저녁 서쪽 하늘에서 보인다', 0],
    ['일식은 달의 위상이 삭일 때 일어난다', 1], ['월식은 태양-달-지구 순서일 때 일어난다', 0], ['개기 월식 때 달은 붉게 보인다', 1], ['일식은 월식보다 넓은 지역에서 볼 수 있다', 0], ['달의 모양이 바뀌는 것은 지구 그림자 때문이다', 0]],
  ui() { return ''; }, bind() {},
  init() { this.sc = 0; this.life = 3; this.clk = 0; this.bag = []; this.fb = null; this.n = 0; this.next(); let last = performance.now();
    loop(() => { const now = performance.now(); this.clk += Math.min(.05, (now - last) / 1000); last = now; if (!this.done && !this.wait() && this.clk - this.qt > this.lim) this.res(false, true); this.draw(); if (this.done && this.clk - this.endT > 1.2) return false; }); },
  wait() { return this.fb && this.clk - this.fb.t < .9; },
  next() { if (!this.bag.length) this.bag = this.B.slice().sort(() => Math.random() - .5); const b = this.bag.pop(); this.cur = { s: b[0], a: b[1] }; this.lim = Math.max(3, 7 - this.n * .2); this.qt = this.clk + (this.fb ? .9 : 0); },
  res(good, late) { if (good) this.sc++; else this.life--; this.n++; this.fb = { t: this.clk, good: good, late: late, a: this.cur.a }; if (this.life <= 0) { this.done = true; this.endT = this.clk; finish(this.sc, '맞힌 개수 ' + this.sc + '개'); return; } this.next(); },
  down(e) { if (this.done || this.wait()) return; const p = pt(e); this.res((p.x < W / 2 ? 1 : 0) === this.cur.a, false); },
  draw() { const S = window.SA, t = this.clk || 0; cx.clearRect(0, 0, W, H); cx.fillStyle = '#05070f'; cx.fillRect(0, 0, W, H); if (S) S.stars(cx, W, H, t, 90, 117, 0);
    cx.fillStyle = 'rgba(48,209,88,.10)'; cx.fillRect(0, H * .45, W / 2, H * .55); cx.fillStyle = 'rgba(255,69,58,.10)'; cx.fillRect(W / 2, H * .45, W / 2, H * .55);
    text('O', W * .25, H * .82, '#30D158', 110, 'center'); text('X', W * .75, H * .82, '#FF453A', 110, 'center');
    
    if (this.done) { text('서바이벌 끝! ' + this.sc + '개', W / 2, H * .3, '#FFD60A', 46, 'center'); return; }
    if (this.wait()) { const f = this.fb; text(f.good ? '정답!' : f.late ? '시간 초과! 정답은 ' + (f.a ? 'O' : 'X') : '아쉬워요! 정답은 ' + (f.a ? 'O' : 'X'), W / 2, H * .25, f.good ? '#30D158' : '#FF453A', 36, 'center'); }
    else { const s = this.cur.s; cx.font = '700 32px system-ui'; if (cx.measureText(s).width > W - 80) { const m = Math.ceil(s.length / 2), k = s.lastIndexOf(' ', m) > 0 ? s.lastIndexOf(' ', m) : m; text(s.slice(0, k), W / 2, H * .2, '#fff', 32, 'center'); text(s.slice(k).trim(), W / 2, H * .2 + 46, '#fff', 32, 'center'); } else text(s, W / 2, H * .24, '#fff', 32, 'center');
      const r = Math.max(0, 1 - (this.clk - this.qt) / this.lim); cx.fillStyle = r > .35 ? '#FFD60A' : '#FF453A'; cx.fillRect(W * .15, H * .36, W * .7 * r, 10); }
    hud('<b>' + this.sc + '</b>개', '목숨 ' + '♥'.repeat(Math.max(0, this.life)) + '♡'.repeat(3 - Math.max(0, this.life)));
  } };

const GAMES = { kind: S1, land: S2, spot: S3, wx: S4, dipper: S5, zodiac: S6, moon: S7, surv: S8 }; let G = GAMES[root.dataset.game]; if (!G) return;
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
