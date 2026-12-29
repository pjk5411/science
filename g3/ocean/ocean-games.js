/* 수권과 해수의 순환 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 수권과 해수의 순환 1차시 · 이 물은 누구? (사건 추리) ----------
   사건 파일마다 정체를 숨긴 물(해수·빙하·지하수·하천수·호수) 하나가 나옴.
   오른쪽 증거 카드 4장(상태·맛·있는 곳·양·움직임 가운데 4가지, 순서는 섞임)을 필요한 만큼 열고 아래에서 물을 고름.
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −1점과 풀이. 60초. 맨 처음 한 판은 연습(기록 없음).
   과학 약속: 양은 숫자 대신 「가장 많다」「아주 적다」처럼 비교로만 씀(수치 암기 게임이 되지 않게).
   짠맛은 「거의 나지 않는다」(짠 호수·짠 지하수도 일부 있음). 빙하는 고체, 지하수는 흙·암석 틈의 물(동굴 속 강 아님).
   정답 그림·이름은 고른 뒤에만 보임. */
const WH_STAT = { miss: {}, open: 0, hit: 0 };
const WH_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WH_IDS = ['sea', 'ice', 'ground', 'river', 'lake'];
const WH_NAME = { sea: '해수', ice: '빙하', ground: '지하수', river: '하천수', lake: '호수' };
const WH_CLUE = {
  state: { t: '상태', v: { sea: '액체예요', ice: '고체(얼음)예요', ground: '액체예요', river: '액체예요', lake: '액체예요' } },
  salt: { t: '맛', v: { sea: '짠맛이 나요', ice: '짠맛이 거의 나지 않아요', ground: '짠맛이 거의 나지 않아요', river: '짠맛이 거의 나지 않아요', lake: '짠맛이 거의 나지 않아요' } },
  where: { t: '있는 곳', v: { sea: '바다에 있어요', ice: '극지방이나 아주 높은 산에 있어요', ground: '땅속 흙과 암석의 틈에 있어요', river: '땅 위의 물길에 있어요', lake: '땅 위의 우묵한 곳에 있어요' } },
  amount: { t: '양', v: { sea: '수권에서 가장 많아요', ice: '담수 가운데 가장 많아요', ground: '담수 가운데 두 번째로 많아요', river: '아주 적어요', lake: '아주 적어요' } },
  move: { t: '움직임', v: { sea: '파도가 치고 큰 흐름이 있어요', ice: '아주 천천히 흘러내려요', ground: '작은 틈을 따라 아주 느리게 움직여요', river: '높은 곳에서 낮은 곳으로 흘러요', lake: '한곳에 고여 있어요' } }
};
const WH_WHY = { sea: '짠맛이 나는 물은 해수예요.', ice: '고체인 물, 극지방과 높은 산의 물은 빙하예요.', ground: '땅속 틈에서 아주 느리게 움직이는 물은 지하수예요.', river: '땅 위를 높은 곳에서 낮은 곳으로 흐르는 물은 하천수예요.', lake: '땅 위 우묵한 곳에 고여 있는 물은 호수예요.' };
/* 물 그림 (oc1-core.js 의 OC1.icon 과 같은 모양을 게임 캔버스에) */
function whIcon(id, x, y, s, t) {
  if (window.OC1 && OC1.icon) { OC1.icon(cx, id, x, y, s, t); return; }
  cx.fillStyle = '#2f6fd0'; WH_RR(x - 60 * s, y - 42 * s, 120 * s, 84 * s, 14); cx.fill();
}
const WHG = { gate: true, id: 'who', n: 1, title: '이 물은 누구?', link: '1차시 수권의 분포',
  how: '사건 파일마다 정체를 숨긴 물이 하나 나와요. 오른쪽 증거 카드를 필요한 만큼 눌러 열고, 아래에서 해수·빙하·지하수·하천수·호수 가운데 하나를 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎이고 풀이가 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 증거는 상태·맛·있는 곳·양·움직임 가운데 네 가지예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「아주 적어요」 카드만 보고 하천수를 골랐다가 틀렸어요. 하천수와 호수는 둘 다 양이 적으니까, 흐르는지 고여 있는지 증거를 하나 더 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 100 + i * 96, w: 412, h: 86, i })); },
  ans() { return WH_IDS.map((id, i) => ({ x: 24 + i * 126, y: 500, w: 118, h: 96, id })); },
  init() {
    this.prac = !WHG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { WH_STAT.miss = {}; WH_STAT.open = 0; WH_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = null; this.tt = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 아래에서 물을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw; this.tt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHG._pracDone) return; WHG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let id; do { id = WH_IDS[Math.floor(Math.random() * 5)]; } while (id === this.last);
    this.last = id; this.who = id; this.round++; this.res = null; this.st = 0; this.open = [false, false, false, false];
    const types = Object.keys(WH_CLUE).sort(() => Math.random() - .5).slice(0, 4);
    this.ev = types.map((t) => ({ t: WH_CLUE[t].t, v: WH_CLUE[t].v[id], type: t }));
  },
  pick(g) {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    const good = g === this.who, gain = good ? 5 - nOpen : -1;
    this.res = { good, gain, g }; this.st = 0; this.open = [true, true, true, true];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; WH_STAT.open += nOpen; WH_STAT.hit++; } else { const k = this.who + '>' + g; WH_STAT.miss[k] = (WH_STAT.miss[k] || 0) + 1; } }
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + '정답은 ' + WH_NAME[this.who] + '. ' + WH_WHY[this.who], good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    this.ans().forEach((b) => { if (hit(b)) this.pick(b.id); });
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    /* 사건 파일 */
    const B = { x: 16, y: 58, w: 640, h: 426 };
    cx.fillStyle = '#d9c08f'; WH_RR(B.x, B.y, B.w, B.h, 16); cx.fill(); cx.fillStyle = '#c9ad78'; WH_RR(B.x, B.y, 220, 40, 12); cx.fill();
    text('사건 파일 ' + this.round, B.x + 110, B.y + 28, '#3b2b14', 20, 'center');
    cx.fillStyle = '#f3ead6'; WH_RR(B.x + 20, B.y + 56, B.w - 40, B.h - 76, 12); cx.fill();
    if (!this.res) {
      /* 정체를 숨긴 물: 물방울 실루엣 + 물음표 */
      const x = B.x + B.w / 2, y = B.y + 220, s = 1 + .03 * Math.sin(this.tt * 3);
      cx.save(); cx.translate(x, y); cx.scale(s, s); cx.fillStyle = '#2b3445'; cx.beginPath(); cx.moveTo(0, -120); cx.bezierCurveTo(70, -30, 90, 20, 90, 50); cx.bezierCurveTo(90, 110, 40, 140, 0, 140); cx.bezierCurveTo(-40, 140, -90, 110, -90, 50); cx.bezierCurveTo(-90, 20, -70, -30, 0, -120); cx.fill(); cx.restore();
      text('?', x, y + 70, '#ffd60a', 110, 'center');
      text('이 물은 누구일까?', x, B.y + B.h - 30, '#3b2b14', 24, 'center');
    } else {
      const x = B.x + B.w / 2, y = B.y + 200;
      whIcon(this.who, x, y, 2.4, this.tt);
      text(WH_NAME[this.who], x, B.y + B.h - 60, '#1b2333', 40, 'center');
      if (!this.res.good) text('내가 고른 답: ' + WH_NAME[this.res.g], x, B.y + B.h - 26, '#b3261e', 20, 'center');
    }
    /* 답 고르기 */
    this.ans().forEach((b) => { const pick = this.res && this.res.g === b.id, right = this.res && this.who === b.id;
      cx.fillStyle = right ? '#1f5f3a' : pick ? '#6b1f1f' : '#2c2c2e'; WH_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#30d158' : pick ? '#ff6b6b' : '#48484a'; cx.lineWidth = 2; WH_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text(WH_NAME[b.id], b.x + b.w / 2, b.y + 60, '#fff', 28, 'center'); });
    /* 증거 카드 */
    text('증거 · 눌러서 열어요', 672, 84, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; WH_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; WH_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text('증거 ' + (b.i + 1) + (on ? ' · ' + e.t : ''), b.x + 18, b.y + 32, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? e.v : '눌러서 열기', b.x + 18, b.y + 68, on ? '#fff' : '#aeaeb2', on && e.v.length > 15 ? 20 : 23, 'left'); });
    const nOpen = this.open.filter(Boolean).length;
    if (!this.res) text(nOpen ? '지금 맞히면 +' + (5 - nOpen) + '점' : '증거를 한 장 이상 열어요', 878, 520, nOpen ? '#7cf29a' : '#8e8e93', 24, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 878, 520, this.res.good ? '#7cf29a' : '#ff8a80', 30, 'center');
    text('아래 답 단추를 누르면 바로 정해져요', 878, 556, '#8e8e93', 17, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 물을 무엇과 헷갈렸는지, 증거를 몇 장 열었는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.who = function () {
  const ms = Object.keys(WH_STAT.miss).sort((a, b) => WH_STAT.miss[b] - WH_STAT.miss[a]), avg = WH_STAT.hit ? WH_STAT.open / WH_STAT.hit : 0;
  if (!ms.length) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요. 어떤 증거가 한 장만으로도 정체를 알려 줄까요?' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const [a, b] = ms[0].split('>');
  const pair = [a, b].sort().join('-');
  const H = { 'lake-river': '하천수와 호수는 둘 다 양이 아주 적어요. 흐르는지, 고여 있는지를 봐요.', 'ground-lake': '지하수는 땅속 틈에, 호수는 땅 위에 있어요.', 'ground-river': '지하수는 땅속 틈에서 아주 느리게, 하천수는 땅 위에서 흘러요.', 'ice-sea': '빙하는 고체이고 짠맛이 거의 나지 않아요.' };
  const jo = (w) => { const ch = w.charCodeAt(w.length - 1) - 0xAC00; return ch >= 0 && ch % 28 ? '과' : '와'; };
  return { weak: WH_NAME[a] + jo(WH_NAME[a]) + ' ' + WH_NAME[b], hint: H[pair] || ('정답은 ' + WH_NAME[a] + '였어요. ' + WH_WHY[a]) };
};

/* ---------- 수권과 해수의 순환 2차시 · 마을 우물 지키기 (손맛 조준) ----------
   6년 동안 마을 우물을 맡음. 해마다 그해의 비(장마처럼 많음·보통·가뭄)와 마을에 필요한 물(막대 위 노란 선)이 나옴.
   오른쪽 큰 펌프 단추를 꾹 누르는 동안 퍼 올릴 양이 올라가고, 손을 떼면 1년이 흐름 → 지하수면이 오르내림.
   지하수 물 셈은 실험(oc2-core.js OC2.wellModel)과 같음: 지하수 변화 = 스며든 빗물 − 퍼 올린 물 − 강으로 빠져나간 물.
   점수(한 해): 물 공급 0~3점(댄 물 ÷ 필요한 물 × 3, 반올림) + 해가 끝날 때 지하수면이 안전선 위면 +2, 우물이 마르면 −2.
   비가 적은 해에 필요한 물을 다 퍼 올리면 지하수면이 안전선 아래로 내려가므로, 채워지는 양을 생각해 조절해야 점수가 커짐.
   맨 처음 두 해는 연습(기록 없음). 양은 단위 없는 모형, 1년은 2초 빨리 감기. 결과(지하수면 변화·점수)는 손을 뗀 뒤에만 보임. */
const WL_RAIN = { wet: { n: '비가 많은 해', r: 3.0 }, mid: { n: '보통인 해', r: 1.6 }, dry: { n: '가뭄', r: .45 } };
const WL_SURF = { soil: { n: '흙·풀', f: .6 }, block: { n: '스며드는 보도블록', f: .42 } };
const WL_M = { H0: 8.2, RIV: 7.4, K: 1.0, S: .32, BOT: 4.7, CONE: .35, SAFE: 6.4, TOP: 9.6, PMAX: 2.0 };
const WL_STAT = { dryOver: 0, wetUnder: 0, years: 0 };
const WL_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const WL_BTN = { x: 836, y: 300, w: 250, h: 250 };
function wlYear(h, rain, surf, P) {
  /* 한 해를 작은 걸음으로 나눠 셈 · 반환: 끝 높이, 마른 적, 평균 흐름 */
  let inf = 0, out = 0, riv = 0, dry = false; const n = 40, dt = 1 / n;
  for (let i = 0; i < n; i++) {
    const fi = WL_RAIN[rain].r * WL_SURF[surf].f, d = h - WL_M.CONE * P < WL_M.BOT, o = d ? 0 : P, rv = Math.max(0, WL_M.K * (h - WL_M.RIV));
    if (d) dry = true; h = Math.max(2.2, Math.min(WL_M.TOP, h + (fi - o - rv) / WL_M.S * dt)); inf += fi * dt; out += o * dt; riv += rv * dt;
  }
  return { h, dry, inf, out, riv };
}
const WLG = { gate: true, id: 'well', n: 2, title: '마을 우물 지키기', link: '2차시 수자원과 지하수',
  how: '해마다 그해의 비와 마을에 필요한 물(막대의 노란 선)이 나와요. 오른쪽 큰 펌프 단추를 꾹 누르고 있으면 퍼 올릴 양이 올라가요. 알맞을 때 손을 떼면 1년이 흘러요. 필요한 물을 댈수록 점수를 얻고, 해가 끝날 때 지하수면이 안전선 위에 있으면 +2점, 우물이 마르면 −2점이에요. 맨 처음 두 해는 연습이에요.',
  note: '기록 기준: 6년 동안 모은 점수예요(최고 30점). 높을수록 위예요. 지하수는 빗물이 스며든 만큼 채워져요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 가뭄인 해에도 필요한 물을 다 퍼 올렸더니 지하수면이 안전선 아래로 내려갔어요. 다음엔 가뭄에는 조금 덜 퍼 올리고, 비가 많은 해에 넉넉히 퍼 올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !WLG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { WL_STAT.dryOver = 0; WL_STAT.wetUnder = 0; WL_STAT.years = 0; }
    this.N = this.prac ? 2 : 6; this.yr = 0; this.score = 0; this.h = WL_M.H0; this.amt = 0; this.hold = false; this.phase = 'aim'; this.res = null; this.anim = 0; this.t = 0; this.log = [];
    this.surf = 'soil';
    const seq = this.prac ? ['mid', 'dry'] : ['wet', 'mid', 'mid', 'dry', 'dry', 'wet'].sort(() => Math.random() - .5);
    if (!this.prac && seq[0] === 'dry') { const j = seq.indexOf('mid'); [seq[0], seq[j]] = [seq[j], seq[0]]; }
    this.seq = seq; this.newYear();
    msg(this.prac ? '연습이에요(기록 없음). 펌프 단추를 꾹 눌렀다 떼요.' : '비가 적은 해에는 어떻게 할까요?', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.phase === 'aim' && this.hold) this.amt = Math.min(WL_M.PMAX, this.amt + dt * .85);
      if (this.phase === 'run') { this.anim += dt / 2; if (this.anim >= 1) { this.anim = 1; this.phase = 'show'; this.showT = 0; this.scoreYear(); } }
      else if (this.phase === 'show') { this.showT += dt; if (this.showT > 2.6) { if (this.yr >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '6년 · 우물이 마른 해 ' + this.log.filter((l) => l.dry).length + '번 · 안전선을 지킨 해 ' + this.log.filter((l) => l.safe).length + '번'); return false; } this.newYear(); } }
      this.draw(); });
  },
  endPrac() { if (WLG._pracDone) return; WLG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newYear() {
    this.yr++; this.rain = this.seq[this.yr - 1]; this.need = Math.round((.9 + Math.random() * .4) * 10) / 10; this.amt = 0; this.phase = 'aim'; this.res = null; this.anim = 0; this.h0 = this.h;
  },
  release() {
    if (this.phase !== 'aim') return; this.hold = false;
    const r = wlYear(this.h, this.rain, this.surf, this.amt); this.res = r; this.phase = 'run'; this.anim = 0;
  },
  scoreYear() {
    const r = this.res, sup = Math.round(3 * Math.min(1, r.out / this.need)), safe = r.h >= WL_M.SAFE, tb = r.dry ? -2 : safe ? 2 : 0, gain = sup + tb;
    this.h = r.h; this.res.sup = sup; this.res.tb = tb; this.res.gain = gain;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); WL_STAT.years++; if (this.rain === 'dry' && (r.dry || !safe)) WL_STAT.dryOver++; if (this.rain === 'wet' && sup < 3) WL_STAT.wetUnder++; }
    this.log.push({ dry: r.dry, safe: safe && !r.dry });
    msg((this.prac ? '' : (gain >= 0 ? '+' : '') + gain + '점 · ') + '물 공급 ' + sup + '점' + (r.dry ? ' · 우물이 말랐어요 −2' : safe ? ' · 안전선 지킴 +2' : ' · 지하수면이 안전선 아래 0'), gain >= 4 ? 'ok' : gain <= 1 ? 'no' : '');
  },
  down(e) { if (this.done) return; const p = this.p(e); const b = WL_BTN; if (this.phase === 'aim' && p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) this.hold = true; },
  move() {},
  up() { if (this.hold) this.release(); },
  ty(h) { return 250 + (10 - h) * 30; },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.yr + '</b>년째 / 6년 · 점수 <b>' + this.score + '</b>', '땅: ' + WL_SURF[this.surf].n);
    /* ---- 단면 (왼쪽) ---- */
    const L = { x: 12, y: 48, w: 690, h: 560 };
    cx.save(); WL_RR(L.x, L.y, L.w, L.h, 16); cx.clip();
    const wet = this.rain === 'wet', dry = this.rain === 'dry', run = this.phase !== 'aim';
    const sk = cx.createLinearGradient(0, 48, 0, 250); sk.addColorStop(0, dry ? '#4f86b8' : '#3a4d63'); sk.addColorStop(1, dry ? '#c4dcef' : '#8aa3b8'); cx.fillStyle = sk; cx.fillRect(L.x, 48, L.w, 202);
    if (dry) { cx.fillStyle = '#ffd34d'; cx.beginPath(); cx.arc(620, 100, 28, 0, 6.283); cx.fill(); }
    const nc = wet ? 5 : dry ? 1 : 3; cx.fillStyle = dry ? 'rgba(255,255,255,.6)' : 'rgba(205,214,226,.95)';
    for (let i = 0; i < nc; i++) { const x = 80 + i * 130, y = 90 + (i % 2) * 12; cx.beginPath(); cx.ellipse(x, y, 58, 18, 0, 0, 6.283); cx.ellipse(x - 30, y + 6, 30, 13, 0, 0, 6.283); cx.ellipse(x + 32, y + 6, 34, 13, 0, 0, 6.283); cx.fill(); }
    if (run && !dry || wet) { cx.strokeStyle = 'rgba(190,225,255,.7)'; cx.lineWidth = 2; const n = wet ? 40 : 22; for (let i = 0; i < n; i++) { const x = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1) * 660 + 20, y = 110 + ((this.t * 300 + (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1) * 130) % 130); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 4, y + 13); cx.stroke(); } }
    /* 땅 */
    const h = run && this.res ? this.h0 + (this.res.h - this.h0) * this.anim : this.h, ty = this.ty(h);
    cx.fillStyle = '#c69a62'; cx.fillRect(L.x, 250, L.w, 340);
    for (let g = 0; g < 220; g++) { const gx = 14 + ((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1)) * 686, gy = 262 + ((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1)) * 320; cx.fillStyle = 'rgba(225,190,140,.7)'; cx.beginPath(); cx.arc(gx, gy, 3 + g % 3, 0, 6.283); cx.fill(); }
    cx.fillStyle = 'rgba(50,120,215,.5)'; cx.fillRect(L.x, ty, L.w, 590 - ty);
    cx.fillStyle = '#5b5550'; cx.fillRect(L.x, 590, L.w, 20);
    cx.fillStyle = this.surf === 'soil' ? '#6fae55' : '#9aa1a8'; cx.fillRect(L.x, 246, L.w, 10);
    /* 안전선 · 우물 바닥 */
    const sy = this.ty(WL_M.SAFE), by = this.ty(WL_M.BOT);
    cx.strokeStyle = '#30d158'; cx.lineWidth = 3; cx.setLineDash([10, 8]); cx.beginPath(); cx.moveTo(L.x, sy); cx.lineTo(560, sy); cx.stroke(); cx.setLineDash([]);
    text('안전선', 24, sy - 8, '#7cf29a', 18, 'left');
    cx.strokeStyle = 'rgba(140,210,255,.95)'; cx.lineWidth = 3; cx.setLineDash([12, 8]); cx.beginPath(); cx.moveTo(L.x, ty); cx.lineTo(L.x + L.w, ty); cx.stroke(); cx.setLineDash([]);
    text('지하수면', 600, ty - 8, '#9fe0ff', 18, 'left');
    /* 우물 */
    const WXg = 320; cx.fillStyle = 'rgba(180,190,200,.95)'; cx.fillRect(WXg - 8, 190, 16, by - 190 + 6); cx.fillStyle = '#4b5563'; cx.fillRect(WXg - 20, by + 2, 40, 8); text('우물 바닥', WXg + 28, by + 10, 'rgba(255,255,255,.8)', 15, 'left');
    if (run && this.res && !this.res.dry && this.amt > 0) { cx.fillStyle = 'rgba(70,160,255,.85)'; cx.fillRect(WXg - 5, Math.max(200, ty), 10, by - Math.max(200, ty)); }
    cx.fillStyle = '#6b7280'; WL_RR(WXg - 32, 170, 64, 30, 8); cx.fill();
    [470, 580].forEach((x) => { cx.fillStyle = '#e9dcc6'; cx.fillRect(x - 30, 206, 60, 42); cx.fillStyle = '#c0533f'; cx.beginPath(); cx.moveTo(x - 38, 208); cx.lineTo(x, 178); cx.lineTo(x + 38, 208); cx.closePath(); cx.fill(); });
    if (run && this.res && this.res.dry && this.anim > .5) { cx.fillStyle = 'rgba(12,14,20,.85)'; WL_RR(WXg - 150, by + 22, 300, 40, 10); cx.fill(); text('올해 우물이 마른 때가 있었어요', WXg, by + 50, '#ff8a80', 20, 'center'); }
    text('잘라 본 모습 · 양은 모형', 690, 600, 'rgba(255,255,255,.5)', 14, 'right');
    cx.restore();
    /* ---- 오른쪽: 올해 카드 · 펌프 막대 · 단추 ---- */
    cx.fillStyle = '#1c1c1f'; WL_RR(716, 52, 372, 230, 16); cx.fill();
    text(this.yr + '년째 비', 734, 88, '#c7c7cc', 20, 'left');
    text(WL_RAIN[this.rain].n, 734, 130, dry ? '#ffb340' : wet ? '#64d2ff' : '#fff', 34, 'left');
    text('마을에 필요한 물', 734, 176, '#c7c7cc', 20, 'left');
    for (let i = 0; i < 10; i++) { cx.fillStyle = i < Math.round(this.need * 5) ? '#ffd60a' : 'rgba(255,255,255,.12)'; WL_RR(734 + i * 33, 190, 28, 28, 6); cx.fill(); }
    text('(노란 칸 = 필요한 물)', 734, 248, '#8e8e93', 16, 'left');
    /* 막대 */
    const GX = 730, GY = 300, GH = 250, GW = 84;
    cx.fillStyle = 'rgba(255,255,255,.08)'; WL_RR(GX, GY, GW, GH, 12); cx.fill();
    const fh = GH * this.amt / WL_M.PMAX; cx.fillStyle = '#0A84FF'; WL_RR(GX, GY + GH - fh, GW, Math.max(0, fh), 12); cx.fill();
    const ny = GY + GH - GH * this.need / WL_M.PMAX; cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(GX - 6, ny); cx.lineTo(GX + GW + 6, ny); cx.stroke();
    text('필요', GX + GW / 2, ny - 8, '#ffd60a', 16, 'center');
    text('퍼 올릴 양', GX + GW / 2, GY + GH + 26, '#fff', 18, 'center');
    /* 단추 */
    const b = WL_BTN, on = this.hold;
    cx.fillStyle = this.phase === 'aim' ? (on ? '#0060df' : '#0A84FF') : '#2c2c2e'; WL_RR(b.x, b.y, b.w, b.h, 24); cx.fill();
    if (this.phase === 'aim') { text('꾹 눌러', b.x + b.w / 2, b.y + 96, '#fff', 30, 'center'); text('퍼 올리기', b.x + b.w / 2, b.y + 138, '#fff', 30, 'center'); text('떼면 1년이 흘러요', b.x + b.w / 2, b.y + 190, 'rgba(255,255,255,.8)', 18, 'center'); }
    else if (this.phase === 'run') text('1년 흐르는 중…', b.x + b.w / 2, b.y + 132, '#ffd60a', 24, 'center');
    else if (this.res) { const r = this.res; text((r.gain >= 0 ? '+' : '') + r.gain + '점', b.x + b.w / 2, b.y + 70, r.gain >= 4 ? '#7cf29a' : r.gain <= 1 ? '#ff8a80' : '#fff', 40, 'center');
      const items = [['스며든 빗물', r.inf, '#7cc4ff'], ['퍼 올린 물', r.out, '#ffd60a'], ['강으로 나감', r.riv, '#2fd0c0']];
      items.forEach((it, i) => { const y = b.y + 112 + i * 44; text(it[0], b.x + 14, y + 16, '#fff', 16, 'left'); cx.fillStyle = 'rgba(255,255,255,.12)'; WL_RR(b.x + 112, y + 2, 124, 18, 6); cx.fill(); cx.fillStyle = it[2]; WL_RR(b.x + 112, y + 2, Math.max(2, 124 * Math.min(1, it[1] / 2.2)), 18, 6); cx.fill(); }); }
    cx.restore();
  }
};
/* 결과 카드: 가뭄인 해에 너무 많이 퍼 올렸는지, 비가 많은 해에 덜 퍼 올렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.well = function () {
  if (WL_STAT.dryOver) return { weak: '가뭄인 해', hint: '가뭄인 해에는 스며드는 빗물이 아주 적어요. 필요한 물을 다 퍼 올리면 지하수면이 안전선 아래로 내려가요. 조금 덜 퍼 올려 보세요.' };
  if (WL_STAT.wetUnder) return { weak: '비가 많은 해', hint: '비가 많은 해에는 빗물이 많이 스며들어요. 필요한 물을 넉넉히 퍼 올려도 지하수면이 지켜져요.' };
  return { hint: '채워지는 양을 생각하며 잘 조절했어요. 땅이 아스팔트라면 어떻게 달라질까요?' };
};

/* ---------- 수권과 해수의 순환 3차시 · 바다 수온 탐정 (사건 추리) ----------
   사건 파일마다 수온계가 찍은 기록 하나가 나옴. 두 종류의 사건이 섞임.
   ① 「이 기록은 어느 층?」 정답: 혼합층·수온 약층·심해층  ② 「이 바다는 어느 위도대?」 정답: 저위도·중위도·고위도
   오른쪽 증거 카드 4장(사건마다 섞임)을 필요한 만큼 열고 아래 답 단추를 누름. 맞히면 5 − 연 카드 수, 틀리면 −1점과 풀이. 60초.
   맨 처음 한 판은 연습(기록 없음). 증거 문장에는 정답 이름을 쓰지 않음. 깊이·수온은 예시값(지도서 그림 3-5 모양). */
