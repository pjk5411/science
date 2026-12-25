/* 전기와 자기 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘 단원 games.js 와 같은 틀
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
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="' + esc(G.ph || '예) 얼음에서는 너무 멀리 가서 미는 속력을 줄여 볼래요. 마찰력이 작으니까요.') + '"></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}
/* ---------- 전기 1차시 마찰 전기 · 끌까? 밀까? ----------
   두 물체의 대전 상태가 주어진다 (전자를 얻음·잃음 또는 (+)·(−)). 다른 종류면 인력, 같은 종류면 척력.
   40초 동안 판정 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 어느 종류인지는 답을 누른 뒤에만 보여 줌 */
const FRIC_O = [['털가죽으로 문지른 에보나이트 막대', -1], ['에보나이트 막대로 문지른 털가죽', 1], ['명주로 문지른 유리막대', 1], ['유리막대로 문지른 명주', -1],
  ['전자를 얻은 풍선', -1], ['전자를 잃은 빨대', 1], ['(+)로 대전된 금속구', 1], ['(−)로 대전된 금속구', -1], ['전자를 잃은 털실', 1], ['전자를 얻은 플라스틱 자', -1]];
const E1 = { gate: true, id: 'fric', n: 1, title: '끌까? 밀까?', link: '1차시 마찰 전기',
  how: '두 물체가 가까이 있어요. 두 물체 사이에 작용하는 전기력이 끌어당기는 힘인지 밀어내는 힘인지 빠르게 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요.',
  ph: '예) 같은 종류의 전하는 서로 밀어내요. 다음에는 두 물체의 전하 종류부터 먼저 확인해 볼래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['끌어당겨요', '밀어내요'].map((n, i) => '<button class="gb" data-r="s' + i + '" style="min-width:170px">' + n + '</button>').join(''); },
  bind() { [0, 1].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { let a, b; do { a = FRIC_O[Math.floor(Math.random() * FRIC_O.length)]; b = FRIC_O[Math.floor(Math.random() * FRIC_O.length)]; } while (a === b || (this.q && this.q[0] === a && this.q[1] === b));
    this.q = [a, b]; this.ans = a[1] === b[1] ? 1 : 0; },
  choose(i) { if (this.done || !this.q) return; const ok = i === this.ans, s = (o) => (o[1] > 0 ? '(+)' : '(−)'); ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, t: performance.now(), txt: '방금 문제 → A ' + s(this.q[0]) + ' · B ' + s(this.q[1]) + ' → ' + (this.ans ? '같은 종류라 밀어내요' : '다른 종류라 끌어당겨요') }; this.next(); },
  wrap(t, x, y) { const sp = t.indexOf(' ', Math.floor(t.length / 2) - 3); if (t.length > 12 && sp > 0) { text(t.slice(0, sp), x, y, '#f5f5f7', 28, 'center'); text(t.slice(sp + 1), x, y + 36, '#f5f5f7', 28, 'center'); } else text(t, x, y + 18, '#f5f5f7', 28, 'center'); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    [[60, 'A'], [W - 460, 'B']].forEach((p, i) => { cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(p[0], 130, 400, 220, 26); cx.fill(); text(p[1], p[0] + 24, 172, '#FFD60A', 30);
      this.wrap(this.q[i][0], p[0] + 200, 236); });
    text('↔', W / 2, 262, '#a1a1a8', 54, 'center');
    if (this.fb && performance.now() - this.fb.t < 1300) { text(this.fb.ok ? '정답!' : '아쉬워요', W / 2, 420, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center'); text(this.fb.txt, W / 2, 462, '#d6d6db', 24, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 530, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 530, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 전기 10차시 전동기와 활용 · 진동판 따라 하기 ----------
   전류 손잡이를 위아래로 끌면 스피커의 코일·진동판이 앞뒤로 움직인다.
   노란 점선(소리 신호가 원하는 위치)에 진동판을 겹친다.
   - 30초 · 기록 = 겹친 정도를 100점 만점으로 · 진동판의 위치는 전류의 세기에 비례 */
const E10 = { gate: true, id: 'follow', n: 10, title: '진동판 따라 하기', link: '10차시 전동기와 생활 속 활용',
  how: '전류 손잡이를 위아래로 끌어 진동판을 노란 점선(목표)에 겹쳐요. 목표가 자석 반대쪽이면 밀고, 자석 쪽이면 당겨야 해요. 어느 극을 만들지 생각해 보세요. 손을 대면 시작해요.',
  note: '기록 기준: 30초 동안 점선에 겹친 정도(100점 만점)예요. 실제 소리는 훨씬 빠르게 떨려요. 여기서는 아주 느리게 보여 줘요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 전류 방향이 바뀌면 진동판이 반대로 움직였어요. 점선이 가운데를 지날 때 손잡이도 가운데를 지나게 할래요.',
  init() { this.h = 0; this.disp = 0; this.run = false; this.hold = false; this.left = 30; this.u = 0; this.sum = 0;
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
      this.disp += (this.h * 34 - this.disp) * Math.min(1, dt * 22);
      if (this.run) { this.left -= dt; this.u += dt; this.sum += Math.max(0, 1 - Math.max(0, Math.abs(this.disp - this.goal()) - 6) / 30) * dt; }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score(), '점선과 겹친 정도예요'); return false; } this.draw(); }); },
  goal() { const u = this.u; return 34 * (1.15 * Math.sin(u * 1.25) + .55 * Math.sin(u * 2.6) * Math.min(1, u / 10)); },
  score() { return Math.min(100, Math.round(this.sum / 30 * 100)); },
  set(e) { const p = pt(e); this.h = Math.max(-2, Math.min(2, (300 - p.y) / 170 * 2)); },
  down(e) { if (this.done) return; this.hold = true; this.run = true; this.set(e); },
  move(e) { if (this.hold && !this.done) this.set(e); },
  up() { this.hold = false; },
  draw() {
    const C = window.EECoil8, M = window.EEMotor10; cx.clearRect(0, 0, W, H); if (!C || !M) return;
    const x0 = 560, y = 300, dir = Math.abs(this.h) < .08 ? 0 : this.h > 0 ? -1 : 1;
    C.magnet(cx, 352, y, 170, 110, true);
    M.speaker(cx, x0, y, this.disp, dir);
    // 목표(노란 점선)는 진동판 위에 그려야 가려지지 않는다
    const gx = x0 + this.goal();
    cx.save(); cx.setLineDash([10, 8]); cx.strokeStyle = '#FFD60A'; cx.lineWidth = 5; cx.beginPath();
    cx.moveTo(gx + 44, y - 58); cx.quadraticCurveTo(gx + 130, y - 90, gx + 190, y - 190);
    cx.moveTo(gx + 44, y + 58); cx.quadraticCurveTo(gx + 130, y + 90, gx + 190, y + 190); cx.stroke(); cx.restore();
    // 위치 눈금 : 노란 고리 = 목표, 흰 점 = 지금 (움직임을 3배로 크게)
    C.line(cx, [[350, 548], [770, 548]], '#4a5b6e', 6); C.line(cx, [[560, 532], [560, 564]], '#9fb0c2', 3);
    text('← 자석 쪽', 278, 555, '#a1a1a8', 20, 'center'); text('반대쪽 →', 840, 555, '#a1a1a8', 20, 'center');
    cx.strokeStyle = '#FFD60A'; cx.lineWidth = 5; cx.beginPath(); cx.arc(560 + this.goal() * 3, 548, 18, 0, 6.2832); cx.stroke();
    C.disc(cx, 560 + this.disp * 3, 548, 10, '#fff');
    // 지금 흘린 전류가 만든 극과 힘
    if (dir) text(dir < 0 ? '코일 N극 : 밀려요' : '코일 S극 : 끌려요', 940, 420, dir < 0 ? '#FF7A6B' : '#6FB0FF', 24, 'center');
    C.box(cx, 103, 130, 14, 340, 7, '#0c141d', '#7d93aa', 2); C.line(cx, [[86, 300], [134, 300]], '#7d93aa', 3);
    C.disc(cx, 110, 300 - this.h / 2 * 170, 30, '#FFD60A', '#fff', 4);
    text('전류 손잡이', 110, 82, '#fff', 24, 'center'); text(Math.abs(this.h).toFixed(1) + ' A', 110, 540, '#64D2FF', 30, 'center');
    const err = Math.abs(this.disp - this.goal());
    text(!this.run ? '손잡이를 끌면 시작!' : err < 10 ? '딱 맞아요!' : err < 24 ? '거의 맞아요' : '점선을 따라가요', 940, 300, err < 10 && this.run ? '#30D158' : '#f5f5f7', 28, 'center');
    text('노란 점선 = 목표 위치', 940, 350, '#FFD60A', 20, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 592, W - 120, 12); cx.fillStyle = this.left < 8 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 592, (W - 120) * this.left / 30, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '점수 <b>' + this.score() + '점</b>');
  } };

/* ---------- 전기 2차시 정전기 유도 · 금속박 각도 맞추기 ----------
   대전체를 끌어 금속판에 가까이 가져가면 금속박이 벌어진다. 점선(목표 각도)에 맞춘 뒤 「고정하기」.
   5단계 · 기록 = 목표와의 각도 차이 합 (작을수록 위) · 각도는 거리에 따라 연속으로 변하는 설명용 모형
   막대의 부호는 처음부터 보이지만, 금속판·금속박이 어떤 전하를 띠는지는 고정한 뒤에만 보여 줌 */
