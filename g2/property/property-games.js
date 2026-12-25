/* 물질의 특성 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 물질의 특성 1차시 · 미지 물질 수사대 (사건 추리) ----------
   미지 물질 X 한 가지가 나옴(액체 또는 고체). 오른쪽 증거 카드 5장(겉모습 · 질량 · 부피 · 밀도 · 끓는/녹는 온도) 중 필요한 것만 열고,
   왼쪽 후보 네 가지 중 정체를 골라 [이 물질이에요!].
   맞히면 6 − 연 카드 수(1장 5점 … 5장 1점), 틀리면 −1점과 힌트. 정답 설명과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 질량·부피는 시료 양에 따라 사건마다 달라지므로 혼자서는 정체를 못 밝힘(둘 다 열면 질량÷부피로 밀도를 구할 수 있음).
   밀도·끓는 온도·녹는 온도는 물질의 특성(1기압, 실온 근처 값). 에탄올과 아세톤은 밀도가 같아(0.79 g/mL) 한 가지 특성만으로는 못 가림 → 여러 특성을 비교해야 함(지도서 오개념 지도).
   값: 물 1.00·100 °C, 에탄올 0.79·78 °C, 아세톤 0.79·56 °C, 식용유 0.92·200 °C까지 끓지 않음 / 철 7.9·1538 °C, 알루미늄 2.7·660 °C, 구리 9.0·1085 °C, 납 11.3·327 °C, 금 19.3·1064 °C.
   60초. 맨 처음 한 판은 연습(기록 없음). */
const UN_STAT = { onlyMV: 0, single: 0, miss: 0, hit: 0, open: 0 };
const UN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
function unLiq() { return [
  { n: '물', look: '색이 없고 투명해요', d: 1.00, t: '100 °C', tint: 'rgba(120,190,255,.35)' },
  { n: '에탄올', look: '색이 없고 투명해요', d: 0.79, t: '78 °C', tint: 'rgba(120,190,255,.35)' },
  { n: '아세톤', look: '색이 없고 투명해요', d: 0.79, t: '56 °C', tint: 'rgba(120,190,255,.35)' },
  { n: '식용유', look: '연한 노란색이에요', d: 0.92, t: '200 °C까지 안 끓어요', tint: 'rgba(245,205,80,.75)' }]; }
function unSol() { return [
  { n: '철', look: '은색 금속이에요', d: 7.9, t: '1538 °C', tint: '#7b838e' },
  { n: '알루미늄', look: '은색 금속이에요', d: 2.7, t: '660 °C', tint: '#c9d1db' },
  { n: '구리', look: '붉은 갈색 금속이에요', d: 9.0, t: '1085 °C', tint: '#b8693c' },
  { n: '납', look: '어두운 회색 금속이에요', d: 11.3, t: '327 °C', tint: '#5d6470' },
  { n: '금', look: '노란색 금속이에요', d: 19.3, t: '1064 °C', tint: '#e0b33a' }]; }
const UNG = { gate: true, id: 'unknown', n: 1, title: '미지 물질 수사대', link: '1차시 물질의 특성과 밀도',
  how: '미지 물질 X가 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 왼쪽 후보 네 가지 중 정체를 골라 [이 물질이에요!]를 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 5점 … 5장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 질량과 부피는 사건마다 시료 양이 달라요. 값은 1기압, 실온 근처 값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 질량만 열었더니 아무것도 알 수 없었어요. 양에 따라 달라지지 않는 밀도를 먼저 열고, 밀도가 같은 후보가 있으면 끓는 온도까지 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3, 4].map((i) => ({ x: 672, y: 64 + i * 82, w: 412, h: 74, i })); },
  cand(i) { return { x: 30 + (i % 2) * 312, y: 376 + Math.floor(i / 2) * 112, w: 300, h: 100, i }; },
  okB() { return { x: 672, y: 486, w: 412, h: 112 }; },
  init() {
    this.prac = !UNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; UN_STAT.onlyMV = 0; UN_STAT.single = 0; UN_STAT.miss = 0; UN_STAT.hit = 0; UN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.lastAns = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 미지 물질의 정체를 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (UNG._pracDone) return; UNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const liq = Math.random() < .5, all = liq ? unLiq() : unSol();
    let ans; do { ans = all[Math.floor(Math.random() * all.length)]; } while (ans.n === this.lastAns);
    this.lastAns = ans.n;
    let cands = all.slice();
    if (!liq) { const others = all.filter((s) => s.n !== ans.n).sort(() => Math.random() - .5).slice(0, 3); cands = others.concat([ans]); }
    cands.sort(() => Math.random() - .5);
    const V = liq ? [25, 40, 60, 80, 120, 150][Math.floor(Math.random() * 6)] : [2, 4, 5, 8, 12, 20][Math.floor(Math.random() * 6)];
    this.cs = { liq, ans, cands, V, m: Math.round(ans.d * V * 10) / 10 };
    this.round++; this.open = [false, false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
  },
  val(i) {
    const c = this.cs, u = c.liq ? 'mL' : 'cm³';
    return [c.ans.look, c.m.toFixed(1) + ' g', c.V + ' ' + u, (c.liq ? c.ans.d.toFixed(2) + ' g/mL' : c.ans.d.toFixed(1) + ' g/cm³'), (c.liq ? '끓는 온도 ' : '녹는 온도 ') + c.ans.t][i];
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽 후보 네 가지 중 하나를 골라요.', 'no'); return; }
    const pick = this.cs.cands[this.guess], good = pick.n === this.cs.ans.n, gain = good ? 6 - nOpen : -1;
    this.res = { good, gain }; this.st = 0;
    const onlyMV = !this.open[0] && !this.open[3] && !this.open[4];
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } else { UN_STAT.miss++; if (onlyMV) UN_STAT.onlyMV++; else if (nOpen === 1) UN_STAT.single++; } UN_STAT.hit += good ? 1 : 0; UN_STAT.open += nOpen; }
    let why = '';
    if (!good) why = onlyMV ? '질량과 부피는 양에 따라 달라져요. 밀도나 끓는(녹는) 온도처럼 양과 관계없는 증거를 봐요.'
      : (pick.d === this.cs.ans.d ? pick.n + '도 밀도가 같아요. 한 가지 특성만으로 정하지 말고 다른 특성도 비교해요.' : '양과 관계없는 증거(밀도·끓는 온도)를 후보의 값과 맞춰 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.8 : 4.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 4; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  sample(x, y) {
    const c = this.cs, show = this.open[0] || !!this.res;
    if (c.liq) {
      cx.fillStyle = 'rgba(200,225,255,.08)'; cx.fillRect(x - 70, y - 120, 140, 140);
      cx.fillStyle = show ? c.ans.tint : 'rgba(150,160,175,.55)'; cx.fillRect(x - 66, y - 70, 132, 86);
      cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 76, y - 124); cx.lineTo(x - 70, y - 116); cx.lineTo(x - 70, y + 20); cx.lineTo(x + 70, y + 20); cx.lineTo(x + 70, y - 120); cx.stroke();
    } else {
      cx.fillStyle = show ? c.ans.tint : '#6e7682'; UN_RR(x - 70, y - 80, 140, 96, 10); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.35)'; cx.lineWidth = 3; cx.stroke();
      cx.fillStyle = 'rgba(255,255,255,.25)'; UN_RR(x - 60, y - 72, 70, 16, 6); cx.fill();
    }
    if (!show) { cx.fillStyle = 'rgba(20,22,28,.7)'; UN_RR(x - 60, y - 52, 120, 44, 10); cx.fill(); text('덮개 속', x, y - 22, '#e8eef6', 20, 'center'); }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#141c2a'; UN_RR(16, 52, 640, 556, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    const c = this.cs;
    text('미지 물질 X · ' + (c.liq ? '액체' : '고체'), 34, 90, '#fff', 26, 'left');
    text('증거를 열어 정체를 밝혀요', 34, 122, '#aeb8c6', 19, 'left');
    this.sample(500, 260);
    if (this.res) { text('정답: ' + c.ans.n, 34, 190, this.res.good ? '#7cf29a' : '#ffb4a8', 26, 'left'); text('밀도 ' + this.val(3) + ' · ' + this.val(4), 34, 226, '#e8eef6', 18, 'left'); }
    text(this.res ? '' : '후보 물질 자료(1기압) · 정체는 무엇일까?', 34, 362, '#c7c7cc', 19, 'left');
    for (let i = 0; i < 4; i++) { const b = this.cand(i), s = c.cands[i], sel = this.guess === i, right = this.res && s.n === c.ans.n, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; UN_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(s.n, b.x + 18, b.y + 44, '#fff', 28, 'left');
      text('밀도 ' + (c.liq ? s.d.toFixed(2) : s.d.toFixed(1)) + ' · ' + (s.n === '식용유' ? '200 °C까지 안 끓음' : (c.liq ? '끓는 ' : '녹는 ') + s.t), b.x + 18, b.y + 80, '#aeb8c6', 18, 'left'); }
    const nm = ['겉모습', '질량', '부피', '밀도', c.liq ? '끓는 온도' : '녹는 온도'], sub = ['색과 모습', '저울로 잰 값', '눈금실린더로 잰 값', '질량 ÷ 부피', '1기압에서 잰 값'];
    text('증거 · 필요한 것만 열어요', 672, 50, '#c7c7cc', 19, 'left');
    this.cards().forEach((b) => { const on = this.open[b.i] || !!this.res;
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; UN_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 16, b.y + 30, on ? '#64aaff' : '#ffd60a', 20, 'left');
      text(on ? this.val(b.i).replace(/^(끓는|녹는) 온도 /, '') : sub[b.i] + ' (눌러서 열기)', b.x + 16, b.y + 62, on ? '#fff' : '#aeaeb2', on ? 22 : 17, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; UN_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이 물질이에요!', ob.x + ob.w / 2, ob.y + 70, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 20, ob.y + 30, this.res.good ? '#7cf29a' : '#ff8a80', 22, 'right');
    cx.restore();
  }
};
/* 결과 카드: 어떤 실수를 많이 했는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.unknown = function () {
  const s = UN_STAT, avg = s.hit ? s.open / s.hit : 0;
  if (!s.miss) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 밀도부터 열어 증거를 아껴 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  if (s.onlyMV >= s.single) return { weak: '질량·부피만 보고 고르기', hint: '질량과 부피는 양에 따라 달라서 물질의 특성이 아니에요. 밀도나 끓는(녹는) 온도처럼 양과 관계없는 값을 먼저 열어요.' };
  return { weak: '한 가지 특성만 보고 고르기', hint: '에탄올과 아세톤처럼 밀도가 같은 물질도 있어요. 후보 중 같은 값이 있으면 다른 특성까지 비교해요.' };
};

/* ---------- 물질의 특성 2차시 · 포화 딱 맞추기 (손맛 조준) ----------
   비커마다 목표가 나옴: 물질 · 온도 · 물의 양(50 g / 100 g / 200 g). 왼쪽 용해도 곡선에서 그 온도의 용해도(물 100 g에 최대로 녹는 g)를 읽고,
   물의 양에 맞게 바꿔(50 g이면 절반, 200 g이면 두 배) 포화 용액이 되는 양을 정해야 함.
   오른쪽 큰 단추를 꾹 누르는 동안 용질이 부어지고(저울 숫자가 올라감), 손을 떼면 녹여 봄 → 바닥에 남는지(넘침) · 더 녹을 수 있는지(모자람)가 보임.
   점수(한 비커): 포화가 되는 양과의 차이가 6 % 안 5점 · 12 % 안 3점 · 22 % 안 1점. 5점이 아니면 결과를 보고 새 비커로 한 번 더(두 번째는 −1점), 둘 중 높은 점수.
   맨 처음 한 비커는 연습(기록 없음), 본 게임 여섯 비커(최고 30점). 포화가 되는 양·곡선 위 점은 손을 뗀 뒤에만 보임.
   용해도는 실험 core 와 같은 대략적인 자료값(질산 칼륨 40 °C 63.9 g 등). 석출량 계산은 넣지 않음. */
const SA_STAT = { water: 0, curve: 0, over: 0, under: 0 };
const SA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
function saTable() { return {
  '질산 칼륨': [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 109],
  '질산 나트륨': [73, 80, 88, 96, 104, 114, 124],
  '염화 나트륨': [35.7, 35.8, 35.9, 36.1, 36.4, 36.7, 37.1] }; }