const TD_STAT = { miss: {}, open: 0, hit: 0 };
const TD_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const TD_LAYER = ['mix', 'thermo', 'deep'], TD_LAT = ['low', 'midlat', 'high'];
const TD_NAME = { mix: '혼합층', thermo: '수온 약층', deep: '심해층', low: '저위도', midlat: '중위도', high: '고위도' };
const TD_CLUES = {
  mix: ['깊이 약 50 m에서 쟀어요', '바로 위·아래 물과 수온이 거의 같아요', '바람이 불면 물이 위아래로 잘 섞여요', '햇빛을 많이 받아 이 바다에서 가장 따뜻한 쪽이에요', '여름과 겨울에 수온이 많이 달라요'],
  thermo: ['깊이 약 400 m에서 쟀어요', '조금만 더 내려가도 수온이 크게 낮아져요', '위는 따뜻하고 아래는 차가워 물이 잘 섞이지 않아요', '위층과 아래층 사이에 끼어 있어요', '따뜻한 물이 위, 찬 물이 아래라 대류가 일어나지 않아요'],
  deep: ['깊이 약 2500 m에서 쟀어요', '햇빛이 전혀 닿지 않아요', '1년 내내 수온이 거의 변하지 않아요', '적도 바다와 극 바다에서 수온이 거의 같아요', '수온이 2 °C쯤으로 아주 낮아요'],
  low: ['해수면 수온이 28 °C쯤이에요', '한낮의 해가 머리 위 가까이 높이 떠요', '같은 넓이의 바다가 받는 햇빛 에너지가 가장 많아요', '적도 가까이에 있어요', '1년 내내 바닷물이 따뜻해요'],
  midlat: ['해수면 수온이 15 °C쯤이에요', '한낮의 해가 비스듬히 떠요', '여름과 겨울의 해수면 수온 차이가 커요', '적도와 극의 가운데쯤에 있어요', '우리나라 둘레 바다와 비슷한 위도예요'],
  high: ['해수면 수온이 0 °C 가까이예요', '한낮의 해가 낮게 떠요', '같은 햇빛이 넓게 퍼져 한 칸이 받는 에너지가 적어요', '바다 얼음이 떠 있을 때가 많아요', '극 가까이에 있어요']
};
const TD_WHY = { mix: '바람에 섞여 수온이 거의 일정한 맨 위층은 혼합층이에요.', thermo: '깊어질수록 수온이 급하게 낮아지고 잘 섞이지 않는 층은 수온 약층이에요.', deep: '햇빛이 닿지 않아 수온이 낮고 1년 내내 거의 일정한 층은 심해층이에요.',
  low: '햇빛이 높이 비쳐 같은 넓이가 받는 에너지가 많은 곳은 저위도예요.', midlat: '해가 비스듬히 뜨고 계절 차이가 큰 곳은 중위도예요.', high: '햇빛이 넓게 퍼져 에너지가 적고 수온이 낮은 곳은 고위도예요.' };