const IND_T = [18, 34, 10, 44, 26], PLX = 400, PLY = 230, PVY = 330, FLEN = 120;
const E2 = { gate: true, id: 'induc', n: 2, title: '금속박 각도 맞추기', link: '2차시 정전기 유도',
  how: '대전된 막대를 손가락으로 끌어 금속판 가까이 가져가 보세요. 가까울수록 금속박이 더 벌어져요. 점선처럼 벌어지면 「고정하기」를 눌러요. 막대는 금속판에 닿지 않아요.',
  note: '기록 기준: 5단계에서 목표 각도와 얼마나 달랐는지를 모두 더한 값이에요. 작을수록 위예요. 각도는 거리에 따른 변화를 보여 주는 모형이에요.',
  ph: '예) 대전체가 가까울수록 금속박이 더 벌어져요. 다음에는 막대를 천천히 움직여 각도를 맞춰 볼래요.',
  better: 'low', fmt: (v) => v + '° 차이',
  ui() { return '<button class="gb" data-r="fix">고정하기</button><button class="gb" data-r="next" style="display:none">다음 단계 →</button>'; },
  bind() { CTL.querySelector('[data-r=fix]').onclick = () => this.fix(); CTL.querySelector('[data-r=next]').onclick = () => this.advance(); },
  init() { this.r = 0; this.err = 0; this.newRound(); },
  newRound() { this.sign = Math.random() < .5 ? 1 : -1; this.tip = { x: 790, y: 110 }; this.ph = 0; this.drag = false; this.res = null; this.th = this.angle();
    CTL.querySelector('[data-r=fix]').style.display = ''; CTL.querySelector('[data-r=next]').style.display = 'none'; msg(''); this.draw(); },
  angle() { const d = Math.hypot(this.tip.x - PLX, this.tip.y - PLY); return 60 * Math.pow(Math.max(0, 1 - (d - 44) / 380), 1.5); },
  place(e) { const q = pt(e); let x = Math.max(40, Math.min(W - 270, q.x)), y = Math.max(70, Math.min(PLY - 30, q.y)), dx = x - PLX, dy = y - PLY, d = Math.hypot(dx, dy);
    if (d < 44) { x = PLX + dx / d * 44; y = PLY + dy / d * 44; } this.tip = { x: x, y: y }; this.th = this.angle(); },
  down(e) { if (this.ph) return; this.drag = true; this.place(e); this.draw(); },
  move(e) { if (this.drag && !this.ph) { this.place(e); this.draw(); } },
  up() { this.drag = false; },
  fix() { if (this.ph || this.done) return; this.ph = 1; const e = Math.round(Math.abs(this.th - IND_T[this.r])); this.err += e; this.res = e;
    msg('금속박은 막대와 같은 종류의 전하를 띠어요. 금속 안의 자유전자가 이동했기 때문이에요. (목표와 ' + e + '° 차이)', e <= 4 ? 'ok' : '');
    CTL.querySelector('[data-r=fix]').style.display = 'none'; const nb = CTL.querySelector('[data-r=next]'); nb.style.display = ''; nb.textContent = this.r + 1 >= IND_T.length ? '결과 보기' : '다음 단계 →'; this.draw(); },
  advance() { this.r++; if (this.r >= IND_T.length) { this.done = true; this.draw(); finish(this.err, '다섯 번의 각도 차이를 모두 더했어요'); return; } this.newRound(); },
  foils(th, col, dash) { cx.strokeStyle = col; cx.lineWidth = dash ? 3 : 8; cx.lineCap = 'round'; cx.setLineDash(dash ? [8, 8] : []);
    [-1, 1].forEach((s) => { const a = th * Math.PI / 180; cx.beginPath(); cx.moveTo(PLX, PVY); cx.lineTo(PLX + s * FLEN * Math.sin(a), PVY + FLEN * Math.cos(a)); cx.stroke(); }); cx.setLineDash([]); },
  draw() {
    cx.clearRect(0, 0, W, H); if (this.r === undefined) return;
    const tx = this.tip.x, ty = this.tip.y; cx.strokeStyle = this.sign > 0 ? '#FF6A3D' : '#64D2FF'; cx.lineWidth = 26; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(tx, ty); cx.lineTo(tx + 230, ty); cx.stroke();
    text(this.sign > 0 ? '(+) 대전체' : '(−) 대전체', tx + 130, ty - 26, '#fff', 24, 'center');
    cx.strokeStyle = '#6e7681'; cx.lineWidth = 5; cx.strokeRect(PLX - 110, 300, 220, 250); cx.fillStyle = 'rgba(120,170,255,.07)'; cx.fillRect(PLX - 110, 300, 220, 250);
    cx.strokeStyle = '#c9ced6'; cx.lineWidth = 10; cx.beginPath(); cx.moveTo(PLX, PLY + 4); cx.lineTo(PLX, PVY); cx.stroke();
    cx.fillStyle = '#d8dde6'; cx.beginPath(); cx.roundRect(PLX - 70, PLY - 14, 140, 18, 8); cx.fill();
    this.foils(IND_T[this.r], '#8a8f98', true); this.foils(this.th, '#FFD60A', false);
    cx.fillStyle = '#c9ced6'; cx.beginPath(); cx.arc(PLX, PVY, 9, 0, 6.2832); cx.fill();
    if (!this.drag && !this.ph && Math.hypot(this.tip.x - 790, this.tip.y - 110) < 1) text('☝ 막대를 끌어 보세요', 910, 190, '#FFD60A', 24, 'center');
    if (this.ph) { const sg = (v) => (v > 0 ? '+' : '−'), c = '#FFD60A';
      text(sg(-this.sign), PLX - 96, PLY - 24, c, 34); text(sg(-this.sign), PLX + 82, PLY - 24, c, 34);
      const a = this.th * Math.PI / 180; [-1, 1].forEach((s) => { for (let k = 1; k <= 2; k++) text(sg(this.sign), PLX + s * (FLEN * k / 2.6) * Math.sin(a) + s * 14, PVY + (FLEN * k / 2.6) * Math.cos(a) + 8, c, 30, 'center'); }); }
    text('점선 = 목표 각도 · 노란 선 = 지금 각도', 60, H - 22, '#a1a1a8', 20);
    hud('<b>' + Math.min(this.r + 1, IND_T.length) + ' / ' + IND_T.length + '단계</b>', '<b>' + Math.round(this.th) + '°</b> → 목표 <b>' + IND_T[this.r] + '°</b>');
  } };

/* ---------- 전기 3차시 전류와 전압 · 불이 켜질까? ----------
   전지·전구·스위치가 들어 있는 회로가 나온다. 전류가 흐를 수 있는 닫힌 회로인지 판단해 「켜져요 / 안 켜져요」.
   40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 전구의 불빛은 답을 누른 뒤에만 보여 줌 */