function saSol(n, T) { const a = saTable()[n], i = Math.min(5, Math.floor(T / 10)), f = (T - i * 10) / 10; return a[i] + (a[i + 1] - a[i]) * f; }
function saLook(n) { return n === '질산 칼륨' ? { col: '#ffd60a', dash: [], mk: '●' } : n === '질산 나트륨' ? { col: '#7cf29a', dash: [14, 8], mk: '■' } : { col: '#9fd3ff', dash: [3, 7], mk: '▲' }; }
const SA_BTN = { x: 816, y: 330, w: 272, h: 230 };
const SA_G = { x0: 72, x1: 404, y0: 88, y1: 556 };
const SAG = { gate: true, id: 'satur', n: 2, title: '포화 딱 맞추기', link: '2차시 용해와 용해도',
  how: '비커마다 물질·온도·물의 양이 나와요. 왼쪽 용해도 곡선에서 그 온도의 용해도를 읽고, 물의 양에 맞게 바꿔요(물 50 g이면 절반, 200 g이면 두 배). 오른쪽 단추를 꾹 누르는 동안 용질이 부어지고, 손을 떼면 녹여 봐요. 딱 포화 용액이 되면 5점! 5점이 아니면 결과를 보고 한 번 더 할 수 있어요. 맨 처음 한 비커는 연습이에요.',
  note: '기록 기준: 여섯 비커에서 모은 점수예요(최고 30점). 높을수록 위예요. 용해도는 물 100 g에 최대로 녹는 양이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 물이 50 g인데 곡선에서 읽은 값을 그대로 부어서 바닥에 남았어요. 다음엔 물 양을 먼저 보고 절반으로 줄여서 부을래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !SAG._pracDone;
    if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { SA_STAT.water = 0; SA_STAT.curve = 0; SA_STAT.over = 0; SA_STAT.under = 0; }
    this.seq = this.prac ? [{ sub: '질산 칼륨', T: 40, w: 100 }] : this.makeSeq();
    this.N = this.seq.length; this.r = 0; this.five = 0; this.score = 0; this.t = 0; this.done = false; this.newRound();
    msg(this.prac ? '연습이에요(기록 없음). 곡선에서 40 °C의 질산 칼륨 용해도를 읽고 그만큼 부어요.' : '곡선을 읽고, 물의 양을 꼭 확인해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      const c = this.cur;
      if (this.phase === 'aim' && this.hold) this.amt = Math.min(c.max, this.amt + dt * c.max / 4.6);
      if (this.phase === 'mix') { this.anim += dt / 1.3; if (this.anim >= 1) { this.anim = 1; this.judge(); } }
      else if (this.phase === 'next') { this.wait += dt; if (this.wait > 2.6) { if (this.r >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '여섯 비커 · 한 번에 5점 ' + this.five + '번'); return false; } this.newRound(); } }
      this.draw(); });
  },
  makeSeq() {
    const subs = ['질산 칼륨', '질산 나트륨', '염화 나트륨'].sort(() => Math.random() - .5), Ts = [10, 20, 30, 40, 50, 60];
    const want = [[subs[0], 100], [subs[1], 50], [subs[2], 200], [subs[0], Math.random() < .5 ? 50 : 200], [subs[1], 100], [subs[2], 100]];
    const out = [];
    want.forEach(([sub, w]) => {
      let ok = Ts.filter((T) => { const g = saSol(sub, T) * w / 100; return g >= 24 && g <= 230 && !out.some((o) => o.sub === sub && o.T === T); });
      if (!ok.length) { w = 100; ok = Ts.filter((T) => !out.some((o) => o.sub === sub && o.T === T)); }
      out.push({ sub, w, T: ok[Math.floor(Math.random() * ok.length)] });
    });
    return out.sort(() => Math.random() - .5);
  },
  endPrac() { if (SAG._pracDone) return; SAG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newRound() { const c = this.seq[this.r++]; c.goal = saSol(c.sub, c.T) * c.w / 100; c.max = Math.round(c.w * 1.4); this.cur = c; this.shot = 0; this.best = 0; this.amt = 0; this.hold = false; this.phase = 'aim'; this.anim = 0; this.wait = 0; this.res = null; },
  pts(a) { const g = this.cur.goal, d = Math.abs(a - g) / g; return d <= .06 ? 5 : d <= .12 ? 3 : d <= .22 ? 1 : 0; },
  release() { if (this.phase !== 'aim') return; this.hold = false; if (this.amt < .5) return; this.phase = 'mix'; this.anim = 0; this.shot++; },
  judge() {
    const c = this.cur, a = this.amt, p = this.pts(a), got = this.shot === 1 ? p : Math.max(this.best, p - 1);
    this.best = Math.max(this.best, got);
    const over = a > c.goal;
    let why = '';
    if (p < 5) {
      const as100 = saSol(c.sub, c.T), other = ['질산 칼륨', '질산 나트륨', '염화 나트륨'].filter((n) => n !== c.sub).some((n) => Math.abs(a - saSol(n, c.T) * c.w / 100) <= .08 * saSol(n, c.T) * c.w / 100);
      if (c.w !== 100 && Math.abs(a - as100) <= .08 * as100) { why = '물이 ' + c.w + ' g이에요. 용해도는 물 100 g 기준이라 ' + (c.w < 100 ? '절반' : '두 배') + '으로 바꿔야 해요.'; if (!this.prac) SA_STAT.water++; }
      else if (other) { why = '다른 물질의 곡선을 읽었어요. 이름과 무늬를 확인해요.'; if (!this.prac) SA_STAT.curve++; }
      else { why = over ? '너무 많이 부어 바닥에 남았어요.' : '모자라요. 더 녹을 수 있는 불포화 용액이에요.'; if (!this.prac) SA_STAT[over ? 'over' : 'under']++; }
    }
    this.res = { p, over, a };
    if (p === 5 || this.shot >= 2) {
      if (!this.prac) { this.score += this.best; if (p === 5 && this.shot === 1) this.five++; }
      msg((this.prac ? '' : '+' + this.best + '점 · ') + (p === 5 ? (this.shot === 1 ? '딱 포화 용액이에요!' : '맞혔어요!') : why), p === 5 ? 'ok' : this.best >= 3 ? '' : 'no');
      this.phase = 'next'; this.wait = 0;
    } else { msg(p + '점 · ' + why + ' 새 비커로 한 번 더 해 봐요(두 번째는 −1점).', p >= 3 ? '' : 'no'); this.phase = 'retry'; this.wait = 0; }
  },
  down(e) { if (this.done) return; const q = this.p(e), b = SA_BTN;
    if (q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h) { if (this.phase === 'retry') { this.phase = 'aim'; this.amt = 0; this.res = null; msg('새 비커예요. 다시 부어 봐요.', ''); } if (this.phase === 'aim') { this.hold = true; this.amt = 0; } } },
  move() {},
  up() { if (this.hold) this.release(); },
  X(T) { return SA_G.x0 + (SA_G.x1 - SA_G.x0) * T / 60; },
  Y(m) { return SA_G.y1 - (SA_G.y1 - SA_G.y0) * m / 140; },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    const c = this.cur; if (!c) { cx.restore(); return; }
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.r + '</b>번째 비커 / 6 · 점수 <b>' + this.score + '</b>', this.shot ? (this.shot + '번째') : '');
    /* ---- 왼쪽: 용해도 곡선 (물 100 g 기준) ---- */
    const G = SA_G; cx.fillStyle = '#121a28'; SA_RR(12, 44, 440, 566, 16); cx.fill();
    for (let m = 0; m <= 140; m += 10) { cx.strokeStyle = m % 20 ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.14)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(G.x0, this.Y(m)); cx.lineTo(G.x1, this.Y(m)); cx.stroke(); if (!(m % 20)) text('' + m, G.x0 - 8, this.Y(m) + 6, 'rgba(255,255,255,.85)', 16, 'right'); }
    for (let T = 0; T <= 60; T += 10) { cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.beginPath(); cx.moveTo(this.X(T), G.y0); cx.lineTo(this.X(T), G.y1); cx.stroke(); text('' + T, this.X(T), G.y1 + 22, 'rgba(255,255,255,.85)', 16, 'center'); }
    text('용해도(g/물 100 g)', 22, 66, '#c7c7cc', 15, 'left'); text('온도(°C)', G.x1, G.y1 + 44, '#c7c7cc', 15, 'right');
    ['질산 칼륨', '질산 나트륨', '염화 나트륨'].forEach((n) => { const s = saLook(n); cx.strokeStyle = s.col; cx.lineWidth = n === c.sub ? 4 : 3; cx.setLineDash(s.dash); cx.beginPath(); for (let T = 0; T <= 60; T += 1) { const x = this.X(T), y = this.Y(saSol(n, T)); if (T) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); cx.setLineDash([]); });
    [['질산 나트륨', 12, 104], ['질산 칼륨', 48, 64], ['염화 나트륨', 8, 48]].forEach(([n, T, m]) => { const s = saLook(n); cx.font = '700 16px system-ui'; const w = cx.measureText(s.mk + ' ' + n).width + 14; cx.fillStyle = 'rgba(11,19,32,.92)'; SA_RR(this.X(T) - 4, this.Y(m) - 18, w, 26, 7); cx.fill(); text(s.mk + ' ' + n, this.X(T) + 3, this.Y(m) + 1, s.col, 16, 'left'); });
    cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.setLineDash([6, 6]); cx.lineWidth = 2; cx.beginPath(); cx.moveTo(this.X(c.T), G.y0); cx.lineTo(this.X(c.T), G.y1); cx.stroke(); cx.setLineDash([]);
    text(c.T + ' °C', this.X(c.T), G.y0 - 8, '#fff', 17, 'center');
    if (this.phase === 'next' || this.phase === 'retry') { const s = saLook(c.sub), py = this.Y(saSol(c.sub, c.T)); cx.strokeStyle = s.col; cx.setLineDash([4, 5]); cx.beginPath(); cx.moveTo(G.x0, py); cx.lineTo(this.X(c.T), py); cx.stroke(); cx.setLineDash([]); cx.fillStyle = s.col; cx.beginPath(); cx.arc(this.X(c.T), py, 8, 0, 6.283); cx.fill(); }
    /* ---- 가운데: 비커 · 저울 ---- */
    const bx = 632, by = 470, bw = 220, bh = 250, lv = .28 + .0024 * c.w, top = by - bh * lv;
    cx.save(); cx.beginPath(); cx.rect(bx - bw / 2 + 3, top, bw - 6, by - top - 2); cx.clip();
    cx.fillStyle = 'rgba(120,180,240,.38)'; cx.fillRect(bx - bw / 2, top, bw, by - top); cx.fillStyle = 'rgba(210,240,255,.85)'; cx.fillRect(bx - bw / 2, top, bw, 3);
    const undis = this.phase === 'aim' ? this.amt : this.amt - Math.min(this.amt, c.goal) * (this.phase === 'mix' ? this.anim : 1);
    const pileK = Math.min(1, undis / (c.w * .45)), n = Math.round(4 + 70 * Math.sqrt(pileK));
    if (undis > .3) for (let i = 0; i < n; i++) { const u = (Math.sin(i * 12.9898) * 43758.5453) % 1, v = (Math.sin(i * 78.233) * 12345.678) % 1, uu = Math.abs(u), vv = Math.abs(v), ww = 40 + 160 * Math.sqrt(pileK), px = bx + (uu - .5) * ww, py = by - 4 - vv * (6 + 40 * Math.sqrt(pileK)) * (1 - Math.pow(2 * Math.abs(uu - .5), 1.6)); cx.fillStyle = i % 3 ? '#f2f5f8' : '#cfd8e2'; cx.fillRect(px - 4, py - 2, 8, 4); }
    if (this.phase === 'mix') for (let j = 0; j < 3; j++) { const a = this.t * 6 + j * 2.1; cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(bx, top + 30 + j * 26, 70 - j * 10, 9, 0, a, a + 2.6); cx.stroke(); }
    if (this.hold) for (let j = 0; j < 14; j++) { const yy = top - 120 + ((this.t * 2.6 + j / 14) % 1) * 120; cx.fillStyle = '#f2f5f8'; cx.fillRect(bx - 6 + Math.sin(j * 3) * 8, yy, 5, 4); }
    cx.restore();
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx - bw / 2 - 10, by - bh - 6); cx.lineTo(bx - bw / 2, by - bh + 6); cx.lineTo(bx - bw / 2, by); cx.lineTo(bx + bw / 2, by); cx.lineTo(bx + bw / 2, by - bh); cx.stroke();
    text('물 ' + c.w + ' g', bx, top - 12, '#9fd3ff', 22, 'center');
    if (this.hold) { cx.fillStyle = '#d7dde6'; SA_RR(bx - 40, by - bh - 70, 80, 40, 10); cx.fill(); text(c.sub, bx, by - bh - 42, '#1c2530', 14, 'center'); }
    cx.fillStyle = '#5d636d'; SA_RR(bx - 150, by + 10, 300, 70, 12); cx.fill(); cx.fillStyle = '#08120c'; SA_RR(bx - 110, by + 22, 220, 46, 8); cx.fill();
    text('넣은 양 ' + (Math.round(this.amt * 10) / 10).toFixed(1) + ' g', bx + 100, by + 55, '#7cf29a', 24, 'right');
    text('저울은 비커 무게를 빼고 용질만 재요', bx, by + 106, '#8e8e93', 14, 'center');
    if (this.res && (this.phase === 'next' || this.phase === 'retry')) {
      const r = this.res, s = r.p === 5 ? '딱 포화!' : r.over ? '바닥에 남았어요' : '더 녹을 수 있어요';
      cx.fillStyle = 'rgba(12,14,20,.9)'; SA_RR(bx - 150, 56, 300, 92, 14); cx.fill();
      text(s, bx, 92, r.p === 5 ? '#7cf29a' : r.over ? '#ffb4a8' : '#9fd3ff', 24, 'center');
      text('포화가 되는 양 ' + (Math.round(c.goal * 10) / 10).toFixed(1) + ' g', bx, 130, '#fff', 19, 'center');
    }
    /* ---- 오른쪽: 목표 카드 · 단추 ---- */
    cx.fillStyle = '#1c1c1f'; SA_RR(816, 52, 272, 260, 16); cx.fill();
    text('목표', 834, 86, '#c7c7cc', 19, 'left');
    const s = saLook(c.sub); text(s.mk + ' ' + c.sub, 834, 130, s.col, 29, 'left');
    text(c.T + ' °C · 물 ' + c.w + ' g', 834, 176, '#fff', 27, 'left');
    text('포화 용액을', 834, 226, '#fff', 25, 'left'); text('딱 맞게 만들기', 834, 262, '#fff', 25, 'left');
    text('(바닥에 남지 않게)', 834, 294, '#8e8e93', 16, 'left');
    const b = SA_BTN, on = this.hold;
    cx.fillStyle = this.phase === 'aim' ? (on ? '#0060df' : '#0A84FF') : this.phase === 'retry' ? '#5e5ce6' : '#2c2c2e'; SA_RR(b.x, b.y, b.w, b.h, 24); cx.fill();
    if (this.phase === 'aim') { text('꾹 눌러', b.x + b.w / 2, b.y + 92, '#fff', 30, 'center'); text('용질 붓기', b.x + b.w / 2, b.y + 134, '#fff', 30, 'center'); text('떼면 녹여 봐요', b.x + b.w / 2, b.y + 182, 'rgba(255,255,255,.8)', 18, 'center'); }
    else if (this.phase === 'mix') text('녹이는 중…', b.x + b.w / 2, b.y + 124, '#ffd60a', 26, 'center');
    else if (this.phase === 'retry') { text('눌러서', b.x + b.w / 2, b.y + 96, '#fff', 28, 'center'); text('새 비커로 다시', b.x + b.w / 2, b.y + 138, '#fff', 26, 'center'); }
    else if (this.res) { const p = this.res.p; text(p + '점', b.x + b.w / 2, b.y + 110, p === 5 ? '#7cf29a' : p >= 3 ? '#fff' : '#ff8a80', 48, 'center'); text(this.r >= this.N ? '끝!' : '다음 비커로…', b.x + b.w / 2, b.y + 170, '#c7c7cc', 20, 'center'); }
    text('용해도는 대략적인 자료값', 1088, 606, 'rgba(255,255,255,.45)', 13, 'right');
    cx.restore();
  }
};
/* 결과 카드: 물의 양을 잊었는지, 다른 곡선을 읽었는지, 넘쳤는지 모자랐는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.satur = function () {
  if (SA_STAT.water) return { weak: '물의 양 바꾸기', hint: '용해도는 물 100 g에 최대로 녹는 양이에요. 물이 50 g이면 절반, 200 g이면 두 배가 녹아요.' };
  if (SA_STAT.curve) return { weak: '곡선 고르기', hint: '물질마다 용해도 곡선이 달라요. 이름과 선 무늬(실선·점선)를 먼저 확인하고 읽어요.' };
  if (SA_STAT.over > SA_STAT.under) return { weak: '너무 많이 부음', hint: '곡선과 온도선이 만나는 점의 높이를 눈금으로 먼저 읽고, 저울 숫자가 그 값에 오면 손을 떼요.' };
  if (SA_STAT.under) return { weak: '조금 모자람', hint: '곡선 아래쪽은 더 녹을 수 있는 불포화 용액이에요. 눈금을 한 칸 더 정확히 읽어 봐요.' };
  return { hint: '곡선을 잘 읽었어요. 같은 포화 용액을 식히면 바닥에 무엇이 생길까요?' };
};

/* ---------- 물질의 특성 3차시 · 더 톡 쏘는 쪽은? (확신 걸기) ----------
   장면마다 두 그릇 A·B 와 질문이 나옴. 먼저 확신 카드(1 · 2 · 3)를 고르고 A · B · 같아요 중 하나를 답함.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감).
   핵심 관계: 기체의 용해도는 온도가 높을수록, 압력이 낮을수록 작다. 같은 조건이면 그릇 크기와 관계없이 용해도는 같다.
   기체의 종류마다 다르다(20 °C, 1기압: 이산화 탄소 > 산소). 많은 고체(질산 칼륨)는 온도가 높을수록 많이 녹아 기체와 반대.
   답하기 전에는 기포·입자 수를 보여 주지 않음(두 그릇 모두 같은 모습). 답한 뒤에 기포·입자로 결과를 보여 주고 한 줄 설명.
   60초. 맨 처음 두 장면은 연습(기록 없음). 2차시(손맛 조준)와 다른 방식.
   확신 카드는 공통 틀(games-head.js) 반영 전이라 이 게임 안에서만 만듦(상태 변화·수권 단원 확신 걸기와 같은 규칙). */