const TDG = { gate: true, id: 'tdet', n: 3, title: '바다 수온 탐정', link: '3차시 위도와 깊이에 따른 해수의 온도',
  how: '사건 파일마다 수온계가 찍은 기록이 하나 나와요. 「어느 층일까?」 사건과 「어느 위도대일까?」 사건이 섞여 나와요. 오른쪽 증거 카드를 필요한 만큼 눌러 열고, 아래에서 답을 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 깊이·수온은 예시값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「수온이 거의 변하지 않아요」만 보고 혼합층을 골랐다가 틀렸어요. 심해층도 수온이 일정하니까 다음엔 깊이나 햇빛 증거를 하나 더 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 100 + i * 96, w: 412, h: 86, i })); },
  ans() { const ids = this.kind === 'layer' ? TD_LAYER : TD_LAT; return ids.map((id, i) => ({ x: 24 + i * 212, y: 500, w: 200, h: 96, id })); },
  init() {
    this.prac = !TDG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { TD_STAT.miss = {}; TD_STAT.open = 0; TD_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.last = null; this.tt = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 아래에서 답을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.tt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (TDG._pracDone) return; TDG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    this.kind = Math.random() < .5 ? 'layer' : 'lat'; const ids = this.kind === 'layer' ? TD_LAYER : TD_LAT; let id;
    do { id = ids[Math.floor(Math.random() * 3)]; } while (id === this.last);
    this.last = id; this.who = id; this.round++; this.res = null; this.open = [false, false, false, false];
    this.ev = TD_CLUES[id].slice().sort(() => Math.random() - .5).slice(0, 4);
  },
  pick(g) {
    if (this.res || this.pause > 0) return; const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    const good = g === this.who, gain = good ? 5 - nOpen : -1; this.res = { good, gain, g }; this.open = [true, true, true, true];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; TD_STAT.open += nOpen; TD_STAT.hit++; } else { const k = this.who + '>' + g; TD_STAT.miss[k] = (TD_STAT.miss[k] || 0) + 1; } }
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + '정답은 ' + TD_NAME[this.who] + '. ' + TD_WHY[this.who], good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.4;
  },
  down(e) { if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; }); this.ans().forEach((b) => { if (hit(b)) this.pick(b.id); }); },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = { x: 16, y: 58, w: 640, h: 426 };
    cx.fillStyle = '#d9c08f'; TD_RR(B.x, B.y, B.w, B.h, 16); cx.fill(); cx.fillStyle = '#c9ad78'; TD_RR(B.x, B.y, 220, 40, 12); cx.fill();
    text('사건 파일 ' + this.round, B.x + 110, B.y + 28, '#3b2b14', 20, 'center');
    cx.fillStyle = '#f3ead6'; TD_RR(B.x + 20, B.y + 56, B.w - 40, B.h - 76, 12); cx.fill();
    text(this.kind === 'layer' ? '이 기록은 어느 층에서 쟀을까?' : '이 기록의 바다는 어느 위도대일까?', B.x + B.w / 2, B.y + 96, '#1b2333', 28, 'center');
    /* 수온계 기록 쪽지 그림 (정답 이름 없음) */
    const x0 = B.x + 210, y0 = B.y + 120;
    cx.fillStyle = '#fff'; TD_RR(x0, y0, 220, 208, 14); cx.fill(); cx.strokeStyle = '#b9a477'; cx.lineWidth = 2; TD_RR(x0, y0, 220, 208, 14); cx.stroke();
    cx.fillStyle = '#e5e7eb'; TD_RR(x0 + 96, y0 + 24, 28, 140, 14); cx.fill(); cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(x0 + 110, y0 + 176, 22, 0, 6.283); cx.fill();
    cx.fillRect(x0 + 104, y0 + 70 + 30 * Math.sin(this.tt * 1.6), 12, 110 - 30 * Math.sin(this.tt * 1.6));
    text(this.res ? TD_NAME[this.who] : '?', x0 + 110, y0 + 254, this.res ? (this.res.good ? '#1f6b3a' : '#b3261e') : '#7a5c1f', this.res ? 34 : 40, 'center');
    if (this.res && !this.res.good) text('내가 고른 답: ' + TD_NAME[this.res.g], B.x + B.w / 2, B.y + B.h - 18, '#b3261e', 20, 'center');
    this.ans().forEach((b) => { const pick = this.res && this.res.g === b.id, right = this.res && this.who === b.id;
      cx.fillStyle = right ? '#1f5f3a' : pick ? '#6b1f1f' : '#2c2c2e'; TD_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#30d158' : pick ? '#ff6b6b' : '#48484a'; cx.lineWidth = 2; TD_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text(TD_NAME[b.id], b.x + b.w / 2, b.y + 60, '#fff', 28, 'center'); });
    text('증거 · 눌러서 열어요', 672, 84, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; TD_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; TD_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      text('증거 ' + (b.i + 1), b.x + 18, b.y + 32, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? e : '눌러서 열기', b.x + 18, b.y + 68, on ? '#fff' : '#aeaeb2', on && e.length > 20 ? 17 : on && e.length > 16 ? 19 : 23, 'left'); });
    const nOpen = this.open.filter(Boolean).length;
    if (!this.res) text(nOpen ? '지금 맞히면 +' + (5 - nOpen) + '점' : '증거를 한 장 이상 열어요', 878, 520, nOpen ? '#7cf29a' : '#8e8e93', 24, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 878, 520, this.res.good ? '#7cf29a' : '#ff8a80', 30, 'center');
    text('아래 답 단추를 누르면 바로 정해져요', 878, 556, '#8e8e93', 17, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.tdet = function () {
  const ms = Object.keys(TD_STAT.miss).sort((a, b) => TD_STAT.miss[b] - TD_STAT.miss[a]);
  if (!ms.length) return { hint: TD_STAT.hit && TD_STAT.open / TD_STAT.hit > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const [a, b] = ms[0].split('>');
  return { weak: TD_NAME[a] + ' · ' + TD_NAME[b], hint: TD_WHY[a] };
};

/* ---------- 수권과 해수의 순환 4차시 · 혼합층 조준 (손맛 조준) ----------
   바다마다 목표가 나옴: ① 점선 그래프(목표 바다의 깊이별 수온) — 수온이 꺾이기 시작하는 깊이(혼합층 아래 끝)를 읽어야 함
   ② 말로 된 목표 「여름 동해(햇빛 강함·바람 약함)」·「겨울 동해(북서 계절풍이 셈)」 — 계절과 바람 세기의 관계를 써야 함.
   오른쪽 큰 바람 단추를 꾹 누르는 동안 바람 세기가 올라가고, 손을 떼면 바람이 불어 바닷물이 섞임 → 혼합층 두께 = 5 + 175×세기 (m).
   (실험 oc4-core.js 와 같은 약속: 바람은 물을 섞고, 셀수록 혼합층이 두꺼움. 햇빛(표층 수온)은 바다마다 정해져 있음.)
   점수(한 바다): 그래프 목표는 두께 차이 8 m 안 5점 · 16 m 안 3점 · 28 m 안 1점. 말 목표는 여름 35 m 이하 5점 · 55 m 이하 3점 · 80 m 이하 1점,
   겨울 110 m 이상 5점 · 85 m 이상 3점 · 60 m 이상 1점. 5점이 아니면 결과를 보고 한 번 더(두 번째는 −1점), 둘 중 높은 점수.
   맨 처음 한 바다는 연습(기록 없음), 본 게임 여섯 바다(최고 30점). 결과(내 그래프·점수)는 손을 뗀 뒤에만 보임. 수온·깊이는 예시값. */
const MX_STAT = { over: 0, under: 0, sumWrong: 0, winWrong: 0 };
const MX_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const MX_BTN = { x: 816, y: 312, w: 272, h: 240 };
const MX_G = { x: 500, w: 290, y0: 74, k: 2.55 };
function mxProf(ts, hm, d) { return d <= hm ? ts : 4 + (ts - 4) * Math.exp(-(d - hm) / 38); }
function mxCol(t) { const u = Math.max(0, Math.min(1, (t - 2) / 26)), st = [[40, 70, 160], [60, 140, 220], [90, 200, 200], [230, 220, 110], [240, 140, 60]];
  const k = u * (st.length - 1), i = Math.min(st.length - 2, Math.floor(k)), f = k - i, a = st[i], b = st[i + 1]; return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }
const MXG = { gate: true, id: 'mixaim', n: 4, title: '혼합층 조준', link: '4차시 해수의 연직 수온 분포 실험',
  how: '바다마다 목표가 나와요. 점선 그래프가 있으면 수온이 꺾이기 시작하는 깊이를 읽어요. 「여름 동해」·「겨울 동해」는 그 계절의 바람을 떠올려요. 오른쪽 바람 단추를 꾹 누르는 동안 바람이 세지고, 손을 떼면 바람이 불어 바닷물이 섞여요. 5점이 아니면 결과를 보고 한 번 더 고칠 수 있어요. 맨 처음 한 바다는 연습이에요.',
  note: '기록 기준: 여섯 바다에서 모은 점수예요(최고 30점). 높을수록 위예요. 바람이 셀수록 혼합층이 두꺼워요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 점선이 꺾이는 깊이를 대충 보고 눌러서 바람이 너무 셌어요. 다음엔 깊이 눈금을 먼저 읽고, 얕은 혼합층이면 짧게 누를래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !MXG._pracDone;
    if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { MX_STAT.over = 0; MX_STAT.under = 0; MX_STAT.sumWrong = 0; MX_STAT.winWrong = 0; }
    const g = () => ({ k: 'g', hm: Math.round(15 + Math.random() * 150), ts: Math.round(14 + Math.random() * 12) });
    let seq = this.prac ? [g()] : [g(), g(), g(), g(), { k: 'sum', ts: 25 }, { k: 'win', ts: 13 }].sort(() => Math.random() - .5);
    /* 그래프 목표끼리 두께가 너무 비슷하지 않게 */
    if (!this.prac) seq.forEach((r, i) => { if (r.k === 'g' && i % 2) r.hm = r.hm < 90 ? r.hm + 60 : r.hm - 60; });
    this.seq = seq; this.N = seq.length; this.r = 0; this.five = 0; this.score = 0; this.t = 0; this.done = false; this.newRound();
    msg(this.prac ? '연습이에요(기록 없음). 점선이 꺾이는 깊이를 보고 바람 단추를 꾹 눌렀다 떼요.' : '목표를 읽고 바람 세기를 맞혀요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.phase === 'aim' && this.hold) this.w = Math.min(1, this.w + dt * .55);
      if (this.phase === 'blow') { this.anim += dt / 1.2; if (this.anim >= 1) { this.anim = 1; this.judge(); } }
      else if (this.phase === 'next') { this.wait += dt; if (this.wait > 2.2) { if (this.r >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '여섯 바다 · 한 번에 5점 ' + this.five + '번'); return false; } this.newRound(); } }
      this.draw(); });
  },
  endPrac() { if (MXG._pracDone) return; MXG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newRound() { this.cur = this.seq[this.r++]; this.shot = 0; this.best = 0; this.w = 0; this.hm = null; this.hm0 = 5; this.hold = false; this.phase = 'aim'; this.anim = 0; this.wait = 0; this.res = null; },
  pts(hm) { const c = this.cur;
    if (c.k === 'sum') return hm <= 35 ? 5 : hm <= 55 ? 3 : hm <= 80 ? 1 : 0;
    if (c.k === 'win') return hm >= 110 ? 5 : hm >= 85 ? 3 : hm >= 60 ? 1 : 0;
    const d = Math.abs(hm - c.hm); return d <= 8 ? 5 : d <= 16 ? 3 : d <= 28 ? 1 : 0; },
  release() { if (this.phase !== 'aim') return; this.hold = false; this.hm0 = this.hm == null ? 5 : this.hm; this.hm = 5 + 175 * this.w; this.phase = 'blow'; this.anim = 0; this.shot++; },
  judge() {
    const c = this.cur, p = this.pts(this.hm), got = this.shot === 1 ? p : Math.max(this.best, p - 1);
    this.best = Math.max(this.best, got);
    const deep = c.k === 'g' ? this.hm > c.hm : c.k === 'sum' ? true : false;
    let why = '';
    if (p < 5) {
      if (c.k === 'g') { why = deep ? '혼합층이 목표보다 깊어요. 바람이 셌어요.' : '혼합층이 목표보다 얕아요. 바람이 약했어요.'; if (!this.prac) MX_STAT[deep ? 'over' : 'under']++; }
      else if (c.k === 'sum') { why = '여름에는 바람이 약해 혼합층이 얇아요.'; if (!this.prac) MX_STAT.sumWrong++; }
      else { why = '겨울에는 북서 계절풍이 세서 혼합층이 두꺼워요.'; if (!this.prac) MX_STAT.winWrong++; }
    }
    if (p === 5 || this.shot >= 2) {
      if (!this.prac) { this.score += this.best; if (p === 5 && this.shot === 1) this.five++; }
      msg((this.prac ? '' : '+' + this.best + '점 · ') + (p === 5 ? (this.shot === 1 ? '한 번에 맞혔어요!' : '맞혔어요!') : why), p === 5 ? 'ok' : this.best >= 3 ? '' : 'no');
      this.phase = 'next'; this.wait = 0;
    } else { msg(p + '점 · ' + why + ' 한 번 더 해 봐요(두 번째는 −1점).', p >= 3 ? '' : 'no'); this.phase = 'aim'; this.w = 0; }
    this.res = { p };
  },
  down(e) { if (this.done) return; const q = this.p(e), b = MX_BTN; if (this.phase === 'aim' && q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h) { this.hold = true; this.w = 0; } },
  move() {},
  up() { if (this.hold) this.release(); },
  dy(d) { return MX_G.y0 + d * MX_G.k; },
  gx(t) { return MX_G.x + t / 30 * MX_G.w; },
  line(ts, hm, col, dash, wd) { cx.strokeStyle = col; cx.lineWidth = wd || 4; cx.setLineDash(dash || []); cx.beginPath(); for (let d = 0; d <= 200; d += 2) { const x = this.gx(mxProf(ts, hm, d)), y = this.dy(d); if (d) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); cx.setLineDash([]); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    const c = this.cur; if (!c) { cx.restore(); return; }
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.r + '</b>번째 바다 / 6 · 점수 <b>' + this.score + '</b>', this.shot ? (this.shot + '번째 바람') : '');
    const showHm = this.hm == null ? null : (this.phase === 'blow' ? this.hm0 + (this.hm - this.hm0) * this.anim : this.hm);
    /* ---- 바다 단면 (왼쪽, 0~200 m) ---- */
    const L = { x: 12, y: 48, w: 460, h: 562 };
    cx.save(); MX_RR(L.x, L.y, L.w, L.h, 16); cx.clip();
    cx.fillStyle = c.k === 'win' ? '#5a6f86' : '#6fa7d6'; cx.fillRect(L.x, L.y, L.w, MX_G.y0 - L.y);
    for (let d = 0; d < 210; d += 4) { cx.fillStyle = showHm == null ? '#1b4f86' : mxCol(mxProf(c.ts, showHm, d + 2)); cx.fillRect(L.x, this.dy(d), L.w, 4 * MX_G.k + .6); }
    if (showHm != null) for (let i = 0; i < 5; i++) { const ex = L.x + L.w * (i + .5) / 5, ey = this.dy(showHm / 2), a = this.t * 2.2 + i; cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(ex, ey, 30, Math.max(4, showHm * MX_G.k * .36), 0, a, a + 4.2); cx.stroke(); }
    const ww = this.phase === 'blow' ? this.w : (this.hold ? this.w : 0);
    cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2.5; cx.beginPath(); for (let x = 0; x <= L.w; x += 8) { const y = MX_G.y0 + Math.sin(x * .05 + this.t * (1 + 6 * ww)) * (1.5 + 7 * ww); if (x) cx.lineTo(L.x + x, y); else cx.moveTo(L.x + x, y); } cx.stroke();
    if (ww > .02) for (let j = 0; j < 4; j++) { const u = (this.t * (.5 + ww) + j / 4) % 1, ax = L.x + 20 + u * 380; cx.globalAlpha = 1 - u; cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax, 58 + j * 3); cx.lineTo(ax + 40, 60 + j * 3); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(ax + 50, 60 + j * 3); cx.lineTo(ax + 38, 54 + j * 3); cx.lineTo(ax + 38, 66 + j * 3); cx.fill(); } cx.globalAlpha = 1;
    text('바다를 잘라 본 모습 · 예시값', L.x + 12, 600, 'rgba(255,255,255,.55)', 14, 'left');
    cx.restore();
    /* ---- 그래프 (가운데) ---- */
    const G = MX_G; cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 2; cx.strokeRect(G.x, G.y0, G.w, 200 * G.k);
    [0, 50, 100, 150, 200].forEach((d) => { text(d + ' m', G.x - 6, this.dy(d) + 6, 'rgba(255,255,255,.8)', 15, 'right'); cx.strokeStyle = 'rgba(255,255,255,.12)'; cx.beginPath(); cx.moveTo(G.x, this.dy(d)); cx.lineTo(G.x + G.w, this.dy(d)); cx.stroke(); });
    [0, 10, 20, 30].forEach((t) => text(t + '', this.gx(t), G.y0 - 8, 'rgba(255,255,255,.8)', 15, 'center'));
    text('수온 (°C)', G.x + G.w, G.y0 - 30, '#fff', 16, 'right'); text('깊이 ↓', G.x - 6, G.y0 - 30, '#fff', 16, 'right');
    if (c.k === 'g') { this.line(c.ts, c.hm, 'rgba(255,214,10,.85)', [10, 8], 3); text('목표', this.gx(c.ts) - 10, this.dy(12), '#ffd60a', 16, 'right'); }
    else if (this.phase === 'next') { const ex = c.k === 'sum' ? 22 : 130; this.line(c.ts, ex, 'rgba(255,214,10,.85)', [10, 8], 3); text((c.k === 'sum' ? '여름' : '겨울') + ' 동해(예시)', this.gx(c.ts) - 10, this.dy(c.k === 'sum' ? 40 : 150), '#ffd60a', 15, 'right'); }
    if (showHm != null) { this.line(c.ts, showHm, '#64d2ff', [], 4); if (this.phase !== 'blow') { cx.strokeStyle = 'rgba(100,210,255,.8)'; cx.setLineDash([4, 5]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(G.x, this.dy(this.hm)); cx.lineTo(G.x + G.w, this.dy(this.hm)); cx.stroke(); cx.setLineDash([]); text('내 혼합층 ' + Math.round(this.hm) + ' m', G.x + G.w - 6, this.dy(this.hm) + 20, '#64d2ff', 15, 'right'); } }
    /* ---- 오른쪽: 목표 카드 · 바람 세기 · 단추 ---- */
    cx.fillStyle = '#1c1c1f'; MX_RR(816, 52, 272, 200, 16); cx.fill();
    text('목표', 834, 86, '#c7c7cc', 19, 'left');
    if (c.k === 'g') { text('점선 그래프와', 834, 130, '#fff', 27, 'left'); text('같은 혼합층 만들기', 834, 168, '#fff', 27, 'left'); text('(꺾이는 깊이를 읽어요)', 834, 210, '#8e8e93', 17, 'left'); }
    else if (c.k === 'sum') { text('여름 동해', 834, 132, '#ff9f6b', 34, 'left'); text('햇빛 강함 · 바람은?', 834, 176, '#fff', 21, 'left'); text('그 계절의 바다처럼', 834, 214, '#8e8e93', 17, 'left'); }
    else { text('겨울 동해', 834, 132, '#9fd3ff', 34, 'left'); text('북서 계절풍이 부는 계절', 834, 176, '#fff', 20, 'left'); text('그 계절의 바다처럼', 834, 214, '#8e8e93', 17, 'left'); }
    text('바람 세기', 816, 284, '#fff', 17, 'left');
    cx.fillStyle = 'rgba(255,255,255,.1)'; MX_RR(900, 268, 188, 24, 8); cx.fill();
    cx.fillStyle = '#ffd60a'; MX_RR(900, 268, Math.max(4, 188 * (this.phase === 'aim' && !this.hold ? 0 : this.w)), 24, 8); cx.fill();
    const b = MX_BTN, on = this.hold;
    cx.fillStyle = this.phase === 'aim' ? (on ? '#0060df' : '#0A84FF') : '#2c2c2e'; MX_RR(b.x, b.y, b.w, b.h, 24); cx.fill();
    if (this.phase === 'aim') { text('꾹 눌러', b.x + b.w / 2, b.y + 92, '#fff', 30, 'center'); text('바람 세게', b.x + b.w / 2, b.y + 134, '#fff', 30, 'center'); text('떼면 바람이 불어요', b.x + b.w / 2, b.y + 184, 'rgba(255,255,255,.8)', 18, 'center'); }
    else if (this.phase === 'blow') text('섞이는 중…', b.x + b.w / 2, b.y + 128, '#ffd60a', 26, 'center');
    else if (this.res) { const p = this.res.p; text(p + '점', b.x + b.w / 2, b.y + 110, p === 5 ? '#7cf29a' : p >= 3 ? '#fff' : '#ff8a80', 48, 'center'); text(this.r >= this.N ? '끝!' : '다음 바다로…', b.x + b.w / 2, b.y + 170, '#c7c7cc', 20, 'center'); }
    cx.restore();
  }
};
/* 결과 카드: 바람을 너무 세게/약하게 했는지, 계절 바람을 헷갈렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mixaim = function () {
  if (MX_STAT.sumWrong || MX_STAT.winWrong) return { weak: '계절과 바람', hint: '겨울에는 북서 계절풍이 세게 불어 깊은 곳까지 섞여서 혼합층이 두꺼워요. 여름은 바람이 약해 혼합층이 얇아요.' };
  if (MX_STAT.over > MX_STAT.under) return { weak: '바람이 너무 셈', hint: '점선 그래프에서 수온이 꺾이기 시작하는 깊이를 먼저 읽어요. 얕은 혼합층이면 바람 단추를 짧게 눌러요.' };
  if (MX_STAT.under) return { weak: '바람이 너무 약함', hint: '혼합층이 두꺼운 바다는 그만큼 센 바람이 깊이까지 섞어 줘야 해요. 조금 더 길게 눌러 봐요.' };
  return { hint: '그래프의 꺾이는 깊이를 잘 읽었어요. 같은 바람이라도 햇빛이 약하면 표층 수온은 어떻게 될까요?' };
};

/* ---------- 수권과 해수의 순환 5차시 · 더 짠 바다 확신 걸기 (확신 걸기) ----------
   문제가 하나씩 나옴. 먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 4차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 맨 처음 세 문제는 연습(기록 없음).
   문제 세 가지 (모두 이 차시의 핵심 관계를 써야 맞힘):
   ① 두 바다 비교: 햇빛(증발)·비·강물·녹은 빙하가 다른 바다 A·B 중 염분이 더 높은 바다
   ② 변화: 사건(가뭄과 강한 햇볕, 장마, 큰 강의 물, 녹는 빙하, 염전)이 일어나면 염분이 높아질까 낮아질까
   ③ 위도: 두 위도의 증발량·강수량 막대를 보고 염분이 더 높은 쪽
   계산은 oc5-core.js 와 같은 약속(물 = 965 + 80 × (2(비 − 증발) + 1.5 강물 + 1.2 녹은 빙하), 염분 = 1000 × 35 ÷ (물 + 35), 위도 곡선 예시값).
   답하기 전에는 염분 숫자를 보여 주지 않음. 바닷물 색은 염분과 관계없이 같음. 수치는 예시값. */
