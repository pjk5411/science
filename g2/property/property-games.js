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
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 온도와 압력을 함께 따져요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기체도 고체처럼 따뜻하면 더 녹는 줄 알고 확신 3을 걸었다가 깎였어요. 다음엔 온도와 압력을 하나씩 따져 보고 걸래요.',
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
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '온도와 압력을 하나씩 따져요.', '');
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

const GAMES = { unknown: UNG, satur: SAG, fizz: FZG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
