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

const GAMES = { unknown: UNG, satur: SAG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