const SA_STAT = { cmp: 0, cmpx: 0, chg: 0, chgx: 0, lat: 0, latx: 0, b3: 0, b3x: 0 };
const SA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const SA_PW = 608, SA_PH = 400;
const saWater = (e, p, r, m) => 965 + 80 * (2 * (p - e) + 1.5 * r + 1.2 * m);
const saSal = (o) => 1000 * 35 / (saWater(o.e, o.p, o.r, o.m) + 35);
const saEv = (l) => 300 + 1350 * Math.exp(-Math.pow((Math.sqrt(l * l + 25) - 18) / 28, 2));
const saPr = (l) => 380 + 1900 * Math.exp(-Math.pow((l - 3) / 10, 2)) + 700 * Math.exp(-Math.pow((Math.abs(l) - 48) / 14, 2));
const saLatS = (l) => Math.max(32.5, Math.min(37.5, 34.8 + .0012 * (saEv(l) - saPr(l))));
const saLatW = (l) => { const a = Math.round(Math.abs(l)); return a === 0 ? '적도' : (l > 0 ? '북위 ' : '남위 ') + a + '°'; };
const saE = (v) => v < .34 ? '햇빛 약함' : v < .67 ? '햇빛 보통' : '햇빛 강함';
const saP = (v) => v < .34 ? '비 적음' : v < .67 ? '비 보통' : '비 많음';
const saA = (v, n) => v < .05 ? n + ' 없음' : v < .5 ? n + ' 조금' : n + ' 많음';
const saWords = (o) => saE(o.e) + ' · ' + saP(o.p) + ' · ' + saA(o.r, '강물') + ' · ' + saA(o.m, '녹는 빙하');
const SA_CHG = [
  { t: '몇 달 동안 비가 거의 오지 않고 햇볕이 아주 강했어요.', up: true, o: { e: 1, p: 0, r: 0, m: 0 }, why: '증발로 물만 빠져나가고 염류는 남아서 염분이 높아져요.' },
  { t: '장마로 몇 주 동안 바다 위에 비가 아주 많이 내렸어요.', up: false, o: { e: .2, p: 1, r: 0, m: 0 }, why: '빗물이 바다에 물을 더해요. 염류는 그대로라 염분이 낮아져요.' },
  { t: '큰 강이 불어난 물을 바다로 많이 흘려보내요.', up: false, o: { e: .4, p: .5, r: 1, m: 0 }, why: '강물이 물을 더해서 강 하구 근처 바다의 염분이 낮아져요.' },
  { t: '날이 따뜻해져 빙하가 많이 녹아 바다로 흘러들어요.', up: false, o: { e: .3, p: .4, r: 0, m: 1 }, why: '녹은 빙하는 염류가 거의 없는 물이에요. 물이 더해져 염분이 낮아져요.' },
  { t: '바닷물을 얕은 염전에 가두고 강한 햇볕에 며칠 두었어요.', up: true, o: { e: 1, p: 0, r: 0, m: 0 }, salt: true, why: '물만 증발하고 염류는 남아서 염분이 점점 높아져요. 끝까지 마르면 소금이 남아요.' },
  { t: '가뭄으로 바다로 흐르던 강물이 거의 끊겼어요.', up: true, o: { e: .7, p: .1, r: 0, m: 0 }, why: '더해지던 강물이 줄고 증발은 계속되니 염분이 높아져요.' }
];
const SA_LAT = [[0, 25], [25, 60], [5, -20], [-25, -55], [-5, -25], [20, 50]];
function saBars(x, y, w, l, t, after) {
  /* 한 위도의 증발량(주황 막대)과 강수량(파랑 빗금 막대) · 숫자 없이 길이로 비교 */
  const e = saEv(l), p = saPr(l), k = (w - 120) / 2300;
  text(saLatW(l), x + w / 2, y + 34, '#ffd60a', 30, 'center');
  cx.fillStyle = '#ff9f6b'; cx.fillRect(x + 104, y + 74, e * k, 62); text('증발량', x + 94, y + 114, '#ffc9a3', 22, 'right');
  cx.fillStyle = '#64d2ff'; cx.fillRect(x + 104, y + 164, p * k, 62); cx.strokeStyle = 'rgba(10,40,80,.7)'; cx.lineWidth = 3;
  cx.save(); cx.beginPath(); cx.rect(x + 104, y + 164, p * k, 62); cx.clip(); for (let i = -70; i < p * k; i += 14) { cx.beginPath(); cx.moveTo(x + 104 + i, y + 226); cx.lineTo(x + 166 + i, y + 164); cx.stroke(); } cx.restore();
  text('강수량', x + 94, y + 204, '#9fe0ff', 22, 'right');
  if (after) text('염분 약 ' + saLatS(l).toFixed(1) + ' psu', x + w / 2, y + 290, '#fff', 26, 'center');
}
const SAG = { gate: true, id: 'salty', n: 5, title: '더 짠 바다 확신 걸기', link: '5차시 해수의 염류와 염분',
  how: '바다 그림과 설명을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 그다음 더 짠 바다를 고르거나 염분이 높아질지 낮아질지 골라요. 맨 처음 세 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 물이 빠지면 짜지고, 물이 더해지면 싱거워져요. 수치는 예시값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 적도가 더 짤 줄 알고 확신 3을 걸었다가 깎였어요. 다음엔 증발량과 강수량 막대를 먼저 비교하고 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { const q = this.q; if (!q) return [];
    if (q.k === 'chg') return [{ x: 650, y: 290, w: 426, h: 100, v: true, t: '염분이 높아져요' }, { x: 650, y: 408, w: 426, h: 100, v: false, t: '염분이 낮아져요' }];
    return [{ x: 650, y: 290, w: 426, h: 100, v: 0, t: (q.k === 'lat' ? saLatW(q.l[0]) : 'A 바다') + '가 더 짜요' }, { x: 650, y: 408, w: 426, h: 100, v: 1, t: (q.k === 'lat' ? saLatW(q.l[1]) : 'B 바다') + '가 더 짜요' }]; },
  init() {
    this.prac = !SAG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(SA_STAT).forEach((k) => { SA_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.lastK = ''; this.bagC = []; this.bagL = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '물이 빠지는지, 더해지는지 생각해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '문제'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SAG._pracDone) return; SAG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  mkCmp() {
    const r3 = () => [0, .5, 1][Math.floor(Math.random() * 3)];
    for (let n = 0; n < 40; n++) {
      const A = { e: r3(), p: r3(), r: Math.random() < .3 ? 1 : 0, m: Math.random() < .25 ? 1 : 0 }, B = Object.assign({}, A);
      const keys = ['e', 'p', 'r', 'm'].sort(() => Math.random() - .5).slice(0, 1 + Math.floor(Math.random() * 2));
      keys.forEach((k) => { B[k] = k === 'r' || k === 'm' ? 1 - A[k] : [0, .5, 1].filter((v) => v !== A[k])[Math.floor(Math.random() * 2)]; });
      const sa = saSal(A), sb = saSal(B);
      if (Math.abs(sa - sb) >= 2) return Math.random() < .5 ? { k: 'cmp', s: [A, B], a: sa > sb ? 0 : 1 } : { k: 'cmp', s: [B, A], a: sb > sa ? 0 : 1 };
    }
    return { k: 'cmp', s: [{ e: 1, p: 0, r: 0, m: 0 }, { e: .5, p: 1, r: 1, m: 0 }], a: 0 };
  },
  next() {
    let k = ['cmp', 'chg', 'lat'].filter((x) => x !== this.lastK)[Math.floor(Math.random() * 2)];
    if (this.prac) k = ['cmp', 'chg', 'lat'][this.round % 3];
    let q;
    if (k === 'cmp') q = this.mkCmp();
    else if (k === 'chg') { if (!this.bagC.length) this.bagC = SA_CHG.slice().sort(() => Math.random() - .5); const c = this.bagC.pop(); q = { k: 'chg', c: c, a: c.up }; }
    else { if (!this.bagL.length) this.bagL = SA_LAT.slice().sort(() => Math.random() - .5); const l = this.bagL.pop().slice(); if (Math.random() < .5) l.reverse(); q = { k: 'lat', l: l, a: saLatS(l[0]) > saLatS(l[1]) ? 0 : 1 }; }
    this.q = q; this.lastK = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; SA_STAT[q.k]++; if (!good) SA_STAT[q.k + 'x']++; if (c === 3) { SA_STAT.b3++; if (!good) SA_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  sea(x, y, w, h, o, lab, ice) {
    cx.save(); SA_RR(x, y, w, h, 10); cx.clip();
    if (window.OC5) OC5.seaScene(cx, x, y, w, h, o.e, o.p, o.r, o.m, this.t, { cs: w < 400 ? .55 : .8, sr: w < 400 ? .8 : 1, ice: !!ice });
    else { cx.fillStyle = '#2f86d8'; cx.fillRect(x, y, w, h); }
    cx.restore();
    if (lab) { cx.fillStyle = 'rgba(12,14,20,.8)'; SA_RR(x + 8, y + 8, 56, 48, 10); cx.fill(); text(lab, x + 36, y + 44, '#ffd60a', 32, 'center'); }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res;
    /* 그림 */
    cx.save(); SA_RR(16, 58, SA_PW, SA_PH, 14); cx.clip(); cx.fillStyle = '#101b2a'; cx.fillRect(16, 58, SA_PW, SA_PH);
    if (q.k === 'cmp') { const ic = q.s[0].m || q.s[1].m; this.sea(16, 58, 300, SA_PH, q.s[0], 'A', ic); this.sea(324, 58, 300, SA_PH, q.s[1], 'B', ic);
      if (R) [0, 1].forEach((i) => { cx.fillStyle = 'rgba(12,14,20,.85)'; SA_RR(36 + i * 308, 380, 260, 56, 12); cx.fill(); text('염분 약 ' + saSal(q.s[i]).toFixed(1) + ' psu', 166 + i * 308, 418, i === q.a ? '#ffd60a' : '#fff', 24, 'center'); }); }
    else if (q.k === 'chg') { this.sea(16, 58, SA_PW, SA_PH, q.c.o, '', q.c.o.m > 0);
      if (R) { cx.fillStyle = 'rgba(12,14,20,.85)'; SA_RR(136, 374, 368, 62, 12); cx.fill(); text(q.c.up ? '물이 빠져요 → 염분 높아짐' : '물이 더해져요 → 염분 낮아짐', 320, 414, '#ffd60a', 24, 'center'); } }
    else { saBars(24, 70, 296, q.l[0], this.t, !!R); saBars(324, 70, 296, q.l[1], this.t, !!R); cx.strokeStyle = 'rgba(255,255,255,.2)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(320, 80); cx.lineTo(320, 440); cx.stroke();
      text('막대 길이 = 1년 동안의 양 (예시값)', 320, 440, 'rgba(255,255,255,.55)', 18, 'center'); }
    cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; SA_RR(16, 468, SA_PW, 136, 14); cx.fill();
    if (!R) {
      if (q.k === 'cmp') { text('A: ' + saWords(q.s[0]), 32, 506, '#e5e5ea', 20, 'left'); text('B: ' + saWords(q.s[1]), 32, 540, '#e5e5ea', 20, 'left'); text('염분이 더 높은 바다는?', 32, 582, '#fff', 24, 'left'); }
      else if (q.k === 'chg') this.wrap(q.c.t + ' 이 바닷물의 염분은?', 36, 512, 572, 26, '#fff', 36);
      else this.wrap('두 위도 바다 중 염분이 더 높은 쪽은?', 36, 520, 572, 28, '#fff', 38);
    } else {
      const g = R.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; SA_RR(16, 468, SA_PW, 136, 14); cx.fill();
      const why = q.k === 'chg' ? q.c.why : q.k === 'lat' ? (saEv(q.l[q.a]) > saPr(q.l[q.a]) ? saLatW(q.l[q.a]) + '는 증발량이 강수량보다 많아 염분이 높아요.' : '강수량이 증발량보다 많은 쪽이 염분이 낮아요.') : '증발이 많으면 물이 빠져 염분이 높고, 비·강물·녹은 빙하가 많으면 물이 더해져 염분이 낮아요.';
      text(g ? '○ 맞았어요' : '✕ 아쉬워요', 36, 504, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(why, 36, 542, 572, 22, '#e5e5ea', 30);
    }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; SA_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    text(q.k === 'chg' ? '② 염분은 어떻게 될까?' : '② 더 짠 쪽은?', 650, 270, '#c7c7cc', 22, 'left');
    this.btns().forEach((b, i) => { const dim = !this.conf || R; cx.fillStyle = dim ? '#3a3a3c' : (i ? '#5e5ce6' : '#0A84FF'); SA_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + 62, dim ? '#aeaeb2' : '#fff', b.t.length > 10 ? 30 : 34, 'center'); });
    if (!R) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 552, '#8e8e93', 20, 'center');
    else text(this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점', 863, 560, R.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.salty = function () {
  const r = (k) => SA_STAT[k] ? SA_STAT[k + 'x'] / SA_STAT[k] : 0;
  if (!SA_STAT.cmpx && !SA_STAT.chgx && !SA_STAT.latx) return { hint: SA_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const m = Math.max(r('cmp'), r('chg'), r('lat'));
  if (m === r('lat')) return { weak: '위도 비교', hint: '증발량이 강수량보다 많은 위도 20~30° 바다가 염분이 높아요. 적도는 비가 많이 와요.' };
  if (m === r('chg')) return { weak: '사건과 염분 변화', hint: '물이 빠져나가면(증발) 염분이 높아지고, 물이 더해지면(비·강물·녹은 빙하) 낮아져요.' };
  return { weak: '두 바다 비교', hint: '햇빛·비·강물·빙하를 하나씩 확인해 물이 빠지는 쪽과 더해지는 쪽을 찾아요.' };
};

/* ---------- 수권과 해수의 순환 6차시 · 어느 바다일까? 바다 탐정 (사건 추리) ----------
   두 종류의 사건이 섞임. ① 「어느 바다일까?」 정답: 동해·황해·남해  ② 「왜 그럴까?」 정답: 위도가 낮아서·강물이 섞여서·깊이 차이 때문에
   오른쪽 증거 카드 4장(사건마다 섞임)을 필요한 만큼 열고 아래 답 단추를 누름. 맞히면 5 − 연 카드 수, 틀리면 −1점과 풀이. 60초.
   맨 처음 한 판은 연습(기록 없음). 증거 문장에는 정답 이름을 쓰지 않음. 수온·염분·깊이는 예시값(지도서 탐구의 경향).
   남해 수온은 위도 중심, 황해 염분은 강물 중심(지도서 유의점). 5차시(확신 걸기)와 다른 방식. */
const KS_STAT = { miss: {}, open: 0, hit: 0 };
const KS_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const KS_SEA = ['east', 'yellow', 'south'], KS_WHY = ['lat', 'river', 'depth'];
const KS_NAME = { east: '▲ 동해', yellow: '● 황해', south: '■ 남해', lat: '위도가 낮아서', river: '강물이 섞여서', depth: '깊이 차이 때문에' };
const KS_CLUES = {
  east: ['어느 가을날 수온 17 °C, 염분 34 psu', '평균 깊이가 1000 m를 훌쩍 넘어요', '흘러드는 큰 강이 거의 없어요', '울릉도와 독도가 이 바다에 있어요', '해안선이 비교적 단조로워요', '세 바다 중 염분이 비교적 높은 편이에요'],
  yellow: ['어느 가을날 염분이 29 psu였어요', '평균 깊이가 50 m도 안 돼요', '한강·금강이 이 바다로 흘러들어요', '중국 대륙과 한반도 사이에 있어요', '갯벌이 넓게 펼쳐져 있어요', '여름과 겨울의 수온 차이가 아주 커요'],
  south: ['어느 가을날 수온이 22 °C쯤이었어요', '세 바다 중 위도가 가장 낮아요', '크고 작은 섬이 아주 많아요', '제주도가 이 바다의 남쪽에 있어요', '따뜻한 해류가 갈라져 흘러들어요', '겨울에도 다른 두 바다보다 따뜻한 편이에요'],
  lat: ['이 바다들은 북위 33~35° 쯤에 있어요', '한낮의 해가 더 높이 떠요', '같은 넓이가 받는 햇빛 에너지가 더 많아요', '적도에 더 가까운 쪽이에요', '봄·가을에 재도 마찬가지예요'],
  river: ['바로 옆에 큰 강의 하구가 있어요', '하구에서 멀어질수록 염분이 높아져요', '염류가 거의 없는 물이 섞여요', '비가 많이 온 뒤에는 더 낮아져요', '물이 늘어도 염류의 양은 그대로예요'],
  depth: ['평균 깊이가 50 m도 안 되는 바다와 1000 m가 넘는 바다를 비교해요', '얕은 바다는 바닷물 전체가 빨리 데워지고 빨리 식어요', '깊은 곳까지는 햇빛과 바람이 닿지 않아요', '깊은 바다의 아래쪽 물은 위쪽과 잘 섞이지 않아요', '얕은 바다일수록 계절에 따른 변화가 커요']
};
const KS_CASE = {
  lat: ['제주·여수 바다가 인천·속초 바다보다 따뜻해요. 왜일까?', '남해의 수온이 세 바다 중 가장 높아요. 왜일까?'],
  river: ['군산 앞바다의 염분이 먼바다보다 훨씬 낮아요. 왜일까?', '큰비가 온 다음 날, 인천 앞바다의 염분이 더 낮아졌어요. 왜일까?', '양쯔강 물이 많은 여름, 제주 근처의 염분이 낮아졌어요. 왜일까?'],
  depth: ['황해는 여름과 겨울의 수온 차이가 아주 커요. 왜일까?', '동해는 계절이 바뀌어도 깊은 곳 수온이 거의 그대로예요. 왜일까?']
};
const KS_EXP = { east: '깊고 강물이 적어 염분이 비교적 높은 바다는 동해예요.', yellow: '큰 강물이 많이 흘러들어 염분이 낮고 얕은 바다는 황해예요.', south: '위도가 가장 낮아 수온이 높은 바다는 남해예요.',
  lat: '위도가 낮을수록 같은 넓이가 받는 태양 에너지가 많아 수온이 높아요.', river: '강물(담수)이 섞이면 염류는 그대로인데 물이 늘어 염분이 낮아져요.', depth: '얕은 바다는 물 전체가 계절에 따라 빨리 데워지고 식고, 깊은 바다의 아래쪽은 거의 변하지 않아요.' };
const KSG = { gate: true, id: 'kseas', n: 6, title: '어느 바다일까? 바다 탐정', link: '6차시 우리나라 주변 바다의 수온과 염분',
  how: '사건 파일마다 관측 기록이나 바다 이야기가 나와요. 「어느 바다일까?」 사건은 동해·황해·남해 중에서, 「왜 그럴까?」 사건은 까닭을 골라요. 오른쪽 증거 카드를 필요한 만큼 눌러 열고 아래에서 답을 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 수온·염분·깊이는 예시값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 「염분이 낮아요」만 보고 남해를 골랐다가 틀렸어요. 염분이 낮은 건 큰 강물 때문이니까 다음엔 강이나 하구 증거를 먼저 열어 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 96 + i * 98, w: 412, h: 90, i })); },
  ans() { const ids = this.kind === 'sea' ? KS_SEA : KS_WHY; return ids.map((id, i) => ({ x: 16 + i * 216, y: 500, w: 204, h: 96, id })); },
  init() {
    this.prac = !KSG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { KS_STAT.miss = {}; KS_STAT.open = 0; KS_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.last = null; this.tt = 0;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 아래에서 답을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.tt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (KSG._pracDone) return; KSG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    this.kind = Math.random() < .6 ? 'sea' : 'why'; const ids = this.kind === 'sea' ? KS_SEA : KS_WHY; let id;
    do { id = ids[Math.floor(Math.random() * 3)]; } while (id === this.last);
    this.last = id; this.who = id; this.round++; this.res = null; this.open = [false, false, false, false];
    this.ev = KS_CLUES[id].slice().sort(() => Math.random() - .5).slice(0, 4);
    this.q = this.kind === 'sea' ? '이 관측 기록은 어느 바다에서 왔을까?' : KS_CASE[id][Math.floor(Math.random() * KS_CASE[id].length)];
  },
  pick(g) {
    if (this.res || this.pause > 0) return; const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    const good = g === this.who, gain = good ? 5 - nOpen : -1; this.res = { good, gain, g }; this.open = [true, true, true, true];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; KS_STAT.open += nOpen; KS_STAT.hit++; } else { const k = this.who + '>' + g; KS_STAT.miss[k] = (KS_STAT.miss[k] || 0) + 1; } }
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + '정답은 ' + KS_NAME[this.who] + '. ' + KS_EXP[this.who], good ? 'ok' : 'no');
    this.pause = good ? 2.6 : 4.6;
  },
  down(e) { if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; }); this.ans().forEach((b) => { if (hit(b)) this.pick(b.id); }); },
  move() {}, up() {},
  wrap(s, w, size) { cx.font = '600 ' + size + 'px system-ui'; const out = []; let line = '';
    s.replace(/(\d) (m|°C|psu)/g, '$1\u00a0$2').split(' ').forEach((wd) => { const t = line ? line + ' ' + wd : wd; if (cx.measureText(t).width > w && line) { out.push(line); line = wd; } else line = t; }); if (line) out.push(line); return out; },
  fit(s, w, big, small) { for (let z = big; z >= small; z--) { const L = this.wrap(s, w, z); if (L.length <= 2) return { L, z }; } return { L: this.wrap(s, w, small).slice(0, 2), z: small }; },
  buoy(x, y) { const b = Math.sin(this.tt * 2.4) * 3; cx.save(); cx.translate(x, y + b); cx.scale(2.4, 2.4);
    cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(0, -18); cx.lineTo(0, -40); cx.stroke();
    cx.fillStyle = (this.tt * 2) % 2 < 1 ? '#ff453a' : '#ffb3ad'; cx.beginPath(); cx.arc(0, -42, 4.5, 0, 6.283); cx.fill();
    cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(-15, -4); cx.lineTo(-10, -20); cx.lineTo(10, -20); cx.lineTo(15, -4); cx.closePath(); cx.fill();
    cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.ellipse(0, -2, 19, 7, 0, 0, 6.283); cx.fill(); cx.restore();
    cx.strokeStyle = 'rgba(40,110,190,.7)'; cx.lineWidth = 3; cx.beginPath(); for (let k = -90; k <= 90; k += 6) { const yy = y + 14 + Math.sin(k * .08 + this.tt * 2) * 3; if (k > -90) cx.lineTo(x + k, yy); else cx.moveTo(x + k, yy); } cx.stroke(); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = { x: 16, y: 58, w: 640, h: 426 };
    cx.fillStyle = '#d9c08f'; KS_RR(B.x, B.y, B.w, B.h, 16); cx.fill(); cx.fillStyle = '#c9ad78'; KS_RR(B.x, B.y, 250, 40, 12); cx.fill();
    text((this.kind === 'sea' ? '어느 바다일까? · 사건 ' : '왜 그럴까? · 사건 ') + this.round, B.x + 125, B.y + 28, '#3b2b14', 19, 'center');
    cx.fillStyle = '#f3ead6'; KS_RR(B.x + 20, B.y + 56, B.w - 40, B.h - 76, 12); cx.fill();
    const f = this.fit(this.q, B.w - 80, 28, 22); f.L.forEach((ln, i) => text(ln, B.x + B.w / 2, B.y + 100 + i * (f.z + 10), '#1b2333', f.z, 'center'));
    const top = B.y + 100 + f.L.length * (f.z + 10);
    if (this.kind === 'sea') { this.buoy(B.x + B.w / 2, top + 150); }
    else { cx.fillStyle = '#e6d8b8'; KS_RR(B.x + 120, top + 20, B.w - 240, 150, 14); cx.fill(); text('까닭을 골라요', B.x + B.w / 2, top + 105, '#7a5c1f', 26, 'center'); }
    text(this.res ? '정답: ' + KS_NAME[this.who] : '?', B.x + B.w / 2, B.y + B.h - 36, this.res ? '#1f6b3a' : '#7a5c1f', this.res ? 30 : 40, 'center');
    if (this.res && !this.res.good) text('내가 고른 답: ' + KS_NAME[this.res.g], B.x + B.w / 2, B.y + B.h - 8, '#b3261e', 18, 'center');
    this.ans().forEach((b) => { const pick = this.res && this.res.g === b.id, right = this.res && this.who === b.id;
      cx.fillStyle = right ? '#1f5f3a' : pick ? '#6b1f1f' : '#2c2c2e'; KS_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = right ? '#30d158' : pick ? '#ff6b6b' : '#48484a'; cx.lineWidth = 2; KS_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      const nm = KS_NAME[b.id]; text(nm, b.x + b.w / 2, b.y + 60, '#fff', nm.length > 7 ? 22 : 28, 'center'); });
    text('증거 · 눌러서 열어요', 672, 80, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; KS_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; KS_RR(b.x, b.y, b.w, b.h, 14); cx.stroke();
      if (!on) { text('증거 ' + (b.i + 1), b.x + 18, b.y + 36, '#ffd60a', 22, 'left'); text('눌러서 열기', b.x + 18, b.y + 70, '#aeaeb2', 22, 'left'); return; }
      text('증거 ' + (b.i + 1), b.x + 14, b.y + 24, '#64aaff', 16, 'left');
      const g = this.fit(e, b.w - 30, 21, 16); g.L.forEach((ln, i) => text(ln, b.x + 14, b.y + (g.L.length > 1 ? 50 + i * (g.z + 5) : 62), '#fff', g.z, 'left')); });
    const nOpen = this.open.filter(Boolean).length;
    if (!this.res) text(nOpen ? '지금 맞히면 +' + (5 - nOpen) + '점' : '증거를 한 장 이상 열어요', 878, 520, nOpen ? '#7cf29a' : '#8e8e93', 24, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 878, 520, this.res.good ? '#7cf29a' : '#ff8a80', 30, 'center');
    text('아래 답 단추를 누르면 바로 정해져요', 878, 556, '#8e8e93', 17, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kseas = function () {
  const ms = Object.keys(KS_STAT.miss).sort((a, b) => KS_STAT.miss[b] - KS_STAT.miss[a]);
  if (!ms.length) return { hint: KS_STAT.hit && KS_STAT.open / KS_STAT.hit > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const [a, b] = ms[0].split('>');
  return { weak: KS_NAME[a] + ' · ' + KS_NAME[b], hint: KS_EXP[a] };
};

/* ---------- 수권과 해수의 순환 7차시 · 해류 확신 걸기 (확신 걸기) ----------
   문제가 하나씩 나옴. 먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 6차시 사건 추리와 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 맨 처음 세 문제는 연습(기록 없음).
   문제 네 가지 (모두 이 차시의 핵심 관계를 써야 맞힘):
   ① 바람 → 해류: 북태평양의 한 위도 띠에 부는 바람(무역풍·편서풍)을 보고 그 띠의 해류가 흐르는 쪽
   ② 이어진 순환: 북태평양 아열대 순환 네 해류 중 하나가 「?」일 때 그 해류가 흐르는 쪽(시계 방향으로 이어짐)
   ③ 난류·한류: 가상의 바다에서 바닷가를 따라 저위도 → 고위도(난류) 또는 고위도 → 저위도(한류)로 흐르는 해류
   ④ 만약 바람이 바뀐다면: 저위도·중위도 바람 방향이 서로 반대일 때 바닷물이 도는 방향(7차시 북태평양 바람 실험과 같은 약속)
   답하기 전에는 해류 화살표·이름표의 정답 단서를 그리지 않음. 난류·한류는 색과 함께 글자·선 무늬로 구분. 해안선은 실제 모양(OC7). */
const CB_STAT = { wind: 0, windx: 0, ring: 0, ringx: 0, kind: 0, kindx: 0, rev: 0, revx: 0, b3: 0, b3x: 0 };
const CB_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const CB_AR = (x1, y1, x2, y2, col, w) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(bx, by); cx.stroke(); cx.lineCap = 'butt'; cx.fillStyle = col; cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(bx - uy * hw, by + ux * hw); cx.lineTo(bx + uy * hw, by - ux * hw); cx.closePath(); cx.fill(); };
const CB_TAG = (s, x, y, col, px) => { cx.font = '700 ' + px + 'px system-ui'; const w = cx.measureText(s).width + 20; cx.fillStyle = 'rgba(12,14,20,.85)'; CB_RR(x - w / 2, y - px * 1.05, w, px * 1.55, 9); cx.fill(); text(s, x, y, col, px, 'center'); };
/* 네 해류: 흐르는 쪽(답할 말) · ? 자리 (경도·위도) */
const CB_CUR = [{ n: '북적도 해류', a: '서쪽으로', b: '동쪽으로', q: [190, 13] }, { n: '쿠로시오 해류', a: '북쪽으로', b: '남쪽으로', q: [131, 24] },
  { n: '북태평양 해류', a: '동쪽으로', b: '서쪽으로', q: [190, 42] }, { n: '캘리포니아 해류', a: '남쪽으로', b: '북쪽으로', q: [232, 30] }];
const CB_PX = 16, CB_PY = 58, CB_PW = 608, CB_PH = 400;
let CB_MAP = null;
const cbMap = () => { if (!CB_MAP && window.OC7) CB_MAP = OC7.Map(CB_PX, CB_PY + 44, CB_PW, 112, 254, 0, 60); return CB_MAP; };
const CBG = { gate: true, id: 'curbet', n: 7, title: '해류 확신 걸기', link: '7차시 해류가 생기는 까닭과 북태평양 아열대 순환',
  how: '바다 지도를 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 그다음 해류가 흐르는 쪽이나 해류의 성질을 골라요. 맨 처음 세 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 바람이 계속 부는 쪽으로 해류가 생기고, 해류들은 이어져 돌아요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 쿠로시오 다음 해류가 헷갈려서 확신 1만 걸었어요. 다음엔 시계 방향으로 이어지는 순서를 먼저 떠올리고 확신 3을 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { const q = this.q; if (!q) return []; return [{ x: 650, y: 290, w: 426, h: 100, v: 0, t: q.o[0] }, { x: 650, y: 408, w: 426, h: 100, v: 1, t: q.o[1] }]; },
  init() {
    this.prac = !CBG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(CB_STAT).forEach((k) => { CB_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.lastK = ''; this.bagR = []; this.bagK = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '바람과 이어진 순환을 떠올려요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '문제'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CBG._pracDone) return; CBG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  mix(q, good, bad) { const sw = Math.random() < .5; q.o = sw ? [bad, good] : [good, bad]; q.a = sw ? 1 : 0; return q; },
  next() {
    const ks = ['wind', 'ring', 'kind', 'rev'];
    let k = this.prac ? ['wind', 'ring', 'kind'][this.round % 3] : ks.filter((x) => x !== this.lastK)[Math.floor(Math.random() * 3)];
    let q;
    if (k === 'wind') { const hi = Math.random() < .5; q = this.mix({ k, hi, lat: hi ? 45 : 15 }, hi ? '동쪽으로 흘러요' : '서쪽으로 흘러요', hi ? '서쪽으로 흘러요' : '동쪽으로 흘러요');
      q.why = hi ? '중위도에는 편서풍이 서쪽에서 동쪽으로 계속 불어 바닷물도 동쪽으로 흘러요(북태평양 해류).' : '저위도에는 무역풍이 동쪽에서 서쪽으로 계속 불어 바닷물도 서쪽으로 흘러요(북적도 해류).'; }
    else if (k === 'ring') { if (!this.bagR.length) this.bagR = [0, 1, 2, 3].sort(() => Math.random() - .5); const i = this.bagR.pop(), c = CB_CUR[i];
      q = this.mix({ k, i }, c.a, c.b); q.why = c.n + '는 ' + c.a + ' 흘러요. 네 해류가 이어져 시계 방향으로 돌아요.'; }
    else if (k === 'kind') { if (!this.bagK.length) this.bagK = [0, 1, 2, 3].sort(() => Math.random() - .5); const v = this.bagK.pop(), up = v % 2 === 0, west = v < 2;
      q = this.mix({ k, up, west }, up ? '난류예요' : '한류예요', up ? '한류예요' : '난류예요');
      q.why = up ? '저위도에서 고위도로 흐르며 따뜻한 물을 나르니 난류예요.' : '고위도에서 저위도로 흐르며 차가운 물을 나르니 한류예요.'; }
    else { const cw = Math.random() < .5; q = this.mix({ k, cw }, cw ? '시계 방향' : '시계 반대 방향', cw ? '시계 반대 방향' : '시계 방향');
      q.why = cw ? '저위도 바다는 서쪽으로, 중위도 바다는 동쪽으로 밀리고 육지에 막혀 이어지니 시계 방향이에요.' : '저위도 바다는 동쪽으로, 중위도 바다는 서쪽으로 밀리고 육지에 막혀 이어지니 시계 반대 방향이에요.'; }
    this.q = q; this.lastK = k; this.res = null; this.conf = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; CB_STAT[q.k]++; if (!good) CB_STAT[q.k + 'x']++; if (c === 3) { CB_STAT.b3++; if (!good) CB_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  /* 북태평양 바탕 (실제 해안선) */
  pac() {
    const m = cbMap(); cx.fillStyle = '#1f5f9e'; cx.fillRect(CB_PX, CB_PY, CB_PW, CB_PH);
    if (!m) return null; m.land(cx); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.setLineDash([8, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(CB_PX, m.py(30)); cx.lineTo(CB_PX + CB_PW, m.py(30)); cx.stroke(); cx.setLineDash([]);
    text('30°N', CB_PX + 6, m.py(30) - 6, 'rgba(255,255,255,.7)', 15, 'left'); text('0°', CB_PX + 6, m.py(0) - 6, 'rgba(255,255,255,.7)', 15, 'left');
    return m;
  },
  windBand(m, lat, dir, lab) { const y = m.py(lat); for (let i = 0; i < 4; i++) { const o = ((this.t * .4 + i / 4) % 1), X = CB_PX + 90 + o * (CB_PW - 180), x = dir > 0 ? X : CB_PX + CB_PW - (X - CB_PX); cx.globalAlpha = 1 - Math.abs(o - .5) * 1.6; CB_AR(x - dir * 34, y, x + dir * 34, y, '#fff', 5); } cx.globalAlpha = 1; if (lab) CB_TAG(lab, CB_PX + CB_PW / 2 + 40, y - 22, '#ffd60a', 19); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res;
    cx.save(); CB_RR(CB_PX, CB_PY, CB_PW, CB_PH, 14); cx.clip();
    if (q.k === 'kind') { /* 가상의 바다: 위가 고위도, 한쪽 바닷가를 따라 흐르는 해류 */
      cx.fillStyle = '#1f5f9e'; cx.fillRect(CB_PX, CB_PY, CB_PW, CB_PH);
      const lx = q.west ? CB_PX : CB_PX + CB_PW - 130; cx.fillStyle = '#7a8f5a'; cx.beginPath(); cx.moveTo(lx, CB_PY); for (let yy = CB_PY; yy <= CB_PY + CB_PH; yy += 20) cx.lineTo(lx + (q.west ? 100 : 30) + Math.sin(yy * .05) * 14, yy); cx.lineTo(lx + (q.west ? 0 : 130), CB_PY + CB_PH); cx.lineTo(lx + (q.west ? 0 : 130), CB_PY); cx.closePath(); cx.fill();
      ['고위도 (북쪽)', '저위도 (남쪽)'].forEach((s, i) => text(s, CB_PX + CB_PW / 2, i ? CB_PY + CB_PH - 16 : CB_PY + 30, 'rgba(255,255,255,.8)', 20, 'center'));
      const X = q.west ? CB_PX + 170 : CB_PX + CB_PW - 200, y0 = q.up ? CB_PY + CB_PH - 60 : CB_PY + 70, y1 = q.up ? CB_PY + 70 : CB_PY + CB_PH - 60;
      cx.save(); cx.setLineDash([16, 10]); cx.lineDashOffset = -this.t * 34 * (1); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 9; cx.beginPath(); cx.moveTo(X, y0); cx.quadraticCurveTo(X + (q.west ? 30 : -30), (y0 + y1) / 2, X, y1); cx.stroke(); cx.restore(); CB_AR(X, y1 + (q.up ? 50 : -50), X, y1, '#ffd60a', 9);
      text('가상의 바다 (북반구)', CB_PX + CB_PW / 2, CB_PY + 64, '#fff', 20, 'center');
      if (R) CB_TAG(q.up ? '난류 · 따뜻한 물을 고위도로' : '한류 · 차가운 물을 저위도로', CB_PX + CB_PW / 2, CB_PY + CB_PH / 2, q.up ? '#ffb3ab' : '#bfe6ff', 22);
    } else {
      const m = this.pac();
      if (m) {
        if (q.k === 'wind') { this.windBand(m, q.lat, q.hi ? 1 : -1, q.hi ? '편서풍' : '무역풍'); if (R) OC7.drawCur(cx, m, OC7.CUR[q.hi ? 2 : 0], this.t, { col: '#ffd60a', lw: 6 }); }
        else if (q.k === 'ring') { OC7.CUR.forEach((cu, i) => { if (i !== q.i || R) OC7.drawCur(cx, m, cu, this.t, { col: i === q.i ? '#ffd60a' : '#ffffff', lw: 5 }); });
          const c = CB_CUR[q.i]; CB_TAG(R ? c.n : c.n + ' ?', m.px(c.q[0]), m.py(c.q[1]), '#ffd60a', 19); }
        else { this.windBand(m, 15, q.cw ? -1 : 1, '저위도 바람'); this.windBand(m, 45, q.cw ? 1 : -1, '중위도 바람'); text('만약 바람이 이렇게 분다면?', CB_PX + CB_PW / 2, CB_PY + 30, '#fff', 20, 'center');
          if (R) { const cxm = m.px(185), cym = m.py(30); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.beginPath(); if (q.cw) cx.arc(cxm, cym, 70, -2.6, 1.9); else cx.arc(cxm, cym, 70, 2.6, -1.9, true); cx.stroke();
            const a = q.cw ? 1.9 : -1.9, d = q.cw ? -.3 : .3; CB_AR(cxm + 70 * Math.cos(a + d), cym + 70 * Math.sin(a + d), cxm + 70 * Math.cos(a), cym + 70 * Math.sin(a), '#ffd60a', 5); } }
      } else text('지도를 불러오는 중', CB_PX + CB_PW / 2, CB_PY + CB_PH / 2, '#fff', 22, 'center');
    }
    cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; CB_RR(16, 468, CB_PW, 136, 14); cx.fill();
    if (!R) { const ask = q.k === 'wind' ? (q.hi ? '중위도에 편서풍이 계속 불어요.' : '저위도에 무역풍이 계속 불어요.') + ' 이 띠의 해류는 어느 쪽으로 흐를까?' : q.k === 'ring' ? '북태평양 아열대 순환에서 「?」 해류는 어느 쪽으로 흐를까?' : q.k === 'kind' ? '바닷가를 따라 흐르는 이 해류는 난류일까, 한류일까?' : '바닷물은 크게 어느 방향으로 돌까? (육지가 막아 이어져요)';
      this.wrap(ask, 36, 512, 572, 26, '#fff', 36); }
    else { const g = R.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; CB_RR(16, 468, CB_PW, 136, 14); cx.fill();
      text(g ? '○ 맞았어요' : '✕ 아쉬워요', 36, 504, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(q.why, 36, 542, 572, 22, '#e5e5ea', 30); }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; CB_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    text(q.k === 'kind' ? '② 이 해류는?' : q.k === 'rev' ? '② 도는 방향은?' : '② 흐르는 쪽은?', 650, 270, '#c7c7cc', 22, 'left');
    this.btns().forEach((b, i) => { const dim = !this.conf || R; cx.fillStyle = dim ? '#3a3a3c' : (i ? '#5e5ce6' : '#0A84FF'); CB_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + 62, dim ? '#aeaeb2' : '#fff', b.t.length > 10 ? 30 : 34, 'center'); });
    if (!R) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 552, '#8e8e93', 20, 'center');
    else text(this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점', 863, 560, R.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.curbet = function () {
  const r = (k) => CB_STAT[k] ? CB_STAT[k + 'x'] / CB_STAT[k] : 0;
  if (!CB_STAT.windx && !CB_STAT.ringx && !CB_STAT.kindx && !CB_STAT.revx) return { hint: CB_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('wind'), r('ring'), r('kind'), r('rev'));
  if (mx === r('ring')) return { weak: '이어진 순환', hint: '북적도 해류(서쪽) → 쿠로시오 해류(북쪽) → 북태평양 해류(동쪽) → 캘리포니아 해류(남쪽), 시계 방향으로 이어져요.' };
  if (mx === r('kind')) return { weak: '난류와 한류', hint: '저위도에서 고위도로 흐르면 따뜻한 물을 나르는 난류, 고위도에서 저위도로 흐르면 차가운 물을 나르는 한류예요.' };
  if (mx === r('rev')) return { weak: '바람이 바뀐다면', hint: '저위도 띠와 중위도 띠가 각각 어느 쪽으로 밀리는지 먼저 정하고, 육지에 막혀 이어지는 모양을 그려 봐요.' };
  return { weak: '바람과 해류', hint: '무역풍은 동쪽에서 서쪽으로, 편서풍은 서쪽에서 동쪽으로 불어요. 계속 부는 바람 쪽으로 바닷물이 흘러요.' };
};

/* ---------- 수권과 해수의 순환 8차시 · 바다 대청소 보스전 (반 협동 보스전) ----------
   단원의 마지막 차시: 반 전체가 「플라스틱 섬 괴물」 한 마리와 싸운다. 한 문제 = 아래 세 종류 가운데 하나(모둠마다 시작 종류가 다르고 돌아감).
     가 ▲ 해류 지도: 지도에 표시한 해류가 흐르는 쪽 · 난류/한류 고르기 (답하기 전에는 화살표·움직이는 점선을 그리지 않음)
     나 ● 해류의 역할: 같은 위도 두 곳(A·B) 가운데 더 따뜻한 곳, 해류의 역할·바다 쓰레기에 대한 옳은 설명
     다 ■ 단원 정리: 수권·수자원·수온·염분·해류에서 옳은 설명 고르기
   맞히면 괴물 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   체력이 「마지막 한 방」 아래로 내려가면 모두에게 ★ 쓰레기가 해류를 따라 처음 닿는 곳(A~D)을 고르는 문제가 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 북태평양 아열대 순환은 시계 방향(북적도 해류 서쪽으로 · 쿠로시오 해류 북쪽으로 · 북태평양 해류 동쪽으로 · 캘리포니아 해류 남쪽으로).
   난류·한류는 쿠로시오·캘리포니아 해류에만 붙임(7차시 약속). 해류는 저위도의 남는 에너지를 고위도로 옮김. 쓰레기가 가운데로 모이는 까닭(자전)은 묻지 않음.
   해안선은 실제 모양(OC7, Natural Earth). */
const OB_SH = ['▲', '●', '■'], OB_TEAM = ['가', '나', '다'], OB_KIND = ['map', 'role', 'unit'];
const OB_ST = { map: [0, 0], role: [0, 0], unit: [0, 0], fin: [0, 0] };
const OB_DIR = ['서쪽으로', '북쪽으로', '동쪽으로', '남쪽으로'], OB_ALLDIR = ['동쪽으로', '서쪽으로', '남쪽으로', '북쪽으로'];
const OB_CN = ['북적도 해류', '쿠로시오 해류', '북태평양 해류', '캘리포니아 해류'];
const OB_ROK = [
  ['해류는 저위도의 남는 에너지를 고위도로 옮긴다.', '그래서 저위도의 에너지는 줄고 고위도의 에너지는 늘어요.'],
  ['난류는 따뜻한 바닷물을 고위도로 나른다.', '쿠로시오 해류가 그 예예요.'],
  ['한류는 차가운 바닷물을 저위도로 나른다.', '캘리포니아 해류가 그 예예요.'],
  ['해류의 순환이 변하면 기후가 변할 수 있다.', '해류가 나르는 에너지가 달라지기 때문이에요.'],
  ['해류가 순환하지 않으면 저위도는 더 더워진다.', '남는 에너지가 옮겨지지 않기 때문이에요.'],
  ['해류는 지구의 에너지를 재분배한다.', '남는 곳에서 부족한 곳으로 옮겨요.'],
  ['바다 쓰레기는 해류를 따라 이동한다.', '그래서 다른 나라 바닷가까지 가기도 해요.'],
  ['해류의 흐름으로 쓰레기가 갈 길을 예측할 수 있다.', '해류는 대체로 일정한 방향으로 흐르기 때문이에요.']
];
const OB_RNO = ['해류는 고위도의 열을 저위도로 옮겨 적도를 데운다.', '해류는 바닷물만 옮기고 열은 옮기지 않는다.', '해류가 순환하지 않으면 고위도가 더 따뜻해진다.',
  '해류는 열을 새로 만들어 바다 전체를 데운다.', '한류는 저위도에서 고위도로 흐른다.', '해류의 흐름이 바뀌어도 기후는 변하지 않는다.', '바다 쓰레기는 해류와 관계없이 아무 데로나 간다.', '바다 쓰레기는 늘 버린 곳에만 머문다.'];
const OB_UOK = [
  ['지구의 물은 대부분 해수이다.', '해수가 97 % 넘게 차지해요.'], ['담수 가운데 빙하가 가장 많다.', '그다음이 지하수예요.'],
  ['지하수는 하천수와 호수보다 훨씬 많다.', '바로 쓸 수 있는 담수의 대부분이 지하수예요.'], ['해수도 담수화하면 수자원으로 쓸 수 있다.', '짠맛을 없애면 쓸 수 있어요.'],
  ['혼합층은 바람이 물을 섞어 수온이 거의 일정하다.', '바람은 식히는 것이 아니라 섞어요.'], ['수온 약층은 깊어질수록 수온이 빠르게 낮아진다.', '혼합층과 심해층 사이의 층이에요.'],
  ['심해층은 위도와 관계없이 수온이 낮다.', '햇빛 에너지가 닿지 않아요.'], ['염분은 해수 1000 g에 녹아 있는 염류의 g 수이다.', '단위는 psu예요.'],
  ['증발량이 강수량보다 많은 바다는 염분이 높다.', '물만 날아가고 염류는 남아요.'], ['큰 강물이 흘러드는 바다는 염분이 낮다.', '황해가 그 예예요.'],
  ['해수면 수온은 대체로 저위도가 고위도보다 높다.', '저위도가 태양 에너지를 더 많이 받아요.']
];
const OB_UNO = ['담수 가운데 하천수와 호수가 가장 많다.', '바닷물은 수자원으로 쓸 수 없다.', '빗물은 언제나 깨끗해서 바로 마셔도 된다.', '바람은 혼합층의 물을 차갑게 식힌다.',
  '심해층은 저위도일수록 따뜻하다.', '염분은 어느 바다에서나 똑같다.', '강물이 많이 흘러드는 바다는 염분이 높다.', '적도가 따뜻한 것은 태양과의 거리가 가까워서이다.', '수온 약층은 깊이에 따라 수온이 일정하다.', '지하수는 땅속 동굴을 흐르는 강이다.'];
const OB_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const OB_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const OB_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let OB_MAP = null, OB_LOOP = null;
const obMap = () => { if (!OB_MAP && window.OC7) OB_MAP = OC7.Map(24, 140, 624, 112, 254, 0, 60); return OB_MAP; };
const obLoop = () => { if (OB_LOOP || !window.OC7) return OB_LOOP; const P = []; OC7.CUR.forEach((cu) => cu.p.forEach((q, i) => { if (i || !P.length) P.push(q); }));
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); OB_LOOP = { P, L, tot: L[L.length - 1] }; return OB_LOOP; };
const obAt = (u) => { const Lp = obLoop(); u = ((u % 1) + 1) % 1; const d = u * Lp.tot; let i = 1; while (i < Lp.L.length - 1 && Lp.L[i] < d) i++; const f = (d - Lp.L[i - 1]) / (Lp.L[i] - Lp.L[i - 1] || 1), a = Lp.P[i - 1], b = Lp.P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
function OB_Q(kind, seed) {
  const R = OB_RNG(seed * 7919 + 47);
  if (kind === 'map') {
    const ci = Math.floor(R() * 4), kindQ = (ci === 1 || ci === 3) && R() < .5;
    if (kindQ) { const good = ci === 1 ? '난류' : '한류', ord = OB_SHUF(R, ['난류', '한류']);
      return { kind, ci, q: '노란색으로 표시한 해류는 난류일까, 한류일까?', opts: ord, ans: ord.indexOf(good),
        why: OB_CN[ci] + '는 ' + (ci === 1 ? '저위도의 따뜻한 물을 고위도로 나르는 난류' : '고위도의 차가운 물을 저위도로 나르는 한류') + '예요.',
        hint: '이 해류가 저위도에서 오는지, 고위도에서 오는지 생각해 봐요.' }; }
    const good = OB_DIR[ci], ord = OB_SHUF(R, OB_ALLDIR);
    return { kind, ci, q: '노란색으로 표시한 해류가 흐르는 쪽은?', opts: ord, ans: ord.indexOf(good), why: OB_CN[ci] + '는 ' + good + ' 흘러요. 북태평양 해류들은 시계 방향으로 이어져요.',
      hint: '저위도에는 무역풍(동 → 서), 중위도에는 편서풍(서 → 동)이 불어요. 육지에 막히면 이어서 돌아요.' };
  }
  if (kind === 'role') {
    if (R() < .4) { const la = 30 + Math.floor(R() * 10), wA = R() < .5, ord = ['A', 'B', '두 곳이 같다'];
      return { kind, sub: 'ab', la, wA, q: '같은 위도의 A와 B 가운데 해수면 수온이 더 높은 곳은?', opts: ord, ans: wA ? 0 : 1,
        why: '서쪽(아시아 쪽)은 난류인 쿠로시오 해류가 저위도의 따뜻한 물을 날라 와서 더 따뜻해요.', hint: '서쪽과 동쪽 바닷가를 따라 흐르는 해류가 어디에서 오는지 떠올려 봐요.' }; }
    const g = OB_ROK[Math.floor(R() * OB_ROK.length)], bad = OB_SHUF(R, OB_RNO).slice(0, 3), ord = OB_SHUF(R, bad.concat([g[0]]));
    return { kind, sub: 'st', q: '해류의 역할로 옳은 것은?', opts: ord, ans: ord.indexOf(g[0]), why: g[0] + ' ' + g[1], hint: '해류는 열을 만들지 않고, 남는 곳에서 부족한 곳으로 옮겨요.' };
  }
  if (kind === 'unit') { const g = OB_UOK[Math.floor(R() * OB_UOK.length)], bad = OB_SHUF(R, OB_UNO).slice(0, 3), ord = OB_SHUF(R, bad.concat([g[0]]));
    return { kind, q: '단원에서 배운 내용으로 옳은 것은?', opts: ord, ans: ord.indexOf(g[0]), why: g[0] + ' ' + g[1], hint: '수권의 물, 수온의 층, 염분, 해류를 하나씩 떠올려 봐요.' }; }
  /* 마지막 한 방: ★ 에서 해류를 따라 처음 닿는 곳 (시계 방향) */
  const u0 = R(), spots = [{ u: u0 + .12, ok: 1 }, { u: u0 + .32 }, { u: u0 - .12 }, { u: u0 + .56 }].map((s) => ({ p: obAt(s.u), ok: !!s.ok }));
  const ord = OB_SHUF(R, spots), L = ['A', 'B', 'C', 'D'];
  return { kind: 'fin', star: obAt(u0), spots: ord, q: '★의 쓰레기가 해류를 따라 처음 닿는 곳은?', opts: L, ans: ord.findIndex((s) => s.ok),
    why: '북태평양 해류는 시계 방향으로 이어져 돌아요. ★에서 시계 방향으로 가장 먼저 만나는 곳이에요.', hint: '해류 길이 시계 방향으로 돈다는 것을 떠올리고 ★에서 따라가 봐요.' };
}
const OBG = { gate: true, id: 'ocboss', n: 8, title: '바다 대청소 보스전', link: '8차시 해류의 역할과 단원 정리',
  how: '반 전체가 단원의 마지막 보스 「플라스틱 섬 괴물」과 싸워요. 해류 지도, 해류의 역할, 단원 정리 문제가 나와요. 알맞은 것을 오른쪽에서 골라요. 맞히면 괴물 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 쓰레기가 해류를 따라 처음 닿는 곳을 고르는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 해안선은 실제 모양이고, 해류의 폭은 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 캘리포니아 해류를 난류로 골랐는데, 고위도에서 차가운 물을 나르니 한류였어요. 다음엔 해류가 어느 위도에서 오는지부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !OBG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !OBG._hooked) { OBG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== OBG._lastHp) { OBG._lastHp = h; OBG._fresh = true; } }); }
    OBG._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + OB_TEAM[this.team] + ' ' + OB_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (OBG._fresh) { OBG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 플라스틱 섬 괴물을 물리쳤어요!' : '플라스틱 섬 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (OBG._pracDone) return; OBG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : OB_KIND[(this.team + this.qn) % 3];
    this.q = OB_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  nb() { return this.q ? this.q.opts.length : 4; },
  btn(i) { const n = this.nb(), h = n <= 2 ? 120 : n === 3 ? 96 : 72, g = n <= 2 ? 24 : 10; return { x: 676, y: 262 + i * (h + g), w: 408, h }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.nb(); i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = OB_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.4; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('플라스틱 섬 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  monster(x, y, s, f, t) { const wob = Math.sin(t * 2.6) * 3 * s;
    cx.fillStyle = 'rgba(190,225,235,.9)'; cx.strokeStyle = '#2b5d7a'; cx.lineWidth = 3 * s;
    cx.beginPath(); cx.moveTo(x - 42 * s, y + 28 * s); cx.quadraticCurveTo(x - 46 * s, y - 20 * s + wob, x - 10 * s, y - 28 * s + wob); cx.quadraticCurveTo(x + 30 * s, y - 34 * s + wob, x + 42 * s, y + 4 * s); cx.quadraticCurveTo(x + 46 * s, y + 28 * s, x + 30 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ff9f0a'; cx.beginPath(); cx.ellipse(x + 24 * s, y - 18 * s + wob, 9 * s, 7 * s, .4, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(245,245,245,.9)'; cx.beginPath(); cx.moveTo(x - 34 * s, y + 6 * s); cx.lineTo(x - 22 * s, y + 18 * s); cx.lineTo(x - 36 * s, y + 24 * s); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [[-12, -4], [10, -6]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 7 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#102030'; [[-11, -3], [11, -5]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3.2 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#102030'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.moveTo(x - 10 * s, y + 12 * s + wob); cx.quadraticCurveTo(x, y + 6 * s + wob, x + 10 * s, y + 12 * s + wob); cx.stroke();
    cx.globalAlpha = .6 + .4 * f; cx.strokeStyle = '#30d158'; cx.lineWidth = 2 * s; cx.beginPath(); cx.moveTo(x - 30 * s, y - 20 * s + wob); cx.quadraticCurveTo(x - 40 * s, y - 40 * s, x - 26 * s, y - 46 * s); cx.stroke(); cx.globalAlpha = 1; },
  mapPanel(q) { const m = obMap(); if (!m) { text('지도를 불러오는 중', 336, 300, '#fff', 24, 'center'); return; }
    cx.save(); cx.beginPath(); cx.rect(m.x, m.y, m.w, m.h); cx.clip(); cx.fillStyle = '#1f5f9e'; cx.fillRect(m.x, m.y, m.w, m.h); m.land(cx, '#5e7346', 'rgba(20,30,15,.6)');
    const ok = this.fb && this.fb.ok, line = (P, col, w, dash) => { cx.strokeStyle = col; cx.lineWidth = w; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.setLineDash(dash || []); cx.beginPath(); P.forEach((p, i) => { const X = m.px(p[0]), Y = m.py(p[1]); if (i) cx.lineTo(X, Y); else cx.moveTo(X, Y); }); cx.stroke(); cx.setLineDash([]); };
    if (q.kind === 'map') { if (ok) OC7.drawCur(cx, m, OC7.CUR[q.ci], this.t, { kind: true, lw: 8 }); else { line(OC7.CUR[q.ci].p, 'rgba(0,0,0,.45)', 14); line(OC7.CUR[q.ci].p, '#ffd60a', 9); } }
    if (q.kind === 'fin') { if (ok) OC7.CUR.forEach((cu) => OC7.drawCur(cx, m, cu, this.t, { lw: 5, col: '#ffd60a' })); else line(obLoop().P, 'rgba(255,214,10,.7)', 6); }
    if (q.kind === 'role' && q.sub === 'ab') { if (ok) { OC7.drawCur(cx, m, OC7.CUR[1], this.t, { kind: true, lw: 6 }); OC7.drawCur(cx, m, OC7.CUR[3], this.t, { kind: true, lw: 6 }); }
      [[142, q.wA ? 'A' : 'B'], [233, q.wA ? 'B' : 'A']].forEach((s) => { const lon = s[0], nm = s[1], X = m.px(lon), Y = m.py(q.la); cx.fillStyle = '#f2f2f7'; OB_RR(X - 8, Y - 50, 16, 56, 8); cx.fill(); cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(X, Y + 8, 11, 0, 6.2832); cx.fill(); cx.fillRect(X - 3.5, Y - 34, 7, 40); text(nm, X + (lon < 180 ? 30 : -30), Y - 10, '#ffd60a', 34, 'center'); });
      cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(m.x, m.py(q.la)); cx.lineTo(m.x + m.w, m.py(q.la)); cx.stroke(); cx.setLineDash([]); }
    if (q.kind === 'fin') { const s = q.star; text('★', m.px(s[0]), m.py(s[1]) + 12, '#ff9f0a', 40, 'center');
      q.spots.forEach((p, i) => { const X = m.px(p.p[0]), Y = m.py(p.p[1]); cx.fillStyle = ok && i === q.ans ? '#30d158' : '#fff'; cx.beginPath(); cx.arc(X, Y, 17, 0, 6.2832); cx.fill(); text('ABCD'[i], X, Y + 8, '#0d1520', 22, 'center'); }); }
    cx.restore(); cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 2; cx.strokeRect(m.x, m.y, m.w, m.h);
    [0, 30, 60].forEach((l) => text(l + '°N', m.x + 6, m.py(l) + (l === 60 ? 20 : -6), 'rgba(255,255,255,.8)', 15, 'left'));
    text('북태평양', m.px(183), m.py(56) + 8, 'rgba(255,255,255,.75)', 20, 'center');
  },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; OB_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'map' || q.kind === 'fin' || (q.kind === 'role' && q.sub === 'ab')) { text(q.kind === 'map' ? '해류 지도 ▲' : q.kind === 'fin' ? '★ 마지막 한 방' : '해류의 역할 ●', 336, 96, q.kind === 'fin' ? '#ff9f0a' : '#ffd60a', 28, 'center'); this.mapPanel(q);
      text(q.kind === 'role' ? '점선 = 같은 위도' : q.kind === 'fin' ? '노란 길 = 북태평양의 해류' : '실제 해안선 · 해류의 폭은 과장', 336, 520, '#c9d3df', 22, 'center'); }
    else if (q.kind === 'role') { text('해류의 역할 ●', 336, 120, '#ffd60a', 28, 'center'); text('해류가 나르는 것은?', 336, 250, '#fff', 52, 'center');
      cx.fillStyle = '#ff8a7a'; cx.beginPath(); cx.arc(200, 380, 30, 0, 6.2832); cx.fill(); cx.fillStyle = '#7fd0ff'; cx.fillRect(442, 350, 60, 60);
      cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(250, 360); cx.lineTo(420, 360); cx.stroke(); cx.beginPath(); cx.moveTo(420, 400); cx.lineTo(250, 400); cx.stroke();
      text('따뜻한 물', 200, 450, '#ffb3ab', 22, 'center'); text('차가운 물', 472, 450, '#bfe6ff', 22, 'center'); text('옳은 설명을 골라요', 336, 530, '#c9d3df', 24, 'center'); }
    else { text('단원 정리 ■', 336, 130, '#ffd60a', 28, 'center'); text('옳은 설명은?', 336, 250, '#fff', 60, 'center');
      ['수권', '수온', '염분', '해류'].forEach((n, i) => { cx.fillStyle = ['#30d158', '#ff9f0a', '#bf5af2', '#ff6b5e'][i]; OB_RR(66 + i * 140, 330, 120, 80, 14); cx.fill(); text(n, 126 + i * 140, 382, '#fff', 30, 'center'); });
      text('1차시부터 7차시까지 배운 것', 336, 500, '#c9d3df', 24, 'center'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; OB_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.monster(730, 112, .95, f, this.t); else { cx.fillStyle = '#30d158'; cx.beginPath(); cx.arc(730, 108, 30, 0, 6.2832); cx.fill(); text('✓', 730, 120, '#fff', 34, 'center'); }
    text(b.hp <= 0 ? '플라스틱 섬 괴물을 물리쳤어요!' : '플라스틱 섬 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; OB_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { OB_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? OB_TEAM[this.team] + ' ' + OB_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = q.q, col = q.kind === 'fin' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 24);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 208 + i * 32, col, 24, 'left'));
    /* 고르기 단추 */
    const ok = this.fb && this.fb.ok;
    for (let i = 0; i < this.nb(); i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; OB_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      let px = lab.length <= 6 ? 32 : 24, L = this.wrap(lab, 372, px); if (L.length > 1) { px = 21; L = this.wrap(lab, 372, px); } if (L.length > 2) { px = 18; L = this.wrap(lab, 372, px); }
      if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + bt.h / 2 + px * .36, '#fff', px, 'center'); else { const lh = px + 5, y0 = bt.y + bt.h / 2 - (L.length - 1) * lh / 2 + px * .35; L.slice(0, 3).forEach((ln, j) => text(ln, bt.x + bt.w / 2, y0 + j * lh, '#fff', px, 'center')); }
      if (ok && isA) text('✓', bt.x + bt.w - 24, bt.y + bt.h / 2 + 10, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.ocboss = function () {
  const nm = { map: '해류 지도에서 방향·난류와 한류 찾기', role: '해류의 역할 설명 고르기', unit: '단원 내용 설명 고르기', fin: '쓰레기가 해류를 따라 닿는 곳 찾기' },
    tip = { map: '저위도는 무역풍으로 서쪽, 중위도는 편서풍으로 동쪽으로 흐르고, 육지에 막혀 시계 방향으로 이어져요. 저위도에서 오면 난류, 고위도에서 오면 한류예요.',
      role: '해류는 열을 만들지 않고 저위도의 남는 에너지를 고위도로 옮겨요. 같은 위도라면 난류가 흐르는 쪽이 더 따뜻해요.',
      unit: '지하수 > 하천수·호수, 혼합층은 바람이 섞음, 강물이 섞이면 염분이 낮음처럼 차시마다 핵심 한 줄을 떠올려요.',
      fin: '북태평양 해류는 시계 방향으로 돌아요. ★에서 시계 방향으로 한 칸씩 따라가 봐요.' };
  let worst = null, wr = 0; Object.keys(OB_ST).forEach((k) => { const s = OB_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '해류는 시계 방향으로 이어져 돌고, 저위도의 남는 에너지를 고위도로 옮겨요.' };
};

const GAMES = { who: WHG, well: WLG, tdet: TDG, mixaim: MXG, salty: SAG, kseas: KSG, curbet: CBG, ocboss: OBG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
