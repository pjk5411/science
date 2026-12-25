/* 자극과 반응 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
// data-stw="1240" (게임마다 고름): 무대를 넓혀 여백 없이 크게. 게임 그림은 W/1100 배율로 그리므로 그대로 커짐 (2026-12-22)
var STW = +root.dataset.stw || 0;
if (STW) css.textContent += ".gm .gst{width:" + STW + "px;height:" + Math.round(STW * 619 / 1100) + "px}.gm .gside{max-height:" + Math.round(STW * 619 / 1100) + "px}";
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
/* ---------- 자극과 반응 1차시 · 망막 과녁 맞히기 (손맛 조준: 꾹 눌러 고양이를 옮기고 알맞은 곳에서 손을 뗌) ----------
   핵심 관계: 물체의 위치와 상의 위치는 반대쪽이다. 상이 맹점에 맺히면 안 보이고, 황반에 맺히면 또렷하다.
   눈은 ★만 본다. 떼기 전에는 빛의 길과 상이 보이지 않는다. 오차 1.5° 안 3점, 4° 안 1점, 3점이 아니면 한 번 더(−1).
   60초, 연습 2문제. 그림은 se1-core.js(SE1.eyeTop) */
const RE_STAT = { left: 0, right: 0, spot: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="retina"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="retina"] .ghud,.gm[data-game="retina"] .ghud *{font-size:30px!important}.gm[data-game="retina"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="retina"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="retina"] .gnote{font-size:24px}.gm[data-game="retina"] .gside .small{font-size:23px}' +
    '.gm[data-game="retina"] .gb{min-height:68px;font-size:26px}.gm[data-game="retina"].playing .ghow{display:none}' +
    '#sc-game[data-game="retina"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="retina"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RETINA = { gate: true, id: 'retina', title: '망막 과녁 맞히기', link: '1차시 눈과 보는 과정',
  how: '눈은 ★만 보고 있어요. 「◀」「▶」를 꾹 눌러 고양이를 옮기고, 맞는 곳에서 손을 떼요. 아주 가까우면 3점, 가까우면 1점. 3점이 아니면 한 번 더 해요.',
  note: '위에서 본 왼쪽 눈 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 노란 점이 눈의 오른쪽에 있으면 고양이는 왼쪽에 두어야 했어요. 빛이 눈 안에서 엇갈리니까요.',
  E: { cx: 360, cy: 445, R: 140 }, CARD: 96,
  L: { x: 730, y: 400, w: 165, h: 150 }, Rb: { x: 908, y: 400, w: 165, h: 150 },
  D() { return this.E.cy - .42 * this.E.R - this.CARD; },
  xOf(th) { return this.E.cx + this.D() * Math.tan(th * Math.PI / 180); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.SE1) window.SE1.eyeTop(cx, 260, 350, 170, { nerve: .45 });
    this.box({ x: 480, y: 190, w: 580, h: 230 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('망막 과녁 맞히기', 770, 296, 540, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 770, 370, 540, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RETINA._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; RE_STAT.left = 0; RE_STAT.right = 0; RE_STAT.spot = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = 0; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '과녁을 읽고 옮겨요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; msg('한 번 더! 조금만 옮겨 봐요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else {
        if (this.hold) { this.held += dt; this.th = Math.max(-32, Math.min(32, this.th + this.hold * dt * Math.min(16, 4 + this.held * 8))); }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 과녁 ' + this.hit + '개'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (RETINA._pracDone) return; RETINA._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 과녁: blind = 안 보이게, fovea = 황반, mark = 망막의 노란 점 (phi > 0 이면 점이 화면 왼쪽 → 고양이는 오른쪽) */
  next() {
    this.round++; this.res = null; this.hold = 0; this.try = 1;
    let kind, phi = 0;
    if (this.prac) { kind = this.round === 1 ? 'mark' : 'blind'; phi = -20; }
    else {
      const pool = [['blind'], ['fovea'], ['mark', 24], ['mark', -24], ['mark', 10], ['mark', -9], ['mark', 18], ['mark', -20]];
      if (!this.bag.length) { this.bag = pool.slice().sort(() => Math.random() - .5); }
      const q = this.bag.pop(); kind = q[0]; phi = q[1] || 0;
    }
    this.kind = kind; this.phi = phi;
    this.goal = kind === 'blind' ? -15 : kind === 'fovea' ? 0 : phi;
    do { this.th = Math.round(Math.random() * 56 - 28); } while (Math.abs(this.th - this.goal) < 11);
  },
  judge() {
    const err = Math.abs(this.th - this.goal), base = err <= 1.6 ? 3 : err <= 4 ? 1 : 0;
    const add = this.try === 1 ? base : Math.max(0, base - 1);
    const retry = base < 3 && this.try === 1;
    if (!this.prac && !retry) { this.score += add; if (base) this.hit++; }
    if (!this.prac && !base) { if (this.kind !== 'mark') RE_STAT.spot++; else if (this.goal < 0) RE_STAT.left++; else RE_STAT.right++; }
    if (retry) this.try = 2;
    this.res = { base, add, retry }; this.pause = base === 3 ? 1.6 : 2.4;
    const way = this.th > this.goal ? '왼쪽' : '오른쪽';
    msg(base === 3 ? '명중! +' + add + '점' : retry ? '상이 과녁에서 벗어났어요. 빛의 길을 보고 다시!' : base ? '가까워요 +' + add + '점' : '빗나갔어요. 고양이가 더 ' + way + '에 있어야 했어요.', base ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e);
    const inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (inb(this.L)) { this.hold = -1; this.held = 0; msg(''); } else if (inb(this.Rb)) { this.hold = 1; this.held = 0; msg(''); }
  },
  up() { if (this.hold && !this.done && !this.res) { this.hold = 0; this.judge(); } },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '과녁 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.SE1; if (!S || this.goal == null) { cx.restore(); return; }
    const E = this.E, r = this.res;
    this.box({ x: 24, y: 58, w: 672, h: 82 }, '#fff', 0);
    this.fit('★', E.cx, this.CARD + 16, 60, 46, '#111', 900);
    const G = S.eyeTop(cx, E.cx, E.cy, E.R, { nerve: .45 });
    const x = this.xOf(this.th);
    /* 과녁 표시: 망막 위의 점 (답한 뒤가 아니어도 보이는 것은 '상을 맺힐 곳'뿐) */
    if (this.kind === 'mark') { const q = G.W(G.hit(G.N[0] - this.D(), -this.D() * Math.tan(this.phi * Math.PI / 180))); S.dot(cx, q[0], q[1], 13 + 2 * Math.sin(this.t * 6), '#ffd60a'); cx.strokeStyle = '#111'; cx.lineWidth = 3; cx.stroke(); }
    if (r) {
      const I = G.W(G.hit(G.N[0] - this.D(), -(x - E.cx)));
      [-18, 0, 18].forEach((h) => { cx.strokeStyle = 'rgba(255,226,122,.9)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, this.CARD + 6); cx.lineTo(E.cx + h, E.cy - E.R * 1.04); cx.lineTo(I[0], I[1]); cx.stroke(); });
      S.dot(cx, I[0], I[1], 9, r.base ? '#7cf29a' : '#ff6b6b');
    }
    S.cat(cx, x, this.CARD, .46);
    const gq = { blind: ['고양이가', '안 보이게!'], fovea: ['상이 황반에', '맺히게!'], mark: ['상이 노란 점에', '맺히게!'] }[this.kind];
    this.box({ x: 730, y: 160, w: 343, h: 210 }, '#1c2d45', '#ffd60a', 3);
    this.fit(gq[0], 901, 240, 320, 46, '#fff', 900); this.fit(gq[1], 901, 312, 320, 46, '#ffd60a', 900);
    [[this.L, '◀', -1], [this.Rb, '▶', 1]].forEach((v) => { this.box(v[0], this.hold === v[2] ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(v[1], v[0].x + v[0].w / 2, v[0].y + 98, 140, 70, '#fff', 900); });
    this.fit(this.try === 2 && !r ? '두 번째 · 1점 깎여요' : '누르다가 떼면 판정', 901, 594, 340, 28, '#cfe0ff', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.retina = function () {
  const S = RE_STAT;
  if (!S.left && !S.right && !S.spot) return { hint: '상이 반대쪽에 맺히는 것을 잘 썼어요.' };
  return S.spot >= S.left + S.right ? { weak: '맹점과 황반의 위치', hint: '맹점은 황반에서 코 쪽으로 조금 떨어진 곳, 신경이 나가는 곳이에요.' } : { weak: '상이 맺히는 쪽', hint: '왼쪽에 있는 물체의 상은 눈의 오른쪽에 맺혀요. 빛의 길이 엇갈려요.' };
};

/* ---------- 자극과 반응 10차시 · 들쭉날쭉 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 혈당량 조절 · ● 체온 조절 · ■ 단원 정리, 마지막 한 방 ★ 피부 그림 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 se10-core.js(SE10). */
const BK10_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK10_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK10_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK10_BANK = {
  organ: [
    ['혈당량이 높아지면 분비가 느는 것은?', '인슐린', '글루카곤', '성장호르몬', '인슐린은 혈당량을 낮춰요.'],
    ['혈당량이 낮아지면 분비가 느는 것은?', '글루카곤', '인슐린', '타이록신', '글루카곤은 혈당량을 높여요.'],
    ['인슐린과 글루카곤을 분비하는 곳은?', '이자', '간', '갑상샘', '둘 다 이자에서 분비돼요.'],
    ['밥을 먹은 뒤 간에서 일어나는 일은?', '포도당을 글라이코젠으로 저장', '글라이코젠을 포도당으로 분해', '타이록신을 분비', '혈당량이 높을 때는 저장해요.'],
    ['오래 운동한 뒤 간에서 일어나는 일은?', '글라이코젠을 분해해 내보냄', '포도당을 더 많이 저장', '인슐린을 분비', '혈당량이 낮을 때는 내보내요.'],
    ['글루카곤이 주로 작용하는 곳은?', '간', '땀샘', '피부 혈관', '간이 포도당을 내보내요.']],
  step: [
    ['더울 때 피부 혈관은?', '확장한다', '수축한다', '막힌다', '열이 많이 나가요.'],
    ['추울 때 피부 혈관은?', '수축한다', '확장한다', '더 많아진다', '나가는 열이 줄어요.'],
    ['근육이 떨리면?', '열이 발생한다', '열 발생이 줄어든다', '땀이 늘어난다', '추울 때 열을 더 만들어요.'],
    ['더울 때 땀이 마르면?', '열을 빼앗아 간다', '열을 만들어 낸다', '혈당량이 높아진다', '땀이 마르며 열을 빼앗아 체온이 내려가요.'],
    ['타이록신이 촉진하는 것은?', '세포호흡', '땀 분비', '혈당 저장', '열이 발생해요.'],
    ['타이록신을 분비하는 곳은?', '갑상샘', '이자', '뇌하수체', '갑상샘에서 분비돼요.']],
  stuff: [
    ['몸의 상태를 일정하게 유지하는 성질은?', '항상성', '무조건반사', '평형감각', '신경계와 호르몬이 작용해요.'],
    ['호르몬이 이동하는 길은?', '혈액', '뉴런', '분비관', '혈액을 따라 온몸으로 가요.'],
    ['자극을 느끼고 판단하는 곳은?', '뇌', '감각기관', '근육', '감각기관은 받아들여요.'],
    ['뜨거운 것에 닿아 손을 떼는 반응은?', '무조건반사', '의식적 반응', '호르몬 작용', '대뇌의 판단을 거치지 않아요.'],
    ['몸의 기울어짐을 알게 하는 곳은?', '안뜰', '달팽이관', '고막', '귀의 평형감각이에요.'],
    ['체온 조절에 관여하는 뇌의 부분은?', '사이뇌', '소뇌', '중간뇌', '사이뇌(간뇌)예요.']],
  fin: [
    ['A~D 중 더울 때의 피부 모습은?', 'A', '', '', '혈관이 넓고 땀이 많아요.'],
    ['A~D 중 추울 때의 피부 모습은?', 'B', '', '', '혈관이 좁고 땀이 거의 없어요.'],
    ['A~D 중 열을 가장 많이 내보내는 것은?', 'A', '', '', '혈관이 넓고 땀이 나요.'],
    ['A~D 중 열이 가장 적게 나가는 것은?', 'B', '', '', '혈관이 좁고 땀이 거의 없어요.']]
};
/* A~D: [혈관 굵기, 땀] */
const BK10_SKIN = [[1, 1], [.04, 0], [1, 0], [.04, 1]];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="sway"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="sway"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const SWAY = { gate: true, id: 'sway', n: 10, title: '들쭉날쭉 대왕 물리치기', link: '10차시 일정하게 유지되는 몸',
  how: '반 전체가 몸을 들쭉날쭉하게 만드는 대왕과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 추울 때 혈관이 넓어진다고 골랐어요. 좁아져야 열이 덜 나가요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SWAY._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SWAY._hooked) { SWAY._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SWAY._lastHp) { SWAY._lastHp = h; SWAY._fresh = true; } }); }
    SWAY._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (SWAY._fresh) { SWAY._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '들쭉날쭉 대왕을 물리쳤어요!' : '들쭉날쭉 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SWAY._pracDone) return; SWAY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK10_KIND[(this.team + this.qn) % 3], bank = BK10_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 30 + i * 265, y: 268, w: 245, h: 322 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK10_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('들쭉날쭉 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { cx.save(); cx.translate(x, y + Math.sin(t * 2.2) * 4);
    const gr = cx.createLinearGradient(0, -50, 0, 50); gr.addColorStop(0, '#ffb347'); gr.addColorStop(1, '#8e3bb8'); cx.fillStyle = gr;
    cx.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, r = i % 2 ? 44 : 60 + Math.sin(t * 5 + i) * 6; cx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -6, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-14, 14].forEach((a) => { cx.beginPath(); cx.arc(a, -4, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-28, -22); cx.lineTo(-6, -14); cx.moveTo(28, -22); cx.lineTo(6, -14); cx.moveTo(-20, 22); cx.lineTo(-10, 14); cx.lineTo(0, 22); cx.lineTo(10, 14); cx.lineTo(20, 22); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK10_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '들쭉날쭉 대왕을 물리쳤어요!' : '들쭉날쭉 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK10_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK10_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK10_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const mk = q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '');
      if (q.kind === 'fin') { window.SE10.skin(cx, bt.x + 12, bt.y + 62, bt.w - 24, 244, this.t, { dil: BK10_SKIN[i][0], sweat: BK10_SKIN[i][1], heat: .6 }); text(mk, bt.x + bt.w / 2, bt.y + 46, '#fff', 40, 'center'); }
      else text(mk, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.sway = function () {
  const nm = { organ: '혈당량 조절', step: '체온 조절', stuff: '단원 정리', fin: '피부 그림 읽기' },
    tip = { organ: '높으면 인슐린(저장·흡수), 낮으면 글루카곤(간에서 내보냄)이에요.', step: '열을 내보내는 일과 만드는 일을 나누어 생각해요.', stuff: '감각기관·신경계·호르몬이 하는 일을 다시 연결해 봐요.', fin: '혈관이 넓을수록 열이 많이 나가요.' };
  let worst = null, wr = 0; Object.keys(BK10_STAT).forEach((k) => { const s = BK10_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '몸의 상태를 잘 지켜 냈어요.' };
};

/* ---------- 자극과 반응 2차시 · 눈 조절 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 1차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 밝기 → 홍채·동공, 물체와의 거리 → 수정체의 두께. 눈 그림은 답한 뒤에만(눈 그림을 보고 고르는 문제는 처음부터).
   과학 약속: 가까이 볼 때도 동공이 조금 작아지므로, 거리만 바뀌는 상황에서는 동공을 묻지 않는다. 그림은 se1·se2-core.js */
const AJ_STAT = { p: 0, px: 0, i: 0, ix: 0, l: 0, lx: 0, c: 0, cx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="adjust"] .ghud,.gm[data-game="adjust"] .ghud *{font-size:28px!important}.gm[data-game="adjust"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="adjust"] .gside{font-size:28px;gap:16px}.gm[data-game="adjust"] .gnote{font-size:24px}.gm[data-game="adjust"] .gb{min-height:68px;font-size:26px}.gm[data-game="adjust"].playing .ghow{display:none}' +
    '#sc-game[data-game="adjust"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="adjust"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const ADJUST = { gate: true, id: 'adjust', title: '눈 조절 확신 걸기', link: '2차시 밝기·거리에 따른 눈의 변화',
  how: '상황이나 눈 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 동공이 커지면 홍채도 커진다고 생각해 틀렸어요. 동공은 홍채 가운데 구멍이라 반대로 생각할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { return this.q ? this.q.o.map((t, i) => ({ x: 650, y: 262 + i * 98, w: 426, h: 86, v: i, t })) : []; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('눈 조절 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !ADJUST._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(AJ_STAT).forEach((k) => { AJ_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '밝기와 거리를 살펴요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (ADJUST._pracDone) return; ADJUST._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(k) {
    const LIGHT = [['dark', 'sun', '어두운 극장 안', '햇빛이 비치는 밖'], ['sun', 'dark', '햇빛이 비치는 밖', '어두운 극장 안'], ['room', 'torch', '불 켠 방', '손전등을 눈 옆에 가까이'], ['torch', 'room', '손전등을 눈 옆에 가까이', '손전등을 끔'], ['room', 'dark', '불 켠 방', '불을 끈 방']];
    const br = (s) => ({ dark: 0, room: 1, sun: 2, torch: 2 }[s]);
    let q;
    if (k === 'p' || k === 'i') {
      const c = this.rnd(LIGHT), up = br(c[1]) > br(c[0]);
      q = k === 'p' ? { k, c, up, o: ['커져요', '작아져요', '그대로예요'], a: up ? 1 : 0, ask: '눈의 동공은 어떻게 될까요?', why: up ? '밝아지면 홍채가 확장되면서 동공이 작아져요.' : '어두워지면 홍채가 축소되면서 동공이 커져요.' }
        : { k, c, up, o: ['확장돼요', '축소돼요', '그대로예요'], a: up ? 0 : 1, ask: '눈의 홍채는 어떻게 될까요?', why: up ? '밝아지면 홍채가 확장돼서 가운데 동공이 작아져요.' : '어두워지면 홍채가 축소돼서 가운데 동공이 커져요.' };
    } else if (k === 'e') {
      const c = this.rnd([[40, 100, 1], [100, 40, 0], [46, 90, 1], [96, 52, 0], [68, 68, 2]]);
      q = { k, A: c[0], B: c[1], o: ['(가)', '(나)', '두 곳의 밝기가 같아요'], a: c[2], ask: '더 어두운 곳에 있는 눈은?', why: c[2] === 2 ? '동공의 크기가 같아요.' : '어두운 곳의 눈은 동공이 더 커요.' };
    } else if (k === 'l') {
      const c = this.rnd([[1, 0], [0, 1]]), far = Math.random() < .5, a = (far ? c.indexOf(0) : c.indexOf(1));
      q = { k, A: c[0], B: c[1], o: ['(가)', '(나)', '두 눈 모두'], a, ask: (far ? '멀리 있는 산' : '가까이 있는 책') + '을 보고 있는 눈은?', why: far ? '멀리 볼 때는 수정체가 얇아요.' : '가까이 볼 때는 수정체가 두꺼워요.' };
    } else if (k === 'd') {
      const near = Math.random() < .5, c = this.rnd([[['창밖의 산', '을'], ['손에 든 책', '을']], [['운동장 끝의 깃발', '을'], ['손바닥의 글씨', '를']], [['하늘의 먼 새', '를'], ['책상 위의 지우개', '를']]]);
      q = { k, near, c: near ? [c[0], c[1]] : [c[1], c[0]], o: ['두꺼워져요', '얇아져요', '그대로예요'], a: near ? 0 : 1, ask: '수정체는 어떻게 될까요?', why: near ? '가까이 있는 물체를 보면 수정체가 두꺼워져요.' : '멀리 있는 물체를 보면 수정체가 얇아져요.' };
    } else {
      const up = Math.random() < .5, near = Math.random() < .5;
      const all = [[0, 0, '동공 작아짐 · 수정체 얇아짐'], [0, 1, '동공 작아짐 · 수정체 두꺼워짐'], [1, 1, '동공 커짐 · 수정체 두꺼워짐'], [1, 0, '동공 커짐 · 수정체 얇아짐']];
      const me = all.filter((x) => x[0] === (up ? 0 : 1) && x[1] === (near ? 1 : 0))[0];
      const opts = all.filter((x) => x !== me).sort(() => Math.random() - .5).slice(0, 2).concat([me]).sort(() => Math.random() - .5);
      q = { k: 'c', up, near, o: opts.map((x) => x[2]), a: opts.indexOf(me), ask: '눈은 어떻게 달라질까요?', why: (up ? '밝아지면 동공이 작아지고, ' : '어두워지면 동공이 커지고, ') + (near ? '가까이 보면 수정체가 두꺼워져요.' : '멀리 보면 수정체가 얇아져요.') };
    }
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['p', 'd'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['p', 'i', 'e', 'l', 'd', 'c'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = JSON.stringify([q.k, q.c, q.A, q.B, q.up, q.near, q.ask]); } while (this.used.indexOf(q.sig) >= 0 && ++n < 12);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    const sk = { p: 'p', i: 'i', e: 'p', l: 'l', d: 'l', c: 'c' }[q.k];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; AJ_STAT[sk]++; if (!good) AJ_STAT[sk + 'x']++; if (c === 3) { AJ_STAT.b3++; if (!good) AJ_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  eyeFront(x, y, k, p, light) { cx.save(); cx.beginPath(); cx.roundRect(x - 140, y - 100, 280, 190, 12); cx.clip(); window.SE2.skin(cx, x - 140, y - 100, 280, 190, light); window.SE2.front(cx, x, y + 12, k, { p }); cx.restore(); },
  place(kind, x, y, w, h) {
    const bg = { dark: ['#05070d', '#0d1220'], room: ['#6b5a62', '#4a3c40'], sun: ['#63b4f0', '#d9f0ff'], torch: ['#3a3540', '#242028'] }[kind];
    const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); this.rbox(x, y, w, h, g);
    const mx = x + w / 2, my = y + h / 2;
    cx.save(); cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.clip();
    if (kind === 'sun') { window.SE1.dot(cx, x + w * .72, y + h * .3, 30, '#fff3a0'); cx.fillStyle = '#5c9a5a'; cx.beginPath(); cx.ellipse(mx, y + h + 20, w * .7, h * .35, 0, 0, 7); cx.fill(); }
    if (kind === 'dark') { cx.fillStyle = '#1b2233'; cx.fillRect(x + 24, y + 20, w - 48, h * .42); for (let i = 0; i < 6; i++) { cx.beginPath(); cx.roundRect(x + 10 + i * (w - 20) / 6, y + h - 42, (w - 20) / 6 - 8, 60, 14); cx.fillStyle = '#111624'; cx.fill(); } }
    if (kind === 'room') { window.SE1.dot(cx, mx, y + 34, 18, '#fff2b8'); cx.fillStyle = '#8a5a30'; cx.fillRect(x + 30, y + h - 52, w - 60, 14); }
    if (kind === 'torch') { cx.fillStyle = 'rgba(255,240,180,.55)'; cx.beginPath(); cx.moveTo(x + w - 80, my); cx.lineTo(x + 10, my - 66); cx.lineTo(x + 10, my + 66); cx.fill(); cx.fillStyle = '#c3ccd8'; cx.beginPath(); cx.roundRect(x + w - 82, my - 26, 26, 52, 6); cx.fill(); cx.beginPath(); cx.roundRect(x + w - 60, my - 15, 52, 30, 8); cx.fill(); }
    cx.restore();
  },
  picture(q) {
    const R = this.res, E = window.SE1, V = window.SE2;
    const tagAt = (s, x, y, mw) => { this.fit(s, x, y, mw, 26, '#fff'); };
    if (q.k === 'p' || q.k === 'i' || q.k === 'c') {
      const L = q.k === 'c' ? (q.up ? ['dark', 'sun', '어두운 곳 · ' + (q.near ? '먼 곳' : '가까운 곳'), '밝은 곳 · ' + (q.near ? '가까운 곳' : '먼 곳')] : ['sun', 'dark', '밝은 곳 · ' + (q.near ? '먼 곳' : '가까운 곳'), '어두운 곳 · ' + (q.near ? '가까운 곳' : '먼 곳')]) : q.c;
      this.place(L[0], 30, 74, 276, 140); this.place(L[1], 334, 74, 276, 140); this.fit('▶', 320, 154, 30, 28, '#ffd60a');
      tagAt(L[2], 168, 248, 280); tagAt(L[3], 472, 248, 280);
      if (R) { const pv = { dark: V.PMAX, room: 70, sun: 40, torch: 40 }, lv = { dark: .15, room: .7, sun: 1, torch: .9 };
        this.eyeFront(168, 362, .3, pv[L[0]], lv[L[0]]); this.eyeFront(472, 362, .3, pv[L[1]], lv[L[1]]); }
      else this.fit('눈은 답한 뒤에 보여요', 320, 368, 560, 28, '#8e9bb0');
    } else if (q.k === 'e') {
      this.eyeFront(168, 250, .34, q.A, .7); this.eyeFront(472, 250, .34, q.B, .7); this.fit('(가)', 168, 132, 100, 34, '#64d2ff'); this.fit('(나)', 472, 132, 100, 34, '#ff9ac2');
      if (R) this.fit(q.A === q.B ? '동공의 크기가 같아요' : '동공이 큰 쪽이 더 어두운 곳', 320, 420, 560, 30, '#ffd60a');
    } else if (q.k === 'l') {
      [[175, q.A, '(가)', '#64d2ff'], [465, q.B, '(나)', '#ff9ac2']].forEach((v) => { E.eyeSide(cx, v[0], 270, 108, { nerve: .2, lz: v[1], hi: { lens: !!R } }); this.fit(v[2], v[0], 126, 100, 34, v[3]); if (R) this.fit(v[1] ? '가까이 볼 때' : '멀리 볼 때', v[0], 428, 270, 30, '#ffd60a'); });
    } else {
      this.fit(q.c[0][0] + q.c[0][1] + ' 보다가', 320, 120, 580, 34, '#cfe0ff'); this.fit('▼', 320, 162, 40, 30, '#ffd60a'); this.fit(q.c[1][0] + q.c[1][1] + ' 본다', 320, 204, 580, 34, '#fff');
      if (R) { E.eyeSide(cx, 320, 326, 92, { nerve: .2, lz: q.near ? 1 : 0, hi: { lens: true } }); this.fit(q.near ? '두꺼워진 수정체' : '얇아진 수정체', 320, 444, 400, 28, '#ffd60a'); }
      else this.fit('눈은 답한 뒤에 보여요', 320, 340, 560, 28, '#8e9bb0');
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.SE2) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    this.picture(q);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.wrap(q.ask, 36, 548, 570, 34, '#fff', 42);
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 508, 570, 28, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 548, 572, 26, '#e5e5ea', 36); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 56, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.adjust = function () {
  const S = AJ_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.px && !S.ix && !S.lx && !S.cx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('p'), r('i'), r('l'), r('c'));
  if (mx === r('i')) return { weak: '홍채의 확장과 축소', hint: '동공은 홍채 가운데 구멍이에요. 홍채가 확장되면 동공이 작아져요.' };
  if (mx === r('l')) return { weak: '거리와 수정체의 두께', hint: '가까이 볼 때 수정체가 두꺼워지고, 멀리 볼 때 얇아져요.' };
  if (mx === r('p')) return { weak: '밝기와 동공의 크기', hint: '밝으면 빛을 덜 들이려고 동공이 작아져요.' };
  return { weak: '밝기와 거리를 함께 보기', hint: '밝기는 동공, 거리는 수정체로 나누어 생각해요.' };
};

/* ---------- 자극과 반응 3차시 · 로봇 귀 수리 센터 (사건 추리: 검사를 적게 하고 고장 난 곳을 찾을수록 높은 점수) ----------
   핵심 관계: 진동과 자극은 바깥귀길 → 고막 → 귓속뼈 → 달팽이관의 청각세포 → 청각신경 → 뇌 순서로 전달된다.
   회전은 반고리관, 기울어짐은 안뜰, 둘의 자극은 평형감각 신경을 통해 뇌로 간다.
   고장은 한 곳. 검사 1번에 4점, 2번 3점, 3번 2점, 4번 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2건.
   검사 결과는 누른 뒤에만 보인다. 귀 그림은 se3-core.js(SE3.ear) */
const EF_STAT = { path: 0, bal: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="earfix"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="earfix"] .ghud,.gm[data-game="earfix"] .ghud *{font-size:30px!important}.gm[data-game="earfix"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="earfix"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="earfix"] .gnote{font-size:24px}.gm[data-game="earfix"] .gside .small{font-size:23px}' +
    '.gm[data-game="earfix"] .gb{min-height:68px;font-size:26px}.gm[data-game="earfix"].playing .ghow{display:none}' +
    '#sc-game[data-game="earfix"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="earfix"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const EARFIX = { gate: true, id: 'earfix', title: '로봇 귀 수리 센터', link: '3차시 귀가 하는 일',
  how: '① 소리나 자극이 어디까지 전달되는지 필요한 검사만 해요. ② 고장 난 곳 하나를 골라요. 적게 검사할수록 높은 점수, 틀리면 −1점.',
  note: '게임용으로 만든 로봇의 귀 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 길의 가운데인 귓속뼈부터 검사할래요.',
  /* 검사(어디서 무엇을 보나)와 후보. res(고장 번호) = 검사 결과 true/false */
  PATH: { title: '소리를 들려줘도 로봇이 못 들어요', tests: [['고막 앞', '진동이 왔나?', '왔어요', '안 왔어요'], ['고막', '떨리나?', '떨려요', '안 떨려요'], ['귓속뼈', '떨리나?', '떨려요', '안 떨려요'], ['청각세포', '자극을 만드나?', '만들어요', '안 만들어요']],
    cands: ['바깥귀길', '고막', '귓속뼈', '청각세포', '청각신경'], res: (x, k) => x > k },
  BT: [['의자 돌리기', '뇌가 아나?', '알아요', '몰라요'], ['몸 기울이기', '뇌가 아나?', '알아요', '몰라요'], ['종 울리기', '뇌가 듣나?', '들어요', '못 들어요']],
  BC: ['반고리관', '안뜰', '평형감각 신경', '청각신경'],
  /* 평형감각 사건의 검사 결과: 후보 x, 검사 k */
  bres(x, k) { return k === 0 ? (x === 1 || x === 3) : k === 1 ? (x === 0 || x === 3) : x !== 3; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  n() { return this.bal ? 3 : 4; },
  nc() { return this.bal ? 4 : 5; },
  test(i) { const n = this.n(), w = (600 - (n - 1) * 10) / n; return n === 3 ? { x: 470 + i * (w + 10), y: 148, w: w, h: 118 } : { x: 470 + (i % 2) * 305, y: 142 + Math.floor(i / 2) * 134, w: 295, h: 124 }; },
  cand(i) { const n = this.nc(), w = (1040 - (n - 1) * 12) / n; return { x: 30 + i * (w + 12), y: 486, w: w, h: 112 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.SE3) window.SE3.ear(cx, 30, 90, .72, {});
    this.box({ x: 430, y: 180, w: 630, h: 250 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('로봇 귀 수리 센터', 745, 292, 590, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 745, 374, 590, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !EARFIX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; EF_STAT.path = 0; EF_STAT.bal = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 검사 단추를 눌러요.' : '검사하고 고장 난 곳을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '고친 귀 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (EARFIX._pracDone) return; EARFIX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    this.bal = this.round % 3 === 2;
    let x; do { x = Math.floor(Math.random() * this.nc()); } while (x === this.lastX && !this.bal);
    this.X = x; this.lastX = x;
  },
  result(c, k) { return this.bal ? this.bres(c, k) : this.PATH.res(c, k); },
  /* 지금까지의 검사 결과와 맞는 후보 */
  fits() { const a = []; for (let c = 0; c < this.nc(); c++) if (this.open.every((k) => this.result(c, k) === this.result(this.X, k))) a.push(c); return a; },
  answer(i) {
    const n = this.open.length;
    if (!n) { msg('먼저 검사를 하나 이상 해요.', 'no'); return; }
    const ok = i === this.X, f = this.fits(), sure = f.length === 1;
    const add = ok ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else EF_STAT[this.bal ? 'bal' : 'path']++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const name = (this.bal ? this.BC : this.PATH.cands)[this.X];
    msg(ok ? (sure ? '수리 성공! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : '고장 난 곳은 ' + name + '이었어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < this.n(); i++) if (hit(this.test(i))) { if (this.open.indexOf(i) < 0) this.open.push(i); msg(this.prac ? '연습 · 결과를 읽고 고장 난 곳을 골라요.' : '', ''); return; }
    for (let i = 0; i < this.nc(); i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '수리 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.SE3; if (this.X == null || !S) { cx.restore(); return; }
    const title = this.bal ? '로봇의 귀 어딘가가 고장 났어요. 어디일까요?' : this.PATH.title;
    this.box({ x: 30, y: 62, w: 1040, h: 66 }, '#22344c', '#ffd60a'); this.fit(title, 550, 108, 1010, 36, '#ffd60a', 900);
    /* 귀 모형: 답한 뒤에 고장 난 곳을 밝게 */
    const hi = {};
    if (this.res) { const key = (this.bal ? ['semi', 'vest', 'bnerve', 'anerve'] : ['canal', 'drum', 'bones', 'cochlea', 'anerve'])[this.X]; hi[key] = 1; }
    S.ear(cx, 34, 148, .44, { hi: hi });
    if (this.res) this.fit('✗ 여기가 고장', 250, 466, 420, 30, '#ffd60a', 900);
    else this.fit(this.bal ? '평형감각 검사' : '소리 → 바깥귀길부터 차례로 전달', 250, 466, 430, 26, '#cfe0ff', 700);
    for (let i = 0; i < this.n(); i++) {
      const t = (this.bal ? this.BT : this.PATH.tests)[i], b = this.test(i), on = this.open.indexOf(i) >= 0, r = on && this.result(this.X, i);
      this.box(b, on ? (r ? '#174a2c' : '#5a2320') : '#0a66c2', on ? (r ? '#7cf29a' : '#ff9d8f') : '#fff');
      this.fit(t[0], b.x + b.w / 2, b.y + 40, b.w - 16, 30, '#fff', 900);
      this.fit(t[1], b.x + b.w / 2, b.y + 74, b.w - 16, 24, 'rgba(255,255,255,.8)', 700);
      this.fit(on ? (r ? '○ ' + t[2] : '✗ ' + t[3]) : '눌러 검사', b.x + b.w / 2, b.y + 108, b.w - 16, on ? 28 : 22, on ? '#fff' : '#cfe0ff', 900);
    }
    if (!this.bal) this.fit('뇌: 아무 자극도 안 왔어요', 770, 442, 590, 28, '#ff9d8f', 800);
    else this.fit('고장 난 곳은 한 곳이에요', 770, 330, 590, 28, '#cfe0ff', 800);
    for (let i = 0; i < this.nc(); i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok, name = (this.bal ? this.BC : this.PATH.cands)[i];
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + name, b.x + b.w / 2, b.y + 68, b.w - 14, 32, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.earfix = function () {
  const S = EF_STAT;
  if (!S.path && !S.bal) return { hint: '검사 결과를 순서대로 잘 읽었어요.' };
  return S.path >= S.bal ? { weak: '소리가 전달되는 순서', hint: '바깥귀길 → 고막 → 귓속뼈 → 청각세포 → 청각신경 순서를 떠올려요.' } : { weak: '평형감각', hint: '회전은 반고리관, 기울어짐은 안뜰이에요.' };
};

/* ---------- 자극과 반응 4차시 · 코막힘 대마왕 물리치기 (반 협동 보스전) ----------
   ▲ 혀와 코의 구조 · ● 전달 과정 · ■ 어느 감각, 마지막 한 방 ★ 그림의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 se4-core.js(SE4). */
const BK4_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK4_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK4_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK4_BANK = {
  organ: [
    ['맛세포가 모여 있는 곳은?', '맛봉오리', '후각상피', '미각신경', '혀의 돌기에 있는 맛봉오리예요.'],
    ['후각세포가 있는 곳은?', '후각상피', '맛봉오리', '입천장', '콧속 윗부분의 후각상피예요.'],
    ['후각상피가 있는 곳은?', '콧속 윗부분', '콧구멍 바로 앞', '혀의 옆면', '기체가 지나는 콧속 위쪽에 있어요.'],
    ['후각상피를 덮고 있는 것은?', '점액', '침', '혈액', '기체 물질이 점액에 녹아요.'],
    ['혀의 맛봉오리가 있는 곳은?', '혀의 돌기', '콧속 윗부분', '후각신경', '돌기에 맛봉오리가 있어요.'],
    ['맛세포의 자극을 뇌로 전달하는 것은?', '미각신경', '후각신경', '점액', '미각신경을 거쳐 뇌로 가요.']],
  step: [
    ['혀에서 자극이 되는 것은?', '침에 녹은 물질', '빛', '소리의 진동', '녹은 물질이 맛세포를 자극해요.'],
    ['코에서 자극이 되는 것은?', '기체 물질', '고체 물질 덩어리', '빛', '기체 물질이 점액에 녹아요.'],
    ['각설탕의 단맛을 느끼려면 먼저?', '침에 녹아야 한다', '기체가 되어야 한다', '뇌에 닿아야 한다', '녹아야 맛세포에 닿아요.'],
    ['후각세포 다음에 자극이 가는 곳은?', '후각신경', '미각신경', '맛봉오리', '후각세포 → 후각신경 → 뇌예요.'],
    ['맛과 냄새를 마지막에 알아차리는 곳은?', '뇌', '혀', '코', '감각기관의 자극이 뇌로 가요.'],
    ['음식 맛을 느낄 때 함께 작용하는 것은?', '미각과 후각', '시각과 청각', '후각과 청각', '뇌가 두 자극을 종합해요.']],
  stuff: [
    ['다음 중 미각인 것은?', '감칠맛', '매운맛', '떫은맛', '미각은 단맛·신맛·짠맛·쓴맛·감칠맛이에요.'],
    ['다음 중 피부감각인 것은?', '매운맛', '쓴맛', '신맛', '매운맛은 통점이 자극을 받아요.'],
    ['귤 냄새를 알아차리는 감각은?', '후각', '미각', '청각', '기체 물질을 코에서 받아들여요.'],
    ['코를 막고도 느낄 수 있는 것은?', '짠맛', '빵 굽는 냄새', '꽃향기', '맛은 혀에서 받아들여요.'],
    ['코감기 때 잘 안 되는 감각은?', '후각', '시각', '평형감각', '기체가 후각세포에 잘 닿지 못해요.'],
    ['같은 냄새를 오래 맡으면?', '잘 못 느끼게 된다', '점점 진해진다', '맛으로 바뀐다', '후각세포가 쉽게 피로해져요.']],
  fin: [
    ['A~D 중 맛봉오리가 있는 곳은?', 'C', '', '', '혀예요.'],
    ['A~D 중 후각상피가 있는 곳은?', 'B', '', '', '콧속 윗부분이에요.'],
    ['A~D 중 자극을 종합해 알아차리는 곳은?', 'A', '', '', '뇌예요.'],
    ['A~D 중 미각 자극이 지나가는 신경은?', 'D', '', '', '혀에서 뇌로 가는 미각신경이에요.'],
    ['A~D 중 점액에 기체가 녹는 곳은?', 'B', '', '', '후각상피를 덮은 점액이에요.']]
};
const BK4_AT = { A: [548, 150], B: [405, 282], C: [390, 530], D: [668, 440] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="stuffy"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="stuffy"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const STUFFY = { gate: true, id: 'stuffy', n: 4, title: '코막힘 대마왕 물리치기', link: '4차시 미각과 후각',
  how: '반 전체가 냄새 길을 막으려는 대마왕과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 매운맛을 미각이라고 골랐어요. 통점이 받아들이는 피부감각이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !STUFFY._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !STUFFY._hooked) { STUFFY._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== STUFFY._lastHp) { STUFFY._lastHp = h; STUFFY._fresh = true; } }); }
    STUFFY._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (STUFFY._fresh) { STUFFY._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 코막힘 대마왕을 물리쳤어요!' : '코막힘 대마왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (STUFFY._pracDone) return; STUFFY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK4_KIND[(this.team + this.qn) % 3], bank = BK4_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 520 + (i % 2) * 280, y: 300 + Math.floor(i / 2) * 140, w: 260, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK4_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('코막힘 대마왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 58); g.addColorStop(0, '#ffb3c0'); g.addColorStop(1, '#8f2f55'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-48, -8); cx.bezierCurveTo(-52, -52, 52, -54, 50, -6); cx.bezierCurveTo(52, 32, 24, 46, 4, 42); cx.quadraticCurveTo(-18, 58, -38, 58); cx.quadraticCurveTo(-24, 46, -28, 36); cx.quadraticCurveTo(-50, 24, -48, -8); cx.fill();
    cx.fillStyle = '#fff'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -12, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 16, 18, 9 + Math.abs(Math.sin(t * 5)) * 6, 0, 0, 6.2832); cx.fill(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK4_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '코막힘 대마왕을 물리쳤어요!' : '코막힘 대마왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK4_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK4_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      cx.save(); cx.translate(70, 252); cx.scale(.46, .46); cx.translate(-100, 0); window.SE4.head(cx, 0, 0, 1, {}); cx.restore();
      Object.keys(BK4_AT).forEach((k) => { const x = 24 + BK4_AT[k][0] * .46, y = 252 + BK4_AT[k][1] * .46; cx.fillStyle = 'rgba(8,12,20,.95)'; cx.beginPath(); cx.arc(x, y, 22, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(k, x, y + 11, '#fff', 30, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK4_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.stuffy = function () {
  const nm = { organ: '혀와 코의 구조', step: '전달 과정', stuff: '어떤 감각인지 가리기', fin: '그림 읽기' },
    tip = { organ: '혀는 맛봉오리의 맛세포, 코는 후각상피의 후각세포예요.', step: '녹은 물질 → 감각세포 → 신경 → 뇌의 차례를 떠올려요.', stuff: '미각은 다섯 가지, 매운맛·떫은맛은 피부감각이에요.', fin: '콧속 윗부분이 후각상피, 혀에서 뇌로 가는 것이 미각신경이에요.' };
  let worst = null, wr = 0; Object.keys(BK4_STAT).forEach((k) => { const s = BK4_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '맛과 냄새의 길을 잘 지켰어요.' };
};

/* ---------- 자극과 반응 5차시 · 피부감각 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 4차시 보스전, 3차시 사건 추리와 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 자극의 종류 → 감각점, 온도의 변화 → 온점·냉점, 감각점의 분포 → 민감한 정도, 감각점 → 피부감각 신경 → 뇌.
   결과 그림(피부 모형)은 답한 뒤에만. 그림은 se1·se5-core.js */
const TC_STAT = { r: 0, rx: 0, t: 0, tx: 0, d: 0, dx: 0, w: 0, wx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="touch"] .ghud,.gm[data-game="touch"] .ghud *{font-size:28px!important}.gm[data-game="touch"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="touch"] .gside{font-size:28px;gap:16px}.gm[data-game="touch"] .gnote{font-size:24px}.gm[data-game="touch"] .gb{min-height:68px;font-size:26px}.gm[data-game="touch"].playing .ghow{display:none}' +
    '#sc-game[data-game="touch"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="touch"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const TOUCH = { gate: true, id: 'touch', title: '피부감각 확신 걸기', link: '5차시 피부감각',
  how: '상황이나 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 40 ℃ 물에 있던 손은 30 ℃ 물이 따뜻할 줄 알았어요. 온도가 낮아졌는지 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { return this.q ? this.q.o.map((t, i) => ({ x: 650, y: 262 + i * 98, w: 426, h: 86, v: i, t })) : []; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('피부감각 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !TOUCH._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(TC_STAT).forEach((k) => { TC_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '상황을 잘 읽어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (TOUCH._pracDone) return; TOUCH._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(k) {
    const NM = { pain: '통점', press: '압점', touch: '촉점', warm: '온점', cold: '냉점' };
    const mix = (a) => a.slice().sort(() => Math.random() - .5);
    let q;
    if (k === 'r' || k === 'r2') {
      const c = this.rnd([['touch', '깃털이 손바닥을 살짝 스친다', 'feather'], ['touch', '머리카락이 볼에 살짝 닿는다', 'feather'], ['press', '무거운 추가 손바닥을 누른다', 'weight'], ['press', '가방끈이 어깨를 꾹 누른다', 'weight'],
        ['pain', '선인장 가시에 손끝이 찔린다', 'thorn'], ['pain', '매운 양념이 입술 둘레에 묻는다', 'thorn'], ['cold', '얼음을 손에 올려놓는다', 'ice'], ['warm', '따뜻한 손난로를 손에 쥔다', 'warm']]);
      const opts = mix(mix(Object.keys(NM).filter((t) => t !== c[0])).slice(0, 2).concat([c[0]]));
      q = { k: 'r', type: c[0], sit: c[1], img: c[2], o: opts.map((t) => NM[t]), a: opts.indexOf(c[0]), ask: '주로 자극을 받는 감각점은?',
        why: { touch: '접촉은 촉점에서 받아들여요.', press: '누르는 자극은 압점에서 받아들여요.', pain: '아픔(통증)은 통점에서 받아들여요.', cold: '온도가 낮아지면 냉점에서 받아들여요.', warm: '온도가 높아지면 온점에서 받아들여요.' }[c[0]] };
    } else if (k === 't') {
      const c = this.rnd([[20, 30], [40, 30], [15, 25], [35, 25], [30, 20], [30, 40], [25, 15], [25, 35]]);
      const up = c[1] > c[0];
      q = { k, from: c[0], to: c[1], up, o: ['따뜻하게 느껴요', '차갑게 느껴요'], a: up ? 0 : 1, ask: c[0] + ' ℃ 물에 있던 손을 ' + c[1] + ' ℃ 물에 넣으면?', why: up ? '온도가 높아져서 온점이 자극을 받아들여요.' : '온도가 낮아져서 냉점이 자극을 받아들여요.' };
    } else if (k === 'd') {
      const left = Math.random() < .5, data = Math.random() < .5, same = !data && Math.random() < .3;
      q = { k, left, data, same, o: ['(가)', '(나)', '두 곳이 같아요'], a: same ? 2 : left ? 0 : 1, ask: data ? '감각점이 더 많이 분포하는 곳은?' : '자극에 더 민감한 곳은?', why: data ? '가까운 두 곳을 2개로 느끼는 곳에 감각점이 더 많이 분포해요.' : same ? '감각점의 분포가 같은 모형이에요.' : '감각점이 많이 분포하는 곳이 더 민감해요.' };
    } else {
      const c = this.rnd([
        ['감각점 → ( ? ) → 뇌', '( ? )에 알맞은 것은?', ['피부감각 신경', '시각신경', '후각신경'], '감각점의 자극은 피부감각 신경을 통해 뇌로 전달돼요.'],
        ['가시에 찔려 아픔을 느낀다', '아픔을 느끼는 곳은?', ['뇌', '통점', '피부감각 신경'], '통점은 자극을 받아들이고, 느끼는 곳은 뇌예요.'],
        ['피부 → 뇌', '피부에서 자극을 받아들이는 것은?', ['감각점', '맛봉오리', '시각세포'], '피부에서는 감각점이 자극을 받아들여요.'],
        ['피부의 감각점', '일반적으로 가장 많이 분포하는 것은?', ['통점', '온점', '냉점'], '일반적으로 통점이 가장 많아 위험을 잘 알아차려요.'],
        ['매운 음식을 먹었다', '입술 둘레가 얼얼한 것은?', ['피부감각', '미각', '후각'], '매운 성분이 통점을 자극해요. 매운맛은 피부감각이에요.']]);
      const opts = mix(c[2]);
      q = { k: 'w', top: c[0], ask: c[1], o: opts, a: opts.indexOf(c[2][0]), why: c[3] };
    }
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['r', 't'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['r', 'r2', 't', 't', 'd', 'w'].sort(() => Math.random() - .5); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = JSON.stringify([q.k, q.sit, q.from, q.to, q.left, q.data, q.same, q.top]); } while (this.used.indexOf(q.sig) >= 0 && ++n < 16);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; TC_STAT[q.k]++; if (!good) TC_STAT[q.k + 'x']++; if (c === 3) { TC_STAT.b3++; if (!good) TC_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  patch(x, y, r, gap) {
    cx.save(); cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = '#e9b896'; cx.fill(); cx.clip();
    for (let j = -8; j <= 8; j++) for (let i = -9; i <= 9; i++) window.SE1.dot(cx, x + (i + (Math.abs(j) % 2) * .5) * gap, y + j * gap * .866, 6, '#9a4a3a');
    cx.restore(); cx.strokeStyle = '#dfe6f0'; cx.lineWidth = 5; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.stroke();
  },
  picture(q) {
    const R = this.res, V = window.SE5;
    if (q.k === 'r') {
      this.fit(q.sit, 320, 108, 580, 36, '#fff');
      if (!R) V.ITEMS.filter((it) => it.id === q.img)[0].draw(cx, 320, 290, 2, 0);
      else { const lit = {}; lit[q.type] = true; V.skin(cx, 86, 124, .64, { lit: lit, t: performance.now() / 1000 }); this.fit(q.o[q.a] + '에서 받아들여요', 320, 446, 580, 28, '#ffd60a'); }
    } else if (q.k === 't') {
      [[175, q.from, '처음'], [465, q.to, '옮긴 곳']].forEach((v) => {
        const col = v[1] >= 35 ? '#c96a3a' : v[1] >= 30 ? '#7a8a96' : v[1] >= 25 ? '#5a8a9a' : '#3f7ab8';
        this.fit(v[2], v[0], 110, 250, 30, '#cfe0ff');
        cx.fillStyle = col; cx.beginPath(); cx.moveTo(v[0] - 110, 240); cx.bezierCurveTo(v[0] - 100, 370, v[0] + 100, 370, v[0] + 110, 240); cx.closePath(); cx.fill();
        cx.strokeStyle = '#dcecff'; cx.lineWidth = 5; cx.beginPath(); cx.ellipse(v[0], 240, 110, 18, 0, 0, 7); cx.stroke(); cx.beginPath(); cx.moveTo(v[0] - 110, 240); cx.bezierCurveTo(v[0] - 100, 370, v[0] + 100, 370, v[0] + 110, 240); cx.stroke();
        this.fit(v[1] + ' ℃', v[0], 390, 250, 40, '#fff');
      });
      this.fit('▶', 320, 290, 40, 34, '#ffd60a'); V.hand(cx, 175, 186, .33, Math.PI, { arm: 180 });
      if (R) this.fit(q.up ? '온도가 높아졌어요 → 온점' : '온도가 낮아졌어요 → 냉점', 320, 440, 580, 30, '#ffd60a');
    } else if (q.k === 'd') {
      this.fit('(가)', 175, 110, 100, 34, '#64d2ff'); this.fit('(나)', 465, 110, 100, 34, '#ff9ac2');
      if (q.data) {
        this.fit('같은 간격의 두 면봉을 댔더니', 320, 150, 580, 28, '#cfe0ff');
        [[175, q.left], [465, !q.left]].forEach((v) => { this.rbox(v[0] - 120, 190, 240, 150, 'rgba(255,255,255,.08)', 'rgba(255,255,255,.35)'); this.fit('「' + (v[1] ? 2 : 1) + '개로 느껴!」', v[0], 278, 220, 36, '#fff'); });
        if (R) { this.patch(175, 394, 52, q.left ? 15 : 34); this.patch(465, 394, 52, q.left ? 34 : 15); }
      } else {
        this.patch(175, 264, 126, q.same ? 40 : q.left ? 26 : 62); this.patch(465, 264, 126, q.same ? 40 : q.left ? 62 : 26);
        this.fit('점 = 감각점 (모형)', 320, 432, 580, 28, '#ffd2d6');
      }
    } else {
      this.fit(q.top, 320, 150, 580, 40, '#fff');
      V.hand(cx, 190, 300, .55, 0, { arm: 290 }); window.SE1.brain(cx, 450, 290, 1, !!R);
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.SE5) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    this.picture(q);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.wrap(q.ask, 36, 548, 570, 34, '#fff', 42);
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 508, 570, 28, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 548, 572, 26, '#e5e5ea', 36); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 56, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.touch = function () {
  const S = TC_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.rx && !S.tx && !S.dx && !S.wx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('r'), r('t'), r('d'), r('w'));
  if (mx === r('t')) return { weak: '온점과 냉점', hint: '물의 온도만 보지 말고, 바로 전보다 높아졌는지 낮아졌는지 봐요.' };
  if (mx === r('r')) return { weak: '자극과 감각점', hint: '통증은 통점, 눌림은 압점, 접촉은 촉점에서 받아들여요.' };
  if (mx === r('d')) return { weak: '감각점의 분포', hint: '감각점이 많이 분포하는 곳이 더 민감해요.' };
  return { weak: '감각을 느끼는 과정', hint: '자극 → 감각점 → 피부감각 신경 → 뇌의 차례를 떠올려요.' };
};

/* ---------- 자극과 반응 6차시 · 끊긴 신호 탐정 (사건 추리: 검사를 적게 하고 끊긴 곳을 찾을수록 높은 점수) ----------
   5차시 확신 걸기, 4차시 보스전과 다른 방식.
   핵심 관계: 감각기관 → 감각뉴런 → 연합뉴런 → 운동뉴런 → 근육. 끊긴 곳의 앞뒤에 따라 「느낌」과 「움직임」이 다르게 나타난다.
   끊긴 곳은 한 곳. 검사 1번에 4점, 2번 3점, 3번 2점, 4번 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2건.
   검사 결과는 누른 뒤에만 보인다. 뉴런 그림은 se6-core.js */
const SG_STAT = { s: 0, i: 0, m: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="signal"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="signal"] .ghud,.gm[data-game="signal"] .ghud *{font-size:30px!important}.gm[data-game="signal"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="signal"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="signal"] .gnote{font-size:24px}.gm[data-game="signal"] .gside .small{font-size:23px}' +
    '.gm[data-game="signal"] .gb{min-height:68px;font-size:26px}.gm[data-game="signal"].playing .ghow{display:none}' +
    '#sc-game[data-game="signal"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="signal"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SIGNAL = { gate: true, id: 'signal', title: '끊긴 신호 탐정', link: '6차시 뉴런',
  how: '① 로봇의 신호가 어느 한 곳에서 끊겼어요. 필요한 검사만 해요. ② 끊긴 곳을 골라요. 적게 검사할수록 높은 점수, 틀리면 −1점.',
  note: '게임용으로 단순하게 만든 로봇의 신경 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 먼저 근육에 직접 자극을 줘서 근육이 괜찮은지 볼래요.',
  TESTS: [['손끝 건드리기', '뇌가 느끼나?', '느껴요', '못 느껴요'], ['종소리 듣고 손 쥐기', '손이 움직이나?', '움직여요', '안 움직여요'], ['근육에 직접 자극', '오므라드나?', '오므라들어요', '그대로예요'], ['감각뉴런에 직접 신호', '뇌가 느끼나?', '느껴요', '못 느껴요']],
  CANDS: ['피부', '감각뉴런', '연합뉴런', '운동뉴런', '근육'],
  /* 검사 결과: 끊긴 곳 x, 검사 k */
  result(x, k) { return [x > 2, x < 2, x !== 4, x !== 1 && x !== 2][k]; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  test(i) { return { x: 30 + i * 262, y: 330, w: 250, h: 132 }; },
  cand(i) { return { x: 30 + i * 210, y: 488, w: 198, h: 110 }; },
  /* 신호의 길 그림. bad = 끊긴 곳(답한 뒤) */
  map(bad) {
    const S = window.SE6, E = window.SE1; if (!S || !E) return;
    /* 손끝 */
    cx.save(); cx.lineCap = 'round'; cx.strokeStyle = '#8c5640'; cx.lineWidth = 58; cx.beginPath(); cx.moveTo(40, 232); cx.lineTo(92, 232); cx.stroke(); cx.strokeStyle = '#f0bd98'; cx.lineWidth = 50; cx.stroke();
    cx.fillStyle = '#f8d5c8'; cx.beginPath(); cx.ellipse(92, 221, 15, 9, 0, 0, 7); cx.fill(); cx.restore();
    S.neuron(cx, 's', 138, 232, 240, .72, {});
    S.neuron(cx, 'i', 396, 232, 240, .72, {});
    S.neuron(cx, 'm', 654, 232, 260, .72, {});
    S.muscle(cx, 992, 218, .6, 0);
    E.brain(cx, 516, 164, .34, false);
    this.fit('뇌', 580, 172, 60, 26, '#ffc9c0');
    this.fit('◀ 종소리(귀→청각신경)', 350, 143, 250, 24, '#cfe0ff');
    cx.strokeStyle = 'rgba(159,211,255,.8)'; cx.lineWidth = 4; cx.setLineDash([9, 7]); cx.beginPath(); cx.moveTo(408, 156); cx.lineTo(458, 220); cx.stroke(); cx.setLineDash([]);
    const X = [72, 258, 516, 784, 992];
    if (bad != null) { const x = X[bad]; cx.strokeStyle = '#ff5e52'; cx.lineWidth = 12; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x - 24, 208); cx.lineTo(x + 24, 256); cx.moveTo(x + 24, 208); cx.lineTo(x - 24, 256); cx.stroke(); }
    this.CANDS.forEach((n, i) => { this.box({ x: X[i] - 60, y: 290, w: 120, h: 34 }, '#0c1824', 0); this.fit(n, X[i], 316, 116, 25, i === bad ? '#ff9d8f' : '#fff'); });
  },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619); this.map(null);
    this.box({ x: 220, y: 370, w: 660, h: 200 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('끊긴 신호 탐정', 550, 460, 620, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 530, 620, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SIGNAL._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; SG_STAT.s = 0; SG_STAT.i = 0; SG_STAT.m = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 검사 단추를 눌러요.' : '검사하고 끊긴 곳을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '찾은 곳 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SIGNAL._pracDone) return; SIGNAL._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    if (!this.bag.length) this.bag = [0, 1, 2, 3, 4].sort(() => Math.random() - .5);
    this.X = this.bag.pop();
  },
  fits() { const a = []; for (let c = 0; c < 5; c++) if (this.open.every((k) => this.result(c, k) === this.result(this.X, k))) a.push(c); return a; },
  answer(i) {
    const n = this.open.length;
    if (!n) { msg('먼저 검사를 하나 이상 해요.', 'no'); return; }
    const ok = i === this.X, sure = this.fits().length === 1;
    const add = ok ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else SG_STAT[this.X < 2 ? 's' : this.X === 2 ? 'i' : 'm']++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    msg(ok ? (sure ? '찾았어요! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : '끊긴 곳은 「' + this.CANDS[this.X] + (this.X ? '」이었어요. −1점' : '」였어요. −1점'), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.test(i))) { if (this.open.indexOf(i) < 0) this.open.push(i); msg(this.prac ? '연습 · 결과를 읽고 끊긴 곳을 골라요.' : '', ''); return; }
    for (let i = 0; i < 5; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (this.X == null) { cx.restore(); return; }
    this.box({ x: 30, y: 58, w: 1040, h: 58 }, '#22344c', '#ffd60a'); this.fit('신호가 한 곳에서 끊겼어요. 어디일까요?', 550, 99, 1010, 34, '#ffd60a', 900);
    this.map(this.res ? this.X : null);
    for (let i = 0; i < 4; i++) {
      const t = this.TESTS[i], b = this.test(i), on = this.open.indexOf(i) >= 0, r = on && this.result(this.X, i);
      this.box(b, on ? (r ? '#174a2c' : '#5a2320') : '#0a66c2', on ? (r ? '#7cf29a' : '#ff9d8f') : '#fff');
      this.fit(t[0], b.x + b.w / 2, b.y + 40, b.w - 14, 27, '#fff', 900);
      this.fit(t[1], b.x + b.w / 2, b.y + 72, b.w - 14, 23, 'rgba(255,255,255,.8)', 700);
      this.fit(on ? (r ? '○ ' + t[2] : '✗ ' + t[3]) : '눌러 검사', b.x + b.w / 2, b.y + 114, b.w - 14, on ? 29 : 22, on ? '#fff' : '#cfe0ff', 900);
    }
    for (let i = 0; i < 5; i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.CANDS[i], b.x + b.w / 2, b.y + 66, b.w - 14, 32, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.signal = function () {
  const S = SG_STAT, m = Math.max(S.s, S.i, S.m);
  if (!m) return { hint: '검사 결과를 순서대로 잘 읽었어요.' };
  if (m === S.s) return { weak: '자극을 받아들여 전달하는 쪽', hint: '자극 → 감각뉴런 → 연합뉴런의 순서를 떠올려요.' };
  if (m === S.i) return { weak: '연합뉴런의 일', hint: '연합뉴런은 감각뉴런과 운동뉴런 사이에서 느끼고 판단해요.' };
  return { weak: '신호를 보내는 쪽', hint: '연합뉴런 → 운동뉴런 → 근육의 순서를 떠올려요.' };
};

/* ---------- 자극과 반응 7차시 · 신호 먹구름 몰아내기 (반 협동 보스전) ----------
   ▲ 신경계의 구성 · ● 뇌와 척수의 일 · ■ 신호의 길, 마지막 한 방 ★ 뇌 그림의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 se7-core.js(SE7). */
const BK7_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK7_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK7_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK7_BANK = {
  organ: [
    ['중추신경계를 이루는 것은?', '뇌와 척수', '감각신경과 운동신경', '뇌와 감각기관', '뇌와 척수가 중추신경계예요.'],
    ['말초신경계를 이루는 것은?', '감각신경과 운동신경', '뇌와 척수', '대뇌와 소뇌', '온몸에 퍼져 있는 신경이에요.'],
    ['척수를 감싸 보호하는 뼈는?', '척추', '머리뼈', '갈비뼈', '척수는 척추 속에 들어 있어요.'],
    ['뇌를 둘러싸 보호하는 것은?', '머리뼈', '척추', '갈비뼈', '뇌는 머리뼈 속에 있어요.'],
    ['뇌와 몸에 뻗은 신경 사이의 통로는?', '척수', '소뇌', '중간뇌', '척수는 신호가 전달되는 통로예요.'],
    ['자극을 느끼고 판단하는 신경계는?', '중추신경계', '말초신경계', '감각기관', '뇌와 척수가 맡아요.']],
  step: [
    ['몸의 자세와 균형을 유지하는 곳은?', '소뇌', '대뇌', '숨골', '소뇌는 근육 운동도 조절해요.'],
    ['기억·판단 같은 정신 활동을 하는 곳은?', '대뇌', '소뇌', '척수', '대뇌가 맡아요.'],
    ['체온을 일정하게 유지하게 하는 곳은?', '사이뇌', '중간뇌', '소뇌', '사이뇌(간뇌)예요.'],
    ['동공의 크기를 조절하는 곳은?', '중간뇌', '사이뇌', '숨골', '중간뇌(중뇌)예요.'],
    ['심장박동과 호흡운동을 조절하는 곳은?', '숨골', '대뇌', '소뇌', '숨골(연수)이에요.'],
    ['기침과 재채기를 조절하는 곳은?', '숨골', '중간뇌', '사이뇌', '숨골(연수)이에요.']],
  stuff: [
    ['감각기관의 자극을 중추로 전달하는 것은?', '감각신경', '운동신경', '척추', '감각신경이에요.'],
    ['중추의 신호를 근육으로 보내는 것은?', '운동신경', '감각신경', '감각기관', '운동신경이에요.'],
    ['손에 닿은 것을 알아차리는 곳은?', '뇌', '손의 피부', '팔의 근육', '피부의 자극이 뇌로 전달돼요.'],
    ['팔의 감각신경이 끊기면?', '닿아도 느끼지 못한다', '손만 움직이지 않는다', '눈이 안 보인다', '자극이 뇌로 가지 못해요.'],
    ['팔의 운동신경만 끊기면?', '느끼지만 손을 못 움직인다', '느끼지 못한다', '심장이 멈춘다', '명령이 근육으로 가지 못해요.'],
    ['눈의 자극이 뇌로 갈 때 척수를?', '지나지 않는다', '꼭 지나간다', '두 번 지난다', '눈의 신호는 바로 뇌로 가요.']],
  fin: [
    ['A~D 중 기억과 판단을 맡는 곳은?', 'A', '', '', '대뇌예요.'],
    ['A~D 중 체온 조절에 관여하는 곳은?', 'B', '', '', '사이뇌예요.'],
    ['A~D 중 몸의 균형을 유지하는 곳은?', 'C', '', '', '소뇌예요.'],
    ['A~D 중 심장박동을 조절하는 곳은?', 'D', '', '', '숨골이에요.'],
    ['A~D 중 호흡운동을 조절하는 곳은?', 'D', '', '', '숨골이에요.']]
};
const BK7_AT = { A: ['cer'], B: ['dien'], C: ['cbl'], D: ['med'] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="noise"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="noise"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const NOISE = { gate: true, id: 'noise', n: 7, title: '신호 먹구름 몰아내기', link: '7차시 자극을 전달하는 신경계 (2)',
  how: '반 전체가 신호를 가로막는 먹구름과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 균형을 대뇌라고 골랐어요. 자세와 균형은 소뇌가 맡아요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !NOISE._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !NOISE._hooked) { NOISE._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== NOISE._lastHp) { NOISE._lastHp = h; NOISE._fresh = true; } }); }
    NOISE._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (NOISE._fresh) { NOISE._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '신호 먹구름을 몰아냈어요!' : '신호 먹구름 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (NOISE._pracDone) return; NOISE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK7_KIND[(this.team + this.qn) % 3], bank = BK7_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 520 + (i % 2) * 280, y: 300 + Math.floor(i / 2) * 140, w: 260, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK7_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('신호 먹구름을 몰아냈어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.2) * 4; cx.save(); cx.translate(x + wob, y);
    const g = cx.createLinearGradient(0, -50, 0, 34); g.addColorStop(0, '#aab4cc'); g.addColorStop(1, '#454b66'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-52, 30); cx.bezierCurveTo(-78, 26, -70, -14, -42, -10); cx.bezierCurveTo(-42, -52, 14, -60, 24, -24); cx.bezierCurveTo(50, -44, 74, -12, 56, 4); cx.bezierCurveTo(78, 16, 66, 34, 46, 32); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-18, 14].forEach((a) => { cx.beginPath(); cx.arc(a, 0, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-16, 16].forEach((a) => { cx.beginPath(); cx.arc(a, 2, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-30, -16); cx.lineTo(-8, -9); cx.moveTo(26, -16); cx.lineTo(4, -9); cx.stroke();
    cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(-4, 34); cx.lineTo(-14, 46); cx.lineTo(0, 46); cx.lineTo(-10, 60); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK7_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '신호 먹구름을 몰아냈어요!' : '신호 먹구름' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK7_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK7_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      window.SE7.brainSec(cx, 262, 376, .62, { nohead: false });
      Object.keys(BK7_AT).forEach((k) => { const a = window.SE7.anchor(262, 376, .62, BK7_AT[k][0]); cx.fillStyle = 'rgba(8,12,20,.95)'; cx.beginPath(); cx.arc(a[0], a[1], 20, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(k, a[0], a[1] + 10, '#fff', 28, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK7_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.noise = function () {
  const nm = { organ: '신경계의 구성', step: '뇌와 척수가 하는 일', stuff: '신호의 길', fin: '그림 읽기' },
    tip = { organ: '중추신경계는 뇌와 척수, 말초신경계는 온몸에 퍼진 신경이에요.', step: '겪어 본 일과 연결해요. 균형은 소뇌, 심장은 숨골처럼요.', stuff: '감각신경은 중추로, 운동신경은 중추에서 몸으로 전달해요.', fin: '앞쪽 위의 큰 부분이 대뇌, 뒤 아래가 소뇌예요.' };
  let worst = null, wr = 0; Object.keys(BK7_STAT).forEach((k) => { const s = BK7_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '신호의 길을 잘 지켰어요.' };
};

/* ---------- 자극과 반응 8차시 · 명령은 어디에서? (손맛 조준: 꾹 눌러 조준선을 움직이고 알맞은 곳에서 손을 뗌) ----------
   7차시 보스전, 6차시 사건 추리와 다른 방식.
   핵심 관계: 반응의 종류에 따라 명령을 내리는 곳(대뇌 · 중간뇌 · 숨골 · 척수)이 다르다. 조준선은 몸에서의 위아래 순서대로 오르내린다.
   칸 가운데에서 떼면 3점, 칸 안이면 2점, 빗나가면 0점. 세 번째 문제마다 「의식적 반응 / 무조건반사」 고르기(+2 / −1).
   60초, 처음 두 문제는 연습. 정답은 손을 뗀 뒤에만. 뇌 그림은 se7-core.js */
const RF_STAT = { cer: 0, cord: 0, med: 0, mid: 0, kind: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="refx"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="refx"] .ghud,.gm[data-game="refx"] .ghud *{font-size:30px!important}.gm[data-game="refx"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="refx"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="refx"] .gnote{font-size:24px}.gm[data-game="refx"] .gside .small{font-size:23px}' +
    '.gm[data-game="refx"] .gb{min-height:68px;font-size:26px}.gm[data-game="refx"].playing .ghow{display:none}' +
    '#sc-game[data-game="refx"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="refx"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const REFX = { gate: true, id: 'refx', title: '명령은 어디에서?', link: '8차시 여러 가지 반응',
  how: '① 상황을 읽어요. ② 「꾹 누르기」를 누르고 있으면 조준선이 오르내려요. 명령을 내리는 곳에서 손을 떼요. 칸 가운데 3점, 칸 안 2점. ③ 세 번째마다 반응의 종류를 골라요(맞으면 +2, 틀리면 −1).',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 동공의 크기 변화를 척수로 골랐어요. 눈과 관련된 반사는 중간뇌라고 기억할래요.',
  NAME: { cer: '대뇌', mid: '중간뇌', med: '숨골', cord: '척수' }, ORDER: ['cer', 'mid', 'med', 'cord'],
  Q: [
    ['cer', '날아오는 공을 보고', '방망이를 휘두른다'], ['cer', '팔에 앉은 모기를 보고', '손으로 쫓는다'], ['cer', '초록불을 보고', '길을 건넌다'], ['cer', '흔들리는 배에서', '손잡이를 잡는다'], ['cer', '컵을 보고', '물을 따른다'],
    ['cord', '무릎뼈 아래를 치자', '다리가 들린다'], ['cord', '뜨거운 냄비에 닿자', '손을 뗀다'], ['cord', '날카로운 것을 밟자', '발을 뗀다'],
    ['med', '코에 먼지가 들어와', '재채기가 난다'], ['med', '음식이 입에 들어오자', '침이 나온다'],
    ['mid', '밝은 빛을 보자', '동공이 작아진다'], ['mid', '어두운 곳에 들어가자', '동공이 커진다']
  ],
  H: 76, TOP: 96,
  slot(i) { return { x: 640, y: this.TOP + i * 92, w: 200, h: 84 }; },
  btn: { x: 868, y: 372, w: 210, h: 218 },
  kbtn(i) { return { x: 640, y: 180 + i * 150, w: 436, h: 120, v: i }; },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.SE7) window.SE7.brainSec(cx, 300, 270, .85, {});
    this.box({ x: 520, y: 190, w: 550, h: 230 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('명령은 어디에서?', 795, 296, 510, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 795, 370, 510, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !REFX._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(RF_STAT).forEach((k) => { RF_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.u = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '상황을 읽고 조준해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } } /* 결과를 보여 주는 동안에도 시간이 흘러 한 판이 60초 */
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else {
        if (this.hold) this.u += dt * 1.5;
      }
      this.draw(); });
  },
  endPrac() { if (REFX._pracDone) return; REFX._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.u = 0;
    this.type = !this.prac && this.round % 3 === 0 ? 'kind' : 'aim';
    if (!this.bag.length) { const s = this.Q.slice().sort(() => Math.random() - .5); this.bag = s; }
    if (this.prac) this.q = this.Q[this.round === 1 ? 6 : 0]; else this.q = this.bag.pop();
  },
  /* 조준선 위치: 0(맨 위) ~ 4(맨 아래) 를 아래에서부터 오르내림 */
  pos() { const v = this.u % 8; return v < 4 ? 4 - v : v - 4; },
  judge() {
    const y = Math.max(0, Math.min(3.999, this.pos())), i = Math.floor(y), pick = this.ORDER[i], good = pick === this.q[0];
    const add = good ? (Math.abs(y - i - .5) <= .25 ? 3 : 2) : 0;
    this.res = { good, add, pick };
    if (!this.prac) { this.score += add; if (good) this.hit++; else RF_STAT[this.q[0]]++; }
    this.pause = good ? 1.3 : 2.4;
    msg(good ? (add === 3 ? '한가운데! +3점' : '맞았어요 +2점') : '아쉬워요. 정답은 ' + this.NAME[this.q[0]] + '.', good ? 'ok' : 'no');
  },
  choose(v) {
    const right = this.q[0] === 'cer' ? 0 : 1, good = v === right, add = good ? 2 : -1;
    this.res = { good, add, v, right };
    this.score = Math.max(0, this.score + add); if (good) this.hit++; else RF_STAT.kind++;
    this.pause = good ? 1.3 : 2.4; msg(good ? '맞았어요 +2점' : '아쉬워요 −1점', good ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || this.res || !this.q) return; const p = this.p(e);
    const inb = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.type === 'kind') { [0, 1].forEach((i) => { if (!this.res && inb(this.kbtn(i))) this.choose(i); }); return; }
    if (inb(this.btn)) { this.hold = true; this.u = 0; msg(''); }
  },
  up() { if (this.hold && !this.done && !this.res) { this.hold = false; if (this.u > .12) this.judge(); else msg('조금 더 꾹 눌러요.', ''); } },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const S = window.SE7, q = this.q, R = this.res; if (!S || !q) { cx.restore(); return; }
    this.box({ x: 20, y: 62, w: 590, h: 126 }, '#1c2d45', '#ffd60a', 3);
    this.fit(q[1], 315, 114, 560, 40, '#fff', 900); this.fit(q[2], 315, 166, 560, 40, '#ffd60a', 900);
    const aim = this.type === 'aim';
    const at = aim && !R && this.hold ? this.ORDER[Math.floor(Math.max(0, Math.min(3.999, this.pos())))] : R && aim ? q[0] : null;
    S.brainSec(cx, 315, 348, .7, { hi: at, t: performance.now() / 1000 });
    if (aim) {
      this.fit('② 명령을 내리는 곳', 740, 80, 210, 24, '#c7c7cc');
      this.ORDER.forEach((key, i) => {
        const b = this.slot(i), right = R && key === q[0], mine = R && key === R.pick;
        this.box(b, right ? '#1f7a3d' : mine ? '#8a2f2b' : at === key ? '#3d5f8c' : '#22324a', at === key || right ? '#fff' : 'rgba(255,255,255,.35)', 3);
        this.box({ x: b.x + 6, y: b.y + b.h * .25, w: b.w - 12, h: b.h * .5 }, 'rgba(255,255,255,.1)', 0);
        this.fit((right ? '○ ' : mine ? '✕ ' : '') + this.NAME[key], b.x + b.w / 2, b.y + 54, b.w - 20, 36);
      });
      if (this.hold || R) {
        const y = this.TOP + Math.max(0, Math.min(4, this.pos())) * 92 - 4;
        cx.strokeStyle = '#ffd60a'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(620, y); cx.lineTo(664, y); cx.moveTo(814, y); cx.lineTo(854, y); cx.stroke(); /* 이름은 가리지 않음 */
        cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(876, y - 16); cx.lineTo(852, y); cx.lineTo(876, y + 16); cx.fill();
      }
      const b = this.btn; this.box(b, this.hold ? '#30a14e' : R ? '#2c3a4e' : '#0a66c2', '#fff', 4);
      this.fit('꾹', b.x + b.w / 2, b.y + 98, b.w - 20, 72, '#fff', 900); this.fit(this.hold ? '떼면 판정' : '누르기', b.x + b.w / 2, b.y + 170, b.w - 20, 40, '#fff', 900);
    } else {
      this.fit('이 반응은 어느 쪽?', 858, 140, 430, 34, '#c7c7cc');
      ['의식적 반응', '무조건반사'].forEach((t, i) => { const b = this.kbtn(i), right = R && i === R.right, mine = R && i === R.v; this.box(b, right ? '#1f7a3d' : mine ? '#8a2f2b' : '#0a66c2', '#fff', 3); this.fit((right ? '○ ' : mine ? '✕ ' : '') + t, b.x + b.w / 2, b.y + 74, b.w - 24, 42); });
      this.fit('맞으면 +2 · 틀리면 −1', 858, 520, 430, 28, '#cfe0ff');
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.refx = function () {
  const S = RF_STAT, list = [['cer', '대뇌가 명령하는 의식적 반응', '보고 판단해서 하는 반응은 대뇌를 거쳐요.'], ['cord', '척수의 무조건반사', '무릎반사와 뜨거운 것에서 손 떼기는 척수예요.'], ['med', '숨골의 무조건반사', '재채기와 침 분비는 숨골이에요.'], ['mid', '중간뇌의 무조건반사', '동공의 크기 변화는 중간뇌예요.'], ['kind', '두 반응의 구별', '대뇌의 판단을 거치는지 먼저 확인해요.']];
  list.sort((a, b) => S[b[0]] - S[a[0]]);
  return S[list[0][0]] ? { weak: list[0][1], hint: list[0][2] } : { hint: '명령을 내리는 곳을 잘 구별했어요.' };
};

/* ---------- 자극과 반응 9차시 · 호르몬 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 8차시 손맛 조준, 7차시 보스전과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 내분비샘 → 혈액 → 표적세포, 호르몬의 종류와 기능, 신경과의 비교.
   과학 약속: 호르몬은 혈액을 따라 온몸에 퍼지고 표적세포만 반응한다. 그림은 se9·se7-core.js */
const HB_STAT = { w: 0, wx: 0, c: 0, cx: 0, k: 0, kx: 0, d: 0, dx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="hbet"] .ghud,.gm[data-game="hbet"] .ghud *{font-size:28px!important}.gm[data-game="hbet"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="hbet"] .gside{font-size:28px;gap:16px}.gm[data-game="hbet"] .gnote{font-size:24px}.gm[data-game="hbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="hbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="hbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const HBET = { gate: true, id: 'hbet', title: '호르몬 확신 걸기', link: '9차시 호르몬',
  how: '상황이나 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 호르몬은 표적세포로만 간다고 생각해 틀렸어요. 온몸에 퍼지고 표적세포만 반응한다고 생각할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { if (!this.q) return []; const four = this.q.o.length > 3; return this.q.o.map((t, i) => ({ x: 650, y: (four ? 258 : 262) + i * (four ? 80 : 98), w: 426, h: four ? 72 : 86, v: i, t })); },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('호르몬 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !HBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(HB_STAT).forEach((k) => { HB_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '상황을 잘 읽어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HBET._pracDone) return; HBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  mix(q) { const right = q.o[q.a]; q.o = q.o.slice().sort(() => Math.random() - .5); q.a = q.o.indexOf(right); return q; },
  make(k) {
    if (k === 'w') {
      const c = this.rnd([['날아오는 공을 보고 재빨리 피한다.', 0], ['여러 해에 걸쳐 키가 자란다.', 1], ['뜨거운 것에 닿아 곧바로 손을 뗀다.', 0], ['밥을 먹은 뒤 혈당량이 조절된다.', 1], ['출발 신호를 듣고 달려 나간다.', 0], ['사춘기에 몸이 천천히 달라진다.', 1]]);
      return { k, s: c[0], o: ['신경', '호르몬'], a: c[1], ask: '주로 무엇이 조절할까요?', why: c[1] ? '천천히, 넓은 범위에서, 오래 이어지는 변화는 호르몬이 조절해요.' : '빠르게 일어나는 반응은 신경이 신호를 전달해요.' };
    }
    if (k === 'c') {
      const hb = Math.random() < .5 ? 'a' : 'b', pat = this.rnd([['a', 'b', 'a'], ['b', 'a', 'a'], ['a', 'a', 'b'], ['b', 'b', 'a'], ['a', 'b', 'b'], ['b', 'a', 'b']]);
      const N = ['(가)', '(나)', '(다)'], lab = (f) => N.filter((_, i) => f(i)).join('·') || '없음';
      const right = lab((i) => pat[i] === hb), set = [right];
      ['세 세포 모두', lab((i) => pat[i] !== hb), '(가)', '(나)', '(다)'].forEach((x) => { if (set.length < 3 && set.indexOf(x) < 0 && x !== '없음') set.push(x); });
      return this.mix({ k, hb, pat, o: set, a: 0, ask: (hb === 'a' ? '●' : '▲') + ' 호르몬에 반응하는 세포는?', why: '호르몬과 결합할 수 있는 표적세포만 반응해요.' });
    }
    if (k === 'n') {
      const c = this.rnd([['손', '분비하는 곳에서 먼 손의 혈관'], ['발', '분비하는 곳에서 먼 발의 혈관'], ['머리', '머리 쪽 혈관']]), n = this.rnd([5, 6, 8]);
      return this.mix({ k, n, place: c[0], o: ['약 ' + n + '개', '0개', '1개쯤'], a: 0, ask: c[1] + '에서 같은 크기만큼 보면?', why: '호르몬은 혈액을 따라 온몸에 퍼져서, 충분히 섞이면 거의 같은 농도예요.' });
    }
    if (k === 'g') {
      const c = this.rnd([['밥을 먹은 뒤 혈당량이 높아졌어요.', '인슐린', '인슐린이 혈당량을 낮춰요.'], ['오래 굶어 혈당량이 낮아졌어요.', '글루카곤', '글루카곤이 혈당량을 높여요.'], ['뼈와 근육의 성장을 촉진해야 해요.', '성장호르몬', '뇌하수체에서 분비되는 성장호르몬이에요.'], ['세포호흡을 촉진해야 해요.', '타이록신', '갑상샘에서 분비되는 타이록신이에요.']]);
      return { k, s: c[0], o: ['성장호르몬', '타이록신', '인슐린', '글루카곤'], a: ['성장호르몬', '타이록신', '인슐린', '글루카곤'].indexOf(c[1]), ask: '어느 호르몬이 작용할까요?', why: c[2] };
    }
    if (k === 'e') {
      const c = this.rnd([['pit', '성장호르몬', '뇌하수체'], ['thy', '타이록신', '갑상샘'], ['pan', '인슐린·글루카곤', '이자']]);
      return this.mix({ k, g: c[0], o: ['성장호르몬', '타이록신', '인슐린·글루카곤'], a: ['성장호르몬', '타이록신', '인슐린·글루카곤'].indexOf(c[1]), ask: '표시한 곳에서 분비되는 호르몬은?', why: '표시한 곳은 ' + c[2] + '예요.' });
    }
    const c = this.rnd([['타이록신이 너무 적게 분비될 때', '추위를 잘 타고 쉽게 피곤해요', ['맥박이 빨라지고 체중이 줄어요', '키가 매우 크게 자라요'], '타이록신이 적으면 세포호흡이 덜 촉진돼요.'],
      ['타이록신이 너무 많이 분비될 때', '맥박이 빨라지고 체중이 줄어요', ['추위를 잘 타고 체중이 늘어요', '손과 발이 커져요'], '타이록신이 많으면 세포호흡이 지나치게 촉진돼요.'],
      ['성장기에 성장호르몬이 너무 많을 때', '거인증', ['소인증', '당뇨병'], '성장이 지나치게 일어나요.'],
      ['인슐린이 제대로 작용하지 못할 때', '당뇨병', ['거인증', '갑상샘기능항진증'], '혈당량이 높게 유지되고 오줌에 당이 섞여 나와요.']]);
    return this.mix({ k: 'd', s: c[0], o: [c[1]].concat(c[2]), a: 0, ask: '나타날 수 있는 것은?', why: c[3] });
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['e', 'w'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['w', 'c', 'n', 'g', 'e', 'd'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = [q.k, q.s, q.g, q.place, q.n, q.hb, q.pat].join('|'); } while (this.used.indexOf(q.sig) >= 0 && ++n < 12);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    const sk = { w: 'w', c: 'c', n: 'c', g: 'k', e: 'k', d: 'd' }[q.k];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; HB_STAT[sk]++; if (!good) HB_STAT[sk + 'x']++; if (c === 3) { HB_STAT.b3++; if (!good) HB_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  picture(q) {
    const R = this.res, H = window.SE9;
    if (q.k === 'w' || q.k === 'g' || q.k === 'd') { this.rbox(40, 130, 560, 250, '#0d1a2e', '#3c5a85'); this.wrap(q.s, 68, q.s.length > 24 ? 230 : 262, 504, 40, '#fff', 58); }
    else if (q.k === 'c') {
      H.horm(cx, 190, 128, q.hb, 22); this.fit('호르몬이 혈액에 퍼졌어요', 350, 140, 270, 30, '#fff');
      q.pat.forEach((s, i) => { const x = 130 + i * 190, on = !!R && s === q.hb; H.cell(cx, x, 290, .9, s, on ? 1 : 0, on); this.fit(['(가)', '(나)', '(다)'][i], x, 398, 100, 34, '#64d2ff'); });
    } else if (q.k === 'n') {
      const win = (x, label, filled) => { this.rbox(x, 150, 250, 200, '#6d1f25', '#c4544c', 6); if (filled) for (let i = 0; i < q.n; i++) H.horm(cx, x + 45 + (i % 3) * 80 + (i > 5 ? 30 : 0), 190 + Math.floor(i / 3) * 62, 'a', 16); else this.fit('?', x + 125, 280, 100, 90, '#ffd60a'); this.fit(label, x + 125, 388, 280, 28, '#fff'); };
      win(52, '분비하는 곳 옆 혈관', true); win(338, q.place + '의 혈관', !!R); this.fit('충분히 퍼진 뒤 같은 크기만큼 본 모습', 320, 112, 580, 28, '#cfe0ff');
    } else {
      cx.save(); cx.beginPath(); cx.rect(16, 58, 608, 400); cx.clip(); H.organs(cx, 320, 76, 1, q.g); cx.restore();
      const at = H.ORG[q.g], px = 320 + at[0], py = 76 + at[1]; cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(px, py, q.g === 'pan' ? 52 : 30, 0, 7); cx.stroke();
      if (R) this.fit({ pit: '뇌하수체', thy: '갑상샘', pan: '이자' }[q.g], 500, py + 10, 200, 36, '#ffd60a');
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.SE9) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    this.picture(q);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.wrap(q.ask, 36, 548, 570, 34, '#fff', 42);
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 508, 570, 28, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 548, 572, 26, '#e5e5ea', 36); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + b.h / 2 + 12, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, q.o.length > 3 ? 604 : 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hbet = function () {
  const S = HB_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.wx && !S.cx && !S.kx && !S.dx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('w'), r('c'), r('k'), r('d'));
  if (mx === r('c')) return { weak: '혈액과 표적세포', hint: '호르몬은 온몸에 퍼지지만 표적세포만 반응해요.' };
  if (mx === r('k')) return { weak: '호르몬의 종류와 기능', hint: '성장은 성장호르몬, 세포호흡은 타이록신, 혈당량은 인슐린과 글루카곤이에요.' };
  if (mx === r('w')) return { weak: '신경과 호르몬 구별', hint: '빠르고 곧 끝나면 신경, 느리고 오래 가면 호르몬이에요.' };
  return { weak: '분비량과 건강', hint: '호르몬이 너무 많거나 적으면 병이 생길 수 있어요.' };
};

const GAMES = { retina: RETINA, sway: SWAY, adjust: ADJUST, earfix: EARFIX, stuffy: STUFFY, touch: TOUCH, signal: SIGNAL, noise: NOISE, refx: REFX, hbet: HBET }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); root.classList.remove('playing'); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', BIG ? 42 : 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + (BIG ? 44 : 34), '#a1a1a8', BIG ? 28 : 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); if (G.cover) G.cover(); else { text(G.title, W / 2, H / 2, '#fff', BIG ? 50 : 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + (BIG ? 54 : 44), '#a1a1a8', BIG ? 28 : 20, 'center'); } hud('');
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