const FZ_STAT = { temp: 0, tempx: 0, press: 0, pressx: 0, solid: 0, solidx: 0, same: 0, samex: 0, gas: 0, gasx: 0, b3: 0, b3x: 0 };
const FZ_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const FZ_PW = 302, FZ_PH = 330;   /* 그릇 칸 하나 크기 (A: 16,118 · B: 334,118) */
const FZ_H = (i) => { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); };
function fzBub(x, y, r, a) { cx.strokeStyle = 'rgba(235,248,255,' + (a == null ? .85 : a) + ')'; cx.lineWidth = 1.6; cx.beginPath(); cx.arc(x, y, r, 0, 6.283); cx.stroke(); }
function fzThermo(x, y, L, u, T) { cx.fillStyle = 'rgba(240,245,255,.92)'; FZ_RR(x - 5, y - L, 10, L, 5); cx.fill(); cx.fillStyle = '#e53935'; cx.beginPath(); cx.arc(x, y, 9, 0, 6.283); cx.fill(); const h = L * (.1 + .85 * Math.max(0, Math.min(1, u))); cx.fillRect(x - 2.5, y - h, 5, h); if (T != null) text(T + ' °C', x, y - L - 12, '#ffb06b', 22, 'center'); }
function fzCO2(x, y, s, a) { cx.save(); cx.translate(x, y); cx.rotate(a || 0); cx.fillStyle = '#e8504a'; cx.beginPath(); cx.arc(-s * 1.55, 0, s, 0, 6.283); cx.arc(s * 1.55, 0, s, 0, 6.283); cx.fill(); cx.fillStyle = '#4a4f58'; cx.beginPath(); cx.arc(0, 0, s * .92, 0, 6.283); cx.fill(); cx.restore(); }
function fzO2(x, y, s, a) { cx.save(); cx.translate(x, y); cx.rotate(a || 0); cx.fillStyle = '#e8504a'; cx.strokeStyle = '#ffd2cc'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(-s * .8, 0, s, 0, 6.283); cx.fill(); cx.stroke(); cx.beginPath(); cx.arc(s * .8, 0, s, 0, 6.283); cx.fill(); cx.stroke(); cx.restore(); }
/* 그릇 그림 (칸 안 좌표 0~302 × 0~330) · r: 답한 뒤 결과 강도(0~1, 기포·입자) · t: 시간 · after: 답했는지 */
const FZ_DRAW = {
  tube(o, r, t, after) {   /* 물중탕 속 탄산수 시험관 */
    const bx = 150, by = 270, bw = 190, top = by - 150; cx.fillStyle = 'rgba(150,200,245,.3)'; cx.fillRect(bx - bw / 2, top, bw, by - top);
    cx.save(); cx.beginPath(); cx.rect(bx - 20, 40, 40, by - 46); cx.clip(); cx.fillStyle = 'rgba(205,232,255,.4)'; cx.fillRect(bx - 20, 110, 40, by);
    if (after) for (let i = 0; i < Math.round(24 * r); i++) { const u = (t * .8 + FZ_H(i * 3)) % 1; fzBub(bx - 10 + FZ_H(i * 7) * 20, by - 16 - u * 140, 2 + 2 * FZ_H(i)); }
    cx.restore(); cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(bx - 20, 40); cx.lineTo(bx - 20, by - 26); cx.arc(bx, by - 26, 20, Math.PI, 0, true); cx.lineTo(bx + 20, 40); cx.stroke();
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx - bw / 2, 70); cx.lineTo(bx - bw / 2, by); cx.lineTo(bx + bw / 2, by); cx.lineTo(bx + bw / 2, 70); cx.stroke();
    if (o.T < 15) { cx.fillStyle = 'rgba(230,246,255,.8)'; FZ_RR(bx - 80, top + 4, 26, 26, 5); cx.fill(); FZ_RR(bx + 46, top + 8, 24, 24, 5); cx.fill(); }
    fzThermo(bx + 66, by - 18, 110, o.T / 60, o.T);
    text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  bottle(o, r, t, after) {   /* 탄산음료 병 · 뚜껑 닫힘/열림 */
    const x = 130, y = 280, h = 240, w = 92, nk = 30, top = y - h * .6;
    cx.save(); cx.beginPath(); cx.moveTo(x - nk / 2, y - h); cx.lineTo(x - nk / 2, y - h * .82); cx.bezierCurveTo(x - nk / 2, y - h * .72, x - w / 2, y - h * .72, x - w / 2, y - h * .6); cx.lineTo(x - w / 2, y); cx.lineTo(x + w / 2, y); cx.lineTo(x + w / 2, y - h * .6); cx.bezierCurveTo(x + w / 2, y - h * .72, x + nk / 2, y - h * .72, x + nk / 2, y - h * .82); cx.lineTo(x + nk / 2, y - h); cx.closePath();
    cx.strokeStyle = 'rgba(215,240,230,.9)'; cx.lineWidth = 4; cx.stroke(); cx.clip(); cx.fillStyle = 'rgba(150,205,175,.42)'; cx.fillRect(x - w, top, 2 * w, y - top);
    if (after) for (let i = 0; i < Math.round(30 * r); i++) { const u = (t * .7 + FZ_H(i * 3)) % 1; fzBub(x - w / 2 + 10 + FZ_H(i * 7) * (w - 20), y - 8 - u * (y - top - 10), 2 + 3 * FZ_H(i)); }
    cx.restore();
    if (!o.open) { cx.fillStyle = '#d64040'; FZ_RR(x - nk / 2 - 5, y - h - 18, nk + 10, 20, 4); cx.fill(); }
    else { cx.save(); cx.translate(x + 56, y - h - 4); cx.rotate(.7); cx.fillStyle = '#d64040'; FZ_RR(-20, -10, 40, 20, 4); cx.fill(); cx.restore(); }
    if (o.fridge) { cx.strokeStyle = 'rgba(160,210,255,.8)'; cx.lineWidth = 3; for (let k = 0; k < 3; k++) { const sx = 232 + k * 0, sy = 70 + k * 40; cx.beginPath(); cx.moveTo(sx - 12, sy); cx.lineTo(sx + 12, sy); cx.moveTo(sx, sy - 12); cx.lineTo(sx, sy + 12); cx.moveTo(sx - 9, sy - 9); cx.lineTo(sx + 9, sy + 9); cx.moveTo(sx + 9, sy - 9); cx.lineTo(sx - 9, sy + 9); cx.stroke(); } }
    if (o.T != null) fzThermo(240, 270, 110, o.T / 40, o.T);
    text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  syr(o, r, t, after) {   /* 끝을 막은 주사기 · 피스톤 누름/당김 */
    const x = 120, L = x - 40, R = x + 40, bot = 270, ws = 200, pist = o.p === 'high' ? 150 : 52;
    cx.fillStyle = 'rgba(205,232,255,.32)'; cx.fillRect(L, ws, 80, bot - ws); cx.fillStyle = 'rgba(230,248,255,.9)'; cx.fillRect(L, ws, 80, 2);
    if (after) { const nG = o.p === 'high' ? 2 : 6, nW = o.p === 'high' ? 8 : 4; for (let i = 0; i < nG; i++) fzCO2(L + 14 + FZ_H(i * 3) * 52, pist + 14 + FZ_H(i * 7) * (ws - pist - 28), 5, t + i); for (let j = 0; j < nW; j++) fzCO2(L + 14 + FZ_H(j * 5 + 1) * 52, ws + 14 + FZ_H(j * 11) * 50, 5, t * .3 + j);
      if (o.p === 'low') for (let k = 0; k < 8; k++) { const u = (t * .7 + k / 8) % 1; fzBub(L + 12 + FZ_H(k * 9) * 56, bot - 6 - u * (bot - ws - 10), 3 + 2 * u); } }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(L, 30); cx.lineTo(L, bot); cx.lineTo(x - 8, bot + 14); cx.moveTo(R, 30); cx.lineTo(R, bot); cx.lineTo(x + 8, bot + 14); cx.stroke();
    cx.fillStyle = '#3c4048'; FZ_RR(x - 12, bot + 12, 24, 16, 4); cx.fill();
    cx.fillStyle = '#2b2f36'; cx.fillRect(L + 2, pist - 14, 76, 14); cx.fillStyle = 'rgba(235,240,248,.9)'; cx.fillRect(x - 6, pist - 70, 12, 56); cx.fillStyle = '#e9edf3'; FZ_RR(x - 40, pist - 84, 80, 14, 6); cx.fill();
    const ax = 220; if (o.p === 'high') { arrow(ax, 40, ax, 140, '#ffd60a', 6); text('누름', ax, 172, '#ffd60a', 24, 'center'); } else { arrow(ax, 160, ax, 60, '#ffd60a', 6); text('당김', ax, 192, '#ffd60a', 24, 'center'); }
    text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  pump(o, r, t, after) {   /* 감압 용기 속 탄산음료 · 공기를 뺀 정도 */
    const x = 120, y = 270, w = 170, h = 200, top = y - 80;
    cx.fillStyle = 'rgba(150,205,175,.38)'; cx.fillRect(x - w / 2 + 4, top, w - 8, y - top);
    if (after) for (let i = 0; i < Math.round(26 * r); i++) { const u = (t * .7 + FZ_H(i * 3)) % 1; fzBub(x - w / 2 + 14 + FZ_H(i * 7) * (w - 28), y - 6 - u * (y - top - 8), 2 + 3 * FZ_H(i)); }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.strokeRect(x - w / 2, y - h, w, h); cx.fillStyle = '#5a6270'; FZ_RR(x - w / 2 - 8, y - h - 22, w + 16, 22, 6); cx.fill();
    cx.fillStyle = '#7a8290'; cx.fillRect(x - 10, y - h - 70, 20, 50); cx.fillStyle = '#ffd60a'; FZ_RR(x - 34, y - h - 84, 68, 16, 6); cx.fill();
    text(o.n + '번', 240, 120, '#ffd60a', 30, 'center'); text('공기 빼기', 240, 154, '#c7d2e0', 20, 'center');
    text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  pond(o, r, t, after) {   /* 연못 · 수온 */
    const g = cx.createLinearGradient(0, 0, 0, 80); g.addColorStop(0, o.T >= 25 ? '#ffb15c' : '#9cc8ec'); g.addColorStop(1, o.T >= 25 ? '#ffe2a8' : '#e2f0fb'); cx.fillStyle = g; cx.fillRect(0, 0, FZ_PW, 80);
    cx.fillStyle = o.T >= 25 ? 'rgba(70,140,100,.8)' : 'rgba(60,120,190,.75)'; cx.fillRect(0, 80, FZ_PW, 200);
    if (after) { const n = Math.round(4 + 10 * r); for (let i = 0; i < n; i++) fzO2(20 + FZ_H(i * 7) * 260 + Math.sin(t + i) * 4, 100 + FZ_H(i * 13) * 160, 7, t * .3 + i); }
    cx.fillStyle = '#ff9f43'; cx.beginPath(); cx.ellipse(150, 180, 30, 14, 0, 0, 6.283); cx.fill(); cx.beginPath(); cx.moveTo(122, 180); cx.lineTo(102, 166); cx.lineTo(102, 194); cx.closePath(); cx.fill(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(166, 176, 4, 0, 6.283); cx.fill(); cx.fillStyle = '#111'; cx.beginPath(); cx.arc(167, 176, 2, 0, 6.283); cx.fill();
    fzThermo(258, 262, 120, o.T / 40, o.T); text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  solid(o, r, t, after) {   /* 20 °C → 60 °C 로 데우기 */
    const x = 120, y = 270, w = 160;
    cx.fillStyle = 'rgba(130,190,240,.3)'; cx.fillRect(x - w / 2 + 4, y - 140, w - 8, 140);
    if (o.g === 'kno3') { cx.fillStyle = '#eef3f8'; for (let i = 0; i < Math.round(after ? 6 : 26); i++) { cx.fillRect(x - 50 + FZ_H(i * 7) * 100, y - 8 - FZ_H(i * 3) * 14, 8, 4); } }
    else if (after) for (let i = 0; i < 18; i++) { const u = (t * .7 + FZ_H(i * 3)) % 1; fzBub(x - 60 + FZ_H(i * 7) * 120, y - 6 - u * 130, 2 + 3 * FZ_H(i)); }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - w / 2, y - 165); cx.lineTo(x - w / 2, y); cx.lineTo(x + w / 2, y); cx.lineTo(x + w / 2, y - 165); cx.stroke();
    text(o.g === 'kno3' ? '질산 칼륨' : '탄산수', x, 60, '#fff', 26, 'center'); text(o.g === 'kno3' ? '(고체 · 바닥에 남음)' : '(이산화 탄소)', x, 90, '#c7d2e0', 18, 'center');
    text('20 °C', 248, 220, '#9fd3ff', 22, 'center'); arrow(248, 200, 248, 120, '#ffb06b', 5); text('60 °C', 248, 104, '#ffb06b', 22, 'center');
    text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  cup(o, r, t, after) {   /* 크기만 다른 컵 · 같은 온도·압력 */
    const x = 130, y = 270, w = o.big ? 170 : 90, h = o.big ? 200 : 110;
    cx.fillStyle = 'rgba(205,232,255,.34)'; cx.fillRect(x - w / 2 + 4, y - h * .8, w - 8, h * .8);
    if (after) for (let i = 0; i < 6; i++) { const u = (t * .6 + FZ_H(i * 3)) % 1; fzBub(x - w / 2 + 12 + FZ_H(i * 7) * (w - 24), y - 6 - u * (h * .8 - 10), 2 + 2 * FZ_H(i)); }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - w / 2, y - h); cx.lineTo(x - w / 2 + 6, y); cx.lineTo(x + w / 2 - 6, y); cx.lineTo(x + w / 2, y - h); cx.stroke();
    fzThermo(256, 260, 110, 20 / 40, 20); text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  },
  gas(o, r, t, after) {   /* 기체 종류 (20 °C, 1기압) */
    const x = 120, y = 270, w = 160;
    cx.fillStyle = 'rgba(130,190,240,.3)'; cx.fillRect(x - w / 2 + 4, y - 140, w - 8, 140);
    if (after) { const n = o.g === 'co2' ? 10 : 2; for (let i = 0; i < n; i++) (o.g === 'co2' ? fzCO2 : fzO2)(x - 56 + FZ_H(i * 7) * 112, y - 120 + FZ_H(i * 13) * 104, 7, t * .3 + i); }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - w / 2, y - 190); cx.lineTo(x - w / 2, y); cx.lineTo(x + w / 2, y); cx.lineTo(x + w / 2, y - 190); cx.stroke();
    (o.g === 'co2' ? fzCO2 : fzO2)(x, 56, 11, 0); text(o.g === 'co2' ? '이산화 탄소' : '산소', x, 100, '#fff', 24, 'center');
    text('20 °C', 248, 140, '#c7d2e0', 22, 'center'); text('1기압', 248, 172, '#c7d2e0', 22, 'center');
    text(o.lab, 151, 312, '#e8eef6', 24, 'center');
  }
};
/* 장면: q 질문 · a/b 그릇 · ans 'a' | 'b' | 's'(같아요) · ra/rb 답한 뒤 보여 줄 결과 강도 · k 종류 */
const FZ_SC = [
  { k: 'temp', q: '기포가 더 많이 생기는 쪽은?', a: { v: 'tube', T: 10, lab: '물 10 °C' }, b: { v: 'tube', T: 45, lab: '물 45 °C' }, ans: 'b', ra: .15, rb: 1, why: '온도가 높을수록 이산화 탄소의 용해도가 작아서 더 많이 빠져나와요.' },
  { k: 'temp', q: '이산화 탄소가 더 많이 녹아 있을 수 있는 쪽은?', a: { v: 'bottle', T: 30, lab: '30 °C · 닫힘' }, b: { v: 'bottle', T: 5, lab: '5 °C · 닫힘', fridge: true }, ans: 'b', ra: 0, rb: 0, why: '온도가 낮을수록 기체의 용해도가 커요. 차가운 병에 더 많이 녹아 있을 수 있어요.' },
  { k: 'press', q: '기포가 더 많이 생기는 쪽은?', a: { v: 'bottle', lab: '뚜껑 닫음' }, b: { v: 'bottle', open: true, lab: '뚜껑 엶' }, ans: 'b', ra: 0, rb: 1, why: '뚜껑을 열면 병 안의 압력이 낮아져 용해도가 작아지고 기포가 생겨요.' },
  { k: 'press', q: '물에 이산화 탄소가 더 많이 녹는 쪽은?', a: { v: 'syr', p: 'high', lab: '피스톤 누름' }, b: { v: 'syr', p: 'low', lab: '피스톤 당김' }, ans: 'a', ra: 1, rb: .3, why: '피스톤을 누르면 압력이 높아져 기체의 용해도가 커져요.' },
  { k: 'temp', q: '물에 녹아 있는 산소가 더 많은 쪽은?', a: { v: 'pond', T: 30, lab: '여름 연못' }, b: { v: 'pond', T: 8, lab: '겨울 연못' }, ans: 'b', ra: .1, rb: 1, why: '수온이 낮을수록 산소의 용해도가 커서 녹아 있는 산소가 많아요.' },
  { k: 'solid', q: '20 °C에서 60 °C로 데우면 물에 더 많이 녹게 되는 쪽은?', a: { v: 'solid', g: 'kno3', lab: '고체' }, b: { v: 'solid', g: 'co2', lab: '기체' }, ans: 'a', ra: 1, rb: 1, why: '질산 칼륨은 온도가 높을수록 많이 녹고, 이산화 탄소는 적게 녹아 기포로 나와요.' },
  { k: 'same', q: '이산화 탄소의 용해도가 더 큰 쪽은?', a: { v: 'cup', big: true, lab: '큰 컵 · 20 °C' }, b: { v: 'cup', big: false, lab: '작은 컵 · 20 °C' }, ans: 's', ra: .5, rb: .5, why: '용해도는 물 100 g에 녹는 양이라 온도·압력이 같으면 그릇 크기와 관계없이 같아요.' },
  { k: 'press', q: '기포가 더 많이 생기는 쪽은?', a: { v: 'pump', n: 2, lab: '조금 뺌' }, b: { v: 'pump', n: 10, lab: '많이 뺌' }, ans: 'b', ra: .25, rb: 1, why: '공기를 많이 뺄수록 압력이 낮아져 기체의 용해도가 작아지고 기포가 많아요.' },
  { k: 'gas', q: '같은 조건에서 물에 더 많이 녹는 기체는?', a: { v: 'gas', g: 'o2', lab: '산소' }, b: { v: 'gas', g: 'co2', lab: '이산화 탄소' }, ans: 'b', ra: .2, rb: 1, why: '20 °C, 1기압에서 물 100 g에 이산화 탄소는 약 0.17 g, 산소는 약 0.0045 g 녹아요.' },
  { k: 'temp', q: '마실 때 더 톡 쏘는 쪽은? (막 연 병)', a: { v: 'bottle', T: 28, open: true, lab: '실온 · 28 °C' }, b: { v: 'bottle', T: 4, open: true, fridge: true, lab: '냉장고 · 4 °C' }, ans: 'b', ra: 1, rb: .35, why: '차가울수록 이산화 탄소가 많이 녹아 있어 톡 쏘는 느낌이 커요. 따뜻한 쪽은 기포로 빨리 빠져나가요.' },
  { k: 'same', q: '산소의 용해도가 더 큰 쪽은?', a: { v: 'pond', T: 20, lab: '연못 20 °C' }, b: { v: 'pond', T: 20, lab: '수조 20 °C' }, ans: 's', ra: .5, rb: .5, why: '온도와 압력이 같으면 물의 양이 달라도 용해도는 같아요.' },
  { k: 'both', q: '이산화 탄소가 더 많이 녹을 수 있는 쪽은?', a: { v: 'syr', p: 'high', lab: '5 °C · 누름' }, b: { v: 'syr', p: 'low', lab: '25 °C · 당김' }, ans: 'a', ra: 1, rb: .3, why: '온도가 낮고 압력이 높을수록 기체의 용해도가 커요.' }
];
const FZG = { gate: true, id: 'fizz', n: 3, title: '더 톡 쏘는 쪽은?', link: '3차시 기체의 용해도',
  how: '두 그릇을 보고 질문에 답해요. 먼저 확신 카드를 고르고 A · B · 같아요 중 하나를 눌러요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 두 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 온도와 압력을 함께 생각해요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기체도 고체처럼 따뜻하면 더 녹는 줄 알고 확신 3을 걸었다가 깎였어요. 다음엔 온도와 압력을 하나씩 생각해 보고 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 660 + i * 142, y: 96, w: 130, h: 104, c: i + 1 })); },
  btns() { return [{ x: 660, y: 262, w: 206, h: 96, v: 'a', t: 'A' }, { x: 878, y: 262, w: 206, h: 96, v: 'b', t: 'B' }, { x: 660, y: 370, w: 424, h: 84, v: 's', t: '같아요' }]; },
  init() {
    this.prac = !FZG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(FZ_STAT).forEach((k) => { FZ_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '온도와 압력을 하나씩 생각해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '장면'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FZG._pracDone) return; FZG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = FZ_SC.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 2;
    const S = FZ_SC[k], sw = !this.prac && Math.random() < .5 && S.ans !== 's';   /* 좌우를 바꿔 위치로 외우지 않게 */
    this.cur = sw ? { k: S.k, q: S.q, a: S.b, b: S.a, ra: S.rb, rb: S.ra, ans: S.ans === 'a' ? 'b' : 'a', why: S.why } : S;
    this.last = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const S = this.cur, good = v === S.ans, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++;
      const kk = S.k === 'both' ? 'press' : S.k; FZ_STAT[kk]++; if (!good) FZ_STAT[kk + 'x']++;
      if (c === 3) { FZ_STAT.b3++; if (!good) FZ_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 3.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur;
    /* 질문 */
    cx.fillStyle = '#1c1c1f'; FZ_RR(16, 52, 620, 58, 14); cx.fill(); this.fitText(S.q, 326, 92, 596, 30, '#ffd60a');
    /* 그릇 A · B */
    [['a', 16], ['b', 334]].forEach(([key, x0]) => {
      cx.save(); FZ_RR(x0, 118, FZ_PW, FZ_PH, 14); cx.clip(); cx.fillStyle = '#111a28'; cx.fillRect(x0, 118, FZ_PW, FZ_PH); cx.translate(x0, 118);
      FZ_DRAW[S[key].v](S[key], key === 'a' ? S.ra : S.rb, this.st, !!this.res); cx.restore();
      const win = this.res && (S.ans === key || S.ans === 's');
      cx.strokeStyle = win ? '#7cf29a' : '#3a3a3c'; cx.lineWidth = win ? 5 : 2; FZ_RR(x0, 118, FZ_PW, FZ_PH, 14); cx.stroke();
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x0 + 30, 148, 20, 0, 6.283); cx.fill(); text(key.toUpperCase(), x0 + 30, 157, '#000', 26, 'center');
    });
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; FZ_RR(16, 462, 620, 142, 14); cx.fill();
    if (!this.res) this.wrap('두 그릇의 온도와 압력(뚜껑·피스톤·공기 빼기)을 비교해 봐요. 결과는 답한 뒤에 보여요.', 36, 502, 580, 24, '#c7c7cc', 34);
    else { const g = this.res.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; FZ_RR(16, 462, 620, 142, 14); cx.fill();
      text((g ? '○ ' : '✕ ') + (S.ans === 's' ? '같아요' : S.ans.toUpperCase() + ' 쪽이에요'), 36, 500, g ? '#7cf29a' : '#ff8a80', 28, 'left'); this.wrap(S.why, 36, 538, 580, 22, '#e5e5ea', 30); }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 660, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; FZ_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 80, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 16, b.y + 26, '#000', 22, 'center'); });
    text('② 답을 골라요', 660, 248, '#c7c7cc', 22, 'left');
    this.btns().forEach((b) => { const dim = !this.conf || this.res; cx.fillStyle = dim ? '#3a3a3c' : (b.v === 's' ? '#5e5ce6' : '#0A84FF'); FZ_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + b.h / 2 + 13, dim ? '#aeaeb2' : '#fff', 36, 'center'); });
    if (!this.res) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 872, 500, '#8e8e93', 22, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), 872, 510, this.res.good ? '#7cf29a' : '#ff8a80', 34, 'center');
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 18) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
/* 결과 카드: 어떤 종류의 장면에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fizz = function () {
  const R = (k) => (FZ_STAT[k] ? FZ_STAT[k + 'x'] / FZ_STAT[k] : 0);
  if (!FZ_STAT.tempx && !FZ_STAT.pressx && !FZ_STAT.solidx && !FZ_STAT.samex && !FZ_STAT.gasx) return { hint: FZ_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const list = [['temp', '온도 비교', '기체는 온도가 높을수록 적게 녹아요. 따뜻하면 기포가 더 많이 생겨요.'], ['press', '압력 비교', '압력이 낮을수록(뚜껑 열기·피스톤 당기기·공기 빼기) 기체가 적게 녹아요.'],
    ['solid', '고체와 기체 비교', '질산 칼륨 같은 고체는 따뜻할수록 많이 녹지만, 기체는 반대예요.'], ['same', '같은 조건', '온도와 압력이 같으면 그릇 크기가 달라도 용해도는 같아요.'], ['gas', '기체의 종류', '같은 조건에서도 기체마다 용해도가 달라요.']];
  let best = list[0]; list.forEach((l) => { if (R(l[0]) > R(best[0])) best = l; });
  return { weak: best[1], hint: best[2] };
};

/* ---------- 물질의 특성 4차시 · 온도 골렘 대작전 (반 협동 보스전) ----------
   반 전체가 「온도 골렘」 한 마리와 싸운다(3차시 확신 걸기와 다른 방식). 한 문제 = 자료를 보고 알맞은 것을 고르기.
     가 ▲ 모둠: 가열 곡선 읽기(녹는점·끓는점, 양이 다른 두 곡선)   나 ● 모둠: 녹는점·끓는점과 온도로 상태 고르기
     다 ■ 모둠: 물질의 특성 따지기(양·불 세기·어는점·물질 구별)   (한 문제마다 종류가 돌아가서 반 전체가 세 가지를 고루 푼다.)
   맞히면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 압력과 끓는 온도 문제가 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 가열 곡선의 평평한 구간 = 녹는 중·끓는 중(온도 일정). 녹는점·끓는점은 양과 관계없이 같고 물질마다 다르다.
   녹는점보다 낮으면 고체, 녹는점과 끓는점 사이면 액체, 끓는점보다 높으면 기체(1기압). 끓는점은 압력이 높으면 높다.
   정답 표시(✓·설명)는 고른 뒤에만 나온다. 이 게임에서 다루지 않음: 순물질·혼합물, 증기 압력·융해열 용어. */
