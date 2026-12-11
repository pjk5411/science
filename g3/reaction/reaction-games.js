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
/* ---------- 화학 반응 1차시 · 변화 감식반 ----------
   사건 카드를 물리 / 화학 / 둘 다 칸으로 끌어 놓고, 근거를 고른다.
   분류와 근거가 모두 맞아야 +1, 아니면 −1 · 60초 · 해설은 고른 뒤에만 */
const CHG_Q = [
  ['철사를 구부렸다', 0, '모양만 변하고 철 그대로라서', '힘을 주었기 때문에'],
  ['유리컵이 깨졌다', 0, '조각이 되어도 유리 그대로라서', '다시 붙일 수 없어서'],
  ['물이 끓으며 기포가 생긴다', 0, '기포는 상태만 변한 물(수증기)이라서', '기포가 생겼으므로 새 기체라서'],
  ['설탕이 물에 녹았다', 0, '섞였을 뿐 설탕은 설탕이라서', '설탕이 보이지 않아 없어졌으므로'],
  ['아이스크림이 녹았다', 0, '고체가 액체로 상태만 변해서', '흐물흐물해져 다른 물질이라서'],
  ['향수 냄새가 방에 퍼졌다', 0, '같은 입자가 퍼져 나가서', '냄새는 새로운 물질이라는 증거라서'],
  ['쇠못이 녹슬었다', 1, '철과 성질이 다른 물질이 생겨서', '겉모습이 조금이라도 변해서'],
  ['김치가 시큼하게 익었다', 1, '맛과 냄새가 다른 새로운 물질이 생겨서', '시간이 오래 지나서'],
  ['종이가 타서 재가 되었다', 1, '재는 종이와 성질이 다른 물질이라서', '크기가 작아져서'],
  ['발포 바이타민이 물속에서 기포를 낸다', 1, '반응해 새 기체가 생겨서', '물이 끓어서'],
  ['깎은 사과가 갈색이 되었다', 1, '산소와 반응해 새로운 물질이 생겨서', '물이 말라 상태가 변해서'],
  ['촛불이 켜진 채 양초가 흘러내린다', 2, '녹는 변화와 타는 변화가 함께 있어서', '빛이 나므로 전부 새로운 물질이라서'],
  ['설탕을 가열하니 녹다가 갈색이 된다', 2, '상태 변화와 새로운 물질 생성이 모두 있어서', '가열하면 무엇이든 화학 변화라서'],
];
const RXG = { gate: true, id: 'chg', n: 1, title: '변화 감식반', link: '1차시 물질의 변화',
  how: '사건 카드를 아래 세 칸 중 하나로 끌어 놓고, 그렇게 판단한 근거를 골라요. 60초 동안 계속돼요.',
  note: '기록 기준: 분류와 근거를 모두 맞히면 +1, 하나라도 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = CHG_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { this.q = this.pool[this.k++ % this.pool.length]; this.pick = null; this.drag = null; this.cx0 = W / 2; this.cy0 = 190; CTL.innerHTML = ''; msg(this.fb, this.good ? 'ok' : 'no'); },
  bin(p) { if (p.y < 380) return -1; return p.x < W / 3 ? 0 : p.x < W * 2 / 3 ? 1 : 2; },
  down(e) { if (this.done || this.pick != null) return; const p = pt(e); if (Math.abs(p.x - this.cx0) < 280 && Math.abs(p.y - this.cy0) < 100) this.drag = { dx: this.cx0 - p.x, dy: this.cy0 - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.cx0 = p.x + this.drag.dx; this.cy0 = p.y + this.drag.dy; },
  up(e) { if (!this.drag) return; this.drag = null; const b = this.bin({ x: this.cx0, y: this.cy0 + 40 });
    if (b < 0) { this.cx0 = W / 2; this.cy0 = 190; return; }
    this.pick = b; this.cx0 = W / 6 + b * W / 3; this.cy0 = 300; this.ask(); },
  ask() { const o = [[this.q[2], 1], [this.q[3], 0]].sort(() => Math.random() - .5); msg('그렇게 판단한 근거는?');
    CTL.innerHTML = o.map((x, i) => '<button class="gb" data-r="why' + i + '" style="width:100%;text-align:left;background:#2c2c2e;border:2px solid #48484a">' + x[0] + '</button>').join('');
    o.forEach((x, i) => { CTL.querySelector('[data-r=why' + i + ']').onclick = () => this.judge(x[1]); }); },
  judge(why) { if (this.done) return; const names = ['물리 변화', '화학 변화', '둘 다'], good = why === 1 && this.pick === this.q[1];
    good ? this.ok++ : this.no++; this.good = good; this.fb = (good ? '정답! ' : '아쉬워요. ') + '「' + this.q[0] + '」 → ' + names[this.q[1]] + ' · ' + this.q[2]; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    ['물리 변화', '화학 변화', '둘 다'].forEach((n, i) => { const x = i * W / 3 + 16, on = this.pick === i || (this.drag && this.bin({ x: this.cx0, y: this.cy0 + 40 }) === i);
      cx.fillStyle = on ? '#1d3a5c' : '#1c1c1f'; cx.beginPath(); cx.roundRect(x, 390, W / 3 - 32, 120, 20); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
      text(n, x + (W / 3 - 32) / 2, 464, '#fff', 30, 'center'); });
    const small = this.pick != null, w = small ? 330 : 540, h = small ? 100 : 160;
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.roundRect(this.cx0 - w / 2, this.cy0 - h / 2, w, h, 22); cx.fill();
    const t = this.q[0], size = small ? 21 : 30, sp = t.indexOf(' ', Math.floor(t.length / 2) - 3);
    if (t.length > 13 && sp > 0) { text(t.slice(0, sp), this.cx0, this.cy0 - 6, '#1d1d1f', size, 'center'); text(t.slice(sp + 1), this.cx0, this.cy0 + size + 2, '#1d1d1f', size, 'center'); }
    else text(t, this.cx0, this.cy0 + size / 3, '#1d1d1f', size, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (W - 120) * this.left / 60, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 화학 반응 2차시 · 석회수 탐정 ----------
   기포가 생기는 장면 카드가 나오면 두 가지를 고른다.
   ① 그 기포를 석회수에 통과시키면 흐려질까?  ② 기포 속 기체는 새로 생긴 물질일까?
   둘 다 맞으면 +1, 하나라도 틀리면 −1 · 60초 · 해설은 고른 뒤에만 */
const LIME_Q = [
  // [장면, 석회수 흐림?, 새로운 물질?, 해설, 그림 종류]
  ['탄산수소 나트륨에 식초를 떨어뜨렸다', 1, 1, '반응해 이산화 탄소가 새로 생겨요. 석회수가 흐려져요.', 'flask'],
  ['발포 바이타민을 물에 넣었다', 1, 1, '알약 속 물질이 물속에서 반응해 이산화 탄소가 새로 생겨요.', 'cup'],
  ['달걀 껍데기에 식초를 부었다', 1, 1, '껍데기 성분이 식초와 반응해 이산화 탄소가 새로 생겨요.', 'cup'],
  ['사이다 병을 열자 기포가 올라온다', 1, 0, '녹아 있던 이산화 탄소가 빠져나온 것이라 새로 생긴 물질은 아니에요. 석회수는 흐려져요.', 'bottle'],
  ['마그네슘 리본에 묽은 염산을 떨어뜨렸다', 0, 1, '수소 기체가 새로 생겨요. 이산화 탄소가 아니라 석회수는 그대로예요.', 'tube'],
  ['감자 조각에 과산화 수소수를 떨어뜨렸다', 0, 1, '산소 기체가 새로 생겨요. 석회수는 그대로예요.', 'tube'],
  ['냄비 속 물이 끓으며 기포가 생긴다', 0, 0, '기포는 수증기예요. 물의 상태만 변해서 새로운 물질이 아니고, 석회수도 그대로예요.', 'pot'],
];
const LIMEG = { gate: true, id: 'lime', n: 2, title: '석회수 탐정', link: '2차시 새로운 물질의 생성',
  how: '기포가 생기는 장면이 나와요. 그 기포를 석회수에 통과시키면 흐려질지, 기포 속 기체가 새로 생긴 물질인지 두 가지를 모두 골라요. 60초 동안 계속돼요.',
  note: '기록 기준: 두 가지를 모두 맞히면 +1, 하나라도 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 사이다처럼 녹아 있던 기체가 나오는 경우를 더 잘 구분해 볼래요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.t = 0; this.pool = LIME_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() {
    if (this.k % this.pool.length === 0 && this.k) this.pool.sort(() => Math.random() - .5);
    this.q = this.pool[this.k++ % this.pool.length]; this.a = [null, null];
    const row = (i, label, o) => '<div class="grow" style="flex-wrap:wrap"><div style="width:100%;font-weight:700">' + label + '</div>' +
      o.map((x, j) => '<button class="gb" data-r="a' + i + j + '" style="flex:1;background:#2c2c2e;border:2px solid #48484a">' + x + '</button>').join('') + '</div>';
    CTL.innerHTML = row(0, '① 석회수에 통과시키면?', ['뿌옇게 흐려진다', '변화 없다']) + row(1, '② 기포 속 기체는?', ['새로 생긴 물질', '원래 있던 물질']);
    [0, 1].forEach((i) => [0, 1].forEach((j) => { CTL.querySelector('[data-r=a' + i + j + ']').onclick = () => this.choose(i, j); }));
    msg(this.fb, this.good ? 'ok' : 'no');
  },
  choose(i, j) { if (this.done) return; this.a[i] = j;
    [0, 1].forEach((jj) => { const b = CTL.querySelector('[data-r=a' + i + jj + ']'); b.style.background = jj === j ? '#0A84FF' : '#2c2c2e'; b.style.borderColor = jj === j ? '#64aaff' : '#48484a'; });
    if (this.a[0] != null && this.a[1] != null) this.judge(); },
  judge() { const q = this.q, good = (this.a[0] === 0) === !!q[1] && (this.a[1] === 0) === !!q[2];
    good ? this.ok++ : this.no++; this.good = good;
    this.fb = (good ? '정답! ' : '아쉬워요. ') + '「' + q[0] + '」 석회수 ' + (q[1] ? '흐려짐' : '그대로') + ' · ' + (q[2] ? '새로운 물질' : '새로운 물질 아님') + ' · ' + q[3]; this.next(); },
  bub(x, y, w, h, n) { for (let i = 0; i < n; i++) { const s = Math.sin(i * 127.1) * 43758.5, r1 = s - Math.floor(s), p = (this.t * (.4 + r1 * .5) + r1 * 3) % 1;
    cx.strokeStyle = 'rgba(255,255,255,' + (.9 - p * .5) + ')'; cx.lineWidth = 2; cx.beginPath(); cx.arc(x + r1 * w + Math.sin(this.t * 3 + i) * 5 * p, y - p * h, 3 + r1 * 4, 0, 6.2832); cx.stroke(); } },
  pic(kind, x, y) {
    cx.save(); cx.lineWidth = 4; cx.strokeStyle = 'rgba(225,240,255,.9)';
    if (kind === 'flask') { cx.fillStyle = 'rgba(236,214,150,.45)'; cx.beginPath(); cx.moveTo(x - 20, y - 60); cx.lineTo(x - 70, y + 40); cx.lineTo(x + 70, y + 40); cx.lineTo(x + 20, y - 60); cx.closePath(); cx.fill();
      cx.beginPath(); cx.moveTo(x - 20, y - 110); cx.lineTo(x - 20, y - 60); cx.lineTo(x - 80, y + 50); cx.lineTo(x + 80, y + 50); cx.lineTo(x + 20, y - 60); cx.lineTo(x + 20, y - 110); cx.stroke(); this.bub(x - 50, y + 36, 100, 90, 14); }
    else if (kind === 'cup') { cx.fillStyle = 'rgba(170,215,255,.35)'; cx.fillRect(x - 62, y - 50, 124, 96); cx.beginPath(); cx.moveTo(x - 70, y - 90); cx.lineTo(x - 62, y + 50); cx.lineTo(x + 62, y + 50); cx.lineTo(x + 70, y - 90); cx.stroke();
      cx.fillStyle = '#f2efe6'; cx.beginPath(); cx.ellipse(x, y + 38, 34, 9, 0, 0, 6.2832); cx.fill(); this.bub(x - 32, y + 34, 64, 84, 16); }
    else if (kind === 'bottle') { cx.fillStyle = 'rgba(160,230,190,.35)'; cx.fillRect(x - 40, y - 40, 80, 90); cx.beginPath(); cx.moveTo(x - 14, y - 120); cx.lineTo(x - 14, y - 80); cx.lineTo(x - 42, y - 50); cx.lineTo(x - 42, y + 50); cx.lineTo(x + 42, y + 50); cx.lineTo(x + 42, y - 50); cx.lineTo(x + 14, y - 80); cx.lineTo(x + 14, y - 120); cx.stroke(); this.bub(x - 34, y + 44, 68, 160, 18); }
    else if (kind === 'tube') { cx.fillStyle = 'rgba(200,225,255,.35)'; cx.fillRect(x - 26, y - 30, 52, 70); cx.beginPath(); cx.moveTo(x - 30, y - 110); cx.lineTo(x - 30, y + 30); cx.arc(x, y + 30, 30, Math.PI, 0, true); cx.lineTo(x + 30, y - 110); cx.stroke();
      cx.fillStyle = '#c9ccd2'; cx.fillRect(x - 16, y + 26, 32, 12); this.bub(x - 20, y + 26, 40, 60, 10); }
    else { cx.fillStyle = 'rgba(170,215,255,.4)'; cx.fillRect(x - 90, y - 20, 180, 60); cx.strokeStyle = '#8b929c'; cx.beginPath(); cx.moveTo(x - 96, y - 50); cx.lineTo(x - 96, y + 46); cx.lineTo(x + 96, y + 46); cx.lineTo(x + 96, y - 50); cx.stroke();
      for (let i = 0; i < 6; i++) { cx.fillStyle = 'rgba(70,140,255,.9)'; cx.beginPath(); cx.moveTo(x - 60 + i * 24, y + 80); cx.quadraticCurveTo(x - 54 + i * 24, y + 56 - Math.sin(this.t * 9 + i) * 6, x - 48 + i * 24, y + 80); cx.fill(); } this.bub(x - 80, y + 40, 160, 60, 18); }
    cx.restore(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    // 그림은 1100×619 좌표로 그리고 무대 크기(글자 키운 차시는 960×540)에 맞춰 줄인다. 글자는 화면에서 40px·32px 이 되게.
    const k = W / 1100, BW = 1100, f1 = Math.round(40 / k), f2 = Math.round(32 / k);
    cx.save(); cx.scale(k, H / 619);
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(40, 60, BW - 80, 460, 24); cx.fill();
    this.pic(this.q[4], 250, 300);
    const t = this.q[0], sp = t.indexOf(' ', Math.floor(t.length / 2) - 2);
    if (t.length > 12 && sp > 0) { text(t.slice(0, sp), 710, 244, '#fff', f1, 'center'); text(t.slice(sp + 1), 710, 244 + f1 * 1.3, '#fff', f1, 'center'); }
    else text(t, 710, 274, '#fff', f1, 'center');
    text('기포를 석회수에 통과시킨다면?', 710, 410, '#FFD60A', f2, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 560, BW - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 560, (BW - 120) * this.left / 60, 16);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

const GAMES = { chg: RXG, lime: LIMEG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