const CIR = { x0: 250, y0: 150, x1: 850, y1: 400 };
const E3 = { gate: true, id: 'circuit', n: 3, title: '불이 켜질까?', link: '3차시 전류와 전압',
  how: '전지, 전구, 스위치를 도선으로 이은 회로가 나와요. 전구에 불이 켜질지 안 켜질지 빠르게 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 전지·전구·도선은 모두 멀쩡하다고 생각해요.',
  ph: '예) 전지에서 나온 길이 끊기면 불이 안 켜져요. 다음에는 회로가 한 바퀴 이어졌는지부터 확인할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['켜져요', '안 켜져요'].map((n, i) => '<button class="gb" data-r="s' + i + '" style="min-width:170px">' + n + '</button>').join(''); },
  bind() { [0, 1].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { const r = Math.random(), prev = this.q && this.q.kind; let kind = r < .34 ? 'ok' : r < .58 ? 'sw' : r < .84 ? 'gap' : 'nob';
    if (kind === prev && Math.random() < .5) kind = 'ok';
    this.q = { kind: kind, gap: Math.floor(Math.random() * 6), flip: Math.random() < .5 }; this.lit = kind === 'ok'; this.t0 = performance.now(); this.rev = null; },
  choose(i) { if (this.done || !this.q) return; const ok = (i === 0) === this.lit; ok ? this.ok++ : this.no++;
    const why = { ok: '끊김 없는 닫힌 회로라 전류가 흘러요', sw: '스위치가 열려 있어 회로가 끊겼어요', gap: '도선이 끊겨 전류가 흐를 수 없어요', nob: '전지가 없어 전류를 흐르게 할 전압이 없어요' }[this.q.kind];
    this.fb = { ok: ok, t: performance.now(), txt: why, q: this.q }; this.next(); },
  circuit(q, ox, oy, k, reveal) {
    const w = (CIR.x1 - CIR.x0), h = (CIR.y1 - CIR.y0), X = (x) => ox + (x - CIR.x0) * k, Y = (y) => oy + (y - CIR.y0) * k;
    const segs = [[CIR.x0, CIR.y0, CIR.x0 + w * .5 - 30, CIR.y0], [CIR.x0 + w * .5 + 30, CIR.y0, CIR.x1, CIR.y0], [CIR.x1, CIR.y0, CIR.x1, CIR.y0 + h * .35], [CIR.x1, CIR.y0 + h * .65, CIR.x1, CIR.y1],
      [CIR.x1, CIR.y1, CIR.x0, CIR.y1], [CIR.x0, CIR.y1, CIR.x0, CIR.y0 + h * .65], [CIR.x0, CIR.y0 + h * .35, CIR.x0, CIR.y0]];
    const gapAt = q.kind === 'gap' ? [0, 1, 3, 4, 5, 6][q.gap] : -1;
    cx.lineCap = 'round'; cx.lineWidth = 6 * k; cx.strokeStyle = '#d0d4da';
    segs.forEach((s, i) => { if (i === gapAt) { const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2, dx = (s[2] - s[0]) / 2, dy = (s[3] - s[1]) / 2, f = .12;
      cx.beginPath(); cx.moveTo(X(s[0]), Y(s[1])); cx.lineTo(X(mx - dx * f), Y(my - dy * f)); cx.stroke(); cx.beginPath(); cx.moveTo(X(mx + dx * f), Y(my + dy * f)); cx.lineTo(X(s[2]), Y(s[3])); cx.stroke(); }
      else { cx.beginPath(); cx.moveTo(X(s[0]), Y(s[1])); cx.lineTo(X(s[2]), Y(s[3])); cx.stroke(); } });
    // 전구 (위쪽 가운데)
    const bx = X(CIR.x0 + w * .5), by = Y(CIR.y0), on = reveal && q.kind === 'ok';
    if (on) { const g = cx.createRadialGradient(bx, by, 4, bx, by, 80 * k); g.addColorStop(0, 'rgba(255,214,10,.75)'); g.addColorStop(1, 'rgba(255,214,10,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(bx, by, 80 * k, 0, 6.2832); cx.fill(); }
    cx.fillStyle = on ? '#FFE680' : '#3b4048'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4 * k; cx.beginPath(); cx.arc(bx, by, 30 * k, 0, 6.2832); cx.fill(); cx.stroke();
    cx.strokeStyle = on ? '#fff' : '#8a8f98'; cx.lineWidth = 3 * k; cx.beginPath(); cx.moveTo(bx - 14 * k, by + 12 * k); cx.lineTo(bx - 6 * k, by - 6 * k); cx.lineTo(bx + 6 * k, by + 6 * k); cx.lineTo(bx + 14 * k, by - 12 * k); cx.stroke();
    // 스위치 (오른쪽 가운데)
    const sx = X(CIR.x1), sy = Y(CIR.y0 + h * .5), open = q.kind === 'sw';
    cx.fillStyle = '#FFD60A'; [-1, 1].forEach((s) => { cx.beginPath(); cx.arc(sx, sy + s * 34 * k, 6 * k, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#FFD60A'; cx.lineWidth = 5 * k; cx.beginPath(); cx.moveTo(sx, sy + 34 * k); cx.lineTo(open ? sx + 30 * k : sx, open ? sy - 24 * k : sy - 34 * k); cx.stroke();
    // 전지 (왼쪽 가운데, 볼록한 쪽이 +) — 전지가 없으면 도선만
    const ax = X(CIR.x0), ay = Y(CIR.y0 + h * .5);
    if (q.kind === 'nob') { cx.strokeStyle = '#d0d4da'; cx.lineWidth = 6 * k; cx.beginPath(); cx.moveTo(ax, Y(CIR.y0 + h * .35)); cx.lineTo(ax, Y(CIR.y0 + h * .65)); cx.stroke(); }
    else { const up = q.flip ? 1 : -1; cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3 * k; cx.beginPath(); cx.roundRect(ax - 22 * k, ay - 40 * k, 44 * k, 80 * k, 6 * k); cx.fill(); cx.stroke();
      cx.fillStyle = '#d0d4da'; cx.fillRect(ax - 8 * k, up > 0 ? ay + 40 * k : ay - 48 * k, 16 * k, 8 * k); cx.fillStyle = '#FF6A3D'; cx.font = '700 ' + 18 * k + 'px system-ui'; cx.textAlign = 'center'; cx.fillText('+', ax, up > 0 ? ay + 30 * k : ay - 20 * k); cx.fillStyle = '#64D2FF'; cx.fillText('−', ax, up > 0 ? ay - 20 * k : ay + 30 * k); }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    this.circuit(this.q, 200, 200, 1, false);
    if (this.fb && performance.now() - this.fb.t < 1400) { const f = this.fb; this.circuit(f.q, 790, 74, .4, true); text(f.ok ? '정답!' : '아쉬워요', 910, 198, f.ok ? '#30D158' : '#FF6A3D', 26, 'center'); text('방금 회로 → ' + f.txt, W / 2, 490, '#d6d6db', 24, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 530, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 530, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 전기 4차시 전류·전압·저항 · 전류 순위 ----------
   전지(같은 종류) n개를 직렬로, 같은 전구 m개를 직렬로 연결한 회로 세 개. 전류의 세기는 전압÷저항 ∝ n÷m.
   5단계 · 전류가 센 회로부터 차례로 누른다 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위)
   전지 수·전구 수의 숫자는 처음부터 그림으로 보이지만, 전류의 상대 크기는 맞힌 뒤에만 보여 줌 */
const RANK_C = [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]];
const E4 = { gate: true, id: 'rank', n: 4, title: '전류 순위 맞히기', link: '4차시 전류·전압·저항 사이의 관계',
  how: '같은 전지와 같은 전구로 만든 회로 세 개가 있어요. 전류가 센 회로부터 1 → 2 → 3 차례로 눌러요. 전지가 많으면 전압이, 전구가 많으면 저항이 커져요.',
  note: '기록 기준: 5단계를 모두 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 전구의 저항은 모두 같고 일정하다고 생각해요.',
  ph: '예) 전지가 많으면 전압이 커지고 전구가 많으면 저항이 커져요. 다음에는 둘을 같이 비교해 볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return '<button class="gb gh" data-r="undo">다시 고르기</button><button class="gb" data-r="next" style="display:none">다음 단계 →</button>'; },
  bind() { CTL.querySelector('[data-r=undo]').onclick = () => { if (!this.lock) { this.pk = []; this.draw(); } }; CTL.querySelector('[data-r=next]').onclick = () => this.advance(); },
  init() { this.r = 0; this.t = 0; this.pen = 0; this.newRound(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (!this.lock) this.t += dt; this.draw(); }); },
  newRound() { let c; do { const pool = RANK_C.slice().sort(() => Math.random() - .5); c = []; pool.forEach((p) => { if (c.length < 3 && !c.some((q) => q[0] * p[1] === q[1] * p[0])) c.push(p); }); } while (c.length < 3);
    this.C = c; this.pk = []; this.reveal = false; this.lock = false; CTL.querySelector('[data-r=next]').style.display = 'none'; msg(''); },
  geo(i) { const w = (W - 80) / 3; return { x: 20 + i * (w + 20), y: 104, w: w, h: H - 214 }; },
  down(e) { if (this.lock || this.done) return; const q = pt(e);
    for (let i = 0; i < 3; i++) { const g = this.geo(i); if (q.x > g.x && q.x < g.x + g.w && q.y > g.y && q.y < g.y + g.h && this.pk.indexOf(i) < 0) { this.pk.push(i); break; } }
    if (this.pk.length === 3) this.check(); this.draw(); },
  cur(i) { return this.C[i][0] / this.C[i][1]; },
  check() { const ok = this.pk.every((i, k) => k === 0 || this.cur(this.pk[k - 1]) > this.cur(i));
    if (!ok) { this.pen += 5; msg('틀렸어요! 5초가 더해져요. 전압과 저항을 다시 생각해 보세요.', 'no'); this.lock = true; setTimeout(() => { this.pk = []; this.lock = false; }, 1100); return; }
    this.reveal = true; this.lock = true; msg((this.r + 1) + '단계 정답! 전류 = 전압 ÷ 저항 이에요. 「다음 단계」를 눌러요.', 'ok');
    const nb = CTL.querySelector('[data-r=next]'); nb.style.display = ''; nb.textContent = this.r + 1 >= 5 ? '결과 보기' : '다음 단계 →'; },
  advance() { this.r++; if (this.r >= 5) { this.done = true; this.draw(); finish(Math.round((this.t + this.pen) * 10) / 10, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); this.draw(); },
  battery(x, y, s) { cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(x - 13 * s, y - 24 * s, 26 * s, 48 * s, 5 * s); cx.fill(); cx.stroke(); cx.fillStyle = '#d0d4da'; cx.fillRect(x - 5 * s, y - 30 * s, 10 * s, 6 * s); },
  bulb(x, y, s) { cx.fillStyle = '#3b4048'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y, 20 * s, 0, 6.2832); cx.fill(); cx.stroke(); cx.strokeStyle = '#8a8f98'; cx.beginPath(); cx.moveTo(x - 9 * s, y + 8 * s); cx.lineTo(x - 3 * s, y - 5 * s); cx.lineTo(x + 3 * s, y + 5 * s); cx.lineTo(x + 9 * s, y - 8 * s); cx.stroke(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.C) return;
    this.C.forEach((c, i) => { const g = this.geo(i), k = this.pk.indexOf(i); cx.fillStyle = '#0d2236'; cx.fillRect(g.x, g.y, g.w, g.h); cx.strokeStyle = k >= 0 ? '#FFD60A' : '#3a4a5a'; cx.lineWidth = k >= 0 ? 5 : 3; cx.strokeRect(g.x, g.y, g.w, g.h);
      const cxm = g.x + g.w / 2, bw = g.w - 60, lx = cxm - bw / 2, rx = cxm + bw / 2, ty = g.y + 80, by2 = g.y + g.h - 50;
      cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(lx, ty); cx.lineTo(lx, by2); cx.lineTo(rx, by2); cx.lineTo(rx, ty); cx.lineTo(lx, ty); cx.stroke();
      cx.fillStyle = '#0d2236'; cx.fillRect(lx - 20, ty + 22, 40, c[0] * 56 + 8); for (let j = 0; j < c[0]; j++) this.battery(lx, ty + 50 + j * 56, 1);
      cx.fillStyle = '#0d2236'; cx.fillRect(rx - 24, ty + 22, 48, c[1] * 54 + 8); for (let j = 0; j < c[1]; j++) this.bulb(rx, ty + 50 + j * 54, 1);
      text(String.fromCharCode(65 + i), g.x + 14, g.y - 14, '#a1a1a8', 22); text('전지 ' + c[0] + '개 · 전구 ' + c[1] + '개', cxm, g.y + 40, '#f5f5f7', 22, 'center');
      if (k >= 0) { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(g.x + g.w - 30, g.y - 26, 20, 0, 6.2832); cx.fill(); text(String(k + 1), g.x + g.w - 30, g.y - 18, '#000', 22, 'center'); }
      if (this.reveal) text('전압 ' + c[0] + ' ÷ 저항 ' + c[1] + ' = 전류 ' + (Math.round(c[0] / c[1] * 100) / 100), cxm, g.y + g.h + 34, '#FFD60A', 21, 'center'); });
    if (!this.reveal) text('전류가 센 회로부터 1 → 2 → 3 차례로 눌러요', W / 2, H - 22, '#a1a1a8', 18, 'center');
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5단계</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };

/* ---------- 전기 5차시 옴의 법칙 · 옴의 법칙 스피드 ----------
   V = I × R 로 전류·전압·저항 중 모르는 값을 구한다 (정수 답). 40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위)
   보기 네 개 중 하나를 누른다 · 정답은 누른 뒤에만 알려 줌 */
const E5 = { gate: true, id: 'ohm', n: 5, title: '옴의 법칙 스피드', link: '5차시 옴의 법칙과 도체·부도체·반도체',
  how: '전압(V), 전류(A), 저항(Ω) 중 두 값이 주어져요. 옴의 법칙으로 나머지 한 값을 구해 보기에서 눌러요. 40초 동안 계속돼요. 종이에 계산해도 좋아요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 도선의 저항은 무시하고 저항 하나만 생각해요.',
  ph: '예) 전압은 전류와 저항을 곱해서 구해요. 다음에는 구할 값이 무엇인지 먼저 정하고 계산할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return [0, 1, 2, 3].map((i) => '<button class="gb" data-r="s' + i + '" style="min-width:110px">·</button>').join(''); },
  bind() { [0, 1, 2, 3].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { const R = [2, 3, 4, 5, 6, 8, 10][Math.floor(Math.random() * 7)], I = 1 + Math.floor(Math.random() * 5), V = I * R, kind = ['I', 'V', 'R'][Math.floor(Math.random() * 3)];
    const ans = kind === 'I' ? I : kind === 'V' ? V : R, pool = [I, V, R, I + 1, Math.max(1, ans - 1), ans + 2, ans * 2, V + R, Math.max(1, R - 1)].filter((x) => x !== ans && x > 0);
    const opts = [ans]; pool.sort(() => Math.random() - .5).forEach((x) => { if (opts.length < 4 && opts.indexOf(x) < 0) opts.push(x); }); let z = 1; while (opts.length < 4) { if (opts.indexOf(ans + z) < 0) opts.push(ans + z); z++; }
    opts.sort(() => Math.random() - .5); this.q = { I: I, V: V, R: R, kind: kind, ans: ans, opts: opts };
    const u = { I: ' A', V: ' V', R: ' Ω' }; this.u = u; CTL.querySelectorAll('.gb').forEach((b, i) => { b.textContent = opts[i] + u[kind]; }); },
  choose(i) { if (this.done || !this.q) return; const q = this.q, ok = q.opts[i] === q.ans; ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, t: performance.now(), txt: '방금 문제 → V = I × R 이므로 ' + (q.kind === 'I' ? 'I = ' + q.V + ' ÷ ' + q.R + ' = ' + q.I + ' A' : q.kind === 'V' ? 'V = ' + q.I + ' × ' + q.R + ' = ' + q.V + ' V' : 'R = ' + q.V + ' ÷ ' + q.I + ' = ' + q.R + ' Ω') }; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return; const q = this.q, S = (k, v) => (q.kind === k ? '?' : v);
    cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(60, 120, W - 120, 240, 26); cx.fill();
    text('전압 ' + S('V', q.V + ' V'), 120, 200, '#f5f5f7', 40); text('전류 ' + S('I', q.I + ' A'), 120, 262, '#f5f5f7', 40); text('저항 ' + S('R', q.R + ' Ω'), 120, 324, '#f5f5f7', 40);
    text({ I: '전류는 몇 A일까?', V: '전압은 몇 V일까?', R: '저항은 몇 Ω일까?' }[q.kind], W - 100, 262, '#FFD60A', 38, 'right');
    if (this.fb && performance.now() - this.fb.t < 1500) { text(this.fb.ok ? '정답!' : '아쉬워요', W / 2, 430, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center'); text(this.fb.txt, W / 2, 472, '#d6d6db', 24, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 540, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 540, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 전기 6차시 저항의 연결 · 직렬·병렬 스피드 ----------
   같은 전구 두세 개를 직렬 또는 병렬로 연결한 회로 그림이 나온다. 그림을 보고 전류·전압·밝기가 어떤지 고른다.
   합성 저항 계산과 혼합 연결은 다루지 않는다 (지도서 유의점).
   40초 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) · 연결 이름과 까닭은 답을 누른 뒤에만 보여 줌 */
const CN = { xl: 200, xr: 900, yb: 400, ys: 190 };
const E6 = { gate: true, id: 'conn', n: 6, title: '직렬·병렬 스피드', link: '6차시 저항의 직렬연결과 병렬연결',
  how: '같은 전구를 연결한 회로가 나와요. 그림에서 전류가 흐르는 길을 보고 알맞은 답을 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 전구는 모두 같고, 도선의 저항은 무시해요.',
  ph: '예) 직렬은 전류가 지나는 길이 하나예요. 다음에는 길이 갈라지는지부터 확인하고 답할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return [0, 1, 2].map((i) => '<button class="gb" data-r="s' + i + '" style="width:100%">·</button>').join(''); },
  bind() { [0, 1, 2].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.choose(i); }); this.labels(); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.fb = null; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(type) {
    const par = Math.random() < .5, n = Math.random() < .5 ? 2 : 3, V = this.pick([6, 12]), names = ['A', 'B', 'C'].slice(0, n), x = this.pick(names);
    const q = { type: type, par: par, n: n, V: V, pts: [], gone: null };
    const way = par ? '병렬연결' : '직렬연결';
    if (type === 'cur') {
      const L = { x: 330, y: CN.yb, main: true }, R = { x: 770, y: CN.yb, main: true };
      let two;
      if (!par) { const M = { x: n === 2 ? 550 : 462, y: CN.ys }; two = this.pick([[L, R], [L, M], [M, R]]); }
      else { const ys = this.ys(n), b = (i) => ({ x: 330, y: ys[i] }); two = this.pick([[L, R], [L, b(0)], [R, b(0)], [L, b(n - 1)], [b(0), b(n - 1)]]); }
      if (Math.random() < .5) two = [two[1], two[0]];
      q.pts = two; q.text = '가 지점과 나 지점에 흐르는 전류의 세기는?'; q.opts = ['가가 더 세다', '나가 더 세다', '같다'];
      const m0 = !!two[0].main, m1 = !!two[1].main;
      q.ans = !par || m0 === m1 ? 2 : m0 ? 0 : 1;
      q.why = !par ? '길이 하나라 전류는 어디서나 같아요' : m0 === m1 ? (m0 ? '갈라지기 전과 합쳐진 뒤의 전류는 같아요' : '같은 전구라 갈래마다 전류가 같아요') : '갈라지기 전 전류는 갈래 전류를 모두 더한 값이에요';
    } else if (type === 'volt') {
      q.text = '전구 ' + x + '에 걸리는 전압은?'; const o = [V, V / 2, V / 3]; q.opts = o.map((v) => v + ' V'); q.ans = par ? 0 : n === 2 ? 1 : 2;
      q.why = par ? '각 전구가 전원과 바로 이어져 전원 전압이 그대로 걸려요' : '같은 전구 ' + n + '개에 전압이 똑같이 나뉘어 걸려요';
    } else if (type === 'num') {
      q.opts = ['0.2 A', '0.4 A', '0.6 A'];
      if (par) { q.pts = [{ x: 330, y: CN.yb, main: true }]; q.text = '전구마다 0.2 A가 흐른다. 가 지점의 전류는?'; q.ans = n - 1; q.why = '갈래마다 흐르는 전류를 모두 더해요'; }
      else { q.pts = [{ x: 330, y: CN.yb }, { x: 770, y: CN.yb }]; q.text = '가 지점의 전류가 0.2 A이다. 나 지점의 전류는?'; q.ans = 0; q.why = '길이 하나라 전류는 어디서나 같아요'; }
    } else if (type === 'remove') {
      q.gone = x; q.text = '전구 ' + x + '를 빼면 남은 전구는?'; q.opts = ['모두 꺼진다', '밝기가 그대로이다', '더 밝아진다']; q.ans = par ? 1 : 0;
      q.why = par ? '다른 갈래는 그대로 이어져 있어요' : '하나뿐인 길이 끊겨요';
    } else if (type === 'add') {
      q.text = '지금과 같은 방법으로 전구를 하나 더 연결하면 A의 밝기는?'; q.opts = ['어두워진다', '그대로이다', '밝아진다']; q.ans = par ? 1 : 0;
      q.why = par ? 'A에 걸리는 전압이 그대로예요' : 'A에 걸리는 전압이 줄어요';
    } else {
      q.pts = [{ x: 330, y: CN.yb, main: true }]; q.text = '지금과 같은 방법으로 전구를 하나 더 연결하면 가의 전류는?'; q.opts = ['줄어든다', '그대로이다', '늘어난다']; q.ans = par ? 2 : 0;
      q.why = par ? '갈래가 늘어 전체 전류가 늘어요' : '한 줄에 전구가 늘면 전류가 흐르기 더 어려워져요';
    }
    q.why = way + ' · ' + q.why;
    return q;
  },
  labels() { if (!this.q) return; CTL.querySelectorAll('.gb').forEach((b, i) => { b.textContent = this.q.opts[i]; }); },
  next() { const types = ['cur', 'cur', 'volt', 'num', 'remove', 'add', 'total'], prev = this.q && this.q.type; let t; do { t = this.pick(types); } while (t === prev); this.q = this.make(t); this.labels(); },
  choose(i) { if (this.done || !this.q) return; const ok = i === this.q.ans; ok ? this.ok++ : this.no++; this.fb = { ok: ok, txt: this.q.why, a: this.q.opts[this.q.ans] }; this.next(); },
  ys(n) { return n === 2 ? [180, 290] : [150, 230, 310]; },
  wire(a) { cx.strokeStyle = '#d0d4da'; cx.lineWidth = 4; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); a.forEach((p, i) => (i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]))); cx.stroke(); },
  dot(x, y) { cx.fillStyle = '#d0d4da'; cx.beginPath(); cx.arc(x, y, 7, 0, 6.2832); cx.fill(); },
  bulb(x, y) { cx.fillStyle = '#3b4048'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y, 27, 0, 6.2832); cx.fill(); cx.stroke(); cx.strokeStyle = '#8a8f98'; cx.beginPath(); cx.moveTo(x - 12, y + 11); cx.lineTo(x - 4, y - 7); cx.lineTo(x + 4, y + 7); cx.lineTo(x + 12, y - 11); cx.stroke(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return; const q = this.q, names = ['A', 'B', 'C'];
    const { xl, xr, yb, ys } = CN;
    if (!q.par) {
      this.wire([[xl, yb], [xl, ys], [xr, ys], [xr, yb], [xl, yb]]);
      const xs = q.n === 2 ? [400, 700] : [375, 550, 725];
      xs.forEach((x, i) => { this.bulb(x, ys); text(names[i], x, ys - 40, '#f5f5f7', 26, 'center'); });
    } else {
      const y = this.ys(q.n), top = y[0];
      this.wire([[xl, top], [xl, yb], [xr, yb], [xr, top]]);
      y.forEach((v, i) => { this.wire([[xl, v], [xr, v]]); this.bulb(550, v); text(names[i], 602, v - 12, '#f5f5f7', 26, 'center'); });
      y.slice(1).forEach((v) => { this.dot(xl, v); this.dot(xr, v); });
    }
    // 전지: 볼록한 돌기가 있는 오른쪽이 (+)
    cx.fillStyle = '#17222f'; cx.strokeStyle = '#d0d4da'; cx.lineWidth = 3; cx.beginPath(); cx.roundRect(510, yb - 22, 80, 44, 6); cx.fill(); cx.stroke();
    cx.fillStyle = '#d0d4da'; cx.fillRect(590, yb - 9, 9, 18);
    text('+', 572, yb + 8, '#FF6A3D', 24, 'center'); text('−', 528, yb + 8, '#64D2FF', 24, 'center'); text(q.V + ' V', 550, yb + 50, '#f5f5f7', 24, 'center');
    q.pts.forEach((p, i) => { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(p.x, p.y, 17, 0, 6.2832); cx.fill(); text(['가', '나'][i], p.x, p.y + 7, '#000', 20, 'center'); });
    text(q.text, W / 2, 90, '#f5f5f7', 28, 'center');
    if (this.fb) { text((this.fb.ok ? '정답!' : '아쉬워요') + '  방금 문제의 답: ' + this.fb.a, W / 2, 488, this.fb.ok ? '#30D158' : '#FF6A3D', 24, 'center'); text(this.fb.txt, W / 2, 524, '#d6d6db', 22, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 전기 7차시 소비 전력 · 우리 집 전기요금 고지서 ----------
   가전을 끌어 집에 놓고, 시계를 돌려 하루 사용 시간을 정한 뒤, 요금을 예상하고 한 달을 돌린다.
   봄 → 한여름(누진 구간이 넓어짐) → 겨울. 필요한 생활을 모두 지키고 목표 요금 안이면 다음 달.
   기록 = 세 달 요금의 합 (낮을수록 위). 사용량·요금은 「한 달 돌리기」를 누른 뒤에만 보인다.
   가전 수치는 대표 예시값. 냉장고 등 늘 켜는 것은 라벨의 월간 소비전력량을 그대로 쓴다. 요금 계산은 bill7-core.js */
const BILL_APP = {
  led: { nm: 'LED등 4개', icon: 'lamp', w: 48 }, bulb: { nm: '백열전구 4개', icon: 'bulb', w: 240 },
  tv: { nm: '텔레비전', icon: 'tv', w: 100 }, laptop: { nm: '노트북', icon: 'laptop', w: 50 }, desktop: { nm: '데스크톱', icon: 'desktop', w: 250 },
  pot: { nm: '밥솥 보온', icon: 'cooker', w: 150, max: 24, step: 1 }, micro: { nm: '전자레인지', icon: 'micro', w: 1100, max: 60, step: 5, min: true },
  dryer: { nm: '드라이어', icon: 'dryer', w: 1500 }, fan: { nm: '선풍기', icon: 'fan', w: 50 },
  acin: { nm: '인버터 에어컨', icon: 'aircon', w: 700, avg: true }, acold: { nm: '오래된 에어컨', icon: 'stand', w: 1600, avg: true },
  mat: { nm: '전기장판', icon: 'mat', w: 150 }, heater: { nm: '전기난로', icon: 'heater', w: 1500 }
};
const BILL_SLOT = {
  light: { room: '거실·방', need: '전등 켜기', apps: ['led', 'bulb'], max: 12, step: 1, lo: 5 },
  tv: { room: '거실', need: 'TV 보기', apps: ['tv'], max: 8, step: 1, lo: 3 },
  pc: { room: '내 방', need: '숙제하기', apps: ['laptop', 'desktop'], max: 8, step: 1, lo: 2 },
  rice: { room: '주방', need: '밥 따뜻하게', apps: ['pot', 'micro'], lo: { pot: 10, micro: 10 } },
  hair: { room: '욕실', need: '머리 말리기', apps: ['dryer'], max: 60, step: 5, lo: 10, min: true },
  ac: { room: '거실', need: '에어컨', apps: ['acin', 'acold'], max: 24, step: 1, lo: 6 },
  fan: { room: '내 방', need: '선풍기', apps: ['fan'], max: 24, step: 1, lo: 0 },
  warm: { room: '침실', need: '따뜻하게 자기', apps: ['mat', 'heater'], max: 12, step: 1, lo: 7 }
};
const BILL_MONTH = [
  { nm: '4월 · 봄', slots: ['light', 'tv', 'pc', 'rice', 'hair'], light: 5, summer: false, goal: 24000,
    story: '새 학기! 우리 가족의 4월이에요. 필요한 생활은 모두 하면서 요금을 줄여 보세요.' },
  { nm: '8월 · 폭염', slots: ['light', 'tv', 'pc', 'rice', 'hair', 'ac', 'fan'], light: 5, summer: true, goal: 45000,
    story: '폭염 경보! 하루 10시간은 시원해야 해요. 그중 6시간 이상은 에어컨이 꼭 필요해요.' },
  { nm: '1월 · 한겨울', slots: ['light', 'tv', 'pc', 'rice', 'hair', 'warm'], light: 6, summer: false, goal: 29000,
    story: '해가 짧아 전등을 더 오래 켜고, 잘 때는 따뜻해야 해요.' }
];
const BILL_FIX = [{ nm: '냉장고', kwh: 40 }, { nm: '김치냉장고·세탁기·공유기 등', kwh: 72 }];
const E7 = { id: 'bill', n: 7, title: '우리 집 전기요금 고지서', link: '7차시 전기 에너지의 전환과 소비 전력',
  how: '① 아래 가전을 끌어 필요한 곳에 놓기  ② 시계를 돌려 하루 사용 시간 정하기  ③ 요금 예상하고 한 달 돌리기',
  note: '기록: 필요한 생활을 모두 지킨 세 달 요금의 합 (낮을수록 위). 가전 수치는 예시예요.',
  better: 'low', fmt: (v) => v.toLocaleString('ko-KR') + '원', ph: '예) 보온 대신 전자레인지로 데울래요. 소비 전력은 커도 쓰는 시간이 훨씬 짧으니까요.',
  ui() { return '<div class="grow" data-r="body" style="flex-direction:column;align-items:stretch;gap:10px"></div>'; },
  init() {
    const side = CTL.parentNode; side.style.height = '760px'; side.querySelector('.ghow').style.fontSize = '20px';
    CTL.style.marginTop = 'auto'; CTL.style.order = '3'; side.querySelector('.gres').style.order = '4'; side.querySelector('.gnote').style.order = '5';
    this.m = 0; this.set = {}; this.paid = []; this.drag = null; this.t = 0; this.newMonth();
    loop((dt) => { this.t += dt; if (this.mode === 'run') this.rt += dt; this.draw(); if (this.mode === 'run' && !this.shown && this.rt > 3.4) { this.shown = true; this.after(); } return !this.done; });
  },
  month() { return BILL_MONTH[this.m]; },
  newMonth() { this.mode = 'plan'; this.sel = null; this.guess = null; msg(this.month().story); this.panel(); },
  S(id) { return this.set[id] || (this.set[id] = { app: null, v: 0 }); },
  lo(id) { const s = BILL_SLOT[id]; if (id === 'light') return this.month().light; if (id === 'rice') { const a = this.S(id).app; return a ? s.lo[a] : 0; } return s.lo; },
  dialSpec(id) { const s = BILL_SLOT[id], a = BILL_APP[this.S(id).app] || {}; return { max: a.max || s.max || 24, step: a.step || s.step || 1, min: !!(a.min || s.min) }; },
  hours(id) { const o = this.S(id); return this.dialSpec(id).min ? o.v / 60 : o.v; },
  kwh(id) { const o = this.S(id); return o.app ? BILL_APP[o.app].w * this.hours(id) * 30 / 1000 : 0; },
  unit(id) { return this.dialSpec(id).min ? '분' : '시간'; },
  needText(id) {
    if (id === 'ac') return '6시간 이상';
    if (id === 'fan') return '에어컨과 합쳐 10시간';
    if (id === 'rice') { const a = this.S(id).app; return a === 'pot' ? '보온 10시간 이상' : a === 'micro' ? '데우기 10분 이상' : '보온 또는 데우기'; }
    return '하루 ' + this.lo(id) + (BILL_SLOT[id].min ? '분' : '시간') + ' 이상';
  },
  met(id) {
    const o = this.S(id);
    if (id === 'fan') { const ac = this.S('ac'); return (ac.app ? ac.v : 0) + (o.app ? o.v : 0) >= 10; }
    return !!o.app && o.v >= this.lo(id) && o.v > 0;
  },
  unmet() { return this.month().slots.filter((id) => !this.met(id)); },
  total() { return BILL_FIX.reduce((a, f) => a + f.kwh, 0) + this.month().slots.reduce((a, id) => a + this.kwh(id), 0); },
  /* ----- 화면 배치 ----- */
  slotRect(i) { return { x: 10 + (i % 4) * 196, y: 62 + Math.floor(i / 4) * 195, w: 188, h: 187 }; },
  cards() { return this.month().slots.concat(['fix']); },
  shelf() { const out = []; this.month().slots.forEach((id) => BILL_SLOT[id].apps.forEach((a) => out.push({ app: a, slot: id }))); const w = Math.min(120, 1090 / out.length); out.forEach((o, i) => { o.x = 5 + i * w; o.w = w - 4; o.y = 470; o.h = 144; }); return out; },
  turner() { if (!this.sel || !this.S(this.sel).app) return null; const d = this.dialSpec(this.sel), k = EEBill7.turner(945, 230, d.max, d.step); k.v = this.S(this.sel).v; return k; },
  place(slot, app) { const o = this.S(slot); if (o.app !== app) { o.app = app; o.v = 0; } this.sel = slot; msg(BILL_APP[app].nm + ' · 오른쪽 시계를 돌려 하루 사용 시간을 정해요.'); this.panel(); },
  down(e) {
    if (this.mode !== 'plan' || this.done) return; const p = pt(e);
    const it = this.shelf().find((o) => p.x >= o.x && p.x <= o.x + o.w && p.y >= o.y);
    if (it) { this.drag = { app: it.app, slot: it.slot, x: p.x, y: p.y, x0: p.x, y0: p.y }; return; }
    const k = this.turner(); if (k && Math.hypot(p.x - k.x, p.y - k.y) < 150) { k.start(p.x, p.y); this.kn = k; return; }
    this.cards().forEach((id, i) => { const r = this.slotRect(i); if (id !== 'fix' && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) { this.sel = id; if (!this.S(id).app) msg('아래 선반에서 「' + BILL_SLOT[id].need + '」에 쓸 가전을 골라 끌어 놓아요.'); } });
  },
  move(e) { const p = pt(e); if (this.drag) { this.drag.x = p.x; this.drag.y = p.y; } else if (this.kn) { this.kn.move(p.x, p.y); this.S(this.sel).v = this.kn.v; } },
  up(e) {
    if (this.kn) { this.kn = null; this.panel(); return; }
    const d = this.drag; if (!d) return; this.drag = null;
    if (Math.hypot(d.x - d.x0, d.y - d.y0) < 12) { this.place(d.slot, d.app); return; }
    let hit = null; this.cards().forEach((id, i) => { const r = this.slotRect(i); if (d.x >= r.x && d.x <= r.x + r.w && d.y >= r.y && d.y <= r.y + r.h) hit = id; });
    if (hit === d.slot) this.place(d.slot, d.app); else if (hit) msg('그 자리의 일은 ' + BILL_APP[d.app].nm + '(으)로 하기 어려워요.', 'no');
  },
  /* ----- 오른쪽 패널 ----- */
  panel() {
    const body = CTL.querySelector('[data-r=body]'); if (!body) return;
    if (this.mode === 'plan') {
      const left = this.unmet(), empty = this.month().slots.filter((id) => !(this.S(id).app && (this.S(id).v > 0 || id === 'fan')));
      body.innerHTML = '<div class="small">목표: 필요한 생활을 모두 하고 <b style="color:#FFD60A">' + this.month().goal.toLocaleString('ko-KR') + '원</b> 안으로!</div>' +
        '<div class="small mute">' + (left.length ? '아직 못 한 생활: ' + left.map((id) => BILL_SLOT[id].need).join(', ') : '필요한 생활을 모두 할 수 있어요 ✓') + '</div>' +
        '<div>이번 달 요금은 얼마쯤 나올까?</div><div class="grow">' + ['3만 원 아래', '3~6만 원', '6만 원 넘게'].map((g, i) => '<button class="gb gh" data-g="' + i + '" style="flex:1;font-size:21px;padding:8px 4px' + (this.guess === i ? ';background:#0A84FF;color:#fff' : '') + '">' + g + '</button>').join('') + '</div>' +
        '<button class="gb" data-r="run"' + (!empty.length && this.guess !== null ? '' : ' disabled') + '>한 달 돌리기 ▶</button>' +
        (empty.length ? '<div class="small mute">모든 자리에 가전과 시간을 정하면 돌릴 수 있어요.</div>' : '');
      body.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { this.guess = +b.dataset.g; this.panel(); }; });
      body.querySelector('[data-r=run]').onclick = () => this.run();
    } else if (!this.shown) body.innerHTML = '<div class="mute">계량기가 돌아가요…</div>';
  },
  run() {
    const mo = this.month(); this.res = EEBill7.bill(this.total(), { summer: mo.summer }); this.resHigh = EEBill7.bill(this.total(), { summer: mo.summer, volt: 'high' });
    this.mode = 'run'; this.rt = 0; this.shown = false; this.drag = null; this.kn = null; msg(''); this.panel();
  },
  hint() {
    const H = { bulb: '같은 밝기를 더 작은 소비 전력으로 낼 수 있는 전등은 없을까?', desktop: '같은 숙제를 더 작은 소비 전력으로 할 수 있는 기계는 없을까?', pot: '하루 종일 보온하는 것과 먹을 때만 데우는 것, 전기를 쓰는 시간이 어떻게 다를까?',
      acold: '같은 시원함을 더 작은 소비 전력으로 낼 수 없을까?', acin: '에어컨이 꼭 필요한 시간은 몇 시간일까?', heater: '방 전체를 데우는 것과 몸만 데우는 것, 소비 전력은 어떻게 다를까?' };
    const list = this.month().slots.map((id) => ({ id: id, k: this.kwh(id), app: this.S(id).app })).sort((a, b) => b.k - a.k);
    for (const x of list) {
      if (H[x.app] && x.app !== 'acin') return H[x.app];
      if (x.id !== 'fan' && this.S(x.id).v > this.lo(x.id)) return '「' + BILL_SLOT[x.id].need + '」은(는) 필요한 시간보다 오래 켜지 않았을까?';
      if (x.id === 'fan' && this.S('ac').v + this.S('fan').v > 10) return '시원한 시간은 10시간이면 돼요. 남는 시간은 없을까?';
    }
    return '더 줄일 곳이 거의 없어요. 훌륭해요!';
  },
  after() {
    const mo = this.month(), b = this.res, bad = this.unmet(), pass = !bad.length && b.total <= mo.goal;
    const g = b.total < 30000 ? 0 : b.total <= 60000 ? 1 : 2, last = this.m === BILL_MONTH.length - 1;
    msg(bad.length ? '필요한 생활을 지키지 못했어요: ' + bad.map((id) => BILL_SLOT[id].need).join(', ') : pass ? '성공! 목표 안이에요.' : '목표보다 ' + (b.total - mo.goal).toLocaleString('ko-KR') + '원 많아요.', pass ? 'ok' : 'no');
    const body = CTL.querySelector('[data-r=body]');
    body.innerHTML = '<div class="small">' + (g === this.guess ? '요금 예상이 맞았어요!' : '예상과 달랐어요. 무엇 때문일까요?') + '</div>' +
      '<div class="small" style="background:#1c1c1f;border-radius:14px;padding:12px 14px"><b style="color:#FFD60A">힌트</b> · ' + this.hint() + '</div>' +
      '<button class="gb gh" data-r="back">다시 설계하기</button>' +
      (pass ? '<button class="gb" data-r="next">' + (last ? '세 달 기록 올리기' : '다음 달로 ▶') + '</button>' : '');
    body.querySelector('[data-r=back]').onclick = () => { this.mode = 'plan'; this.guess = null; msg('가전이나 시간을 바꿔 보세요.'); this.panel(); };
    const nx = body.querySelector('[data-r=next]');
    if (nx) nx.onclick = () => {
      this.paid.push(b.total);
      if (!last) { this.m++; this.newMonth(); return; }
      this.done = true; CTL.innerHTML = ''; msg('');
      CTL.parentNode.querySelector('.ghow').textContent = '';
      this.draw();
      finish(this.paid.reduce((a, v) => a + v, 0), BILL_MONTH.map((x, i) => x.nm.split(' ')[0] + ' ' + this.paid[i].toLocaleString('ko-KR') + '원').join(' · '));
    };
  },
  /* ----- 그림 ----- */
  tx(s, x, y, col, px, al, wt) { cx.fillStyle = col || '#fff'; cx.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, Pretendard, system-ui'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  bx(x, y, w, h, r, fill, stroke, lw) { cx.beginPath(); cx.roundRect(x, y, w, h, r); if (fill) { cx.fillStyle = fill; cx.fill(); } if (stroke) { cx.strokeStyle = stroke; cx.lineWidth = lw || 2; cx.stroke(); } },
  draw() {
    if (!window.EEBill7 || !this.set) return; cx.clearRect(0, 0, W, H); this.bx(0, 0, W, H, 0, '#0c1824');
    hud('<b>' + this.month().nm + '</b>', (this.m + 1) + ' / 3 번째 달');
    if (this.mode === 'plan') this.drawPlan(); else this.drawRun();
  },
  drawPlan() {
    const t = this.t, mo = this.month();
    this.cards().forEach((id, i) => {
      const r = this.slotRect(i), cxm = r.x + r.w / 2;
      if (id === 'fix') { this.bx(r.x, r.y, r.w, r.h, 16, '#101d2a', 'rgba(255,255,255,.14)'); this.tx('늘 켜 두는 것', cxm, r.y + 30, '#9fb0c2', 18); EEBill7.icon(cx, 'fridge', cxm, r.y + 98, 86, true, t); this.tx('냉장고·세탁기 등', cxm, r.y + 164, '#9fb0c2', 17); this.tx('(자동으로 계산)', cxm, r.y + 182, '#6f8297', 15, 'center', 600); return; }
      const s = BILL_SLOT[id], o = this.S(id), ok = this.met(id), on = this.sel === id, hot = this.drag && this.drag.slot === id;
      this.bx(r.x, r.y, r.w, r.h, 16, on ? '#1d3147' : '#132232', hot ? '#FFD60A' : on ? '#64D2FF' : 'rgba(255,255,255,.18)', hot || on ? 4 : 2);
      this.tx(s.room + ' · ' + s.need, cxm, r.y + 26, '#fff', 18);
      this.tx(this.needText(id), cxm, r.y + 49, ok ? '#30D158' : '#FFB36B', 16);
      if (!o.app) { cx.setLineDash([7, 7]); this.bx(cxm - 52, r.y + 62, 104, 84, 14, null, 'rgba(255,255,255,.3)'); cx.setLineDash([]); this.tx('여기에', cxm, r.y + 100, '#8da0b5', 18); this.tx('끌어 놓기', cxm, r.y + 124, '#8da0b5', 18); return; }
      EEBill7.icon(cx, BILL_APP[o.app].icon, cxm, r.y + 100, 82, o.v > 0, t);
      this.tx(BILL_APP[o.app].nm, cxm, r.y + 160, '#cfd8e2', 16, 'center', 600);
      this.tx('하루 ' + o.v + this.unit(id) + (ok ? ' ✓' : ''), cxm, r.y + 182, o.v ? '#fff' : '#FF8A6B', 18);
    });
    /* 시계 */
    this.bx(796, 66, 296, 384, 18, '#101d2a', 'rgba(255,255,255,.14)');
    const k = this.turner();
    if (k) {
      const o = this.S(this.sel), a = BILL_APP[o.app];
      this.tx(a.nm, 945, 98, '#fff', 22); this.tx((a.avg ? '평균 ' : '') + '소비 전력 ' + a.w + ' W', 945, 124, '#FF9A6B', 18);
      EEBill7.dial(cx, k.x, k.y + 26, 92, o.v, k.max, 'rgba(255,214,10,.28)', !!this.kn);
      this.tx('하루 ' + o.v + this.unit(this.sel), 945, 390, '#FFD60A', 32); this.tx('바늘을 끌어 돌려요 (한 바퀴 ' + k.max + this.unit(this.sel) + ')', 945, 426, '#9fb0c2', 15, 'center', 600);
    } else { this.tx('가전을 놓으면', 945, 240, '#8da0b5', 20); this.tx('여기서 시간을 정해요', 945, 270, '#8da0b5', 20); }
    /* 선반 */
    this.tx('우리 집 가전 · 숫자는 라벨의 소비 전력', 10, 464, '#9fb0c2', 15, 'left', 600);
    this.shelf().forEach((o) => {
      const a = BILL_APP[o.app], used = this.S(o.slot).app === o.app;
      this.bx(o.x, o.y, o.w, o.h, 14, used ? '#213a52' : '#162433', used ? '#64D2FF' : 'rgba(255,255,255,.14)');
      EEBill7.icon(cx, a.icon, o.x + o.w / 2, o.y + 50, Math.min(72, o.w - 14), false, t);
      const fs = o.w < 100 ? 13 : 15, parts = a.nm.split(' ');
      if (parts.length > 1) { this.tx(parts[0], o.x + o.w / 2, o.y + 100, '#fff', fs); this.tx(parts.slice(1).join(' '), o.x + o.w / 2, o.y + 117, '#fff', fs); } else this.tx(a.nm, o.x + o.w / 2, o.y + 109, '#fff', fs);
      this.tx(a.w + ' W', o.x + o.w / 2, o.y + 137, '#FF9A6B', 16);
    });
    if (this.drag) EEBill7.icon(cx, BILL_APP[this.drag.app].icon, this.drag.x, this.drag.y - 20, 96, false, t);
  },
  drawRun() {
    const b = this.res, mo = this.month(), u = Math.min(1, this.rt / 2.4), kwh = b.kwh * u;
    /* 계량기 */
    this.bx(16, 66, 250, 180, 18, '#dfe5ec', '#8fa3b8', 3); this.tx('전기 계량기', 141, 100, '#1c2430', 20);
    this.bx(46, 114, 190, 60, 8, '#111a24'); this.tx(String(Math.round(kwh)).padStart(3, '0') + ' kWh', 141, 155, '#7CFFB2', 32);
    this.bx(66, 192, 150, 34, 8, '#9dacbb'); const sp = u < 1 ? (this.t * 260) % 150 : 70; this.bx(66 + Math.min(sp, 132), 192, 18, 34, 4, '#C0261C');
    /* 누진 물탱크 */
    const max = Math.max(600, Math.ceil(b.kwh / 100) * 100), yb = 600, ht = 316, yy = (v) => yb - v / max * ht, lim = [0, b.th[0], b.th[1], max], col = ['#30D158', '#FFD60A', '#FF6A3D'];
    this.tx('누진 구간', 141, 270, '#cfd8e2', 18);
    for (let i = 0; i < 3; i++) {
      cx.globalAlpha = .14; this.bx(66, yy(lim[i + 1]), 90, yy(lim[i]) - yy(lim[i + 1]), 0, col[i]); cx.globalAlpha = 1;
      if (kwh > lim[i]) this.bx(66, yy(Math.min(kwh, lim[i + 1])), 90, yy(lim[i]) - yy(Math.min(kwh, lim[i + 1])), 0, col[i]);
      this.tx((i + 1) + '단계 ' + EEBill7.RATE.low.unit[i] + '원', 164, (yy(lim[i]) + yy(lim[i + 1])) / 2 + 6, col[i], 16, 'left');
    }
    this.bx(66, yy(max), 90, ht, 4, null, '#dfe8f2', 3); [lim[1], lim[2]].forEach((v) => this.tx(v + '', 58, yy(v) + 6, '#9fb0c2', 15, 'right'));
    /* 어디에 썼을까 */
    this.bx(290, 66, 420, 540, 18, '#101d2a', 'rgba(255,255,255,.14)'); this.tx('어디에 가장 많이 썼을까?', 500, 100, '#fff', 21);
    if (this.rt < 2.6) { this.tx('?', 500, 360, 'rgba(255,255,255,.25)', 100); }
    else {
      const list = mo.slots.map((id) => ({ nm: BILL_APP[this.S(id).app] ? BILL_APP[this.S(id).app].nm : BILL_SLOT[id].need, k: this.kwh(id), id: id })).filter((x) => x.k > 0)
        .concat(BILL_FIX.map((f, i) => ({ nm: i ? '세탁기 등' : f.nm, k: f.kwh, fix: true }))).sort((a, c) => c.k - a.k);
      const top = list[0].k, rh = Math.min(54, 480 / list.length);
      list.forEach((x, i) => { const y = 118 + i * rh; this.tx(x.nm, 306, y + 26, '#cfd8e2', 17, 'left', 600); this.bx(438, y + 8, Math.max(3, 170 * x.k / top), rh - 20, 6, x.fix ? '#5d6f82' : i === 0 ? '#FF6A3D' : '#3FA9FF'); this.tx(EEBill7.num(x.k) + ' kWh', 700, y + 26, '#fff', 17, 'right'); });
    }
    /* 고지서 */
    this.bx(730, 66, 356, 540, 14, '#f6f3ea'); this.tx(mo.nm.split(' ')[0] + ' 전기요금 고지서', 908, 104, '#1c2430', 23);
    const rows = [['사용량', b.kwh + ' kWh'], ['기본요금 (' + (b.tier + 1) + '단계)', EEBill7.won(b.base)], ['전력량요금', EEBill7.won(b.energy)], ['기후환경·연료비', EEBill7.won(b.climate + b.fuel)], ['부가가치세', EEBill7.won(b.vat)], ['전력산업기반기금', EEBill7.won(b.fund)]];
    rows.forEach((r, i) => { if (this.rt > .8 + i * .35) { this.tx(r[0], 750, 148 + i * 44, '#2b3442', 19, 'left', 600); this.tx(r[1], 1066, 148 + i * 44, '#111', 21, 'right'); } });
    if (this.rt > 3.1) {
      cx.fillStyle = '#1c2430'; cx.fillRect(750, 416, 316, 3);
      this.tx('청구 금액', 750, 462, '#1c2430', 22, 'left'); this.tx(EEBill7.won(b.total), 1066, 468, '#C0261C', 40, 'right');
      this.tx('목표 ' + EEBill7.won(mo.goal), 1066, 506, '#2b3442', 18, 'right');
      this.tx('아파트(고압)라면 ' + EEBill7.won(this.resHigh.total), 908, 552, '#6d7480', 17, 'center', 600);
      this.tx('2026년 12월 단가 · 할인 제외', 908, 586, '#6d7480', 14, 'center', 600);
    }
  } };

/* ---------- 전기 8차시 코일 주위의 자기장 · 바늘을 돌려라 ----------
   코일의 감긴 방향 + 전지의 (+)극 → 코일의 N극 → 나침반 바늘의 N극 방향
   - 바늘 문제: 바늘을 손가락으로 돌려 놓는다 / N극 문제: N극이 되는 코일의 끝을 누른다
   - 코일 끝·속에서는 코일 속 자기장과 같은 방향, 코일 옆(위·아래)에서는 반대 방향
   - 60초 · 점수 = 맞힌 수 − 틀린 수 · 처음 3문제만 앞쪽 도선에 전류 화살표를 보여 줌
   - 지구 자기장은 코일 자기장에 견주어 약하다고 보고 무시 (화면에 밝힘) · 까닭은 답한 뒤에만 */
const E8 = { gate: true, id: 'needle', n: 8, title: '바늘을 돌려라', link: '8차시 전류가 흐르는 코일 주위의 자기장',
  how: '코일이 감긴 방향과 전지를 보고, 나침반 바늘을 끌어 N극(빨간 쪽)이 가리킬 방향에 놓아요. 「N극이 되는 끝」 문제는 코일의 한쪽 끝을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 60초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요. 전지는 볼록한 쪽이 (+)극이에요. 코일의 자기장이 세서 지구 자기장은 무시해요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 앞쪽 도선의 전류 방향을 먼저 찾고 오른손을 대 볼래요. 감긴 방향이 바뀌면 N극도 바뀌니까요.',
  G(w) { return { x: 550, y: 262, half: 130, a: 58, n: 6, wind: w }; },
  init() { this.ok = 0; this.no = 0; this.cnt = 0; this.left = 60; this.q = null; this.hold = 0; this.t = 0; this.next();
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      this.left -= dt; if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    this.cnt++;
    const wind = pick([1, -1]), plusLeft = Math.random() < .5, nRight = window.EECoil8.northRight(wind, plusLeft ? 1 : -1);
    const type = this.cnt === 2 || (this.cnt > 3 && Math.random() < .3) ? 'pole' : 'needle';
    const POS = [{ k: '왼쪽 끝 밖', x: 300, y: 262, s: 1 }, { k: '오른쪽 끝 밖', x: 800, y: 262, s: 1 }, { k: '코일 위', x: 550, y: 136, s: -1 }, { k: '코일 아래', x: 550, y: 390, s: -1 }, { k: '코일 속', x: 550, y: 262, s: 1 }];
    const pos = this.cnt === 1 ? POS[1] : pick(POS);
    this.q = { wind, plusLeft, nRight, type, pos, ans: (nRight ? 1 : -1) * pos.s > 0 ? 0 : Math.PI, ang: pick([-Math.PI / 2, Math.PI / 2]), arrows: this.cnt <= 3, res: null };
    this.drag = false;
  },
  judge(ok, why) { const q = this.q; ok ? this.ok++ : this.no++; q.res = { ok, why }; this.hold = ok ? 1.4 : 2.8; },
  rule() { const q = this.q; return '앞쪽 전류가 ' + (q.nRight ? '아래' : '위') + '로 흘러요 → ' + (q.nRight ? '오른쪽' : '왼쪽') + ' 끝이 N극'; },
  aim(e) { const p = pt(e), q = this.q; if (Math.hypot(p.x - q.pos.x, p.y - q.pos.y) > 8) q.ang = Math.atan2(p.y - q.pos.y, p.x - q.pos.x); },
  down(e) { const q = this.q; if (this.done || !q || q.res) return; const p = pt(e);
    if (q.type === 'needle') { if (Math.hypot(p.x - q.pos.x, p.y - q.pos.y) < 105) { this.drag = true; this.start0 = q.ang; this.aim(e); } return; }
    if (Math.abs(p.y - 262) > 95) return; const right = p.x > 550; if (Math.abs(p.x - 550) < 40 || Math.abs(p.x - 550) > 315) return;
    q.chose = right; this.judge(right === q.nRight, this.rule()); },
  move(e) { if (this.drag && this.q && !this.q.res) this.aim(e); },
  up() { const q = this.q; if (!this.drag || !q || q.res) return; this.drag = false;
    const d = Math.atan2(Math.sin(q.ang - q.ans), Math.cos(q.ang - q.ans));
    if (Math.abs(Math.cos(q.ang)) < .5) return;   // 위·아래를 향한 채로 놓으면 아직 답하지 않은 것
    this.judge(Math.abs(d) < Math.PI / 2, this.rule() + (q.pos.s < 0 ? ' · 코일 옆에서는 코일 속과 반대 방향' : '')); q.ang = Math.cos(q.ang) > 0 ? 0 : Math.PI; },
  draw() {
    const C = window.EECoil8; cx.clearRect(0, 0, W, H); const q = this.q; if (!q || !C) return;
    const G = this.G(q.wind), L = [G.x - G.half, G.y + G.a], R = [G.x + G.half, G.y + G.a], by = 486;
    C.coilBack(cx, G, 10);
    C.line(cx, [L, [L[0], 450], [360, 450], [360, by], [q.plusLeft ? 500 : 511, by]], '#c9733a', 6); C.line(cx, [R, [R[0], 450], [740, 450], [740, by], [q.plusLeft ? 589 : 600, by]], '#c9733a', 6);
    C.coilFront(cx, G, 10);
    // 전지 : 볼록한 돌기 쪽이 (+)
    const px = q.plusLeft ? 498 : 602, mx = q.plusLeft ? 602 : 498, s = q.plusLeft ? 1 : -1;
    C.box(cx, 510, by - 24, 80, 48, 8, '#3d4f63', '#b9c8d8', 2); C.box(cx, q.plusLeft ? 510 : 566, by - 24, 24, 48, 6, '#b8452f');
    C.box(cx, q.plusLeft ? 499 : 590, by - 11, 11, 22, 3, '#d9e1ea');
    text('+', px - 22 * s, by - 32, '#FF8A7A', 30, 'center'); text('−', mx + 22 * s, by - 32, '#cfd8e2', 30, 'center');
    if (q.arrows || q.res) C.frontArrows(cx, G, q.plusLeft ? 1 : -1, this.t, 11);
    if (q.type === 'needle') {
      C.disc(cx, q.pos.x, q.pos.y, 58, 'rgba(255,214,10,.14)');
      C.compass(cx, q.pos.x, q.pos.y, 50, q.res ? q.ans : q.ang);
      text('나침반(' + q.pos.k + ')의 바늘을 돌려 놓아요', 550, 66, '#f5f5f7', 28, 'center');
    } else {
      text('N극이 되는 코일의 끝을 눌러요', 550, 66, '#FFD60A', 28, 'center');
      [[320, '왼쪽 끝', false], [780, '오른쪽 끝', true]].forEach((a) => {
        const right = q.res && a[2] === q.nRight;
        C.box(cx, a[0] - 72, 234, 144, 56, 14, right ? '#E8432E' : 'rgba(255,255,255,.08)', right ? '#fff' : '#FFD60A', 2);
        text(right ? 'N극' : a[1], a[0], 271, '#fff', 26, 'center');
      });
    }
    if (q.res) { text(q.res.ok ? '정답!' : '아쉬워요', 550, 540, q.res.ok ? '#30D158' : '#FF6A3D', 28, 'center'); text(q.res.why, 550, 572, '#d6d6db', 21, 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 592, W - 120, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 592, (W - 120) * this.left / 60, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 전기 9차시 코일이 받는 힘 · 코일 그네 높이 올리기 ----------
   화면을 누를 때마다 전류의 방향이 바뀐다 → 자석 앞 코일이 받는 힘의 방향이 바뀐다.
   그네가 움직이는 방향과 힘의 방향이 같게 바꿔 주면 흔들림이 점점 커진다.
   - 30초 · 기록 = 가장 크게 올라간 각도 · 힘의 크기는 거리와 관계없이 같다고 봄(화면에 밝힘) */
const E9 = { gate: true, id: 'swing', n: 9, title: '코일 그네 높이 올리기', link: '9차시 자기장 속 코일이 받는 힘',
  how: '화면을 누를 때마다 전류의 방향이 바뀌어요. 힘이 작아서 가만두면 조금 기울고 멈춰요. 때를 잘 맞춰 바꿔 그네를 가장 높이 올려 보세요.',
  note: '기록 기준: 30초 동안 가장 크게 올라간 각도(°)예요. 클수록 위예요. 흔들림은 느리게 보여 주고, 힘의 크기는 거리와 관계없이 같다고 봤어요.',
  better: 'high', fmt: (v) => v + '°', ph: '예) 그네가 자석 쪽으로 갈 때는 끌어당기고, 돌아올 때는 밀어내게 바꿔 볼래요. 움직이는 방향으로 힘을 줘야 커지니까요.',
  init() { this.th = 0; this.om = 0; this.dir = 0; this.best = 0; this.left = 30; this.t = 0; this.taps = 0;
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); let dt = Math.min(.05, (now - last) / 1000); last = now;
      if (this.dir) this.left -= dt;
      this.t += dt;
      for (let k = 0; k < 4; k++) { const h = dt / 4, sg = this.dir ? window.EEForce9.forceSign(this.dir, 'N') : 0;
        this.om += (-9.87 * (Math.sin(this.th) - sg * .072 * Math.cos(this.th)) - .34 * this.om) * h; this.th += this.om * h; }
      if (this.th > .96) { this.th = .96; this.om = 0; } if (this.th < -.96) { this.th = -.96; this.om = 0; }
      this.best = Math.max(this.best, Math.abs(this.th) * 180 / Math.PI);
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(Math.round(this.best), '전류 방향을 ' + this.taps + '번 눌렀어요'); return false; } this.draw(); }); },
  down() { if (this.done) return; this.dir = this.dir ? -this.dir : 1; this.taps++; },
  draw() {
    const C = window.EECoil8, F = window.EEForce9; cx.clearRect(0, 0, W, H); if (!C || !F) return;
    const px = 440, py = 70, L = 330;
    C.box(cx, px - 36, py - 18, 72, 20, 6, '#33475c', '#b9c8d8', 2);
    // 지나간 가장 높은 각도
    const b = this.best * Math.PI / 180;
    cx.strokeStyle = 'rgba(255,255,255,.16)'; cx.lineWidth = 3; cx.beginPath(); cx.arc(px, py, L, Math.PI / 2 - .96, Math.PI / 2 + .96); cx.stroke();
    if (this.best > 1) [-1, 1].forEach((s) => { C.line(cx, [[px + s * Math.sin(b) * (L - 22), py + Math.cos(b) * (L - 22)], [px + s * Math.sin(b) * (L + 22), py + Math.cos(b) * (L + 22)]], '#FFD60A', 5); });
    F.faceMagnet(cx, 790, py + L - 30, 190, 100, 'N');
    F.swingCoil(cx, px, py, L, this.th, 66, this.dir, this.t, false);
    text('지금 ' + Math.round(Math.abs(this.th) * 180 / Math.PI) + '°', 120, 150, '#f5f5f7', 30, 'center');
    text('최고 ' + Math.round(this.best) + '°', 120, 196, '#FFD60A', 34, 'center');
    const lbl = this.dir === 0 ? '화면을 눌러 시작!' : '앞쪽 전류 ' + (this.dir > 0 ? '아래 ↓' : '위 ↑');
    C.box(cx, 300, 506, 280, 62, 16, 'rgba(255,214,10,.14)', '#FFD60A', 2); text(lbl, 440, 546, '#FFD60A', 26, 'center');
    text('누를 때마다 전류 방향이 바뀌어요', 885, 500, '#a1a1a8', 20, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 592, W - 120, 12); cx.fillStyle = this.left < 8 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 592, (W - 120) * this.left / 30, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '최고 <b>' + Math.round(this.best) + '°</b>');
  } };

const GAMES = { fric: E1, follow: E10, induc: E2, circuit: E3, rank: E4, ohm: E5, conn: E6, bill: E7, needle: E8, swing: E9 }; let G = GAMES[root.dataset.game]; if (!G) return;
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
