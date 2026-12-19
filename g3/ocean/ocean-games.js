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

const GAMES = { who: WHG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