const GLM_KIND = ['curve', 'state', 'trait'], GLM_SH = ['▲', '●', '■'], GLM_TEAM = ['가', '나', '다'];
const GLM_ST = { curve: [0, 0], state: [0, 0], trait: [0, 0], press: [0, 0] };
/* 녹는점·끓는점 (1기압, °C, 지도서 표 + 에탄올) */
const GLM_TAB = [['질소', -210, -195.8], ['수은', -38.8, 356.6], ['물', 0, 100], ['갈륨', 29.8, 2229], ['염화 나트륨', 802, 1465], ['텅스텐', 3414, 5555], ['에탄올', -114.1, 78.3]];
const GLM_TS = [-200, -150, -50, 25, 36.5, 60, 150, 500, 1000, 2000];
const GLM_TR = [
  ['팔미트산 5 g의 녹는점이 62.5 °C예요. 팔미트산 20 g의 녹는점은?', ['62.5 °C', '250 °C', '15.6 °C', '125 °C'], '녹는점은 양과 관계없이 같아요. 20 g은 녹는 데 시간이 더 걸릴 뿐이에요.'],
  ['얼음이 녹는 온도는 0 °C예요. 같은 압력에서 물이 어는 온도는?', ['0 °C', '0 °C보다 낮다', '0 °C보다 높다', '물의 양에 따라 다르다'], '같은 물질의 녹는점과 어는점은 같아요.'],
  ['1기압에서 물이 끓고 있어요. 불을 더 세게 하면 물의 온도는?', ['100 °C 그대로', '200 °C가 된다', '100 °C보다 조금 높아진다', '100 °C보다 낮아진다'], '끓는 동안 받은 열은 상태 변화에 쓰여요. 기포만 많아지고 온도는 그대로예요.'],
  ['에탄올 10 mL와 30 mL를 같은 조건에서 가열하면?', ['끓는점은 같고 30 mL가 늦게 끓는다', '30 mL의 끓는점이 더 높다', '10 mL가 더 늦게 끓는다', '30 mL의 끓는점이 3배이다'], '끓는점은 양과 관계없이 같아요. 양이 많으면 끓기까지 시간이 더 걸려요.'],
  ['두 액체 A와 B의 끓는점이 모두 약 78 °C예요. 옳은 것은?', ['밀도 같은 다른 특성도 비교해야 한다', '반드시 같은 물질이다', '반드시 다른 물질이다', '양이 같으면 같은 물질이다'], '한 가지 특성만으로는 단정할 수 없어요. 여러 특성을 함께 비교해요.'],
  ['고체가 녹는 동안 온도가 일정하게 유지되는 구간의 온도는?', ['녹는점', '끓는점', '용해도', '밀도'], '고체가 녹는 동안 일정한 온도가 녹는점이에요.'],
  ['액체가 끓는 동안 가열해도 온도가 오르지 않는 까닭은?', ['받은 열이 상태 변화에 쓰여서', '열을 전혀 받지 않아서', '기포가 열을 막아서', '액체의 양이 늘어서'], '끓는 동안 받은 열은 액체가 기체로 변하는 데 쓰여요.'],
  ['실온(25 °C)에서 액체인 물질은? (녹는점, 끓는점)', ['수은 (−38.8, 356.6)', '갈륨 (29.8, 2229)', '질소 (−210, −195.8)', '텅스텐 (3414, 5555)'], '녹는점과 끓는점 사이의 온도에서는 액체예요. 25 °C는 수은의 녹는점과 끓는점 사이예요.']
];
const GLM_PR = [
  ['물이 끓는 온도가 가장 낮은 곳은?', ['에베레스트산 꼭대기', '한라산 꼭대기', '바닷가', '바닷가의 압력솥 안'], '높이 올라갈수록 기압이 낮아 끓는점이 낮아요.', 'mt'],
  ['어떤 곳에서 물이 90 °C에서 끓어요. 이곳의 기압은?', ['1기압보다 낮다', '1기압이다', '1기압보다 높다', '물의 양에 따라 다르다'], '기압이 1기압보다 낮으면 물은 100 °C보다 낮은 온도에서 끓어요.', 'mt'],
  ['압력솥으로 밥을 지으면 빨리 되는 까닭은?', ['솥 안 압력이 높아 끓는점이 높아져서', '솥 안 압력이 낮아져서', '물이 끓지 않아서', '쌀의 양이 줄어서'], '압력이 높으면 끓는점이 높아져 더 뜨거운 물로 익혀요.', 'ck'],
  ['높은 산에서 냄비 밥이 설익는 까닭은?', ['기압이 낮아 물이 100 °C보다 낮게 끓어서', '기압이 높아 끓는점이 높아져서', '산 위에서는 물이 끓지 않아서', '불이 너무 세서'], '기압이 낮으면 끓는점이 낮아 끓는 물의 온도가 낮아요.', 'mt']
];
const GLM_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const GLM_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const GLM_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const GLM_PH = (m, T) => (T < m[1] ? 0 : T < m[2] ? 1 : 2), GLM_PN = ['고체', '액체', '기체'];
function GLM_Q(kind, seed) {
  const R = GLM_RNG(seed * 7919 + 23), pick = (L) => L[Math.floor(R() * L.length)];
  const fromList = (it, extra) => { const ord = GLM_SHUF(R, [0, 1, 2, 3]); return Object.assign({ kind, opts: ord.map((i) => it[1][i]), ans: ord.indexOf(0), why: it[2] }, extra || {}); };
  if (kind === 'curve') {
    const mp = pick([30, 40, 50, 60, 70]), bp = Math.min(130, mp + pick([30, 40, 50, 60])), v = Math.floor(R() * 3);
    if (v === 2) return fromList(['', ['녹는점은 같다', '10 g의 녹는점이 더 높다', '5 g의 녹는점이 더 높다', '10 g이 더 빨리 다 녹는다']], { q: '같은 물질 5 g(●)과 10 g(▲)의 가열 곡선이에요. 옳은 것은?', v, mp, bp, why: '두 곡선이 같은 높이에서 평평해요. 녹는점은 양과 관계없이 같아요.', hint: '두 곡선이 평평해지는 높이를 비교해요.' });
    const ans = v === 0 ? mp : bp, cand = [mp, bp, 10, mp + Math.round((bp - mp) / 20) * 10, bp + 10].filter((x, i, a) => a.indexOf(x) === i && x !== ans);
    const opts = GLM_SHUF(R, [ans].concat(GLM_SHUF(R, cand).slice(0, 3)));
    return { kind, v, mp, bp, q: '이 물질의 ' + (v ? '끓는점' : '녹는점') + '은 몇 °C일까?', opts: opts.map((x) => x + ' °C'), ans: opts.indexOf(ans),
      why: (v ? '두 번째' : '첫 번째') + ' 평평한 구간이 ' + (v ? '끓는 중' : '녹는 중') + '이에요 → ' + ans + ' °C', hint: '평평한 구간이 두 곳 있어요. 고체가 녹는 것이 먼저, 액체가 끓는 것이 나중이에요.' };
  }
  if (kind === 'state') {
    let m, T, tries = 0; do { m = pick(GLM_TAB); T = pick(GLM_TS); tries++; } while (tries < 50 && (Math.abs(T - m[1]) < 3 || Math.abs(T - m[2]) < 3 || (tries < 20 && GLM_PH(m, T) === 0 && R() < .5)));
    const a = GLM_PH(m, T), opts = ['고체', '액체', '기체', '알 수 없다'];
    return { kind, m, T, q: T + ' °C에서 ' + m[0] + '의 상태는?', opts, ans: a,
      why: m[0] + ' · ' + (a === 0 ? T + ' °C가 녹는점보다 낮아 고체' : a === 1 ? '녹는점과 끓는점 사이라 액체' : T + ' °C가 끓는점보다 높아 기체'), hint: '녹는점보다 낮으면 고체, 녹는점과 끓는점 사이면 액체, 끓는점보다 높으면 기체예요.' };
  }
  if (kind === 'trait') { const it = pick(GLM_TR); return fromList(it, { q: '알맞은 것을 골라요', text: it[0], hint: '녹는점·끓는점은 양이나 불 세기와 관계없이 일정해요.' }); }
  const it = pick(GLM_PR); return fromList(it, { kind: 'press', q: '★ ' + it[0], pic: it[3], hint: '압력이 높으면 끓는점이 높고, 낮으면 끓는점이 낮아요.' });
}
const GLM = { gate: true, id: 'golem', n: 4, title: '온도 골렘 대작전', link: '4차시 녹는점과 끓는점',
  how: '반 전체가 온도 골렘과 싸워요. 가열 곡선, 녹는점·끓는점 자료, 실험 이야기 가운데 하나가 나와요. 질문에 맞는 것을 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 압력과 끓는 온도를 확인하는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 10 g이 더 높은 온도에서 녹는다고 골랐는데 곡선이 같은 높이에서 평평했어요. 다음엔 평평한 구간의 높이부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !GLM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !GLM._hooked) { GLM._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== GLM._lastHp) { GLM._lastHp = h; GLM._fresh = true; } }); }
    GLM._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + GLM_TEAM[this.team] + ' ' + GLM_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (GLM._fresh) { GLM._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 온도 골렘을 물리쳤어요!' : '온도 골렘 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (GLM._pracDone) return; GLM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'press' : GLM_KIND[(this.team + this.qn) % 3];
    this.q = GLM_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'press', st = GLM_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('온도 골렘을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  /* 가열 곡선 그림 (왼쪽 자료 칸 안) · 고체 → 녹는 중 → 액체 → 끓는 중 */
  curve(q) {
    const G = { x: 100, y: 96, w: 520, h: 380 }, X = (m) => G.x + m / 20 * G.w, Y = (v) => G.y + G.h - v / 140 * G.h;
    cx.strokeStyle = 'rgba(255,255,255,.12)'; cx.lineWidth = 1;
    for (let v = 0; v <= 140; v += 10) { cx.beginPath(); cx.moveTo(G.x, Y(v)); cx.lineTo(G.x + G.w, Y(v)); cx.stroke(); text(String(v), G.x - 10, Y(v) + 6, '#c9d3df', 16, 'right'); }
    cx.strokeStyle = '#e6edf5'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(G.x, G.y); cx.lineTo(G.x, G.y + G.h); cx.lineTo(G.x + G.w, G.y + G.h); cx.stroke();
    text('온도(°C)', G.x - 6, G.y - 16, '#e6edf5', 18, 'left'); text('가열 시간 →', G.x + G.w, G.y + G.h + 30, '#e6edf5', 18, 'right');
    const one = (k, col, dash, mk) => { const mp = q.mp, bp = q.bp, t1 = (mp - 10) / 14 * k, t2 = t1 + 3 * k, t3 = t2 + (bp - mp) / 14 * k, t4 = t3 + 4 * k;
      const P = q.v === 2 ? [[0, 10], [t1, mp], [t2, mp], [Math.min(20, t2 + (bp - mp) / 14 * k), Math.min(bp, mp + (20 - t2) * 14 / k)]] : [[0, 10], [t1, mp], [t2, mp], [t3, bp], [Math.min(20, t4), bp], [20, bp + Math.max(0, 20 - t4) * 3]];
      cx.strokeStyle = col; cx.lineWidth = 4; cx.setLineDash(dash); cx.beginPath(); P.forEach((p, i) => (i ? cx.lineTo(X(p[0]), Y(p[1])) : cx.moveTo(X(p[0]), Y(p[1])))); cx.stroke(); cx.setLineDash([]);
      P.forEach((p) => { cx.fillStyle = col; cx.beginPath(); if (mk) { cx.moveTo(X(p[0]), Y(p[1]) - 8); cx.lineTo(X(p[0]) + 7, Y(p[1]) + 5); cx.lineTo(X(p[0]) - 7, Y(p[1]) + 5); } else cx.arc(X(p[0]), Y(p[1]), 6, 0, 6.2832); cx.fill(); }); };
    if (q.v === 2) { one(1, '#ffd166', [], 0); one(2, '#ff9f43', [12, 8], 1); text('● 5 g   ▲ 10 g', G.x + G.w - 6, G.y + 22, '#e6edf5', 20, 'right'); }
    else one(1, '#ffd166', [], 0);
  },
  golem(x, y, s, f, t) { const wob = Math.sin(t * 2) * 2 * s, col = f > .35 ? '#8a7f72' : '#a89a88';
    cx.fillStyle = col; cx.strokeStyle = '#4a4036'; cx.lineWidth = 2.5 * s;
    cx.beginPath(); cx.moveTo(x - 30 * s, y + 30 * s); cx.lineTo(x - 36 * s, y - 6 * s + wob); cx.lineTo(x - 18 * s, y - 32 * s + wob); cx.lineTo(x + 16 * s, y - 34 * s + wob); cx.lineTo(x + 36 * s, y - 8 * s + wob); cx.lineTo(x + 30 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ff7a3d'; cx.beginPath(); cx.arc(x - 11 * s, y - 12 * s + wob, 5 * s, 0, 6.2832); cx.arc(x + 11 * s, y - 12 * s + wob, 5 * s, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(240,245,255,.9)'; GLM_RR(x - 4 * s, y + 2 * s + wob, 8 * s, 22 * s, 4 * s); cx.fill(); cx.fillStyle = '#e53935'; cx.beginPath(); cx.arc(x, y + 26 * s + wob, 6 * s, 0, 6.2832); cx.fill(); cx.fillRect(x - 2 * s, y + (24 - 18 * f) * s + wob, 4 * s, 18 * f * s); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; GLM_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'curve') this.curve(q);
    else if (q.kind === 'state') { const m = q.m; text('물질', 336, 112, '#ffd60a', 24, 'center'); text(m[0], 336, 190, '#fff', 64, 'center');
      cx.fillStyle = 'rgba(255,255,255,.07)'; GLM_RR(70, 236, 250, 120, 14); cx.fill(); GLM_RR(352, 236, 250, 120, 14); cx.fill();
      text('녹는점', 195, 276, '#c9d3df', 24, 'center'); text(m[1] + ' °C', 195, 330, '#ffd166', 38, 'center'); text('끓는점', 477, 276, '#c9d3df', 24, 'center'); text(m[2] + ' °C', 477, 330, '#9fd3ff', 38, 'center');
      cx.fillStyle = 'rgba(255,214,10,.16)'; GLM_RR(150, 400, 372, 120, 16); cx.fill(); text('지금 온도', 336, 442, '#ffd60a', 24, 'center'); text(q.T + ' °C', 336, 500, '#fff', 48, 'center');
      text('1기압', 620, 570, '#a1a1a8', 18, 'right'); }
    else if (q.kind === 'trait') { const L = this.wrap(q.text, 560, 36); L.forEach((ln, i) => text(ln, 336, 300 + (i - (L.length - 1) / 2) * 52, '#fff', 36, 'center')); text('실험 이야기', 336, 110, '#ffd60a', 24, 'center'); }
    else { /* 마지막 한 방: 산과 압력솥 그림 */
      cx.fillStyle = '#3a6aa6'; cx.fillRect(30, 70, 612, 360); cx.fillStyle = '#6f6658'; cx.beginPath(); cx.moveTo(40, 430); cx.lineTo(260, 110); cx.lineTo(470, 430); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(240,246,252,.9)'; cx.beginPath(); cx.moveTo(260, 110); cx.lineTo(225, 165); cx.lineTo(298, 165); cx.closePath(); cx.fill();
      cx.fillStyle = '#9aa3ad'; GLM_RR(520, 330, 100, 90, 12); cx.fill(); cx.fillStyle = '#5d6470'; GLM_RR(512, 314, 116, 18, 8); cx.fill(); cx.fillStyle = '#d64040'; GLM_RR(562, 294, 16, 22, 4); cx.fill();
      text('압력솥', 570, 452, '#e6edf5', 22, 'center'); text('높은 산', 260, 452, '#e6edf5', 22, 'center');
      const L = this.wrap(q.q.replace('★ ', ''), 600, 28); L.forEach((ln, i) => text(ln, 336, 510 + i * 38, '#ff9f0a', 28, 'center')); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; GLM_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.golem(730, 104, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '온도 골렘을 물리쳤어요!' : '온도 골렘' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; GLM_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { GLM_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? GLM_TEAM[this.team] + ' ' + GLM_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = q.kind === 'press' ? '★ 마지막 한 방 · 알맞은 것은?' : q.q, col = q.kind === 'press' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 24);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 206 + i * 32, col, 24, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; GLM_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      const L = this.wrap(lab, 370, lab.length < 9 ? 30 : 22); if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + (lab.length < 9 ? 47 : 44), '#fff', lab.length < 9 ? 30 : 22, 'center'); else L.slice(0, 2).forEach((ln, j) => text(ln, bt.x + bt.w / 2, bt.y + 31 + j * 29, '#fff', 22, 'center'));
      if (ok && isA) text('✓', bt.x + bt.w - 22, bt.y + 47, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.golem = function () {
  const nm = { curve: '가열 곡선 읽기', state: '온도로 상태 찾기', trait: '물질의 특성 확인하기', press: '압력과 끓는점' },
    tip = { curve: '평평한 구간이 녹는 중·끓는 중이에요. 먼저 나오는 것이 녹는점, 나중이 끓는점이에요. 양이 달라도 높이는 같아요.', state: '지금 온도를 녹는점, 끓는점과 차례로 비교해요. 녹는점보다 낮으면 고체, 사이면 액체, 끓는점보다 높으면 기체예요.',
      trait: '녹는점·끓는점은 양, 불 세기와 관계없이 일정해요. 어는점은 녹는점과 같아요.', press: '높은 산은 기압이 낮아 끓는점이 낮고, 압력솥은 압력이 높아 끓는점이 높아요.' };
  let worst = null, wr = 0; Object.keys(GLM_ST).forEach((k) => { const s = GLM_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '가열 곡선의 평평한 구간 높이와 녹는점·끓는점을 차례로 떠올려요. 양이 달라도 녹는점·끓는점은 같아요.' };
};

/* ---------- 물질의 특성 5차시 · 순물질 감별 수사대 (사건 추리) ----------
   정체를 숨긴 시료 X 한 가지가 나옴(액체 또는 고체). 오른쪽 증거 카드 4장(① 겉모습 · ② 여러 병(조각)의 밀도 · ③ 한 병(덩어리)의 두 곳 비교 · ④ 한 곳을 크게 본 입자 모형)
   중 필요한 것만 열고, 왼쪽에서 「순물질 / 균일 혼합물 / 불균일 혼합물」 중 하나를 골라 [이거예요!].
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 연 증거로 판단할 수 없었는데 맞히면 1점(어림짐작 방지), 틀리면 −1점과 힌트. 정답과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 순물질은 특정한 조건에서 밀도가 일정(어느 병·어느 곳이나 같음), 한 종류의 입자. 혼합물은 섞인 비율에 따라 밀도가 달라짐(병마다 다름), 여러 종류의 입자.
   균일 혼합물은 한 병 안 어느 곳이나 같고, 불균일 혼합물은 곳마다 다름. 겉모습이 투명하고 고르다고 순물질이라 할 수 없음(소금물·설탕물).
   밀도(g/mL, g/cm³, 20 °C)는 대략값: 증류수 0.998, 에탄올 0.789, 구리 8.96, 소금물·설탕물은 녹인 양에 따라, 식초 약 1.005~1.01,
   흙탕물·물과 식용유·화강암·모래와 철 가루는 곳·덩어리마다 다름. 끓는 온도는 증거로 쓰지 않음(흙탕물처럼 녹지 않은 알갱이는 끓는 동안 온도를 바꾸지 않아 헷갈림).
   60초. 맨 처음 한 판은 연습(기록 없음). */
const PU_STAT = { lookPure: 0, kindMix: 0, miss: 0, hit: 0, open: 0, lucky: 0 };
const PU_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const PU_TY = ['순물질', '균일 혼합물', '불균일 혼합물'];
function puCases() { return [
  { n: '증류수', ty: 0, sol: false, look: '색이 없고 투명해요', d3: '0.998 · 0.998 · 0.998', d2: '위 0.998 · 아래 0.998', k: [[0, 12]], art: 'clear' },
  { n: '에탄올', ty: 0, sol: false, look: '색이 없고 투명해요', d3: '0.789 · 0.789 · 0.789', d2: '위 0.789 · 아래 0.789', k: [[2, 12]], art: 'clear' },
  { n: '구리', ty: 0, sol: true, look: '붉은 갈색 금속이고 고르게 보여요', d3: '8.96 · 8.96 · 8.96', d2: '왼쪽 8.96 · 오른쪽 8.96', k: [[3, 12]], art: 'metal' },
  { n: '소금물', ty: 1, sol: false, look: '색이 없고 투명해요', d3: '1.021 · 1.043 · 1.065', d2: '위 1.043 · 아래 1.043', k: [[0, 9], [1, 3]], art: 'clear' },
  { n: '설탕물', ty: 1, sol: false, look: '색이 없고 투명해요', d3: '1.038 · 1.081 · 1.127', d2: '위 1.081 · 아래 1.081', k: [[0, 9], [4, 3]], art: 'clear' },
  { n: '식초', ty: 1, sol: false, look: '색이 거의 없고 투명해요', d3: '1.005 · 1.007 · 1.010', d2: '위 1.007 · 아래 1.007', k: [[0, 9], [2, 3]], art: 'clear' },
  { n: '흙탕물', ty: 2, sol: false, look: '뿌옇고 알갱이가 떠다녀요', d3: '1.01 · 1.04 · 1.08', d2: '위 1.01 · 아래 1.09', k: [[0, 9], [5, 2]], art: 'mud' },
  { n: '물과 식용유', ty: 2, sol: false, look: '두 층으로 나뉘어 있어요', d3: '0.95 · 0.96 · 0.97', d2: '위 0.92 · 아래 0.998', k: [[0, 7], [6, 4]], art: 'layer' },
  { n: '화강암', ty: 2, sol: true, look: '알갱이 색이 군데군데 달라요', d3: '2.63 · 2.68 · 2.75', d2: '왼쪽 2.65 · 오른쪽 2.74', k: [[4, 5], [3, 4], [7, 3]], art: 'rock' },
  { n: '모래와 철 가루', ty: 2, sol: true, look: '검은 가루와 모래 알갱이가 보여요', d3: '2.9 · 3.6 · 4.4', d2: '왼쪽 3.1 · 오른쪽 4.2', k: [[7, 5], [5, 4]], art: 'sand' }]; }
/* 입자 모양 (색만으로 구분하지 않음): 0 ○ 파랑 · 1 ◆ 흰색 · 2 ○ 보라 · 3 ○ 구리색 · 4 ▲ 노랑 · 5 ■ 갈색(알갱이) · 6 ▲ 주황 · 7 ■ 회색 */
const PU_K = [['c', '#7cc4ff'], ['d', '#f5f5f5'], ['c', '#c3a5ff'], ['c', '#e08a5a'], ['t', '#ffd84a'], ['s', '#8a6438'], ['t', '#ffb04a'], ['s', '#9aa4b2']];
function puDot(k, x, y, r) { const K = PU_K[k]; cx.fillStyle = K[1]; cx.strokeStyle = 'rgba(0,0,0,.45)'; cx.lineWidth = 1.5; cx.beginPath();
  if (K[0] === 'c') cx.arc(x, y, r, 0, 6.2832); else if (K[0] === 'd') { cx.moveTo(x, y - r * 1.25); cx.lineTo(x + r * 1.15, y); cx.lineTo(x, y + r * 1.25); cx.lineTo(x - r * 1.15, y); cx.closePath(); }
  else if (K[0] === 't') { cx.moveTo(x, y - r * 1.2); cx.lineTo(x + r * 1.15, y + r * .85); cx.lineTo(x - r * 1.15, y + r * .85); cx.closePath(); } else cx.rect(x - r, y - r, r * 2, r * 2);
  cx.fill(); cx.stroke(); }
function puHash(i) { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
const PUG = { gate: true, id: 'pure', n: 5, title: '순물질 감별 수사대', link: '5차시 순물질과 혼합물',
  how: '정체를 숨긴 시료 X가 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 왼쪽에서 순물질·균일 혼합물·불균일 혼합물 중 하나를 골라 [이거예요!]를 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 증거 없이 짐작으로 맞히면 1점, 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 밀도는 20 °C에서 잰 대략값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 투명해서 순물질인 줄 알았는데 세 병의 밀도가 서로 달라서 혼합물이었어요. 혼합물이면 한 병의 위와 아래가 같은지 봐서 균일인지 불균일인지 정했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 668, y: 62 + i * 96, w: 416, h: 88, i })); },
  cand(i) { return { x: 24 + i * 210, y: 418, w: 198, h: 96, i }; },
  okB() { return { x: 668, y: 452, w: 416, h: 112 }; },
  init() {
    this.prac = !PUG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; PU_STAT.lookPure = 0; PU_STAT.kindMix = 0; PU_STAT.miss = 0; PU_STAT.hit = 0; PU_STAT.open = 0; PU_STAT.lucky = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = ''; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 시료가 무엇인지 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 시료 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (PUG._pracDone) return; PUG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    /* 같은 시료가 바로 다시 나오지 않게, 세 종류가 고르게 나오게 섞어 둔 순서대로 */
    if (!this.bag.length) this.bag = puCases().sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs.n === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    if (this.prac) cs = puCases()[3];   /* 연습은 투명한 소금물: 겉모습만으로는 못 정함 */
    this.last = cs.n; this.cs = cs; this.round++; this.open = [false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
  },
  val(i) {
    const c = this.cs, u = c.sol ? 'g/cm³' : 'g/mL';
    return [c.look, c.d3 + ' ' + u, c.d2, ''][i];
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽에서 하나를 골라요.', 'no'); return; }
    /* 연 증거로 정말 판단할 수 있었는지: 순물질·혼합물은 ② 또는 ④, 균일·불균일은 ① 또는 ③ (보이는 불균일은 ①만으로 충분) */
    const o = this.open, ty = this.cs.ty, enough = ty === 0 ? (o[1] || o[3]) : ty === 1 ? ((o[1] || o[3]) && (o[0] || o[2])) : (o[0] || o[2]);
    const good = this.guess === ty, gain = good ? (enough ? 5 - nOpen : 1) : -1;
    this.res = { good, gain }; this.st = 0;
    const lookOnly = this.open[0] && nOpen === 1;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } else { PU_STAT.miss++; if (this.guess === 0 && this.cs.ty === 1) PU_STAT.lookPure++; else PU_STAT.kindMix++; } PU_STAT.hit += good ? 1 : 0; PU_STAT.open += nOpen; if (good && !enough) PU_STAT.lucky++; }
    let why = '';
    if (!good) why = this.guess === 0 ? (lookOnly ? '투명하고 고르게 보여도 혼합물일 수 있어요. 여러 병의 밀도나 입자 모형으로 순물질인지 확인해요.' : '여러 병의 밀도가 서로 다르거나 입자가 여러 종류면 혼합물이에요.')
      : (this.cs.ty === 0 ? '밀도가 어느 병이나 같고 입자가 한 종류면 순물질이에요.' : '한 병의 두 곳이 같으면 균일, 다르면 불균일 혼합물이에요.');
    const jo = (this.cs.n.charCodeAt(this.cs.n.length - 1) - 0xAC00) % 28 ? '이에요. ' : '예요. '; msg(good ? (enough ? '정답! ' + this.cs.n + jo + (this.prac ? '' : '+' + gain + '점') : '맞았지만 증거가 부족했어요' + (this.prac ? '. ' : '(+1점). ') + '겉모습이 고르게 보여도 혼합물일 수 있어요. 밀도나 입자 모형으로 확인해요.') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.8 : 4.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 3; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  /* 시료 그림: 겉모습 카드를 열기 전에는 덮개로 가림 */
  sample(x, y) {
    const c = this.cs, show = this.open[0] || !!this.res, t = this.st;
    if (!c.sol) {
      cx.save(); cx.beginPath(); cx.rect(x - 78, y - 120, 156, 140); cx.clip();
      if (!show) { cx.fillStyle = 'rgba(150,160,175,.5)'; cx.fillRect(x - 74, y - 80, 148, 96); }
      else if (c.art === 'clear') { cx.fillStyle = 'rgba(140,195,245,.32)'; cx.fillRect(x - 74, y - 80, 148, 96); }
      else if (c.art === 'mud') { const g = cx.createLinearGradient(0, y - 80, 0, y + 16); g.addColorStop(0, 'rgba(150,120,80,.35)'); g.addColorStop(1, 'rgba(110,80,45,.9)'); cx.fillStyle = g; cx.fillRect(x - 74, y - 80, 148, 96);
        for (let k = 0; k < 18; k++) { cx.fillStyle = '#7a5a36'; cx.beginPath(); cx.arc(x - 66 + puHash(k) * 132, y - 74 + Math.pow(puHash(k * 3), .6) * 86 + Math.sin(t + k) * 2, 2.5, 0, 6.28); cx.fill(); } }
      else { cx.fillStyle = 'rgba(140,195,245,.32)'; cx.fillRect(x - 74, y - 40, 148, 56); cx.fillStyle = 'rgba(245,205,80,.75)'; cx.fillRect(x - 74, y - 80, 148, 40); }
      cx.restore();
      cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 84, y - 124); cx.lineTo(x - 78, y - 116); cx.lineTo(x - 78, y + 20); cx.lineTo(x + 78, y + 20); cx.lineTo(x + 78, y - 120); cx.stroke();
    } else {
      cx.fillStyle = !show ? '#6e7682' : c.art === 'metal' ? '#b8693c' : c.art === 'rock' ? '#c9c2b8' : '#a8977c'; PU_RR(x - 76, y - 90, 152, 106, 12); cx.fill();
      if (show && c.art !== 'metal') for (let k = 0; k < 46; k++) { cx.fillStyle = c.art === 'rock' ? ['#e8e6e1', '#e7b7a8', '#2c2a2b'][k % 3] : (k % 2 ? '#2a2a2c' : '#d9c49a'); cx.beginPath(); cx.arc(x - 68 + puHash(k * 3) * 136, y - 82 + puHash(k * 5) * 90, 2.5 + 2 * puHash(k), 0, 6.28); cx.fill(); }
      if (show && c.art === 'metal') { cx.fillStyle = 'rgba(255,255,255,.25)'; PU_RR(x - 64, y - 80, 80, 14, 6); cx.fill(); }
    }
    if (!show) { cx.fillStyle = 'rgba(20,22,28,.75)'; PU_RR(x - 64, y - 58, 128, 44, 10); cx.fill(); text('덮개 속', x, y - 28, '#e8eef6', 20, 'center'); }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '시료 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#141c2a'; PU_RR(12, 50, 640, 558, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    const c = this.cs;
    text('시료 X · ' + (c.sol ? '고체' : '액체'), 32, 90, '#fff', 26, 'left');
    text('증거를 열어 정체를 밝혀요', 32, 122, '#aeb8c6', 19, 'left');
    this.sample(500, 250);
    if (this.res) { text('정답: ' + c.n, 32, 196, this.res.good ? '#7cf29a' : '#ffb4a8', 28, 'left'); text(PU_TY[c.ty], 32, 234, '#e8eef6', 22, 'left'); }
    text(this.res ? '' : '이 시료는 무엇일까?', 32, 404, '#c7c7cc', 20, 'left');
    for (let i = 0; i < 3; i++) { const b = this.cand(i), sel = this.guess === i, right = this.res && i === c.ty, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; PU_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      const nm = PU_TY[i].split(' '); if (nm.length > 1) { text(nm[0], b.x + b.w / 2, b.y + 42, '#fff', 26, 'center'); text(nm[1], b.x + b.w / 2, b.y + 76, '#fff', 26, 'center'); } else text(nm[0], b.x + b.w / 2, b.y + 60, '#fff', 28, 'center'); }
    const nm = ['겉모습', '세 ' + (c.sol ? '조각' : '병') + '의 밀도', '한 ' + (c.sol ? '덩어리' : '병') + '의 두 곳', '한 곳 크게 보기'], sub = ['색과 모습', '다른 곳에서 가져온 시료', c.sol ? '왼쪽·오른쪽의 밀도' : '위·아래의 밀도', '입자 모형(꾸민 그림)'];  /* 물과 식용유는 두 층의 경계를 크게 봄 */
    text('증거 · 필요한 것만 열어요', 668, 50, '#c7c7cc', 19, 'left');
    this.cards().forEach((b) => { const on = this.open[b.i] || !!this.res;
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; PU_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 16, b.y + 30, on ? '#64aaff' : '#ffd60a', 20, 'left');
      if (!on) { text(sub[b.i] + ' (눌러서 열기)', b.x + 16, b.y + 66, '#aeaeb2', 17, 'left'); return; }
      if (b.i === 3) { cx.save(); PU_RR(b.x + 12, b.y + 40, b.w - 24, 42, 8); cx.fillStyle = '#0a1018'; cx.fill(); cx.clip();
        const L = []; c.k.forEach((q) => { for (let j = 0; j < q[1]; j++) L.push(q[0]); });
        L.forEach((kk, j) => { const lay = c.art === 'layer', yy = lay ? (kk === 6 ? b.y + 50 : b.y + 72) : b.y + 52 + puHash(j * 7) * 20;
          puDot(kk, b.x + 30 + ((j * 37 + puHash(j + c.n.length) * 30) % (b.w - 60)), yy + Math.sin(this.st * 2 + j) * (lay ? 1 : 2), kk === 5 || kk === 7 ? 9 : 7); });
        if (c.art === 'layer') { cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.setLineDash([5, 5]); cx.beginPath(); cx.moveTo(b.x + 14, b.y + 61); cx.lineTo(b.x + b.w - 14, b.y + 61); cx.stroke(); cx.setLineDash([]); }
        cx.restore(); return; }
      let s = this.val(b.i); cx.font = '600 21px system-ui'; let fs = 21; while (fs > 14 && cx.measureText(s).width > b.w - 32) { fs--; cx.font = '600 ' + fs + 'px system-ui'; }
      text(s, b.x + 16, b.y + 66, '#fff', fs, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; PU_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이거예요!', ob.x + ob.w / 2, ob.y + 70, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 20, ob.y + 30, this.res.good ? '#7cf29a' : '#ff8a80', 22, 'right');
    cx.restore();
  }
};
/* 결과 카드: 어떤 실수를 많이 했는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pure = function () {
  const s = PU_STAT, avg = s.hit ? s.open / s.hit : 0;
  if (!s.miss && s.lucky) return { weak: '증거 없이 겉모습만 보고 고르기', hint: '투명하고 고르게 보이는 시료는 순물질인지 혼합물인지 알 수 없어요. 여러 병의 밀도나 입자 모형을 먼저 열어요.' };
  if (!s.miss) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 겉모습부터 열어 증거를 아껴 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  if (s.lookPure >= s.kindMix) return { weak: '투명하면 순물질이라고 고르기', hint: '소금물·설탕물도 투명해요. 여러 병의 밀도가 같은지, 입자가 한 종류인지로 순물질을 확인해요.' };
  return { weak: '균일·불균일 혼합물 헷갈리기', hint: '혼합물이면 한 병(덩어리)의 두 곳을 비교해요. 같으면 균일, 다르면 불균일 혼합물이에요.' };
};

/* ---------- 물질의 특성 6차시 · 밀도 딱 중간! (손맛 조준) ----------
   비커마다 섞인 고체 두 가지와 밀도(범위)가 나옴. 액체는 물(1.00 g/mL)에서 시작.
   「소금 넣기」 단추를 꾹 누르면 액체의 밀도가 올라가고, 「에탄올 붓기」 단추를 꾹 누르면 내려감(누를수록 빨라짐). 물 그대로가 좋으면 「이대로 저어요」.
   손을 떼면 저어 본 뒤 고체마다 액체보다 밀도가 작으면 뜨고 크면 가라앉음 → 두 고체가 나뉘었는지 보임.
   점수(한 비커): 액체의 밀도가 두 고체 밀도 사이(만들 수 있는 범위 안)의 가운데 절반이면 5점 · 사이면 3점 · 아니면 0점.
   5점이 아니면 결과를 보고 새 비커로 한 번 더(두 번째는 −1점), 둘 중 높은 점수. 맨 처음 한 비커는 연습, 본 게임 여섯 비커(최고 30점).
   핵심 관계: 고체를 녹이지 않으면서 밀도가 두 고체의 중간인 액체에 넣어야 나뉜다. 밀도 띠(정답 구간)는 손을 뗀 뒤에만 보임.
   밀도는 지도서 보충 표(PP·PS·PET·HDPE·LDPE)와 예시값(달걀·톱밥·모래). 소금물은 약 1.21까지(포화), 에탄올 섞은 물은 약 0.86까지 만듦.
   4차시 보스전·5차시 사건 추리와 다른 방식. 2차시 손맛 조준과는 이웃 차시가 아님. */
const DE_STAT = { dir: 0, band: 0, over: 0, near: 0 };
const DE_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const DE_HS = (i) => { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); };
const DE_MIN = 0.86, DE_MAX = 1.21, DE_G0 = 0.85, DE_G1 = 1.25;
const DE_POOL = [
  { a: { n: 'PP', f: '폴리프로필렌', lo: .90, hi: .92, col: '#ffd166' }, b: { n: 'PS', f: '폴리스타이렌', lo: 1.05, hi: 1.07, col: '#9fd3ff' } },
  { a: { n: 'PS', f: '폴리스타이렌', lo: 1.05, hi: 1.07, col: '#9fd3ff' }, b: { n: 'PET', f: '페트', lo: 1.38, hi: 1.40, col: '#ff9f80' } },
  { a: { n: 'LDPE', f: '저밀도 폴리에틸렌', lo: .91, hi: .93, col: '#c3a5ff' }, b: { n: 'HDPE', f: '고밀도 폴리에틸렌', lo: .95, hi: .97, col: '#7cf29a' } },
  { a: { n: '톱밥', f: '나무 가루', lo: .40, hi: .60, col: '#d9b36a' }, b: { n: '모래', f: '모래 알갱이', lo: 2.5, hi: 2.7, col: '#b89b7a' } },
  { a: { n: 'PP', f: '폴리프로필렌', lo: .90, hi: .92, col: '#ffd166' }, b: { n: 'HDPE', f: '고밀도 폴리에틸렌', lo: .95, hi: .97, col: '#7cf29a' } },
  { a: { n: '오래된 달걀', f: '예시값', lo: 1.02, hi: 1.04, col: '#f1dcc0' }, b: { n: '신선한 달걀', f: '예시값', lo: 1.08, hi: 1.09, col: '#ffe8c8' } }
];
const DE_PRAC = { a: { n: '오래된 달걀', f: '예시값', lo: 1.02, hi: 1.04, col: '#f1dcc0' }, b: { n: '신선한 달걀', f: '예시값', lo: 1.08, hi: 1.09, col: '#ffe8c8' } };
const DE_BTN = [{ x: 870, y: 70, w: 218, h: 184, k: 'up' }, { x: 870, y: 266, w: 218, h: 184, k: 'dn' }, { x: 870, y: 462, w: 218, h: 104, k: 'keep' }];
const DEG = { gate: true, id: 'dense', n: 6, title: '밀도 딱 중간!', link: '6차시 밀도·용해도 차를 이용한 분리',
  how: '비커마다 섞인 고체 두 가지와 밀도가 나와요. 액체는 물(1.00)에서 시작해요. 「소금 넣기」를 꾹 누르면 액체의 밀도가 커지고, 「에탄올 붓기」를 꾹 누르면 작아져요(누를수록 빨라져요). 손을 떼면 저어서 하나는 뜨고 하나는 가라앉는지 봐요. 두 고체 밀도의 딱 중간이면 5점! 물 그대로가 좋으면 「이대로 저어요」를 눌러요. 맨 처음 한 비커는 연습이에요.',
  note: '기록 기준: 여섯 비커에서 모은 점수예요(최고 30점). 높을수록 위예요. 고체를 녹이지 않는 액체만 써요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 신선한 달걀이 무거우니까 소금을 많이 넣었다가 둘 다 떠 버렸어요. 다음엔 두 달걀 밀도의 가운데 숫자를 먼저 정하고 손을 뗄래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !DEG._pracDone;
    if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else Object.keys(DE_STAT).forEach((k) => { DE_STAT[k] = 0; });
    this.seq = this.prac ? [DE_PRAC] : DE_POOL.slice().sort(() => Math.random() - .5); this.N = this.seq.length; this.r = 0; this.five = 0; this.score = 0; this.t = 0; this.done = false; this.newRound();
    msg(this.prac ? '연습이에요(기록 없음). 두 달걀 밀도의 가운데를 노려요.' : '두 고체 밀도의 가운데 숫자를 먼저 정해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.phase === 'aim' && this.hold) { this.ht += dt; const v = (.015 + .055 * this.ht) * dt; this.rho = this.hold === 'up' ? Math.min(DE_MAX, this.rho + v) : Math.max(DE_MIN, this.rho - v); this.pourT += dt; }
      if (this.phase === 'mix') { this.anim += dt / 1.2; if (this.anim >= 1) { this.anim = 1; this.phase = 'settle'; this.anim2 = 0; } }
      else if (this.phase === 'settle') { this.anim2 += dt / 1.1; if (this.anim2 >= 1) { this.anim2 = 1; this.judge(); } }
      else if (this.phase === 'next') { this.wait += dt; if (this.wait > 2.8) { if (this.r >= this.N) { if (this.prac) { this.endPrac(); return false; } this.done = true; this.draw(); finish(this.score, '여섯 비커 · 한 번에 5점 ' + this.five + '번'); return false; } this.newRound(); } }
      this.draw(); });
  },
  endPrac() { if (DEG._pracDone) return; DEG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newRound() {
    const c = this.seq[this.r++]; this.cur = c;
    const L = Math.max(c.a.hi, DE_MIN), Hh = Math.min(c.b.lo, DE_MAX); c.L = L; c.Hh = Hh; c.mid = (L + Hh) / 2;
    c.pcs = []; for (let i = 0; i < 12; i++) { const s = i % 2 ? c.b : c.a, h = DE_HS(i * 7 + this.r * 3); c.pcs.push({ heavy: i % 2 === 1, d: s.lo + (s.hi - s.lo) * h, x: DE_HS(i * 13 + this.r) - .5, y0: DE_HS(i * 5 + this.r * 9), rot: h * 6 }); }
    this.shot = 0; this.best = 0; this.newBeaker();
  },
  newBeaker() { this.rho = 1.0; this.hold = null; this.ht = 0; this.pourT = 0; this.used = null; this.phase = 'aim'; this.anim = 0; this.anim2 = 0; this.wait = 0; this.res = null; },
  pts(r) { const c = this.cur; if (!(r > c.a.hi && r < c.b.lo)) return 0; return Math.abs(r - c.mid) <= (c.Hh - c.L) / 4 ? 5 : 3; },
  release() { if (this.phase !== 'aim' || !this.hold) return; this.used = this.hold; this.hold = null; this.phase = 'mix'; this.anim = 0; this.shot++; },
  keep() { if (this.phase !== 'aim') return; this.used = 'keep'; this.phase = 'mix'; this.anim = 0; this.shot++; },
  judge() {
    const c = this.cur, r = this.rho, p = this.pts(r), got = this.shot === 1 ? p : Math.max(this.best, p - 1);
    this.best = Math.max(this.best, got);
    const lightUp = c.pcs.filter((q) => !q.heavy && q.d < r).length, heavyUp = c.pcs.filter((q) => q.heavy && q.d < r).length;
    let why = '';
    if (p === 0) {
      const needUp = c.mid > 1.0 + .005, needDn = c.mid < 1.0 - .005;
      if ((needUp && this.used === 'dn') || (needDn && this.used === 'up')) { why = '반대로 갔어요. 가운데 밀도가 물(1.00)보다 ' + (needUp ? '크면 소금' : '작으면 에탄올') + '이에요.'; if (!this.prac) DE_STAT.dir++; }
      else if ((r >= c.a.lo && r <= c.a.hi) || (r >= c.b.lo && r <= c.b.hi)) { why = '액체 밀도가 한 고체의 밀도 범위 안이라 그 고체가 일부만 떠요.'; if (!this.prac) DE_STAT.band++; }
      else if (r >= c.b.lo) { why = '너무 커서 두 고체가 모두 떴어요.'; if (!this.prac) DE_STAT.over++; }
      else { why = '너무 작아서 두 고체가 모두 가라앉았어요.'; if (!this.prac) DE_STAT.over++; }
    } else if (p === 3) { why = '나뉘었지만 한쪽 밀도에 가까워요. 가운데를 노려요.'; if (!this.prac) DE_STAT.near++; }
    this.res = { p, r, lightUp, heavyUp };
    if (p === 5 || this.shot >= 2) {
      if (!this.prac) { this.score += this.best; if (p === 5 && this.shot === 1) this.five++; }
      msg((this.prac ? '' : '+' + this.best + '점 · ') + (p === 5 ? (this.shot === 1 ? '딱 중간! 깔끔하게 나뉘었어요.' : '나뉘었어요!') : why), p === 5 ? 'ok' : this.best >= 3 ? '' : 'no');
      this.phase = 'next'; this.wait = 0;
    } else { msg(p + '점 · ' + why + ' 새 비커로 한 번 더(두 번째는 −1점).', p >= 3 ? '' : 'no'); this.phase = 'retry'; }
  },
  down(e) { if (this.done) return; const q = this.p(e);
    DE_BTN.forEach((b) => { if (q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h) {
      if (this.phase === 'retry') { this.newBeaker(); msg('새 비커(물 1.00)예요. 다시 맞춰 봐요.', ''); return; }
      if (this.phase !== 'aim') return;
      if (b.k === 'keep') this.keep(); else { this.hold = b.k; this.ht = 0; } } }); },
  move() {},
  up() { if (this.hold) this.release(); },
  GY(v) { return 560 - (Math.max(DE_G0, Math.min(DE_G1, v)) - DE_G0) / (DE_G1 - DE_G0) * 470; },
  piece(q, x, y) { const s = q.heavy ? this.cur.b : this.cur.a; cx.save(); cx.translate(x, y); cx.rotate(q.rot); cx.fillStyle = s.col; cx.strokeStyle = '#0b1220'; cx.lineWidth = 1.6; cx.beginPath(); if (q.heavy) cx.rect(-10, -10, 20, 20); else cx.arc(0, 0, 11, 0, 6.283); cx.fill(); cx.stroke(); cx.restore(); },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    const c = this.cur; if (!c) { cx.restore(); return; }
    hud(this.prac ? '연습 · 기록 없음' : '<b>' + this.r + '</b>번째 비커 / 6 · 점수 <b>' + this.score + '</b>', this.shot ? (this.shot + '번째') : '');
    /* ---- 왼쪽: 섞인 고체 카드 ---- */
    cx.fillStyle = '#1c1c1f'; DE_RR(12, 48, 420, 560, 16); cx.fill();
    text('섞인 고체 두 가지', 30, 86, '#c7c7cc', 21, 'left');
    [[c.a, false, 108], [c.b, true, 248]].forEach(([s, hv, y]) => { cx.fillStyle = '#26262a'; DE_RR(28, y, 388, 124, 14); cx.fill();
      this.piece({ heavy: hv, rot: 0 }, 66, y + 44); text(s.n, 96, y + 54, s.col, 30, 'left'); text('(' + s.f + ')', 96, y + 86, '#aeaeb2', 18, 'left');
      text('밀도 ' + (s.lo >= 2 ? s.lo.toFixed(1) + '~' + s.hi.toFixed(1) : s.lo.toFixed(2) + '~' + s.hi.toFixed(2)), 404, y + 112, '#fff', 24, 'right'); });
    text('두 고체를 나눌 액체를 만들어요.', 30, 418, '#fff', 22, 'left'); text('고체는 소금물·에탄올에 녹지 않아요.', 30, 450, '#aeaeb2', 18, 'left');
    if (this.res && (this.phase === 'next' || this.phase === 'retry')) { const r = this.res, ok = r.p > 0; cx.fillStyle = ok ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; DE_RR(28, 476, 388, 118, 14); cx.fill();
      text('액체 밀도 ' + r.r.toFixed(3), 44, 512, '#ffd166', 24, 'left'); text('뜬 것: ● ' + r.lightUp + '/6 · ■ ' + r.heavyUp + '/6', 44, 548, '#fff', 21, 'left');
      text(r.p + '점' + (ok ? (r.p === 5 ? ' · 딱 중간!' : ' · 나뉨') : ' · 섞여 있어요'), 44, 582, ok ? '#7cf29a' : '#ff8a80', 22, 'left'); }
    /* ---- 가운데: 비커 ---- */
    const bx = 600, by = 560, bw = 250, bh = 380, top = by - 300, salt = this.rho > 1.0005, eth = this.rho < .9995;
    cx.fillStyle = salt ? 'rgba(130,185,240,' + (.3 + (this.rho - 1) * 2) + ')' : eth ? 'rgba(170,220,235,.34)' : 'rgba(120,180,240,.3)'; cx.fillRect(bx - bw / 2 + 3, top, bw - 6, by - top - 2); cx.fillStyle = 'rgba(210,240,255,.85)'; cx.fillRect(bx - bw / 2 + 3, top, bw - 6, 3);
    if (this.hold) { const yy0 = top - 140; for (let j = 0; j < 12; j++) { const yy = yy0 + ((this.t * 2.4 + j / 12) % 1) * 140; cx.fillStyle = this.hold === 'up' ? '#f2f5f8' : 'rgba(200,235,250,.9)'; if (this.hold === 'up') cx.fillRect(bx - 4 + Math.sin(j * 3) * 10, yy, 5, 4); else cx.fillRect(bx - 3, yy, 6, 10); } }
    const settleU = this.phase === 'settle' ? this.anim2 : (this.phase === 'next' || this.phase === 'retry') ? 1 : 0;
    c.pcs.forEach((q, i) => { const x = bx + q.x * (bw - 50), mixY = top + 30 + q.y0 * (by - top - 60) + Math.sin(this.t * 3 + i) * (this.phase === 'mix' ? 22 : 3);
      const fl = q.d < this.rho, endY = fl ? top + 8 + (i % 3) * 4 : by - 14 - Math.floor(DE_HS(i * 3) * 3) * 12; this.piece(q, x, mixY + (endY - mixY) * settleU); });
    if (this.phase === 'mix') for (let j = 0; j < 3; j++) { const a = this.t * 6 + j * 2.1; cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(bx, top + 60 + j * 70, 90 - j * 10, 10, 0, a, a + 2.6); cx.stroke(); }
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx - bw / 2 - 10, by - bh - 6); cx.lineTo(bx - bw / 2, by - bh + 6); cx.lineTo(bx - bw / 2, by); cx.lineTo(bx + bw / 2, by); cx.lineTo(bx + bw / 2, by - bh); cx.stroke();
    text(salt ? '소금물' : eth ? '물 + 에탄올' : '물', bx, by + 34, '#9fd3ff', 22, 'center');
    /* ---- 밀도계 ---- */
    const gx = 780; cx.fillStyle = '#121a28'; DE_RR(gx - 34, 70, 82, 510, 12); cx.fill();
    if (this.res && (this.phase === 'next' || this.phase === 'retry')) {
      [[c.a, '#ffd166'], [c.b, '#9fd3ff']].forEach(([s]) => { if (s.hi < DE_G0 || s.lo > DE_G1) return; cx.fillStyle = 'rgba(255,140,120,.45)'; cx.fillRect(gx - 14, this.GY(s.hi), 28, this.GY(s.lo) - this.GY(s.hi) + 2); });
      cx.fillStyle = 'rgba(52,199,89,.35)'; cx.fillRect(gx - 14, this.GY(c.Hh), 28, this.GY(c.L) - this.GY(c.Hh)); cx.fillStyle = 'rgba(52,199,89,.75)'; const qq = (c.Hh - c.L) / 4; cx.fillRect(gx - 14, this.GY(c.mid + qq), 28, this.GY(c.mid - qq) - this.GY(c.mid + qq)); }
    for (let v = DE_G0; v <= DE_G1 + 1e-6; v += .05) { const y = this.GY(v); cx.strokeStyle = 'rgba(255,255,255,.7)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx - 14, y); cx.lineTo(gx + 2, y); cx.stroke(); text(v.toFixed(2), gx + 8, y + 6, '#e5e5ea', 16, 'left'); }
    for (let v = DE_G0; v <= DE_G1 + 1e-6; v += .01) { const y = this.GY(v); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(gx - 14, y); cx.lineTo(gx - 6, y); cx.stroke(); }
    const ny = this.GY(this.rho); cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.moveTo(gx - 30, ny - 9); cx.lineTo(gx - 14, ny); cx.lineTo(gx - 30, ny + 9); cx.closePath(); cx.fill(); cx.fillStyle = '#ffd60a'; cx.fillRect(gx - 14, ny - 1.5, 30, 3);
    text('액체 밀도', gx + 6, 62, '#c7c7cc', 16, 'center'); text(this.rho.toFixed(2), gx + 6, 604, '#ffd60a', 22, 'center');
    /* ---- 오른쪽: 단추 ---- */
    DE_BTN.forEach((b) => { const act = this.phase === 'aim', on = this.hold === b.k;
      cx.fillStyle = this.phase === 'retry' ? '#5e5ce6' : !act ? '#2c2c2e' : on ? '#0060df' : b.k === 'keep' ? '#3a3a3c' : '#0A84FF'; DE_RR(b.x, b.y, b.w, b.h, 20); cx.fill();
      const cxm = b.x + b.w / 2;
      if (this.phase === 'retry') { if (b.k === 'up') { text('눌러서', cxm, b.y + 80, '#fff', 26, 'center'); text('새 비커로', cxm, b.y + 118, '#fff', 26, 'center'); } return; }
      if (b.k === 'up') { text('꾹 눌러', cxm, b.y + 62, '#fff', 24, 'center'); text('소금 넣기', cxm, b.y + 104, '#fff', 30, 'center'); text('밀도 ↑', cxm, b.y + 146, 'rgba(255,255,255,.85)', 22, 'center'); }
      else if (b.k === 'dn') { text('꾹 눌러', cxm, b.y + 62, '#fff', 24, 'center'); text('에탄올 붓기', cxm, b.y + 104, '#fff', 30, 'center'); text('밀도 ↓', cxm, b.y + 146, 'rgba(255,255,255,.85)', 22, 'center'); }
      else { text('이대로 저어요', cxm, b.y + 50, '#fff', 26, 'center'); text('(물 1.00 그대로)', cxm, b.y + 82, 'rgba(255,255,255,.75)', 17, 'center'); } });
    if (this.phase === 'mix' || this.phase === 'settle') text('저어 보는 중…', 979, 600, '#ffd60a', 22, 'center');
    else if (this.phase === 'next') text(this.r >= this.N ? '끝!' : '다음 비커로…', 979, 600, '#c7c7cc', 22, 'center');
    cx.restore();
  }
};
/* 결과 카드: 방향을 거꾸로 했는지, 한 고체의 밀도 범위 안에 멈췄는지, 지나쳤는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.dense = function () {
  if (DE_STAT.dir) return { weak: '방향 고르기', hint: '가운데 밀도가 물(1.00)보다 크면 소금을 넣고, 작으면 에탄올을 부어요.' };
  if (DE_STAT.band) return { weak: '밀도 범위 안에 멈춤', hint: '액체 밀도가 한 고체의 밀도 범위 안이면 그 고체가 일부만 떠요. 두 범위 사이의 빈칸을 노려요.' };
  if (DE_STAT.over) return { weak: '지나침', hint: '두 고체 밀도의 가운데 숫자를 먼저 정하고, 바늘이 그 숫자에 오기 조금 전에 손을 떼요(누를수록 빨라져요).' };
  if (DE_STAT.near) return { weak: '한쪽에 가까움', hint: '나뉘었지만 한쪽 밀도에 가까웠어요. 가운데에 맞추면 조각마다 밀도가 조금 달라도 깔끔하게 나뉘어요.' };
  return { hint: '모두 딱 중간! 섞이지 않는 두 액체는 어떻게 나눌까요?' };
};

/* ---------- 물질의 특성 7차시 · 먼저 나오는 쪽은? (확신 걸기) ----------
   장면마다 섞여 있는 두 물질 A·B 와 나누는 방법(가열해 기화 · 판에서 녹이기 · 원유를 나누는 탑)이 나옴.
   먼저 확신 카드(1 · 2 · 3)를 고르고 A · B · 같아요 중 하나를 답함. 확신 1: +1/0 · 2: +2/−1 · 3: +3/−2 (0점 아래로는 안 내려감).
   핵심 관계: 끓는점이 낮은 물질이 먼저 (더 많이) 기화, 녹는점이 낮은 물질이 먼저 녹음, 탑은 위로 갈수록 온도가 낮아 끓는점이 낮은 물질이 위쪽.
   끓는점·녹는점은 물질의 특성이라 양과 관계없이 같음. 끓는점 차가 클수록 잘 나뉨.
   답하기 전에는 두 칸이 같은 모습(기화·녹음·위치 표시 없음). 답한 뒤에 결과 그림과 한 줄 설명. 60초, 맨 처음 두 장면은 연습(기록 없음).
   6차시(손맛 조준)와 다른 방식. 확신 카드는 공통 틀 반영 전이라 이 게임 안에서만 만듦(3차시 「더 톡 쏘는 쪽은?」과 같은 규칙).
   「증류」라는 용어는 쓰지 않음. 값은 1기압 대략값. */
const FR_STAT = { boil: 0, boilx: 0, melt: 0, meltx: 0, tower: 0, towerx: 0, same: 0, samex: 0, pure: 0, purex: 0, b3: 0, b3x: 0 };
const FR_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const FR_PW = 302, FR_PH = 330;
const FR_H = (i) => { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); };
/* 입자: 모양으로도 구분 (0 ○ · 1 ▲ · 2 ■ · 3 ◆) */
function frP(k, x, y, r, col) { cx.fillStyle = col; cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 1; cx.beginPath();
  if (k === 0) cx.arc(x, y, r, 0, 6.283); else if (k === 1) { cx.moveTo(x, y - r * 1.2); cx.lineTo(x + r * 1.1, y + r * .85); cx.lineTo(x - r * 1.1, y + r * .85); cx.closePath(); }
  else if (k === 2) cx.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8); else { cx.moveTo(x, y - r * 1.25); cx.lineTo(x + r * 1.1, y); cx.lineTo(x, y + r * 1.25); cx.lineTo(x - r * 1.1, y); cx.closePath(); }
  cx.fill(); cx.stroke(); }
/* 그림 (칸 안 좌표 0~302 × 0~330) · o: 물질 · r: 답한 뒤 결과 강도 · t · after */
const FR_DRAW = {
  boil(o, r, t, after) {   /* 플라스크에서 끓어 나오기 */
    const x = 150, by = 214; cx.save(); cx.beginPath(); cx.moveTo(x - 16, 60); cx.lineTo(x - 16, 110); cx.lineTo(x - 70, by - 8); cx.lineTo(x + 70, by - 8); cx.lineTo(x + 16, 110); cx.lineTo(x + 16, 60); cx.closePath();
    cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 3; cx.stroke(); cx.clip(); cx.fillStyle = 'rgba(160,205,240,.42)'; cx.fillRect(x - 80, 150, 160, 70);
    for (let i = 0; i < 9; i++) frP(o.p, x - 50 + FR_H(i * 3) * 100, 168 + FR_H(i * 7) * 34 + Math.sin(t * 2 + i) * 2, 7, o.c);
    if (after && r > .5) for (let b = 0; b < 8; b++) { const u = (t * 1.3 + FR_H(b)) % 1; cx.strokeStyle = 'rgba(235,248,255,.85)'; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(x - 40 + FR_H(b * 5) * 80, 200 - u * 46, 3, 0, 6.283); cx.stroke(); }
    cx.restore();
    if (after && r > 0) for (let i = 0; i < Math.round(6 * r); i++) { const u = (t * .7 + i / 6) % 1; frP(o.p, x - 8 + Math.sin(t * 3 + i) * 8, 100 - u * 90, 7, o.c); }
    cx.fillStyle = '#3b414c'; FR_RR(x - 80, by - 6, 160, 20, 6); cx.fill(); cx.fillStyle = after && r > .5 ? '#ff6b3d' : '#ff9a5a'; cx.fillRect(x - 66, by - 8, 132, 4);
  },
  melt(o, r, t, after) {   /* 판 위 덩어리 녹이기 */
    const y = 196; cx.strokeStyle = '#b8c0cb'; cx.lineWidth = 8; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(40, y - 30); cx.lineTo(262, y + 10); cx.stroke();
    const left = after ? 1 - r : 1; for (let i = 0; i < 12; i++) { if (FR_H(i * 11) > left) continue; const x = 70 + FR_H(i * 5) * 110; frP(o.p, x, y - 30 + (x - 40) * 40 / 222 - 14 - FR_H(i * 3) * 18, 9, o.c); }
    if (after && r > .5) { cx.strokeStyle = o.c; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(170, y - 8); cx.lineTo(262, y + 6); cx.stroke(); const u = (t * 1.2) % 1; cx.fillStyle = o.c; cx.beginPath(); cx.arc(268, y + 16 + u * 40, 5, 0, 6.283); cx.fill(); }
    if (o.T != null) text('판 ' + o.T + ' °C', 151, 60, '#ffb06b', 24, 'center');
  },
  tower(o, r, t, after) {   /* 원유를 나누는 탑 · 답한 뒤 그 물질이 나오는 높이 */
    const x = 110, top = 30, bot = 226; const g = cx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, '#2b4c7a'); g.addColorStop(1, '#8a3a22'); cx.fillStyle = g; FR_RR(x - 40, top, 80, bot - top, 10); cx.fill();
    cx.strokeStyle = '#9aa3b0'; cx.lineWidth = 3; FR_RR(x - 40, top, 80, bot - top, 10); cx.stroke(); text('낮음', x + 58, top + 18, '#9fd3ff', 18, 'left'); text('높음', x + 58, bot - 4, '#ffb06b', 18, 'left');
    for (let i = 0; i < 8; i++) { const u = (t * .2 + FR_H(i)) % 1; cx.fillStyle = 'rgba(235,240,250,.4)'; cx.beginPath(); cx.arc(x - 26 + FR_H(i * 7) * 52, bot - 10 - u * (bot - top - 20), 3, 0, 6.283); cx.fill(); }
    if (after) { const yy = top + 14 + (bot - top - 28) * o.h; cx.strokeStyle = o.c; cx.lineWidth = 8; cx.beginPath(); cx.moveTo(x + 40, yy); cx.lineTo(x + 110, yy); cx.stroke(); frP(0, x + 122, yy, 12, o.c); }
  },
  pair(o, r, t, after) {   /* 두 액체 혼합물 · 답한 뒤 처음 끓어 나오는 기체 */
    cx.fillStyle = 'rgba(160,205,240,.18)'; FR_RR(40, 40, 222, 186, 14); cx.fill(); cx.strokeStyle = 'rgba(225,240,255,.6)'; cx.lineWidth = 2; cx.stroke();
    text(after ? '처음 끓어 나온 기체' : '두 물질의 끓는점 차', 151, 70, '#c7d2e0', 20, 'center');
    if (after) for (let i = 0; i < 12; i++) frP(i < o.lo ? 1 : 0, 70 + (i % 6) * 32 + Math.sin(t * 2 + i) * 3, 120 + Math.floor(i / 6) * 50, 10, i < o.lo ? '#8ff0b8' : '#7cc4ff');
    else text(o.diff, 151, 150, '#fff', 40, 'center');
  }
};
/* 장면: q 질문 · v 그림 · a/b 물질(n 이름 · d 자료 · p 입자 모양 · c 색) · ans · ra/rb · why */
const FR_SC = [
  { k: 'boil', v: 'boil', q: '가열하면 먼저 더 많이 끓어 나오는 쪽은?', a: { n: '에탄올', d: '끓는점 약 78 °C', p: 1, c: '#8ff0b8' }, b: { n: '물', d: '끓는점 100 °C', p: 0, c: '#7cc4ff' }, ans: 'a', ra: 1, rb: .3, why: '끓는점이 낮은 에탄올이 먼저 더 많이 기화해요. 물도 조금 함께 나와요.' },
  { k: 'melt', v: 'melt', q: '판을 20 °C로 두면 녹아 흐르는 쪽은?', a: { n: '초', d: '약 50~60 °C에서 녹음', p: 2, c: '#ffe8a0', T: 20 }, b: { n: '얼음', d: '녹는점 0 °C', p: 0, c: '#cfe9ff', T: 20 }, ans: 'b', ra: 0, rb: 1, why: '20 °C는 얼음의 녹는점보다 높고 초가 녹는 온도보다 낮아서 얼음만 녹아요.' },
  { k: 'boil', v: 'boil', q: '가열하면 먼저 더 많이 끓어 나오는 쪽은?', a: { n: '물', d: '끓는점 100 °C', p: 0, c: '#7cc4ff' }, b: { n: '아세톤', d: '끓는점 약 56 °C', p: 3, c: '#ffb3d9' }, ans: 'b', ra: .3, rb: 1, why: '끓는점이 낮은 아세톤이 먼저 더 많이 기화해요.' },
  { k: 'boil', v: 'boil', q: '바닷물을 가열할 때 기화해 나오는 쪽은?', a: { n: '물', d: '끓는점 100 °C', p: 0, c: '#7cc4ff' }, b: { n: '소금', d: '녹는점 801 °C', p: 3, c: '#f0f4fa' }, ans: 'a', ra: 1, rb: 0, why: '물은 100 °C에서 끓어 기화하지만 소금은 801 °C에서야 녹으므로 그릇에 남아요.' },
  { k: 'melt', v: 'melt', q: '판을 250 °C로 데우면 녹아 흐르는 쪽은?', a: { n: '주석', d: '녹는점 232 °C', p: 3, c: '#d6dde6', T: 250 }, b: { n: '철', d: '녹는점 1538 °C', p: 1, c: '#a39a92', T: 250 }, ans: 'a', ra: 1, rb: 0, why: '250 °C는 주석의 녹는점보다 높고 철의 녹는점보다 훨씬 낮아서 주석만 녹아요.' },
  { k: 'melt', v: 'melt', q: '판을 80 °C로 데우면 녹아 흐르는 쪽은?', a: { n: '초', d: '약 50~60 °C에서 녹음', p: 2, c: '#ffe8a0', T: 80 }, b: { n: '모래', d: '녹는점 1000 °C 넘음', p: 1, c: '#c9a06a', T: 80 }, ans: 'a', ra: 1, rb: 0, why: '80 °C는 초가 녹는 온도보다 높고 모래가 녹는 온도보다 훨씬 낮아요.' },
  { k: 'same', v: 'melt', q: '녹기 시작하는 온도가 더 낮은 쪽은?', a: { n: '주석 10 g', d: '같은 물질 · 양만 달라요', p: 3, c: '#d6dde6' }, b: { n: '주석 50 g', d: '같은 물질 · 양만 달라요', p: 3, c: '#d6dde6' }, ans: 's', ra: .6, rb: .6, why: '녹는점은 물질의 특성이라 양이 달라도 232 °C로 같아요.' },
  { k: 'same', v: 'boil', q: '1기압에서 끓기 시작하는 온도가 더 낮은 쪽은?', a: { n: '물 50 mL', d: '같은 물질 · 양만 달라요', p: 0, c: '#7cc4ff' }, b: { n: '물 200 mL', d: '같은 물질 · 양만 달라요', p: 0, c: '#7cc4ff' }, ans: 's', ra: .6, rb: .6, why: '끓는점은 양과 관계없이 같아요. 양이 많으면 끓기까지 시간만 더 걸려요.' },
  { k: 'tower', v: 'tower', q: '원유를 나누는 탑에서 더 위쪽에서 얻는 쪽은?', a: { n: '경유', d: '약 230~350 °C', c: '#e8955a', h: .62 }, b: { n: '휘발유', d: '약 30~120 °C', c: '#ffe28a', h: .22 }, ans: 'b', ra: 1, rb: 1, why: '탑은 위로 갈수록 온도가 낮아서 끓는점이 낮은 휘발유가 위쪽에서 액화해요.' },
  { k: 'tower', v: 'tower', q: '원유를 나누는 탑에서 더 위쪽에서 얻는 쪽은?', a: { n: '석유 가스', d: '약 −42~1 °C', c: '#e8f0ff', h: 0 }, b: { n: '등유', d: '약 150~280 °C', c: '#ffc06b', h: .42 }, ans: 'a', ra: 1, rb: 1, why: '끓는점이 가장 낮은 석유 가스가 탑의 가장 위에서 나와요.' },
  { k: 'tower', v: 'tower', q: '원유를 나누는 탑에서 더 아래쪽에서 얻는 쪽은?', a: { n: '등유', d: '약 150~280 °C', c: '#ffc06b', h: .42 }, b: { n: '중유', d: '약 300 °C 이상', c: '#8a7a6a', h: 1 }, ans: 'b', ra: 1, rb: 1, why: '끓는점이 높은 물질일수록 온도가 높은 아래쪽에서 액화해요.' },
  { k: 'boil', v: 'boil', q: '액체 공기를 데우면 먼저 기화하는 쪽은?', a: { n: '산소', d: '끓는점 약 −183 °C', p: 1, c: '#ff9f80' }, b: { n: '질소', d: '끓는점 약 −196 °C', p: 0, c: '#9fb4ff' }, ans: 'b', ra: .3, rb: 1, why: '끓는점이 더 낮은 질소가 먼저 기화해요. 영하의 온도도 낮을수록 먼저예요.' },
  { k: 'pure', v: 'pair', q: '처음 끓어 나온 기체에 다른 물질이 덜 섞이는 쪽은?', a: { n: '물 + 에탄올', d: '끓는점 100 °C · 약 78 °C', diff: '약 22 °C 차', lo: 7 }, b: { n: '물 + 아세톤', d: '끓는점 100 °C · 약 56 °C', diff: '약 44 °C 차', lo: 11 }, ans: 'b', ra: 1, rb: 1, why: '끓는점 차가 클수록 처음 나오는 기체에 다른 물질이 덜 섞여 잘 나뉘어요.' }
];
const FRG = { gate: true, id: 'first', n: 7, title: '먼저 나오는 쪽은?', link: '7차시 끓는점·녹는점 차를 이용한 분리',
  how: '두 물질과 나누는 방법을 보고 질문에 답해요. 먼저 확신 카드를 고르고 A · B · 같아요 중 하나를 눌러요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 두 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 끓는점·녹는점을 비교해요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 탑에서 끓는점이 높은 쪽이 위로 갈 줄 알고 확신 3을 걸었다가 깎였어요. 다음엔 탑의 온도가 위로 갈수록 낮다는 걸 먼저 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 660 + i * 142, y: 96, w: 130, h: 104, c: i + 1 })); },
  btns() { return [{ x: 660, y: 262, w: 206, h: 96, v: 'a', t: 'A' }, { x: 878, y: 262, w: 206, h: 96, v: 'b', t: 'B' }, { x: 660, y: 370, w: 424, h: 84, v: 's', t: '같아요' }]; },
  init() {
    this.prac = !FRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(FR_STAT).forEach((k) => { FR_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '끓는점·녹는점을 비교해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '장면'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FRG._pracDone) return; FRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = FR_SC.map((s, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 1;
    const S = FR_SC[k], sw = !this.prac && Math.random() < .5 && S.ans !== 's';   /* 좌우를 바꿔 위치로 외우지 않게 */
    this.cur = sw ? { k: S.k, v: S.v, q: S.q, a: S.b, b: S.a, ra: S.rb, rb: S.ra, ans: S.ans === 'a' ? 'b' : 'a', why: S.why } : S;
    this.last = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const S = this.cur, good = v === S.ans, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++;
      FR_STAT[S.k]++; if (!good) FR_STAT[S.k + 'x']++;
      if (c === 3) { FR_STAT.b3++; if (!good) FR_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.8 : 3.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.conf = b.c; });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur;
    cx.fillStyle = '#1c1c1f'; FR_RR(16, 52, 620, 58, 14); cx.fill(); this.fitText(S.q, 326, 92, 596, 30, '#ffd60a');
    [['a', 16], ['b', 334]].forEach(([key, x0]) => {
      const o = S[key];
      cx.save(); FR_RR(x0, 118, FR_PW, FR_PH, 14); cx.clip(); cx.fillStyle = '#111a28'; cx.fillRect(x0, 118, FR_PW, FR_PH); cx.translate(x0, 118);
      FR_DRAW[S.v](o, key === 'a' ? S.ra : S.rb, this.st, !!this.res);
      this.fitText(o.n, 151, 268, 270, 30, '#fff'); this.fitText(o.d, 151, 306, 280, 22, '#c7d2e0');
      cx.restore();
      const win = this.res && (S.ans === key || S.ans === 's');
      cx.strokeStyle = win ? '#7cf29a' : '#3a3a3c'; cx.lineWidth = win ? 5 : 2; FR_RR(x0, 118, FR_PW, FR_PH, 14); cx.stroke();
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x0 + 30, 148, 20, 0, 6.283); cx.fill(); text(key.toUpperCase(), x0 + 30, 157, '#000', 26, 'center');
    });
    cx.fillStyle = '#1c1c1f'; FR_RR(16, 462, 620, 142, 14); cx.fill();
    if (!this.res) this.wrap('끓는점·녹는점과 나누는 방법을 비교해 봐요. 결과는 답한 뒤에 보여요.', 36, 502, 580, 24, '#c7c7cc', 34);
    else { const g = this.res.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; FR_RR(16, 462, 620, 142, 14); cx.fill();
      text((g ? '○ ' : '✕ ') + (S.ans === 's' ? '같아요' : S.ans.toUpperCase() + ' 쪽이에요'), 36, 500, g ? '#7cf29a' : '#ff8a80', 28, 'left'); this.wrap(S.why, 36, 538, 580, 22, '#e5e5ea', 30); }
    text('① 얼마나 확신해요?', 660, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; FR_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 80, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 16, b.y + 26, '#000', 22, 'center'); });
    text('② 답을 골라요', 660, 248, '#c7c7cc', 22, 'left');
    this.btns().forEach((b) => { const dim = !this.conf || this.res; cx.fillStyle = dim ? '#3a3a3c' : (b.v === 's' ? '#5e5ce6' : '#0A84FF'); FR_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + b.h / 2 + 13, dim ? '#aeaeb2' : '#fff', 36, 'center'); });
    if (!this.res) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 872, 500, '#8e8e93', 22, 'center');
    else text(this.prac ? '연습' : (this.res.gain > 0 ? '+' : '') + this.res.gain + '점', 872, 510, this.res.good ? '#7cf29a' : '#ff8a80', 34, 'center');
    cx.restore();
  },
  fitText(s, x, y, w, size, col) { let sz = size; cx.font = '600 ' + sz + 'px system-ui'; while (cx.measureText(s).width > w && sz > 16) { sz--; cx.font = '600 ' + sz + 'px system-ui'; } text(s, x, y, col, sz, 'center'); },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
/* 결과 카드: 어떤 종류의 장면에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.first = function () {
  const R = (k) => (FR_STAT[k] ? FR_STAT[k + 'x'] / FR_STAT[k] : 0);
  if (!FR_STAT.boilx && !FR_STAT.meltx && !FR_STAT.towerx && !FR_STAT.samex && !FR_STAT.purex) return { hint: FR_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const list = [['boil', '먼저 기화하는 물질', '끓는점이 낮은 물질이 먼저 더 많이 기화해요. 영하의 온도는 숫자가 클수록 더 낮아요.'], ['melt', '먼저 녹는 물질', '판의 온도가 녹는점보다 높은 물질만 녹아 흘러요.'],
    ['tower', '원유를 나누는 탑', '탑은 위로 갈수록 온도가 낮아서 끓는점이 낮은 물질이 위쪽에서 나와요.'], ['same', '양만 다를 때', '끓는점·녹는점은 물질의 특성이라 양이 달라도 같아요.'], ['pure', '잘 나뉘는 혼합물', '끓는점 차가 클수록 잘 나뉘어요.']];
  let best = list[0]; list.forEach((l) => { if (R(l[0]) > R(best[0])) best = l; });
  return { weak: best[1], hint: best[2] };
};

/* ---------- 물질의 특성 8차시 · 분리 설계 수사대 (사건 추리) ----------
   두 물질이 섞인 혼합물과 얻고 싶은 물질이 나옴. 오른쪽 증거 카드 5장(① 겉모습 · ② 물에 녹는지 · ③ 밀도 · ④ 끓는점 · ⑤ 온도에 따른 용해도)
   중 필요한 것만 열고, 왼쪽 분리 방법 5가지 중 가장 알맞은 것을 골라 [이 방법!].
   맞히면 6 − 연 카드 수(1장 5점 … 5장 1점), 연 증거로 판단할 수 없었는데 맞히면 1점(짐작 방지), 틀리면 −1점과 힌트. 정답과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 섞이지 않는 액체 → 분별 깔때기(밀도 차), 한 고체만 물에 녹음 → 물에 녹여 거르기(용해도 차), 물에 녹지 않는 고체의 밀도가 물 기준 위아래 → 물에 넣어 뜬 것 건지기,
   끓는점 차 → 가열해 나온 기체를 식혀 모으기, 온도에 따른 용해도 차 → 녹였다 식혀 거르기. 값은 20 °C, 1기압 대략값(지도서·앞 차시 자료).
   「증류」 용어는 쓰지 않음. 60초. 맨 처음 한 판은 연습(기록 없음). */
const PL_STAT = { miss: 0, hit: 0, open: 0, lucky: 0, wrongK: [0, 0, 0, 0, 0] };
const PL_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const PL_M = [['분별 깔때기로', '아래층 빼기'], ['물에 녹여', '거르기'], ['물에 넣어', '뜬 것 건지기'], ['가열해 나온 기체', '식혀 모으기'], ['뜨거운 물에 녹였다', '식혀 거르기']];
function plCases() { return [
  { n: '물 + 식용유', want: '식용유', m: 0, art: 'layer', need: [[0], [1, 2]], ev: ['두 액체가 위아래 층으로 나뉘어 있어요', '식용유는 물에 녹지 않아요 (섞이지 않음)', '물 0.998 · 식용유 0.92 g/cm³', '물 100 °C · 식용유는 끓기 전에 타요', '식용유는 물에 녹지 않아요'] },
  { n: '간장 + 참기름', want: '참기름', m: 0, art: 'layer', need: [[0], [1, 2]], ev: ['두 액체가 위아래 층으로 나뉘어 있어요', '참기름은 간장(물)에 녹지 않아요', '간장 약 1.2 · 참기름 약 0.92 g/cm³', '참기름은 끓기 전에 타요', '참기름은 물에 녹지 않아요'] },
  { n: '모래 + 소금', want: '소금', m: 1, art: 'sand', need: [[1]], ev: ['흰 알갱이와 모래 알갱이가 섞였어요', '소금은 물에 녹고 모래는 녹지 않아요', '모래 약 2.6 · 소금 2.16 g/cm³', '소금 1413 °C · 모래는 매우 높아요', '소금은 온도가 바뀌어도 녹는 양이 비슷해요'] },
  { n: '설탕 + 모래', want: '설탕', m: 1, art: 'sand', need: [[1]], ev: ['흰 알갱이와 모래 알갱이가 섞였어요', '설탕은 물에 녹고 모래는 녹지 않아요', '모래 약 2.6 · 설탕 약 1.6 g/cm³', '설탕은 끓기 전에 타요', '설탕은 물에 아주 잘 녹아요'] },
  { n: 'PP 조각 + 모래', want: 'PP 조각', m: 2, art: 'chips', need: [[1, 2]], ev: ['흰 조각과 모래 알갱이가 섞였어요', '둘 다 물에 녹지 않아요', 'PP 0.90~0.92 · 모래 약 2.6 g/cm³', 'PP는 끓기 전에 녹고 타요', '둘 다 물에 녹지 않아요'] },
  { n: '톱밥 + 모래', want: '톱밥', m: 2, art: 'chips', need: [[1, 2]], ev: ['나무 부스러기와 모래 알갱이가 섞였어요', '둘 다 물에 녹지 않아요', '톱밥은 물보다 작음 · 모래 약 2.6 g/cm³', '톱밥은 가열하면 타요', '둘 다 물에 녹지 않아요'] },
  { n: '물 + 에탄올', want: '에탄올', m: 3, art: 'clear', need: [[3, 0], [3, 1]], ev: ['한 가지 액체처럼 보여요 (층이 없음)', '에탄올은 물에 아주 잘 섞여요', '물 0.998 · 에탄올 0.789 g/cm³', '물 100 °C · 에탄올 약 78 °C', '에탄올은 물과 어떤 비율로도 섞여요'] },
  { n: '바닷물', want: '마실 물', m: 3, art: 'clear', need: [[3]], ev: ['투명한 액체예요', '소금이 물에 녹아 있어요', '바닷물 약 1.03 g/cm³', '물 100 °C · 소금 1413 °C', '소금은 온도가 바뀌어도 녹는 양이 비슷해요'] },
  { n: '질산 칼륨 + 염화 나트륨(조금)', want: '질산 칼륨', m: 4, art: 'white', need: [[4]], ev: ['흰 가루 두 가지가 섞였어요', '둘 다 물에 잘 녹아요', '질산 칼륨 2.11 · 염화 나트륨 2.16 g/cm³', '둘 다 매우 높아요', '질산 칼륨은 온도에 따라 크게 변하고, 염화 나트륨은 거의 그대로예요'] },
  { n: '붕산 + 염화 나트륨', want: '붕산', m: 4, art: 'white', need: [[4]], ev: ['흰 가루 두 가지가 섞였어요', '둘 다 물에 녹아요', '붕산 1.44 · 염화 나트륨 2.16 g/cm³', '둘 다 매우 높아요', '붕산은 온도에 따라 크게 변하고, 염화 나트륨은 거의 그대로예요'] }]; }
const PLG = { gate: true, id: 'plan', n: 8, title: '분리 설계 수사대', link: '8차시 혼합물 분리 실험 설계',
  how: '두 물질이 섞인 혼합물과 얻고 싶은 물질이 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 왼쪽에서 가장 알맞은 분리 방법을 골라 [이 방법!]을 눌러요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 5점 … 5장 1점). 증거 없이 짐작으로 맞히면 1점만, 틀리면 −1점이에요. 60초!',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 값은 20 °C, 1기압 대략값이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 물에 녹는지 먼저 열어 봤더니 둘 다 녹아서 거르기는 안 됐어요. 온도에 따른 용해도를 열어 차이가 큰 쪽을 결정으로 얻었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3, 4].map((i) => ({ x: 668, y: 58 + i * 86, w: 416, h: 80, i })); },
  cand(i) { return { x: 24 + (i % 2) * 312, y: 318 + Math.floor(i / 2) * 96, w: 300, h: 86, i }; },
  okB() { return { x: 668, y: 500, w: 416, h: 104 }; },
  init() {
    this.prac = !PLG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; PL_STAT.miss = 0; PL_STAT.hit = 0; PL_STAT.open = 0; PL_STAT.lucky = 0; PL_STAT.wrongK = [0, 0, 0, 0, 0]; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = ''; this.bag = [];
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 알맞은 분리 방법을 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 혼합물 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (PLG._pracDone) return; PLG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    if (!this.bag.length) this.bag = plCases().sort(() => Math.random() - .5);
    let cs = this.bag.pop(); if (cs.n === this.last && this.bag.length) { this.bag.unshift(cs); cs = this.bag.pop(); }
    if (this.prac) cs = plCases()[2];   /* 연습: 모래 + 소금 */
    this.last = cs.n; this.cs = cs; this.round++; this.open = [false, false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽에서 분리 방법을 하나 골라요.', 'no'); return; }
    const c = this.cs, enough = c.need.some((set) => set.every((i) => this.open[i]));
    const good = this.guess === c.m, gain = good ? (enough ? 6 - nOpen : 1) : -1;
    this.res = { good, gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } else { PL_STAT.miss++; PL_STAT.wrongK[c.m]++; } PL_STAT.hit += good ? 1 : 0; PL_STAT.open += nOpen; if (good && !enough) PL_STAT.lucky++; }
    const why = ['섞이지 않는 두 액체는 밀도 차로 층을 이뤄요. 분별 깔때기로 아래층부터 빼요.', '한 물질만 물에 녹으면, 녹여서 걸러요. 녹지 않은 것은 거름종이에 남아요.', '둘 다 물에 녹지 않으면, 밀도가 물보다 작은 것을 물에 띄워 건져요.', '끓는점이 다르면 가열해서 먼저 기화한 물질을 식혀 모아요.', '둘 다 물에 녹으면, 온도에 따른 용해도 차가 큰 물질을 식혀서 결정으로 얻어요.'][c.m];
    msg(good ? (enough ? '정답! ' + (this.prac ? '' : '+' + gain + '점 ') + why : '맞았지만 증거가 부족했어요' + (this.prac ? '. ' : '(+1점). ') + why) : '아쉬워요. ' + why, good ? 'ok' : 'no');
    this.pause = good ? 3 : 5;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 5; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  sample(x, y) {
    const c = this.cs, show = this.open[0] || !!this.res, t = this.st;
    if (!show) { cx.fillStyle = '#3a3f48'; PL_RR(x - 90, y - 80, 180, 110, 14); cx.fill(); text('덮개 속', x, y - 18, '#e8eef6', 20, 'center'); return; }
    if (c.art === 'layer' || c.art === 'clear') {
      if (c.art === 'layer') { cx.fillStyle = 'rgba(120,180,235,.55)'; cx.fillRect(x - 70, y - 40, 140, 66); cx.fillStyle = c.n.indexOf('간장') >= 0 ? 'rgba(220,170,70,.85)' : 'rgba(240,198,60,.85)'; cx.fillRect(x - 70, y - 70, 140, 30); if (c.n.indexOf('간장') >= 0) { cx.fillStyle = 'rgba(90,50,30,.9)'; cx.fillRect(x - 70, y - 40, 140, 66); } }
      else { cx.fillStyle = 'rgba(140,195,245,.4)'; cx.fillRect(x - 70, y - 70, 140, 96); }
      cx.strokeStyle = 'rgba(225,240,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 76, y - 96); cx.lineTo(x - 76, y + 28); cx.lineTo(x + 76, y + 28); cx.lineTo(x + 76, y - 96); cx.stroke();
    } else {
      cx.fillStyle = '#2c2a28'; cx.beginPath(); cx.ellipse(x, y + 20, 100, 16, 0, 0, 6.28); cx.fill();
      for (let k = 0; k < 70; k++) { const a = plH(k * 3), b = plH(k * 7), xx = x - 90 + a * 180, yy = y + 14 - b * 70 * (1 - Math.abs(a - .5) * 1.6);
        const two = k % 2; cx.fillStyle = c.art === 'sand' ? (two ? '#c8a878' : '#ffffff') : c.art === 'chips' ? (two ? '#c8a878' : (c.n.indexOf('톱밥') >= 0 ? '#9b6b3a' : '#eef2f7')) : (two ? '#ffffff' : '#e8ecf2');
        if (c.art === 'chips' && !two) cx.fillRect(xx - 6, yy - 3, 12, 6); else { cx.beginPath(); cx.arc(xx, yy, 3, 0, 6.28); cx.fill(); } }
    }
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '혼합물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#141c2a'; PL_RR(12, 50, 640, 558, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    const c = this.cs;
    let fs = 28; cx.font = '600 ' + fs + 'px system-ui'; while (fs > 18 && cx.measureText(c.n).width > 400) { fs--; cx.font = '600 ' + fs + 'px system-ui'; }
    text(c.n, 32, 92, '#fff', fs, 'left');
    text('얻고 싶은 것: ' + c.want, 32, 128, '#ffd60a', 22, 'left');
    this.sample(540, 190);
    text(this.res ? '' : '가장 알맞은 분리 방법은?', 32, 300, '#c7c7cc', 20, 'left');
    for (let i = 0; i < 5; i++) { const b = this.cand(i), sel = this.guess === i, right = this.res && i === c.m, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; PL_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(PL_M[i][0], b.x + b.w / 2, b.y + 36, '#fff', 22, 'center'); text(PL_M[i][1], b.x + b.w / 2, b.y + 68, '#fff', 22, 'center'); }
    const nm = ['겉모습', '물에 녹는지', '밀도', '끓는점', '온도에 따른 용해도'];
    text('증거 · 필요한 것만 열어요', 668, 46, '#c7c7cc', 19, 'left');
    this.cards().forEach((b) => { const on = this.open[b.i] || !!this.res;
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; PL_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 16, b.y + 30, on ? '#64aaff' : '#ffd60a', 20, 'left');
      if (!on) { text('눌러서 열기', b.x + 16, b.y + 62, '#aeaeb2', 17, 'left'); return; }
      const s = c.ev[b.i]; let f = 20; cx.font = '600 ' + f + 'px system-ui'; while (f > 13 && cx.measureText(s).width > b.w - 32) { f--; cx.font = '600 ' + f + 'px system-ui'; }
      text(s, b.x + 16, b.y + 62, '#fff', f, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; PL_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이 방법!', ob.x + ob.w / 2, ob.y + 66, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 20, ob.y + 30, this.res.good ? '#7cf29a' : '#ff8a80', 22, 'right');
    cx.restore();
  }
};
function plH(i) { const s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
/* 결과 카드: 어떤 혼합물에서 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.plan = function () {
  const s = PL_STAT, avg = s.hit ? s.open / s.hit : 0;
  if (!s.miss && s.lucky) return { weak: '증거 없이 이름만 보고 고르기', hint: '혼합물 이름만 보고 고르면 1점이에요. 물에 녹는지, 밀도, 끓는점 중 꼭 필요한 증거 한두 장을 열어 근거를 가져요.' };
  if (!s.miss) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 물에 녹는지부터 열어 증거를 아껴 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  const w = s.wrongK, big = w.indexOf(Math.max.apply(null, w));
  return [{ weak: '섞이지 않는 액체 나누기', hint: '두 액체가 층을 이루면 분별 깔때기로 아래층부터 빼요.' },
    { weak: '한 고체만 물에 녹는 혼합물', hint: '물에 녹는 것과 녹지 않는 것이면, 녹여서 거르기가 가장 간단해요.' },
    { weak: '물에 녹지 않는 고체끼리', hint: '둘 다 물에 녹지 않으면 밀도를 봐요. 물보다 가벼운 것은 떠요.' },
    { weak: '끓는점 차 이용하기', hint: '잘 섞인 액체나 녹아 있는 물을 얻을 때는 끓는점을 봐요. 먼저 기화한 물질을 식혀 모아요.' },
    { weak: '둘 다 물에 녹는 고체', hint: '둘 다 녹으면 온도에 따른 용해도를 봐요. 차가 큰 물질이 식힐 때 먼저 결정으로 나와요.' }][big];
};

const GAMES = { unknown: UNG, satur: SAG, fizz: FZG, golem: GLM, pure: PUG, dense: DEG, first: FRG, plan: PLG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
