/* 동물과 에너지 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 동물과 에너지 1차시 · 수상한 음료 감식반 (사건 추리: 검사를 적게 열고 정체를 밝힐수록 높은 점수) ----------
   핵심 관계: 색이 증류수와 달라졌으면 그 영양소가 있고, 그대로면 없다. 후보를 가르는 검사를 골라야 한다.
   검사 1개로 밝히면 3점, 2개 2점, 3개 이상 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2사건.
   색 이름을 외우는 게임이 아니라 증류수와 견주어 읽는 게임. 결과는 검사를 연 뒤에만 보임. 그림은 an1-core.js(AN1) */
const NU_STAT = { read: 0, pick: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="nutri"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="nutri"] .ghud,.gm[data-game="nutri"] .ghud *{font-size:30px!important}.gm[data-game="nutri"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="nutri"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="nutri"] .gnote{font-size:24px}.gm[data-game="nutri"] .gside .small{font-size:23px}' +
    '.gm[data-game="nutri"] .gb{min-height:68px;font-size:26px}.gm[data-game="nutri"].playing .ghow{display:none}' +
    '#sc-game[data-game="nutri"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="nutri"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const NUTRI = { gate: true, id: 'nutri', title: '수상한 음료 감식반', link: '1차시 음식물 속 영양소',
  how: '① 필요한 검사만 열고 증류수와 색을 비교해요. ② 음료 X를 골라요. 검사 1개 3점 · 2개 2점 · 3개 이상 1점, 틀리면 −1점.',
  note: '음료는 게임용 예시예요. 당 검사는 데운 뒤의 색이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 지방 검사를 먼저 열었는데 후보가 모두 지방이 있어 소용없었어요. 다음에는 후보가 갈리는 검사부터 열래요.',
  KEYS: ['starch', 'sugar', 'protein', 'fat'],
  KN: { starch: '녹말', sugar: '당', protein: '단백질', fat: '지방' },
  /* 후보로 쓸 성분 묶음 */
  MIX: [['starch'], ['sugar'], ['starch', 'sugar'], ['protein', 'fat'], ['fat'], ['protein'], ['starch', 'protein'], ['sugar', 'protein', 'fat']],
  COL: { starch: ['#d9b866', '#1f2668'], sugar: ['#69b4eb', '#d0521c'], protein: ['#a9d6f2', '#7a3a9c'], fat: ['#dbe9f4', '#e0343a'] },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  test(i) { return { x: 40 + i * 258, y: 142, w: 246, h: 70 }; },
  cand(i) { return { x: 40 + i * 258, y: 450, w: 246, h: 146 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.AN1; if (P) { P.glass(cx, 100, 590, 1.3, 'rgba(232,218,186,.96)', .7); P.bottle(cx, 1000, 590, '#3f9fd8', 1.3); }
    this.box({ x: 210, y: 170, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('수상한 음료 감식반', 550, 278, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 358, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !NUTRI._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in NU_STAT) NU_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 검사를 눌러 열어요.' : '검사를 열고 음료 X를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝혀낸 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (NUTRI._pracDone) return; NUTRI._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    const a = this.MIX.map((m, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    this.C = a.slice(0, 4).map((i) => this.MIX[i]); this.X = Math.floor(Math.random() * 4);
  },
  has(c, k) { return this.C[c].indexOf(k) >= 0; },
  /* 연 검사 결과와 맞는 후보 */
  left4() { return [0, 1, 2, 3].filter((i) => this.open.every((k) => this.has(i, k) === this.has(this.X, k))); },
  answer(i) {
    if (!this.open.length) { msg('먼저 검사를 하나 이상 열어요.', 'no'); return; }
    const ok = i === this.X, sure = this.left4().length === 1, n = this.open.length;
    const add = ok ? (sure ? Math.max(1, 4 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else NU_STAT[this.left4().indexOf(i) < 0 ? 'read' : 'pick']++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const has = this.C[this.X].map((k) => this.KN[k]).join(', ');
    msg(ok ? (sure ? '정답! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : (this.left4().indexOf(i) < 0 ? '연 검사 결과와 맞지 않아요. ' : '검사가 더 필요했어요. ') + 'X에는 ' + has + '이(가) 있었어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.C || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.test(i))) { const k = this.KEYS[i]; if (this.open.indexOf(k) < 0) this.open.push(k); msg(this.prac ? '연습 · 색을 비교하고 후보를 골라요.' : '', ''); return; }
    for (let i = 0; i < 4; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.AN1; if (!this.C || !P) { cx.restore(); return; }
    this.box({ x: 40, y: 62, w: 1020, h: 66 }, '#22344c', '#ffd60a'); this.fit('음료 X는 어느 것일까? 필요한 검사만 열어요', 550, 108, 990, 36, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const key = this.KEYS[i], b = this.test(i), on = this.open.indexOf(key) >= 0;
      this.box(b, on ? '#2c2c2e' : '#0a66c2', on ? '#8e8e93' : '#fff'); this.fit(this.KN[key] + ' 검사' + (on ? ' ✓' : ''), b.x + b.w / 2, b.y + 46, b.w - 20, 31, '#fff', 900);
      const x = b.x + b.w / 2; this.box({ x: b.x, y: 222, w: b.w, h: 218 }, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
      if (on) {
        const pos = this.has(this.X, key);
        [[x - 60, false, '증류수'], [x + 60, pos, 'X']].forEach((v) => {
          P.tube(cx, v[0], 244, 64, 148, [[this.COL[key][v[1] ? 1 : 0], .66]], key === 'sugar' && v[1] ? .9 : 0);
          this.fit(v[2], v[0], 426, 110, 27, '#fff', 900);
        });
      } else { this.fit('?', x, 352, 100, 70, 'rgba(255,255,255,.35)', 900); this.fit('열지 않음', x, 410, 200, 25, 'rgba(255,255,255,.5)', 700); }
    }
    for (let i = 0; i < 4; i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + '후보 ' + '가나다라'[i], b.x + b.w / 2, b.y + 40, b.w - 20, 30, '#ffd60a', 900);
      const names = this.C[i].map((q) => this.KN[q]);
      if (names.length < 3) this.fit(names.join(' · '), b.x + b.w / 2, b.y + 98, b.w - 20, 33, '#fff', 900);
      else { this.fit(names.slice(0, 2).join(' · '), b.x + b.w / 2, b.y + 86, b.w - 20, 31, '#fff', 900); this.fit(names[2], b.x + b.w / 2, b.y + 128, b.w - 20, 31, '#fff', 900); }
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.nutri = function () {
  const S = NU_STAT;
  if (!S.read && !S.pick) return { hint: '필요한 검사를 잘 골라 읽었어요.' };
  return S.read >= S.pick ? { weak: '색 비교해 읽기', hint: '증류수와 색이 다르면 그 영양소가 있어요.' } : { weak: '검사 고르기', hint: '후보가 둘로 갈리는 검사를 먼저 열어요.' };
};

/* ---------- 동물과 에너지 10차시 · 몸속 택배 추적 (사건 추리) ----------
   몸속을 지나는 것 하나의 정체를 단서로 밝힘. 단서 카드 4장을 적게 열고 맞힐수록 4~1점, 틀리면 −1. 60초, 연습 1개.
   핵심 관계: 어디에서 들어오거나 생겨서, 순환계를 타고, 어디에서 쓰이거나 나가는가. 그림은 an10-core.js(AN10). */
const PC_STAT = { in: 0, made: 0, out: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="parcel"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="parcel"] .ghud,.gm[data-game="parcel"] .ghud *{font-size:30px!important}.gm[data-game="parcel"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="parcel"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="parcel"] .gnote{font-size:24px}.gm[data-game="parcel"] .gside .small{font-size:23px}' +
    '.gm[data-game="parcel"] .gb{min-height:68px;font-size:26px}.gm[data-game="parcel"].playing .ghow{display:none}' +
    '#sc-game[data-game="parcel"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="parcel"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PARCEL = { gate: true, id: 'parcel', title: '몸속 택배 추적', link: '10차시 온몸이 함께 일하는 까닭',
  how: '① 단서 카드를 눌러 열어요. ② 정체를 알겠으면 아래 보기를 골라요. 단서를 적게 열고 맞힐수록 4 → 3 → 2 → 1점, 틀리면 −1점이에요. 첫 문제는 연습이에요.',
  note: '어디에서 왔는지, 무엇을 타는지, 어디로 가는지를 이어서 생각해요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 요소와 이산화 탄소를 헷갈렸어요. 도착하는 곳이 콩팥인지 폐인지 먼저 볼게요.',
  TITLES: ['출발한 곳', '가는 길', '도착하는 곳', '한 마디'],
  /* [정답, [출발, 길, 도착, 한 마디], 보기 4, 까닭, 종류, 그림] */
  POOL: [
    ['산소', ['몸 밖의 공기', '혈액을 타고 가요', '온몸의 세포', '영양소와 반응해요'], ['산소', '이산화 탄소', '포도당', '요소'], '호흡계로 들어와 세포에서 영양소와 반응해요.', 'in', 'o2'],
    ['포도당', ['작은창자에서 흡수돼요', '혈액을 타고 가요', '온몸의 세포', '분해되며 에너지를 내요'], ['포도당', '녹말', '산소', '요소'], '녹말이 분해되어 흡수된 영양소예요.', 'in', 'nut'],
    ['이산화 탄소', ['온몸의 세포에서 생겨요', '혈액을 타고 가요', '폐를 거쳐 몸 밖', '기체예요'], ['이산화 탄소', '산소', '요소', '대변'], '세포에서 생겨 날숨으로 나가요.', 'out', 'co2'],
    ['요소', ['간에서 만들어져요', '혈액을 타고 가요', '콩팥을 거쳐 몸 밖', '암모니아보다 덜 독해요'], ['요소', '암모니아', '이산화 탄소', '포도당'], '간에서 만들고 콩팥이 내보내요.', 'out', 'urea'],
    ['암모니아', ['단백질이 분해될 때 생겨요', '혈액을 타고 가요', '간', '독성이 강해요'], ['암모니아', '요소', '아미노산', '산소'], '간에서 요소로 바뀌어요.', 'made', 'nh3'],
    ['대변', ['소화하고 남은 것', '혈액에 들어간 적이 없어요', '큰창자를 거쳐 몸 밖', '콩팥은 거치지 않아요'], ['대변', '오줌', '요소', '이산화 탄소'], '흡수되지 않은 찌꺼기는 배설이 아니라 배출해요.', 'out', 'rest'],
    ['아미노산', ['단백질이 분해되어 흡수돼요', '혈액을 타고 가요', '온몸의 세포', '몸을 만드는 데도 써요'], ['아미노산', '암모니아', '지방', '녹말'], '단백질의 최종 산물이에요.', 'in', 'nut'],
    ['세포호흡에서 나온 열', ['세포 속에서 영양소가 분해될 때', '혈액이 온몸에 퍼뜨려요', '온몸, 그리고 몸 밖', '입자가 아니에요'], ['세포호흡에서 나온 열', '산소', '물', '이산화 탄소'], '에너지의 일부는 열이 되어 체온을 지켜요.', 'made', '']
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  clue(i) { return { x: 40 + i * 258, y: 122, w: 246, h: 250 }; },
  opt(i) { return { x: 40 + (i % 2) * 515, y: 430 + Math.floor(i / 2) * 86, w: 505, h: 76 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 210, y: 180, w: 680, h: 250 }, 'rgba(20,36,56,.95)', '#ffd60a'); this.fit('몸속 택배 추적', 550, 292, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800);
    [['?', 100, 140], ['?', 1000, 140], ['?', 110, 520], ['?', 990, 520]].forEach((a) => this.fit(a[0], a[1], a[2], 90, 80, 'rgba(255,214,10,.5)', 900)); cx.restore();
  },
  init() {
    this.prac = !PARCEL._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in PC_STAT) PC_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서 카드를 눌러 열어요.' : '단서를 열고 정체를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝힌 정체 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PARCEL._pracDone) return; PARCEL._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
  next() {
    this.round++; this.res = null; this.open = [0, 0, 0, 0];
    if (this.prac) this.Q = this.POOL[0];
    else { if (!this.bag.length) this.bag = this.shuffle(this.POOL.slice()); this.Q = this.bag.pop(); }
    this.opts = this.shuffle(this.Q[2].slice());
  },
  nOpen() { return this.open.reduce((a, b) => a + b, 0); },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { this.open[i] = 1; return; }
    for (let i = 0; i < 4; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  answer(i) {
    const n = this.nOpen(); if (!n) { msg('먼저 단서 카드를 하나 열어요.', 'no'); return; }
    const Q = this.Q, ok = this.opts[i] === Q[0], add = ok ? 5 - n : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else PC_STAT[Q[4]]++; }
    this.res = { ok, i, t: 0 }; this.open = [1, 1, 1, 1]; this.pause = ok ? 2.6 : 4.2;
    msg((ok ? '정답! +' + add + '점 ' : '아쉬워요 −1점. ') + Q[3], ok ? 'ok' : 'no');
  },
  wrap(s, x, y, mw, px) {
    cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif';
    const L = []; let cur = ''; s.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > mw && cur) { L.push(cur); cur = w; } else cur = t; }); L.push(cur);
    L.forEach((t, i) => this.fit(t, x, y + (i - (L.length - 1) / 2) * px * 1.35, mw, px, '#fff', 800));
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    this.fit(r ? '정체: ' + Q[0] : '나는 누구일까?', 550, 100, 900, 42, r ? '#7cf29a' : '#ffd60a', 900);
    if (r && Q[5] && window.AN10) { window.AN10.token(cx, Q[5], 230, 80); window.AN10.token(cx, Q[5], 870, 80); }
    for (let i = 0; i < 4; i++) { const b = this.clue(i), on = this.open[i]; this.box(b, on ? '#22344c' : '#2b4a70', on ? '#9fb6d6' : '#ffd60a');
      this.fit(this.TITLES[i], b.x + b.w / 2, b.y + 50, b.w - 20, 30, on ? '#9fd3ff' : '#ffd60a', 900);
      if (on) this.wrap(Q[1][i], b.x + b.w / 2, b.y + 156, b.w - 30, 31); else { this.fit('?', b.x + b.w / 2, b.y + 170, 100, 92, 'rgba(255,255,255,.55)', 900); this.fit('눌러서 열기', b.x + b.w / 2, b.y + 222, b.w - 20, 26, '#fff', 700); } }
    const n = this.nOpen();
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '✗ 초록 칸이 정답') : n ? '지금 맞히면 +' + (5 - n) + '점' : '단서를 하나 이상 열어요', 550, 412, 800, 30, r && r.ok ? '#7cf29a' : '#fff', 800);
    for (let i = 0; i < 4; i++) { const b = this.opt(i), right = r && this.opts[i] === Q[0], wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.opts[i], b.x + b.w / 2, b.y + 50, b.w - 24, 34, '#fff', 900); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.parcel = function () {
  const S = PC_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '어디에서 와서 어디로 가는지 정확히 이었어요.' };
  return { in: { weak: '몸에 들어오는 것', hint: '산소는 호흡계, 영양소는 소화계로 들어와 혈액을 타요.' }, made: { weak: '몸에서 생기는 것', hint: '세포에서 무엇이 생기고 어디에서 바뀌는지 떠올려요.' }, out: { weak: '몸 밖으로 나가는 것', hint: '폐, 콩팥, 큰창자 가운데 어디로 나가는지 비교해요.' } }[top];
};

/* ---------- 동물과 에너지 2차시 · 꿀꺽! 여기서 멈춰 (손맛 조준: 꾹 눌러 음식을 보내고 알맞은 곳에서 손을 뗌) ----------
   핵심 관계: 음식은 소화관을 정해진 순서로 지나며 곳마다 하는 일이 다르다. 소화샘은 지나가지 않고 액만 보낸다.
   길 문제: 첫 번에 멈추면 3점, 한 번 더 해서 멈추면 1점. 샘 문제(몸에서 눌러 찾기): 맞으면 2점, 틀리면 −1점.
   60초, 연습 2문제(길 1 · 샘 1). 몸에는 이름표가 없고 답한 뒤에만 나옴. 그림은 an2-core.js(AN2) */
const GU_STAT = { tube: 0, gland: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gulp"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gulp"] .ghud,.gm[data-game="gulp"] .ghud *{font-size:30px!important}.gm[data-game="gulp"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gulp"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gulp"] .gnote{font-size:24px}.gm[data-game="gulp"] .gside .small{font-size:23px}' +
    '.gm[data-game="gulp"] .gb{min-height:68px;font-size:26px}.gm[data-game="gulp"].playing .ghow{display:none}' +
    '#sc-game[data-game="gulp"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gulp"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GULP = { gate: true, id: 'gulp', title: '꿀꺽! 여기서 멈춰', link: '2차시 음식이 가는 길과 침',
  how: '① 설명에 맞는 곳까지: 「꾹 눌러 보내기」를 누르다가 손을 떼요(첫 번 3점, 두 번째 1점). ② 액을 만드는 곳 문제는 몸을 눌러요(맞으면 2점, 틀리면 −1점).',
  note: '몸은 마주 본 모습이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 작은창자에서 멈춰야 하는데 큰창자까지 보냈어요. 다음에는 위를 지나자마자 손을 떼 볼래요.',
  Q: [
    { a: 'eso', t: ['입과 위를 곧게', '잇는 관'] },
    { a: 'sto', t: ['음식을 잠시 저장하고', '자신의 액도 내는 곳'] },
    { a: 'small', t: ['쓸개즙과 이자액이', '흘러드는 곳'] },
    { a: 'small', t: ['영양소를', '흡수하는 곳'] },
    { a: 'large', t: ['흡수되고 남은 것에서', '물을 흡수하는 곳'] },
    { g: 'liver', t: ['쓸개즙을', '만드는 곳'] },
    { g: 'gall', t: ['쓸개즙을 저장했다가', '내보내는 곳'] },
    { g: 'panc', t: ['이자액을', '만드는 곳'] },
    { g: 'sal', t: ['녹말을 분해하는 침을', '만드는 곳'] }
  ],
  /* 진행 0~6 을 길의 길이로: 곳마다 누르는 시간이 너무 짧지 않게 */
  sAt(u) { const Q = window.AN2, R = Q.RANGE, L = [R.mouth, R.eso, R.sto, R.small, R.large, R.anus]; const i = Math.min(5, Math.floor(u)), f = Math.min(1, u - i); return L[i][0] + (L[i][1] - L[i][0]) * f; },
  DUR: [.7, 1.1, 1.1, 2.6, 2.0, .5],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BODY: { x: 40, y: 50, k: .632 }, BTN: { x: 530, y: 390, w: 530, h: 170 },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (window.AN2) window.AN2.body(cx, this.BODY.x, this.BODY.y, this.BODY.k);
    this.box({ x: 470, y: 180, w: 590, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('꿀꺽! 여기서 멈춰', 765, 288, 550, 58, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 765, 364, 540, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GULP._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; GU_STAT.tube = 0; GU_STAT.gland = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '설명을 읽고 시작해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.u = 0; msg('한 번 더! 다시 보내요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else {
        if (this.hold) { const i = Math.min(5, Math.floor(this.u)); this.u += dt / this.DUR[i]; if (this.u >= 5.99) { this.u = 5.99; this.release(); } }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (GULP._pracDone) return; GULP._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.u = 0; this.hold = false; this.try = 1;
    if (this.prac) { this.cur = this.round === 1 ? this.Q[1] : this.Q[6]; return; }
    const wantG = this.round % 3 === 0;
    let pool = this.Q.filter((q) => !!q.g === wantG && this.bag.indexOf(q) < 0);
    if (!pool.length) { this.bag = this.bag.filter((q) => !!q.g !== wantG); pool = this.Q.filter((q) => !!q.g === wantG && q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  release() {
    if (!this.hold) return; this.hold = false; const Q = window.AN2;
    if (this.u < .03) return;
    const at = Q.ORDER[Math.floor(this.u)], ok = at === this.cur.a, add = ok ? (this.try === 1 ? 3 : 1) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else GU_STAT.tube++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, at, retry }; this.pause = ok ? 1.8 : retry ? 1.9 : 3;
    msg(ok ? '정답! ' + Q.NAME[at] + ' +' + add + '점' : '여기는 ' + Q.NAME[at] + '이에요.' + (retry ? ' 한 번 더 해요.' : ' 정답은 ' + Q.NAME[this.cur.a] + '.'), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.cur || this.res) return; const p = this.p(e), Q = window.AN2;
    if (this.cur.g) {
      const g = Q.glandAt((p.x - this.BODY.x) / this.BODY.k, (p.y - this.BODY.y) / this.BODY.k); if (!g) { msg('액을 만드는 기관을 눌러요.', ''); return; }
      const ok = g === this.cur.g, add = ok ? 2 : -1;
      if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else GU_STAT.gland++; }
      this.res = { ok, g }; this.pause = ok ? 1.8 : 3;
      msg(ok ? '정답! ' + Q.NAME[g] + ' +2점' : '거기는 ' + Q.NAME[g] + '. 정답은 ' + Q.NAME[this.cur.g] + '. −1점', ok ? 'ok' : 'no'); return;
    }
    const b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.u = 0; msg(''); }
  },
  up() { if (this.cur && !this.cur.g && !this.done) this.release(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = window.AN2, P = window.AN1; if (!this.cur || !Q) { cx.restore(); return; }
    const B = this.BODY, r = this.res, gq = !!this.cur.g;
    cx.save(); cx.translate(B.x, B.y); cx.scale(B.k, B.k); Q.body(cx, 0, 0, 1);
    if (r && !r.retry) Q.glow(cx, gq ? this.cur.g : this.cur.a, .7 + .3 * Math.sin(this.t * 7));
    if (r && gq) Q.juice(cx, this.cur.g, (this.t % 1.2) / 1.2);
    if (!gq) {
      const f = Q.at(this.sAt(this.u));
      cx.beginPath(); cx.arc(f[0], f[1], 28, 0, 6.3); cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.stroke();
      P.riceBall(cx, f[0], f[1] + 17, .2);
    }
    cx.restore();
    if (r) { const nk = gq ? r.g : r.at, pos = { mouth: [262, 190], eso: [312, 340], sto: [405, 505], small: [320, 740], large: [440, 720], anus: [304, 870] }[nk] || Q.GLANDPOS[nk];
      const lx = B.x + pos[0] * B.k, ly = B.y + pos[1] * B.k; cx.font = '900 27px "Pretendard Variable",Pretendard,sans-serif'; const tw = cx.measureText(Q.NAME[nk]).width + 26;
      this.box({ x: Math.min(440 - tw, lx + 14), y: ly - 24, w: tw, h: 46 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8'); this.fit(Q.NAME[nk], Math.min(440 - tw, lx + 14) + tw / 2, ly + 9, tw, 27, '#fff', 900); }
    this.box({ x: 470, y: 66, w: 600, h: 270 }, '#1c2d45', gq ? '#9fd3ff' : '#ffd60a', 3);
    this.fit(gq ? '액을 만드는(보내는) 곳을 눌러요' : '여기까지 보내고 손을 떼요', 770, 118, 560, 31, gq ? '#9fd3ff' : '#ffd60a', 900);
    this.fit(this.cur.t[0], 770, 210, 560, 48, '#fff', 900); this.fit(this.cur.t[1], 770, 280, 560, 48, '#fff', 900);
    if (!gq) { const b = this.BTN; this.box(b, this.hold ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(this.hold ? '보내는 중… 떼면 멈춤' : '꾹 눌러 보내기', b.x + b.w / 2, b.y + 100, b.w - 30, 46, '#fff', 900); if (this.try === 2) this.fit('두 번째 · 맞히면 1점', 795, 598, 500, 27, '#cfe0ff', 800); }
    else this.fit('← 몸에서 골라 눌러요', 770, 480, 540, 46, '#9fd3ff', 900);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gulp = function () {
  const S = GU_STAT;
  if (!S.tube && !S.gland) return { hint: '지나는 순서와 하는 일을 잘 연결했어요.' };
  return S.tube >= S.gland ? { weak: '소화관의 순서와 하는 일', hint: '입 → 식도 → 위 → 작은창자 → 큰창자 → 항문 순서를 떠올려요.' } : { weak: '액을 만드는 곳', hint: '간은 쓸개즙을 만들고, 쓸개는 저장해요.' };
};

/* ---------- 동물과 에너지 3차시 · 분해될까? 확신 걸기 (확신 1·2·3을 걸고 시험관의 결과를 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 효소마다 분해하는 영양소가 정해져 있고, 쓸개즙은 흩어 놓기만 하며, 벽이 넓게 닿을수록 많이 흡수한다. 60초, 연습 2장면.
   그림은 an3-core.js(AN3). 결과는 답한 뒤에만 보임 */
const LB_STAT = { pair: 0, bile: 0, area: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="lab"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="lab"] .ghud,.gm[data-game="lab"] .ghud *{font-size:30px!important}.gm[data-game="lab"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="lab"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="lab"] .gnote{font-size:24px}.gm[data-game="lab"] .gside .small{font-size:23px}' +
    '.gm[data-game="lab"] .gb{min-height:68px;font-size:26px}.gm[data-game="lab"].playing .ghow{display:none}' +
    '#sc-game[data-game="lab"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="lab"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const LAB = { gate: true, id: 'lab', title: '분해될까? 확신 걸기', link: '3차시 작게, 그리고 몸속으로',
  how: '① 시험관 속 영양소와 붓는 액을 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 결과를 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 장면은 연습이에요.',
  note: '모두 체온 정도에서 충분히 기다린 뒤의 결과예요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 쓸개즙이 지방을 분해한다고 골라서 틀렸어요. 다음에는 작게 나누는 것과 분해하는 것을 구별해 생각할게요.',
  /* n: 영양소, l: 붓는 액, a: 0 = 첫 번째 보기, k: 따져야 할 것, r: 답한 뒤 모습 */
  POOL: [
    { n: 'starch', l: '침', a: 0, k: 'pair', r: 1, why: '침의 아밀레이스가 녹말을 엿당으로 분해해요.' },
    { n: 'starch', l: '위액', a: 1, k: 'pair', r: 0, why: '위액에는 녹말을 분해하는 효소가 없어요.' },
    { n: 'starch', l: '이자액', a: 0, k: 'pair', r: 1, why: '이자액에도 아밀레이스가 있어요.' },
    { n: 'protein', l: '침', a: 1, k: 'pair', r: 0, why: '아밀레이스는 단백질을 분해하지 못해요.' },
    { n: 'protein', l: '위액', a: 0, k: 'pair', r: 1, why: '위액의 펩신이 단백질을 분해해요.' },
    { n: 'protein', l: '이자액', a: 0, k: 'pair', r: 1, why: '작은창자에서 만난 이자액의 트립신이 분해해요.' },
    { n: 'fat', l: '침', a: 1, k: 'pair', r: 0, why: '침에는 지방을 분해하는 효소가 없어요.' },
    { n: 'fat', l: '이자액', a: 0, k: 'pair', r: 1, why: '이자액의 라이페이스가 지방을 분해해요.' },
    { n: 'glucose', l: '침', a: 1, k: 'pair', r: 0, why: '포도당은 이미 흡수할 수 있는 작은 물질이에요.' },
    { n: 'fat', l: '쓸개즙', a: 1, k: 'bile', r: 1, t: 1, why: '쓸개즙은 작은 방울로 나눌 뿐 분해하지 않아요.' },
    { n: 'starch', l: '쓸개즙', a: 1, k: 'bile', r: 0, why: '쓸개즙에는 소화효소가 없어요.' },
    { n: 'protein', l: '쓸개즙', a: 1, k: 'bile', r: 0, why: '쓸개즙에는 소화효소가 없어요.' },
    { wall: [0, 0, 1, 1], a: 1, k: 'area', why: 'B가 닿는 넓이가 더 넓어요.' },
    { wall: [1, 1, 1, 0], a: 0, k: 'area', why: 'A에는 돌기까지 있어 더 넓게 닿아요.' },
    { wall: [1, 0, 0, 0], a: 0, k: 'area', why: '주름이 있는 A가 더 넓게 닿아요.' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 600, y: 180 + i * 122, w: 460, h: 100 }; },
  bet(i) { return { x: 330 + i * 190, y: 508, w: 170, h: 66 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const P = window.AN1; if (P) { P.tube(cx, 90, 190, 100, 300, [['rgba(150,200,240,.35)', .55]]); P.tube(cx, 1010, 190, 100, 300, [['rgba(255,220,120,.35)', .55]]); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('분해될까? 확신 걸기', 550, 298, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !LAB._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in LB_STAT) LB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 결과를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (LAB._pracDone) return; LAB._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 4 : 12]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  opts() { const Q = this.Q; return Q.wall ? ['A 벽이 더 많이 흡수', 'B 벽이 더 많이 흡수'] : Q.t ? ['지방산 등으로 분해된다', '작은 방울로 흩어지기만 한다'] : ['분해되어 다른 물질이 생긴다', '분해되지 않는다']; },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else LB_STAT[Q.k]++; }
    this.res = { ok, i, t: 0 }; this.pause = ok ? 2.6 : 4.2;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 2; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene(t) {
    const M = window.AN3, P = window.AN1, Q = this.Q, r = this.res, p = r ? Math.min(1, r.t / 1.3) : 0;
    cx.save(); cx.beginPath(); cx.roundRect(40, 160, 530, 320, 18); cx.clip(); cx.fillStyle = '#14263a'; cx.fillRect(40, 160, 530, 320);
    if (Q.wall) {
      [0, 1].forEach((i) => {
        cx.save(); cx.translate(40, i ? 312 : 152); cx.scale(.5, .36); cx.translate(-30, -40); M.drawWall(cx, Q.wall[i * 2], Q.wall[i * 2 + 1], t); cx.restore();
        this.box({ x: 52, y: (i ? 326 : 170), w: 52, h: 46 }, '#ffd60a', 0); this.fit(i ? 'B' : 'A', 78, (i ? 362 : 206), 40, 32, '#000', 900);
      });
      this.fit('관의 길이는 같아요', 305, 468, 300, 22, '#cfe0ff', 700);
    } else {
      const names = { starch: '녹말', protein: '단백질', fat: '지방', glucose: '포도당' };
      P.tube(cx, 190, 174, 230, 292, [['rgba(150,200,240,.2)', .9]]);
      const y = 350, res = r && Q.r;
      if (Q.n === 'fat') M.fats(cx, 190, y, .66, res ? p : 0, res && !Q.t ? Math.max(0, (p - .5) * 2) : 0);
      else if (Q.n === 'glucose') { cx.save(); cx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; cx.lineTo(190 + Math.cos(a) * 26, y + Math.sin(a) * 26); } cx.closePath(); cx.fillStyle = '#ffe9a8'; cx.fill(); cx.strokeStyle = '#8a6a20'; cx.lineWidth = 3; cx.stroke(); cx.restore(); }
      else M.chain(cx, Q.n, 190, y, .56, 0, res ? (Q.n === 'protein' && Q.l === '위액' ? 1 : Q.n === 'starch' && Q.l === '침' ? 1 : 2) : 0, p, t);
      this.box({ x: 118, y: 434, w: 144, h: 40 }, 'rgba(6,10,16,.92)', 0); this.fit(names[Q.n], 190, 464, 136, 29, '#fff', 900);
      const col = { '침': 'rgba(225,240,255,.9)', '위액': '#e8dc8a', '이자액': '#ffd27a', '쓸개즙': '#8fbf3f' }[Q.l];
      cx.save(); cx.translate(440, 366); P.bottle(cx, 0, 0, col, 1.15); cx.restore();
      this.box({ x: 370, y: 396, w: 140, h: 48 }, 'rgba(6,10,16,.92)', '#9fd3ff'); this.fit(Q.l, 440, 431, 130, 32, '#9fd3ff', 900);
      cx.strokeStyle = '#fff'; cx.lineWidth = 7; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(380, 250); cx.lineTo(322, 250); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(306, 250); cx.lineTo(328, 236); cx.lineTo(328, 264); cx.fill();
      this.fit('붓기', 350, 228, 80, 24, '#cfe0ff', 800);
    }
    cx.restore();
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !window.AN3) { cx.restore(); return; }
    this.box({ x: 40, y: 66, w: 1020, h: 78 }, '#22344c', '#ffd60a'); this.fit(Q.wall ? '같은 시간에 영양소를 더 많이 흡수하는 벽은?' : '이 액을 만나면 어떻게 될까?', 550, 118, 990, 38, '#ffd60a', 900);
    this.scene(performance.now() / 1000);
    const o = this.opts();
    for (let i = 0; i < 2; i++) { const b = this.opt(i), right = r && i === Q.a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 62, b.w - 30, 34, '#fff', 900); }
    this.fit('확신 걸기', 200, 552, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '이제 결과를 골라요' : '먼저 확신을 걸어요', 994, 552, 180, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit('그림은 모형이에요', 550, 606, 700, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.lab = function () {
  const S = LB_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '효소의 짝과 닿는 넓이를 정확하게 확인했어요.' };
  return { pair: { weak: '효소의 짝', hint: '어떤 액에 무슨 효소가 있는지 떠올려요.' }, bile: { weak: '쓸개즙의 일', hint: '쓸개즙은 작은 방울로 나눌 뿐 분해하지 않아요.' }, area: { weak: '닿는 넓이', hint: '주름과 돌기가 많을수록 넓게 닿아요.' } }[top];
};

/* ---------- 동물과 에너지 4차시 · 역류 괴물 물리치기 (반 협동 보스전) ----------
   ▲ 길 · ● 판막 · ■ 생김새, 마지막 한 방 ★ 단면의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 an4-core.js(AN4). */
const BK4_STAT = { road: [0, 0], door: [0, 0], build: [0, 0], fin: [0, 0] };
const BK4_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK4_KIND = ['road', 'door', 'build'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK4_BANK = {
  road: [
    ['대정맥의 혈액이 들어가는 방은?', '우심방', '좌심방', '좌심실', '대정맥은 우심방과 이어져요.'],
    ['폐정맥의 혈액이 들어가는 방은?', '좌심방', '우심방', '우심실', '폐정맥은 좌심방과 이어져요.'],
    ['우심실에서 혈액이 나가는 혈관은?', '폐동맥', '대동맥', '폐정맥', '우심실은 폐동맥으로 내보내요.'],
    ['좌심실에서 혈액이 나가는 혈관은?', '대동맥', '폐동맥', '대정맥', '좌심실은 대동맥으로 내보내요.'],
    ['우심방의 혈액이 다음에 가는 곳은?', '우심실', '좌심방', '대동맥', '같은 쪽 아래 방으로 가요.'],
    ['좌심방의 혈액이 다음에 가는 곳은?', '좌심실', '우심실', '폐동맥', '같은 쪽 아래 방으로 가요.']],
  door: [
    ['판막이 하는 일은?', '거꾸로 흐름을 막는다', '혈액을 만든다', '영양소를 분해한다', '판막은 한쪽으로만 열려요.'],
    ['심실이 조일 때 방 사이 판막은?', '닫힌다', '활짝 열린다', '사라진다', '심방으로 되돌아가지 못하게 닫혀요.'],
    ['심실이 조일 때 동맥 쪽 판막은?', '열린다', '닫혀 있다', '심방으로 옮겨 간다', '혈액이 동맥으로 나갈 수 있게 열려요.'],
    ['심실이 펴질 때 동맥 쪽 판막은?', '닫힌다', '열린다', '녹는다', '나간 혈액이 돌아오지 못해요.'],
    ['판막이 있는 곳은?', '심실과 동맥 사이', '우심실과 좌심실 사이', '좌심방과 우심방 사이', '심방과 심실, 심실과 동맥 사이에 있어요.'],
    ['판막이 잘 닫히지 않으면?', '혈액 일부가 거꾸로 흐른다', '혈액이 모두 없어진다', '심장의 방이 늘어난다', '앞으로 가는 양이 줄어요.']],
  build: [
    ['심장을 주로 이루는 것은?', '근육', '뼈', '이', '근육이 오므라들며 혈액을 밀어요.'],
    ['벽이 가장 두꺼운 방은?', '좌심실', '우심실', '좌심방', '온몸으로 밀어 보내요.'],
    ['벽이 얇고 혈액을 받는 방은?', '심방', '심실', '대동맥', '심방은 정맥에서 받아요.'],
    ['정맥과 이어지는 방은?', '심방', '심실', '심방과 심실 모두 아니다', '심방은 정맥, 심실은 동맥이에요.'],
    ['심장에서 나간 혈액은?', '돌아서 다시 들어온다', '몸에서 모두 써 없어진다', '폐에 모두 쌓인다', '혈액은 돌고 돌아요.'],
    ['왼쪽 방과 오른쪽 방 사이는?', '벽으로 막혀 있다', '판막으로 열린다', '항상 뚫려 있다', '두 쪽의 혈액은 섞이지 않아요.']],
  fin: [
    ['A~D 중 벽이 가장 두꺼운 방은?', 'LV', '', '', '좌심실의 벽이 가장 두꺼워요.'],
    ['A~D 중 대정맥의 혈액을 받는 방은?', 'RA', '', '', '그 사람의 오른쪽 위, 우심방이에요.'],
    ['A~D 중 폐동맥으로 내보내는 방은?', 'RV', '', '', '그 사람의 오른쪽 아래, 우심실이에요.'],
    ['A~D 중 폐정맥의 혈액을 받는 방은?', 'LA', '', '', '그 사람의 왼쪽 위, 좌심방이에요.'],
    ['A~D 중 대동맥으로 내보내는 방은?', 'LV', '', '', '그 사람의 왼쪽 아래, 좌심실이에요.']]
};
const BK4_AT = { RA: [190, 300], LA: [436, 296], RV: [224, 490], LV: [426, 500] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="back"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="back"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const BACK = { gate: true, id: 'back', n: 4, title: '역류 괴물 물리치기', link: '4차시 쉬지 않는 펌프',
  how: '반 전체가 혈액을 거꾸로 흐르게 하려는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 우심실의 혈액이 대동맥으로 간다고 골랐어요. 우심실은 폐동맥, 좌심실은 대동맥으로 내보내요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !BACK._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !BACK._hooked) { BACK._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== BACK._lastHp) { BACK._lastHp = h; BACK._fresh = true; } }); }
    BACK._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (BACK._fresh) { BACK._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 역류 괴물을 물리쳤어요!' : '역류 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (BACK._pracDone) return; BACK._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK4_KIND[(this.team + this.qn) % 3], bank = BK4_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') {   /* 글자 A~D 를 네 방에 섞어 붙임 */
      const keys = ['RA', 'LA', 'RV', 'LV'];
      for (let j = 3; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = keys[j]; keys[j] = keys[k]; keys[k] = t; }
      this.q = { kind, q: a[0], right: a[1], keys, opts: ['A', 'B', 'C', 'D'], ans: keys.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 500 + (i % 2) * 290, y: 300 + Math.floor(i / 2) * 140, w: 270, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK4_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('역류 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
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
    text(b.hp <= 0 ? '역류 괴물을 물리쳤어요!' : '역류 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK4_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK4_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      cx.save(); cx.translate(80, 242); cx.scale(.5, .5); AN4.heart(cx, { t: this.t }); cx.restore();
      q.keys.forEach((key, i) => { const p = BK4_AT[key], x = 80 + p[0] * .5, y = 242 + p[1] * .5;
        cx.beginPath(); cx.arc(x, y, 22, 0, 6.2832); cx.fillStyle = 'rgba(8,12,20,.92)'; cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text('ABCD'[i], x, y + 11, '#fff', 30, 'center'); });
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
window.GAME_REVIEW.back = function () {
  const nm = { road: '혈액의 길', door: '판막', build: '심장의 생김새', fin: '네 방 찾기' },
    tip = { road: '정맥 → 심방 → 심실 → 동맥 차례를 왼쪽·오른쪽 따로 따라가요.', door: '심실이 조일 때와 펴질 때 어느 문이 열리는지 비교해요.', build: '심방은 받고 심실은 보내요. 좌심실 벽이 가장 두꺼워요.', fin: '마주 본 그림에서는 그 사람의 오른쪽이 화면 왼쪽이에요.' };
  let worst = null, wr = 0; Object.keys(BK4_STAT).forEach((k) => { const s = BK4_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '심장의 길과 문을 잘 지켰어요.' };
};

/* ---------- 동물과 에너지 5차시 · 몸속 정체 수사대 (사건 추리: 단서를 적게 열고 정체를 밝힐수록 높은 점수) ----------
   핵심 관계: 생김새와 하는 일을 견주어 후보를 가른다. 어떤 단서를 열어야 후보가 갈리는지 고른다.
   단서 1개로 밝히면 3점, 2개 2점, 3개 이상 1점. 아직 정할 수 없는데 맞히면 1점, 틀리면 −1. 60초, 연습 2사건.
   혈관 사건과 혈액 성분 사건이 번갈아 나온다. 답과 그림은 고른 뒤에만 보인다. 그림은 an5-core.js(AN5) */
const SU_STAT = { vessel: 0, blood: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="vblood"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="vblood"] .ghud,.gm[data-game="vblood"] .ghud *{font-size:30px!important}.gm[data-game="vblood"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="vblood"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="vblood"] .gnote{font-size:24px}.gm[data-game="vblood"] .gside .small{font-size:23px}' +
    '.gm[data-game="vblood"] .gb{min-height:68px;font-size:26px}.gm[data-game="vblood"].playing .ghow{display:none}' +
    '#sc-game[data-game="vblood"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="vblood"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const VBLOOD = { gate: true, id: 'vblood', title: '몸속 정체 수사대', link: '5차시 온몸에 뻗은 길',
  how: '① 필요한 단서만 열어요. ② X의 정체를 골라요. 단서 1개 3점 · 2개 2점 · 3개 이상 1점, 틀리면 −1점.',
  note: '혈관 사건과 혈액 성분 사건이 번갈아 나와요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「알갱이인가」만 열고 골랐더니 후보가 셋이었어요. 다음에는 핵이나 상처 단서를 이어서 열래요.',
  GROUP: {
    vessel: { head: '혈관 X는 무엇일까?', names: ['동맥', '모세혈관', '정맥'],
      clues: [['판막이 있다', [0, 0, 1]], ['벽이 한 겹이다', [0, 1, 0]], ['벽이 두껍고 탄력이 크다', [1, 0, 0]], ['심장에 바로 이어진 것이 있다', [1, 0, 1]]] },
    blood: { head: '혈액 성분 X는 무엇일까?', names: ['혈장', '적혈구', '백혈구', '혈소판'],
      clues: [['알갱이(혈구)이다', [0, 1, 1, 1]], ['주로 물질을 실어 나른다', [1, 1, 0, 0]], ['핵이 있다', [0, 0, 1, 0]], ['상처의 피를 굳게 한다', [0, 0, 0, 1]]] }
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  clue(i) { return { x: 40 + (i % 2) * 340, y: 142 + Math.floor(i / 2) * 150, w: 326, h: 138 }; },
  cand(i) { const n = this.G.names.length, w = (1020 - (n - 1) * 12) / n; return { x: 40 + i * (w + 12), y: 462, w, h: 130 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const M = window.AN5; if (M) { M.rbc(cx, 110, 120, 60, .4, .8); M.wbc(cx, 990, 130, 62, 0); M.plt(cx, 130, 500, 34, 5); M.rbc(cx, 980, 500, 50, -.3, .55); }
    this.box({ x: 210, y: 170, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('몸속 정체 수사대', 550, 278, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 358, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !VBLOOD._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; SU_STAT.vessel = SU_STAT.blood = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = { vessel: [], blood: [] }; this.first = this.prac ? 0 : Math.floor(Math.random() * 2);
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 눌러 열어요.' : '단서를 열고 X의 정체를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t = now / 1000;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '밝혀낸 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (VBLOOD._pracDone) return; VBLOOD._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [];
    this.kind = (this.round + this.first) % 2 ? 'vessel' : 'blood'; this.G = this.GROUP[this.kind];
    const bag = this.bag[this.kind];
    if (!bag.length) { this.G.names.forEach((n, i) => bag.push(i)); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } }
    this.X = bag.pop();
  },
  /* 연 단서와 맞는 후보 */
  fits() { return this.G.names.map((n, i) => i).filter((i) => this.open.every((c) => this.G.clues[c][1][i] === this.G.clues[c][1][this.X])); },
  answer(i) {
    if (!this.open.length) { msg('먼저 단서를 하나 이상 열어요.', 'no'); return; }
    const ok = i === this.X, sure = this.fits().length === 1, n = this.open.length;
    const add = ok ? (sure ? Math.max(1, 4 - n) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else SU_STAT[this.kind]++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 3.6;
    msg(ok ? (sure ? '정답! +' + add + '점' : '맞았지만 아직 확실하지 않았어요. +1점') : 'X는 ' + this.G.names[this.X] + '이었어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.G || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { if (this.open.indexOf(i) < 0) this.open.push(i); msg(this.prac ? '연습 · 후보를 좁혀 골라요.' : '', ''); return; }
    for (let i = 0; i < this.G.names.length; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  pic(x, y) {
    const M = window.AN5, t = this.t || 0, i = this.X;
    if (this.kind === 'vessel') M.cross(cx, x, y, i === 1 ? 62 : 92, ['art', 'cap', 'vein'][i], t);
    else if (i === 0) M.view(cx, 'up', x, y, 92, t); else if (i === 1) M.rbc(cx, x, y, 88, .2, .9); else if (i === 2) M.wbc(cx, x, y, 90, t); else { M.plt(cx, x - 34, y - 20, 40, 4); M.plt(cx, x + 40, y + 24, 34, 8); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.G || !window.AN5) { cx.restore(); return; }
    this.box({ x: 40, y: 62, w: 1020, h: 66 }, '#22344c', '#ffd60a'); this.fit(this.G.head + ' 필요한 단서만 열어요', 550, 108, 990, 36, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const b = this.clue(i), on = this.open.indexOf(i) >= 0, c = this.G.clues[i], yes = c[1][this.X];
      this.box(b, on ? '#2c2c2e' : '#0a66c2', on ? '#8e8e93' : '#fff');
      this.fit(c[0] + '?', b.x + b.w / 2, b.y + (on ? 46 : 80), b.w - 20, 31, '#fff', 900);
      if (on) this.fit(yes ? '○ 그렇다' : '× 아니다', b.x + b.w / 2, b.y + 108, b.w - 20, 42, yes ? '#7cf29a' : '#ffb4a8', 900);
    }
    this.box({ x: 728, y: 142, w: 332, h: 288 }, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
    if (this.res) { this.pic(894, 268); this.fit(this.G.names[this.X], 894, 412, 300, 38, '#ffd60a', 900); }
    else { this.fit('X', 894, 328, 200, 140, 'rgba(255,255,255,.4)', 900); this.fit('정체는 고른 뒤에', 894, 400, 300, 28, 'rgba(255,255,255,.6)', 700); }
    for (let i = 0; i < this.G.names.length; i++) {
      const b = this.cand(i), r = this.res, right = r && i === this.X, wrong = r && i === r.i && !r.ok;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.G.names[i], b.x + b.w / 2, b.y + 80, b.w - 20, 42, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.vblood = function () {
  const S = SU_STAT;
  if (!S.vessel && !S.blood) return { hint: '단서를 잘 골라 정체를 밝혔어요.' };
  return S.vessel >= S.blood ? { weak: '혈관의 생김새', hint: '벽의 두께와 판막이 있는지를 비교해요.' } : { weak: '혈액 성분의 일', hint: '나르기, 지키기, 굳히기 중 누구의 일인지 비교해요.' };
};

/* ---------- 동물과 에너지 6차시 · 적혈구 특급 배송 (손맛 조준: 꾹 누르는 동안 적혈구가 순환 길을 가고, 손을 떼면 멈춤) ----------
   핵심 관계: 혈액이 지나는 차례와 각 곳에서 하는 일·산소의 많고 적음. 첫 번에 맞히면 3점, 두 번째 1점.
   이름표와 산소의 양은 답한 뒤에만 보임. 60초, 연습 2건. 그림은 an6-core.js(AN6) */
const RG_STAT = { order: 0, job: 0, oxy: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="rbcgo"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="rbcgo"] .ghud,.gm[data-game="rbcgo"] .ghud *{font-size:30px!important}.gm[data-game="rbcgo"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="rbcgo"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="rbcgo"] .gnote{font-size:24px}.gm[data-game="rbcgo"] .gside .small{font-size:23px}' +
    '.gm[data-game="rbcgo"] .gb{min-height:68px;font-size:26px}.gm[data-game="rbcgo"].playing .ghow{display:none}' +
    '#sc-game[data-game="rbcgo"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="rbcgo"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RBCGO = { gate: true, id: 'rbcgo', title: '적혈구 특급 배송', link: '6차시 돌아오는 두 갈래 길',
  how: '① 주문을 읽어요. ② 화면을 꾹 누르면 적혈구가 길을 따라가요. ③ 알맞은 곳에서 손을 떼요. 첫 번에 맞히면 3점, 두 번째는 1점.',
  note: '길은 한쪽으로만 가요. 지나쳤으면 한 바퀴 더 돌면 돼요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 폐동맥에 가야 하는데 폐정맥에서 뗐어요. 동맥은 심장에서 나가는 쪽이라는 것을 먼저 생각할게요.',
  /* [도착할 곳, 주문, 유형] */
  POOL: [
    ['pv', '산소를 받은 혈액이 심장으로 가는 혈관', 'oxy'], ['pa', '산소가 적은 혈액이 흐르는 동맥', 'oxy'], ['pv', '산소가 많은 혈액이 흐르는 정맥', 'oxy'],
    ['body', '세포에 산소와 영양소를 건네는 곳', 'job'], ['lung', '이산화 탄소를 내보내고 산소를 받는 곳', 'job'],
    ['ra', '온몸순환이 끝나는 방', 'order'], ['la', '허파순환이 끝나는 방', 'order'], ['lv', '온몸순환이 시작되는 방', 'order'], ['rv', '허파순환이 시작되는 방', 'order'],
    ['ao', '좌심실 바로 다음에 지나는 혈관', 'order'], ['pa', '우심실 바로 다음에 지나는 혈관', 'order'], ['vc', '온몸의 모세혈관 바로 다음에 지나는 혈관', 'order']
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  /* 주문 글을 두세 줄로 */
  wrapText(s, x, y, mw, px) { cx.font = '900 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const words = s.split(' '), L = ['']; words.forEach((w) => { const t = (L[L.length - 1] + ' ' + w).trim(); if (cx.measureText(t).width > mw && L[L.length - 1]) L.push(w); else L[L.length - 1] = t; }); L.forEach((t, i) => this.fit(t, x, y + i * px * 1.4, mw, px, '#fff', 900)); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const M = window.AN5; if (M) { M.rbc(cx, 110, 120, 60, .4, .8); M.rbc(cx, 990, 130, 52, -.5, .7); M.rbc(cx, 130, 500, 40, 1, .9); M.rbc(cx, 980, 500, 64, -.3, .55); }
    this.box({ x: 210, y: 170, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('적혈구 특급 배송', 550, 278, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 358, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RBCGO._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; RG_STAT.order = RG_STAT.job = RG_STAT.oxy = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.last = null;
    this.p = window.AN6.BY.lv.s0 + 40; this.next(); msg(this.prac ? '연습이에요(기록 없음). 꾹 눌렀다 떼요.' : '꾹 누르면 가고, 떼면 도착이에요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t = now / 1000;
      if (this.hold) { const s = window.AN6.segAt(this.p); const v = (s.s1 - s.s0) / s.dur, d = v * dt; this.p = window.AN6.wrap(this.p + d); this.moved += d; }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { const again = !this.res.ok && this.tries < 2; if (again) this.res = null; else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } msg(again ? '한 번 더! 지금 자리에서 다시 눌러요.' : ''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 배송 ' + this.hit + '건'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RBCGO._pracDone) return; RBCGO._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.tries = 0; this.hold = false; this.moved = 0;
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    const here = window.AN6.segAt(this.p).k; let i = this.bag.length - 1; while (i > 0 && this.bag[i][0] === here) i--;
    this.Q = this.bag.splice(i, 1)[0];
  },
  down() { if (this.done || !this.Q || this.res) return; this.hold = true; this.moved = 0; },
  up() {
    if (!this.hold) return; this.hold = false; if (this.done || this.moved < 8) return;
    const D = window.AN6, got = D.segAt(this.p), want = D.BY[this.Q[0]], ok = got.k === want.k; this.tries++;
    const add = ok ? (this.tries === 1 ? 3 : 1) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else RG_STAT[this.Q[2]]++; }
    this.res = { ok, got, want }; this.pause = ok ? 2 : this.tries < 2 ? 1.6 : 3;
    msg(ok ? '배송 완료! +' + add + '점 · ' + want.n : this.tries < 2 ? '여기는 ' + got.n + '이에요. 다시 생각해요.' : '정답은 ' + want.n + '이에요. 노란 곳을 봐요.', ok ? 'ok' : 'no');
  },
  draw() {
    const D = window.AN6, k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '배송 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !D) { cx.restore(); return; }
    cx.save(); cx.translate(20, 58); cx.scale(.735, .735); D.diagram(cx, { t: this.t || 0 });
    const show = r && (r.ok || this.tries >= 2);
    if (show) { D.trail(cx, r.want.s0, r.want.s1, 18, .95); cx.save(); cx.globalAlpha = .9; const a = D.at((r.want.s0 + r.want.s1) / 2); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 7; cx.beginPath(); cx.arc(a[0], a[1], 36 + 4 * Math.sin((this.t || 0) * 5), 0, 6.2832); cx.stroke(); cx.restore(); }
    const q = D.at(this.p); window.AN5.rbc(cx, q[0], q[1], 23, 0, .85);
    cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(q[0], q[1], 28, 0, 6.2832); cx.stroke();
    if (r) { window.AN4.name(cx, r.got.n, r.got.at[0], r.got.at[1], 34, '#fff', r.ok ? '#7cf29a' : '#ff9d8f'); if (show && !r.ok) window.AN4.name(cx, r.want.n, r.want.at[0], r.want.at[1], 34, '#ffd60a', '#ffd60a'); }
    cx.restore();
    this.box({ x: 600, y: 66, w: 480, h: 280 }, '#22344c', '#ffd60a');
    this.fit('📦 이곳에 배달해요', 840, 118, 440, 30, '#ffd60a', 900);
    this.wrapText(Q[1], 840, 184, 430, 40);
    this.box({ x: 600, y: 368, w: 480, h: 130 }, this.hold ? '#0a66c2' : '#1c2d45', this.hold ? '#fff' : '#9fb6d6');
    this.fit(this.hold ? '가는 중… 떼면 멈춰요' : '화면을 꾹 누르면 출발', 840, 446, 450, 34, '#fff', 900);
    if (r) this.fit(r.ok ? '✓ 배송 완료' : this.tries < 2 ? '✗ 여기가 아니에요' : '노란 동그라미가 정답', 840, 552, 440, 34, r.ok ? '#7cf29a' : '#ffb4a8', 900);
    this.fit('그림은 모형이에요', 840, 604, 440, 22, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rbcgo = function () {
  const S = RG_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '두 갈래 길의 차례를 정확하게 따라갔어요.' };
  return { order: { weak: '길의 차례', hint: '심실에서 나가 동맥·모세혈관·정맥을 지나 심방으로 와요.' }, job: { weak: '하는 일', hint: '주고받는 일은 모세혈관에서 일어나요.' }, oxy: { weak: '산소의 양', hint: '폐를 지난 직후부터 온몸에 닿기 전까지 산소가 많아요.' } }[top];
};

/* ---------- 동물과 에너지 7차시 · 어느 쪽으로? 확신 걸기 (확신 1·2·3을 걸고 알갱이가 주로 건너가는 쪽을 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 기체는 많은 쪽에서 적은 쪽으로 퍼지고, 넓게 닿을수록 많이 오간다. 60초, 연습 2장면.
   그림은 an7-core.js(AN7). 결과는 답한 뒤에만 보임 */
const GB_STAT = { count: 0, place: 0, area: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gasbet"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gasbet"] .ghud,.gm[data-game="gasbet"] .ghud *{font-size:30px!important}.gm[data-game="gasbet"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gasbet"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gasbet"] .gnote{font-size:24px}.gm[data-game="gasbet"] .gside .small{font-size:23px}' +
    '.gm[data-game="gasbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="gasbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="gasbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gasbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GASBET = { gate: true, id: 'gasbet', title: '어느 쪽으로? 확신 걸기', link: '7차시 숨이 닿는 곳',
  how: '① 얇은 벽 양쪽을 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 장면은 연습이에요.',
  note: '입자 수가 보이면 수를, 안 보이면 그곳이 어디인지를 보고 생각해요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 조직세포 쪽에 산소가 더 많다고 생각해서 틀렸어요. 세포는 산소를 계속 쓰니까 적다는 것을 먼저 떠올릴게요.',
  /* l·r: 양쪽 이름, g: 기체, n: 보이는 알갱이 수(없으면 숨김), h: 실제 곳의 [왼,오] 수, a: 0 왼→오, 1 오→왼, 2 치우치지 않음 */
  POOL: [
    { l: '허파꽈리', r: '폐의 모세혈관', g: 'o', h: [12, 4], a: 0, k: 'place', why: '들이쉰 공기가 든 허파꽈리에 산소가 더 많아요.' },
    { l: '허파꽈리', r: '폐의 모세혈관', g: 'c', h: [3, 11], a: 1, k: 'place', why: '온몸을 돌고 온 혈액에 이산화 탄소가 더 많아요.' },
    { l: '온몸의 모세혈관', r: '조직세포', g: 'o', h: [12, 4], a: 0, k: 'place', why: '세포는 산소를 계속 써서 산소가 적어요.' },
    { l: '온몸의 모세혈관', r: '조직세포', g: 'c', h: [3, 11], a: 1, k: 'place', why: '세포에서 이산화 탄소가 계속 생겨요.' },
    { l: '조직세포', r: '온몸의 모세혈관', g: 'o', h: [4, 12], a: 1, k: 'place', why: '산소는 혈액에서 세포 쪽으로 가요.' },
    { l: '폐의 모세혈관', r: '허파꽈리', g: 'c', h: [11, 3], a: 0, k: 'place', why: '이산화 탄소는 혈액에서 허파꽈리로 가요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'o', n: [4, 13], a: 1, k: 'count', why: '많은 B쪽에서 적은 A쪽으로 가는 입자가 더 많아요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'c', n: [14, 5], a: 0, k: 'count', why: '많은 A쪽에서 적은 B쪽으로 가는 입자가 더 많아요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'o', n: [9, 9], a: 2, k: 'count', why: '양쪽이 같으면 오가는 수가 비슷해 치우치지 않아요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'c', n: [2, 10], a: 1, k: 'count', why: '많은 B쪽에서 적은 A쪽으로 퍼져요.' },
    { l: 'A 쪽', r: 'B 쪽', g: 'o', n: [15, 7], a: 0, k: 'count', why: '많은 A쪽에서 적은 B쪽으로 퍼져요.' },
    { area: [7, 1], a: 0, k: 'area', why: '작게 나뉜 A가 닿는 넓이가 더 넓어요.' },
    { area: [3, 19], a: 1, k: 'area', why: '더 잘게 나뉜 B가 닿는 넓이가 더 넓어요.' },
    { area: [19, 7], a: 0, k: 'area', why: '더 잘게 나뉜 A가 닿는 넓이가 더 넓어요.' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 40 + i * 345, y: 418, w: 330, h: 84 }; },
  bet(i) { return { x: 240 + i * 190, y: 520, w: 170, h: 62 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const M = window.AN7; if (M) [[90, 110, 'o'], [150, 500, 'c'], [1000, 130, 'c'], [970, 490, 'o'], [120, 300, 'o'], [990, 310, 'c']].forEach((a) => M.gas(cx, a[0], a[1], a[2], 26));
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('어느 쪽으로? 확신 걸기', 550, 298, 640, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GASBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in GB_STAT) GB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GASBET._pracDone) return; GASBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 6 : 0]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  opts() { return this.Q.area ? ['A가 더 많이', 'B가 더 많이', '똑같이'] : ['→ 오른쪽으로', '← 왼쪽으로', '치우치지 않음']; },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else GB_STAT[Q.k]++; }
    this.res = { ok, i, t: 0 }; this.pause = ok ? 2.8 : 4.4;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 3; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene(t) {
    const M = window.AN7, Q = this.Q, r = this.res;
    if (Q.area) {
      [0, 1].forEach((i) => { const x = 300 + i * 500, n = Q.area[i]; this.box({ x: x - 240, y: 140, w: 480, h: 236 }, '#14263a', 0); M.shape(cx, x, 264, 100, n, 0);
        this.box({ x: x - 228, y: 150, w: 54, h: 48 }, '#ffd60a', 0); this.fit(i ? 'B' : 'A', x - 201, 186, 44, 34, '#000', 900); });
      this.fit('바깥 크기는 같아요', 550, 404, 240, 24, '#cfe0ff', 700); return;
    }
    const num = Q.n || Q.h, side = (i) => {
      const x = i ? 570 : 40, col = /모세혈관/.test(i ? Q.r : Q.l) ? '#5a1c24' : /조직/.test(i ? Q.r : Q.l) ? '#6a4a35' : /허파/.test(i ? Q.r : Q.l) ? '#2f567a' : '#22344c';
      this.box({ x, y: 150, w: 490, h: 250 }, col, 'rgba(255,255,255,.35)'); this.fit(i ? Q.r : Q.l, x + 245, 196, 460, 36, '#fff', 900);
      if (Q.n || r) for (let j = 0; j < num[i]; j++) M.gas(cx, x + 62 + (j % 5) * 90 + Math.sin(t * 2 + j + i) * 7, 242 + Math.floor(j / 5) * 52 + Math.cos(t * 1.7 + j) * 6, Q.g, 17);
      else this.fit('?', x + 245, 336, 100, 90, 'rgba(255,255,255,.5)', 900);
    };
    side(0); side(1);
    this.box({ x: 537, y: 150, w: 26, h: 250 }, '#f4a9ab', '#8e3d4e');
    if (r && Q.a < 2) { const u = (r.t * .7) % 1, x1 = Q.a ? 760 : 340, x2 = Q.a ? 340 : 760;
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(x1, 388); cx.lineTo(x2 - (Q.a ? -20 : 20), 388); cx.stroke(); cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(x2, 388); cx.lineTo(x2 + (Q.a ? 26 : -26), 375); cx.lineTo(x2 + (Q.a ? 26 : -26), 401); cx.fill();
      M.gas(cx, x1 + (x2 - x1) * u, 364, Q.g, 17); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res; if (!Q || !window.AN7) { cx.restore(); return; }
    this.box({ x: 40, y: 58, w: 1020, h: 68 }, '#22344c', '#ffd60a'); this.fit(Q.area ? '같은 시간에 산소를 더 많이 받아들이는 폐 모형은?' : (Q.g === 'o' ? '산소' : '이산화 탄소') + ' 입자는 주로 어느 쪽으로 건너갈까?', 550, 104, 990, 36, '#ffd60a', 900);
    this.scene(performance.now() / 1000);
    const o = this.opts();
    for (let i = 0; i < 3; i++) { const b = this.opt(i), right = r && i === Q.a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 54, b.w - 24, 34, '#fff', 900); }
    this.fit('확신 걸기', 130, 562, 190, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 42, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '이제 답을 골라요' : '먼저 확신을 걸어요', 930, 562, 240, 28, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit(Q.area ? '평면 그림으로 나타낸 모형이에요' : '입자 수는 비교하기 위한 모형이에요', 550, 608, 700, 22, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gasbet = function () {
  const S = GB_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '많은 쪽과 적은 쪽을 정확하게 비교했어요.' };
  return { count: { weak: '많은 쪽과 적은 쪽', hint: '입자가 많은 쪽에서 적은 쪽으로 퍼져요.' }, place: { weak: '어디에 더 많은지', hint: '들이쉰 공기에는 산소가, 세포 곁에는 이산화 탄소가 많아요.' }, area: { weak: '닿는 넓이', hint: '잘게 나뉠수록 벽이 넓어요.' } }[top];
};

/* ---------- 동물과 에너지 8차시 · 숨 조종실 (손맛 조준: 고무막, 또는 가로막과 갈비뼈를 끌어 맞춰 놓고 [확인]) ----------
   3점: 방향과 크기가 모두 맞음, 1점: 방향만 맞음. 3점이 아니면 한 번 더(−1점). 60초, 연습 2문제.
   그림은 an8-core.js(AN8). 풍선·가슴의 변화는 [확인]을 누른 뒤에만 보임 */
const BR_STAT = { dir: 0, amt: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="breath"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="breath"] .ghud,.gm[data-game="breath"] .ghud *{font-size:30px!important}.gm[data-game="breath"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="breath"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="breath"] .gnote{font-size:24px}.gm[data-game="breath"] .gside .small{font-size:23px}' +
    '.gm[data-game="breath"] .gb{min-height:68px;font-size:26px}.gm[data-game="breath"].playing .ghow{display:none}' +
    '#sc-game[data-game="breath"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="breath"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const BREATH = { gate: true, id: 'breath', title: '숨 조종실', link: '8차시 숨이 드나드는 까닭',
  how: '① 주문을 읽어요. ② 모형의 고리, 또는 가로막과 갈비뼈 손잡이를 끌어 맞춰요. ③ [확인]을 눌러요. 방향과 크기가 맞으면 3점, 방향만 맞으면 1점. 3점이 아니면 한 번 더 할 수 있어요. 첫 두 문제는 연습이에요.',
  note: '먼저 어느 쪽으로 움직일지, 그다음 얼마나 움직일지 생각해요. 60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 내쉴 때 가로막을 아래로 내려서 틀렸어요. 내쉴 때는 흉강이 작아져야 하니까 가로막이 올라간다는 것을 먼저 떠올릴게요.',
  /* v: 목표. + 는 들숨 쪽, - 는 날숨 쪽. 크기 .85 = 크게, .4 = 조금 */
  POOL: [
    { m: 1, v: .85, s: '풍선에 공기가 많이 들어오게!' }, { m: 1, v: .4, s: '풍선에 공기가 조금 들어오게!' },
    { m: 1, v: -.85, s: '풍선에서 공기가 많이 나가게!' }, { m: 1, v: -.4, s: '풍선에서 공기가 조금 나가게!' },
    { m: 0, v: .85, s: '숨을 크게 들이쉬게!' }, { m: 0, v: .4, s: '숨을 살짝 들이쉬게!' },
    { m: 0, v: -.85, s: '숨을 크게 내쉬게!' }, { m: 0, v: -.4, s: '숨을 살짝 내쉬게!' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  OK: { x: 700, y: 500, w: 330, h: 86 },
  SL: [{ x: 775, col: '#ffd60a', name: '가로막', up: 1 }, { x: 955, col: '#7cf29a', name: '갈비뼈', up: -1 }],
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    for (let i = 0; i < 26; i++) { const x = 70 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*960), y = i % 2 ? 60 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*100) : 460 + (i * 53) % 120; cx.fillStyle = 'rgba(200,232,255,.45)'; cx.beginPath(); cx.arc(x, y, 5 + (i % 4) * 2, 0, 7); cx.fill(); }
    this.box({ x: 250, y: 190, w: 600, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('숨 조종실', 550, 298, 560, 70, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 540, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !BREATH._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; BR_STAT.dir = BR_STAT.amt = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 노란 고리를 끌고 [확인]!' : '주문대로 맞추고 [확인]을 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt;
        if (this.pause <= 0) { if (this.res.again) { this.res = null; this.a = [0, 0]; msg('한 번 더 맞춰 봐요. (−1점)', ''); } else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '3점을 받은 주문 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (BREATH._pracDone) return; BREATH._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.a = [0, 0]; this.tries = 0; this.best = 0; this.drag = null;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 6]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  answer() {
    const Q = this.Q, vals = Q.m ? [this.a[0]] : this.a;
    if (vals.some((v) => Math.abs(v) < .1)) { msg(Q.m ? '먼저 고리를 끌어 움직여요.' : '가로막과 갈비뼈를 둘 다 움직여요.', 'no'); return; }
    const dirOk = vals.every((v) => v * Q.v > 0), amtOk = dirOk && vals.every((v) => Math.abs(v - Q.v) <= .22);
    const pts = amtOk ? 3 : dirOk ? 1 : 0, got = Math.max(0, pts - (this.tries ? 1 : 0)), add = Math.max(0, got - this.best);
    this.best = Math.max(this.best, got); this.tries++;
    if (!this.prac) { this.score += add; if (amtOk) this.hit++; else BR_STAT[dirOk ? 'amt' : 'dir']++; }
    const again = !amtOk && this.tries < 2;
    this.res = { t: 0, pts, again }; this.pause = amtOk ? 2.4 : 3.2;
    const why = Q.v > 0 ? '들숨: 가로막은 아래로, 갈비뼈는 위로.' : '날숨: 가로막은 위로, 갈비뼈는 아래로.';
    const whyM = Q.v > 0 ? '고무막을 당기면 병 속 공간이 커져요.' : '고무막을 밀면 병 속 공간이 작아져요.';
    msg(amtOk ? '딱 맞아요! +' + add + '점' : dirOk ? '방향은 맞아요. 크기를 ' + (Math.abs(vals.reduce((s, v) => s + Math.abs(v), 0) / vals.length) > Math.abs(Q.v) ? '줄여' : '키워') + ' 봐요.' + (add ? ' +' + add + '점' : '') : (Q.m ? whyM : why), amtOk ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), b = this.OK;
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.answer(); return; }
    if (this.Q.m) { if (p.x > 60 && p.x < 640 && p.y > 140) this.drag = { i: 0, y: p.y, v: this.a[0] }; }
    else for (let i = 0; i < 2; i++) if (Math.abs(p.x - this.SL[i].x) < 75 && p.y > 160 && p.y < 490) { this.drag = { i }; this.move(e); }
  },
  move(e) {
    const g = this.drag; if (!g || this.res || this.done) return; const p = this.p(e), cl = (v) => Math.max(-1, Math.min(1, v));
    if (this.Q.m) this.a[0] = cl(g.v + (p.y - g.y) / 140);
    else this.a[g.i] = cl(this.SL[g.i].up * (p.y - 335) / 130);
  },
  up() { this.drag = null; },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res, D = window.AN8; if (!Q || !D) { cx.restore(); return; }
    this.box({ x: 40, y: 58, w: 1020, h: 68 }, '#22344c', '#ffd60a'); this.fit((Q.m ? '모형 · ' : '우리 몸 · ') + Q.s, 550, 105, 990, 40, '#ffd60a', 900);
    const t = performance.now() / 1000, u = r ? Math.min(1, r.t / 1.1) : 0, ease = u * u * (3 - 2 * u), moving = r && u < 1;
    this.box({ x: 40, y: 140, w: 600, h: 466 }, '#101f30', 0);
    if (Q.m) {
      const m = this.a[0];
      /* 확인 전에는 고무막만 움직이고 풍선은 가려 둠 */
      cx.save(); cx.translate(184, 142); cx.scale(.68, .68); D.bottle(cx, r ? m * ease : m, { hide: !r, flow: moving ? (m > 0 ? 1 : -1) : 0, t }); cx.restore();
      this.box({ x: 700, y: 180, w: 330, h: 260 }, '#14263a', 0);
      this.fit('노란 고리를', 865, 260, 300, 38, '#fff', 900); this.fit('위아래로 끌어요', 865, 316, 300, 38, '#fff', 900); this.fit('↕', 865, 400, 80, 60, '#ffd60a', 900);
    } else {
      const d = r ? this.a[0] * ease : 0, rb = r ? this.a[1] * ease : 0;
      cx.save(); cx.translate(340 - 320 * .9, 150 - 234 * .9); cx.scale(.9, .9); cx.beginPath(); cx.rect(100, 234, 440, 500); cx.clip();
      D.chest(cx, { d: .5 + .5 * d, r: .5 + .5 * rb }); cx.restore();
      if (moving) { const dir = Q.v > 0 ? 1 : -1, f = (this.a[0] + this.a[1]) / 2; for (let i = 0; i < 5; i++) { const v = (i / 5 + t * .6) % 1; cx.fillStyle = 'rgba(200,232,255,.95)'; cx.beginPath(); cx.arc(100, 180 + (f > 0 ? v : 1 - v) * 130, 8, 0, 7); cx.fill(); } this.fit('공기', 95, 340, 90, 28, '#cfe0ff', 900); this.fit(f > 0 ? '들어옴' : '나감', 95, 376, 90, 28, '#cfe0ff', 900); }
      else if (r) { this.fit('공기', 95, 340, 90, 28, '#cfe0ff', 900); this.fit((this.a[0] + this.a[1]) > 0 ? '들어옴' : '나감', 95, 376, 90, 28, '#cfe0ff', 900); }
      for (let i = 0; i < 2; i++) {
        const s = this.SL[i], x = s.x, y = 335 + s.up * this.a[i] * 130;
        this.fit(s.name, x, 172, 160, 32, s.col, 900);
        cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 12; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x, 205); cx.lineTo(x, 465); cx.stroke();
        cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x - 24, 335); cx.lineTo(x + 24, 335); cx.stroke();
        cx.fillStyle = s.col; cx.beginPath(); cx.arc(x, y, 30, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.stroke();
        this.fit('위', x + 58, 214, 50, 24, '#cfe0ff', 800); this.fit('아래', x + 62, 464, 60, 24, '#cfe0ff', 800);
      }
    }
    const b = this.OK; this.box(b, r ? (r.pts === 3 ? '#1f7a44' : '#5a3a20') : '#0A84FF', '#fff'); this.fit(r ? (r.pts === 3 ? '✓ 3점' : r.pts === 1 ? '방향만 맞음' : '✗ 다시 생각') : '확인', b.x + b.w / 2, b.y + 56, b.w - 20, 40, '#fff', 900);
    this.fit('과장', 90, 590, 90, 22, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.breath = function () {
  if (!BR_STAT.dir && !BR_STAT.amt) return { hint: '방향과 크기를 모두 잘 맞췄어요.' };
  return BR_STAT.dir >= BR_STAT.amt ? { weak: '움직이는 방향', hint: '들숨은 흉강이 커지는 쪽이에요. 가로막은 아래로, 갈비뼈는 위로.' } : { weak: '움직이는 크기', hint: '흉강의 부피가 많이 변할수록 공기가 많이 드나들어요.' };
};

/* ---------- 동물과 에너지 9차시 · 노폐물 괴물 몰아내기 (반 협동 보스전) ----------
   ▲ 기관 · ● 세 과정 · ■ 물질의 길, 마지막 한 방 ★ 모식도의 A~D 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 그림은 an9-core.js(AN9). */
const BK9_STAT = { organ: [0, 0], step: [0, 0], stuff: [0, 0], fin: [0, 0] };
const BK9_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const BK9_KIND = ['organ', 'step', 'stuff'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const BK9_BANK = {
  organ: [
    ['오줌을 만드는 기관은?', '콩팥', '방광', '간', '콩팥의 네프론에서 만들어요.'],
    ['오줌을 모아 두는 곳은?', '방광', '콩팥', '요도', '방광에 모였다가 나가요.'],
    ['콩팥에서 방광으로 가는 길은?', '오줌관', '요도', '세뇨관', '오줌관을 지나 방광에 모여요.'],
    ['방광에서 몸 밖으로 나가는 길은?', '요도', '오줌관', '큰창자', '요도를 통해 나가요.'],
    ['암모니아를 요소로 바꾸는 곳은?', '간', '콩팥', '방광', '간에서 만들고 콩팥이 내보내요.'],
    ['콩팥이 있는 곳은?', '허리의 등 쪽', '가슴의 앞쪽', '배꼽 바로 앞', '좌우에 한 개씩, 등 쪽에 있어요.']],
  step: [
    ['토리에서 보먼주머니로 걸러지는 것은?', '여과', '재흡수', '분비', '작은 물질이 걸러지는 것이 여과예요.'],
    ['세뇨관에서 모세혈관으로 가는 것은?', '재흡수', '여과', '분비', '필요한 것이 되돌아가요.'],
    ['모세혈관에서 세뇨관으로 가는 것은?', '분비', '여과', '재흡수', '남은 노폐물을 더 내보내요.'],
    ['네프론을 이루지 않는 것은?', '방광', '토리', '세뇨관', '토리·보먼주머니·세뇨관이 네프론이에요.'],
    ['토리를 감싸는 주머니는?', '보먼주머니', '콩팥깔때기', '방광', '토리를 컵처럼 감싸요.'],
    ['실뭉치처럼 뭉친 모세혈관은?', '토리', '세뇨관', '오줌관', '토리에서 여과가 일어나요.']],
  stuff: [
    ['건강할 때 토리에서 빠져나가지 않는 것은?', '단백질', '포도당', '요소', '단백질과 혈구는 커서 남아요.'],
    ['여과되었다가 모두 재흡수되는 것은?', '포도당', '요소', '단백질', '아미노산도 모두 돌아가요.'],
    ['여과된 물은 세뇨관에서?', '대부분 재흡수된다', '모두 오줌이 된다', '요소로 바뀐다', '약 99 %가 되돌아가요.'],
    ['오줌에서 혈액보다 훨씬 진해진 것은?', '요소', '단백질', '포도당', '물이 되돌아가 요소가 진해져요.'],
    ['건강한 사람의 오줌에 거의 없는 것은?', '포도당', '물', '요소', '모두 재흡수되기 때문이에요.'],
    ['여과된 요소는 세뇨관에서?', '일부만 재흡수된다', '모두 재흡수된다', '단백질이 된다', '남은 요소는 오줌으로 나가요.']],
  fin: [
    ['A~D 중 여과된 액체가 처음 모이는 곳은?', 'B', '', '', '보먼주머니예요.'],
    ['A~D 중 모세혈관이 뭉친 곳은?', 'A', '', '', '토리예요.'],
    ['A~D 중 재흡수한 물질이 들어가는 곳은?', 'D', '', '', '세뇨관 둘레의 모세혈관이에요.'],
    ['A~D 중 분비한 물질이 들어가는 곳은?', 'C', '', '', '세뇨관이에요.'],
    ['A~D 중 오줌이 될 액체가 지나는 긴 관은?', 'C', '', '', '세뇨관이에요.']]
};
const BK9_AT = { A: [250, 300], B: [250, 430], C: [700, 540], D: [700, 377] };
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="toxin"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="toxin"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const TOXIN = { gate: true, id: 'toxin', n: 9, title: '노폐물 괴물 몰아내기', link: '9차시 오줌이 만들어지는 길',
  how: '반 전체가 몸에 노폐물을 쌓으려는 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 포도당은 안 걸러진다고 골랐어요. 작아서 걸러지지만 세뇨관에서 모두 재흡수돼요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !TOXIN._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !TOXIN._hooked) { TOXIN._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== TOXIN._lastHp) { TOXIN._lastHp = h; TOXIN._fresh = true; } }); }
    TOXIN._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (TOXIN._fresh) { TOXIN._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 노폐물 괴물을 물리쳤어요!' : '노폐물 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (TOXIN._pracDone) return; TOXIN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : BK9_KIND[(this.team + this.qn) % 3], bank = BK9_BANK[kind];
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
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = BK9_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('노폐물 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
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
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; BK9_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '노폐물 괴물을 물리쳤어요!' : '노폐물 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; BK9_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { BK9_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      cx.save(); cx.translate(16, 250); cx.scale(.44, .44); cx.beginPath(); cx.rect(0, 0, 1120, 745); cx.clip(); AN9.neph(cx, { t: this.t }); cx.restore();
      Object.keys(BK9_AT).forEach((k) => { const x = 16 + BK9_AT[k][0] * .44, y = 250 + BK9_AT[k][1] * .44; cx.fillStyle = 'rgba(8,12,20,.95)'; cx.beginPath(); cx.arc(x, y, 22, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(k, x, y + 11, '#fff', 30, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; BK9_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.toxin = function () {
  const nm = { organ: '기관의 이름', step: '여과·재흡수·분비', stuff: '물질의 길', fin: '모식도 읽기' },
    tip = { organ: '콩팥 → 오줌관 → 방광 → 요도 차례로 떠올려요.', step: '어디에서 어디로 옮겨 가는지 방향을 비교해요.', stuff: '먼저 크기(여과), 그다음 몸에 필요한지(재흡수)를 확인해요.', fin: '실뭉치(토리)를 감싼 컵이 보먼주머니, 이어진 관이 세뇨관이에요.' };
  let worst = null, wr = 0; Object.keys(BK9_STAT).forEach((k) => { const s = BK9_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '오줌이 만들어지는 길을 잘 지켰어요.' };
};

const GAMES = { nutri: NUTRI, parcel: PARCEL, gulp: GULP, lab: LAB, back: BACK, vblood: VBLOOD, rbcgo: RBCGO, gasbet: GASBET, breath: BREATH, toxin: TOXIN }; let G = GAMES[root.dataset.game]; if (!G) return;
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
