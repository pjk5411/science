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
  how: '① 필요한 검사만 열고 증류수와 색을 견주어요. ② 음료 X를 골라요. 검사 1개 3점 · 2개 2점 · 3개 이상 1점, 틀리면 −1점.',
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
    for (let i = 0; i < 4; i++) if (hit(this.test(i))) { const k = this.KEYS[i]; if (this.open.indexOf(k) < 0) this.open.push(k); msg(this.prac ? '연습 · 색을 견주고 후보를 골라요.' : '', ''); return; }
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
  return S.read >= S.pick ? { weak: '색 견주어 읽기', hint: '증류수와 색이 다르면 그 영양소가 있어요.' } : { weak: '검사 고르기', hint: '후보가 둘로 갈리는 검사를 먼저 열어요.' };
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
  ph: '예) 쓸개즙이 지방을 분해한다고 골라서 틀렸어요. 다음에는 흩어 놓는 것과 분해하는 것을 나눠 생각할게요.',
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
    { n: 'fat', l: '쓸개즙', a: 1, k: 'bile', r: 1, t: 1, why: '쓸개즙은 효소가 아니라 방울로 흩어 놓기만 해요.' },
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
  if (!S[top]) return { hint: '효소의 짝과 닿는 넓이를 정확하게 따졌어요.' };
  return { pair: { weak: '효소의 짝', hint: '어떤 액에 무슨 효소가 있는지 떠올려요.' }, bile: { weak: '쓸개즙의 일', hint: '쓸개즙은 흩어 놓을 뿐 분해하지 않아요.' }, area: { weak: '닿는 넓이', hint: '주름과 돌기가 많을수록 넓게 닿아요.' } }[top];
};

const GAMES = { nutri: NUTRI, gulp: GULP, lab: LAB }; let G = GAMES[root.dataset.game]; if (!G) return;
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
