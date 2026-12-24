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

const GAMES = { retina: RETINA }; let G = GAMES[root.dataset.game]; if (!G) return;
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
