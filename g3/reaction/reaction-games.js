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
  ['촛불이 켜진 채 양초가 흘러내린다', 2, '녹는 변화와 연소가 함께 있어서', '빛이 나므로 전부 새로운 물질이라서'],
  ['설탕을 가열하니 녹다가 갈색이 된다', 2, '상태 변화와 새로운 물질 생성이 모두 있어서', '가열하면 무엇이든 화학 변화라서'],
];
const RXG = { gate: true, id: 'chg', n: 1, title: '변화 감식반', link: '1차시 물질의 변화',
  how: '사건 카드를 아래 세 칸 중 하나로 끌어 놓고, 그렇게 판단한 근거를 골라요. 60초 동안 계속돼요.',
  note: '기록 기준: 분류와 근거를 모두 맞히면 +1, 하나라도 틀리면 −1이에요. 높을수록 위예요.',
  ph: '예) 새로운 물질이 생기면 화학 변화로 나눴어요. 다음에는 모양만 변하는지 성질이 변하는지 먼저 살펴볼래요.',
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

/* ---------- 화학 반응 10차시 · 열은 어느 쪽으로? ----------
   관찰 카드: 반응하는 물질(왼쪽)과 주변(오른쪽), 그리고 관찰한 것(따뜻해짐 · 차가워짐 · 계속 가열해야 함).
   ① 두 상자 사이를 끌어 열 화살표의 방향을 정하고 ② [발열] 또는 [흡열]을 누른다.
   둘 다 맞아야 1점. 열은 늘 온도가 높은 쪽 → 낮은 쪽. 60초 · 높을수록 위.
   예는 모두 화학 반응만 쓴다(물에 녹을 때는 쓰지 않음). 「냉기」라는 말은 쓰지 않는다. 열량은 쓰지 않는다. */
const FL_Q = [
  // [관찰, 반응하는 물질, 주변, 발열이면 true]
  ['손난로를 흔들었더니 손이 따뜻해졌어요', '철 가루 + 산소', '손', true],
  ['발열 도시락에 물을 부었더니 음식이 데워졌어요', '산화 칼슘 + 물', '음식', true],
  ['가스레인지의 메테인이 타면서 냄비 속 물이 데워졌어요', '메테인 + 산소', '냄비 속 물', true],
  ['숯이 타면서 위에 올린 고기가 익었어요', '숯(탄소) + 산소', '고기', true],
  ['아연에 묽은 염산을 넣었더니 시험관이 따뜻해졌어요', '아연 + 묽은 염산', '시험관을 쥔 손', true],
  ['양초가 타면서 둘레의 공기가 따뜻해졌어요', '양초 + 산소', '둘레의 공기', true],
  ['순간접착제가 면장갑에 묻었더니 손이 뜨거워졌어요', '순간접착제 + 면장갑', '손', true],
  ['마그네슘 리본이 타면서 둘레가 뜨거워졌어요', '마그네슘 + 산소', '둘레의 공기', true],
  ['수산화 바륨과 염화 암모늄을 섞었더니 플라스크 밑의 물이 얼었어요', '수산화 바륨 + 염화 암모늄', '플라스크 밑의 물', false],
  ['수산화 바륨과 염화 암모늄을 섞은 플라스크를 쥐었더니 손이 차가워졌어요', '수산화 바륨 + 염화 암모늄', '손', false],
  ['탄산수소 나트륨은 불꽃으로 계속 가열할 때만 분해돼요', '탄산수소 나트륨', '불꽃', false],
  ['석회석(탄산 칼슘)은 아주 높은 온도로 계속 가열해야 분해돼요', '탄산 칼슘', '불꽃', false]
];
const FLOWG = { gate: true, id: 'flow', n: 10, title: '열은 어느 쪽으로?', link: '10차시 화학 반응에서의 열에너지 출입',
  how: '관찰 카드를 읽어요. ① 두 상자 사이를 끌어 열 화살표를 그려요. 열이 나가는 쪽에서 들어가는 쪽으로 끌어요. ② [발열] 또는 [흡열]을 눌러요. 둘 다 맞아야 1점이에요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞힌 카드 수예요. 높을수록 위예요. 화살표를 다시 그리려면 다시 끌면 돼요.',
  better: 'high', fmt: (v) => v + '장', ph: '예) 차가워지는 반응은 손의 열이 반응하는 물질로 가는 거라서 화살표를 손에서 시작했어요.',
  ui() { return '<button class="gb" data-r="flx" style="min-width:150px">발열</button><button class="gb" data-r="fln" style="min-width:150px">흡열</button>'; },
  bind() { CTL.querySelector('[data-r=flx]').onclick = () => this.judge(true); CTL.querySelector('[data-r=fln]').onclick = () => this.judge(false); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hold = 0; this.pool = FL_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t = (this.t || 0) + dt;
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok, '맞힘 ' + this.ok + '장 · 틀림 ' + this.no + '장'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.dir = 0; this.res = null; this.hold = 0; this.dr = null; msg(''); },
  judge(exo) { if (this.done || !this.q || this.res) return;
    if (!this.dir) { msg('먼저 두 상자 사이를 끌어 열 화살표를 그려요', ''); return; }
    const a = this.q[3], dirOk = this.dir === (a ? 1 : -1), kOk = exo === a, good = dirOk && kOk;
    good ? this.ok++ : this.no++; this.res = { good, exo }; this.hold = good ? 1.2 : 2.6;
    msg(good ? '맞았어요! ' + (a ? '발열: 반응하는 물질 → 주변' : '흡열: 주변 → 반응하는 물질')
      : (dirOk ? '화살표는 맞았어요. ' : '화살표 방향이 달라요. ') + (a ? '발열 반응이라 열은 반응하는 물질에서 주변으로 가요.' : '흡열 반응이라 열은 주변에서 반응하는 물질로 가요.'), good ? 'ok' : 'no'); },
  geo() { const k = W / 1100; return { k, A: [W * .06, H * .42, W * .36, H * .34], B: [W * .58, H * .42, W * .36, H * .34] }; },
  inBox(p, r) { return p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; },
  down(e) { if (this.res || !this.q) return; const p = pt(e), g = this.geo(); if (this.inBox(p, g.A)) this.dr = { from: 1, x: p.x, y: p.y }; else if (this.inBox(p, g.B)) this.dr = { from: -1, x: p.x, y: p.y }; },
  move(e) { if (!this.dr) return; const p = pt(e); this.dr.x = p.x; this.dr.y = p.y; },
  up() { if (!this.dr) return; const g = this.geo(), p = { x: this.dr.x, y: this.dr.y };
    if (this.dr.from === 1 && this.inBox(p, g.B)) this.dir = 1; else if (this.dr.from === -1 && this.inBox(p, g.A)) this.dir = -1; this.dr = null; },
  wrap(s, x, y, maxW, size, col) { cx.font = '600 ' + size + 'px system-ui'; const ws = s.split(' '); let line = '', yy = y; const out = [];
    ws.forEach((w) => { const tt = line ? line + ' ' + w : w; if (cx.measureText(tt).width > maxW && line) { out.push(line); line = w; } else line = tt; }); out.push(line);
    out.forEach((l, i) => text(l, x, yy + i * size * 1.3, col, size, 'center')); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const g = this.geo(), k = g.k, A = g.A, B = g.B, HC = '#ff9f43';
    // 관찰 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .04, H * .11, W * .92, H * .24, 14); cx.fill();
    text('관찰', W * .07, H * .11 + 36 * k, '#a1a1a8', Math.round(24 * k), 'left');
    this.wrap(this.q[0], W / 2, H * .11 + 84 * k, W * .84, Math.round(34 * k), '#fff');
    // 두 상자
    [[A, '반응하는 물질', this.q[1], '#2c3a4a'], [B, '주변', this.q[2], '#2c3a2f']].forEach(([r, h, s, col]) => {
      cx.fillStyle = col; cx.beginPath(); cx.roundRect(r[0], r[1], r[2], r[3], 16); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 2; cx.stroke();
      text(h, r[0] + r[2] / 2, r[1] + 38 * k, '#a8b4c0', Math.round(25 * k), 'center');
      this.wrap(s, r[0] + r[2] / 2, r[1] + r[3] / 2 + 14 * k, r[2] - 30 * k, Math.round(31 * k), '#fff'); });
    // 열 화살표 (그린 것 / 끄는 중)
    const ay = A[1] + A[3] / 2, ax1 = A[0] + A[2] + 10 * k, ax2 = B[0] - 10 * k;
    const drawArr = (x1, x2, col) => { arrow(x1, ay, x2, ay, col, 7); cx.fillStyle = 'rgba(12,24,36,.92)'; cx.beginPath(); cx.roundRect((x1 + x2) / 2 - 26 * k, ay - 58 * k, 52 * k, 38 * k, 8); cx.fill(); text('열', (x1 + x2) / 2, ay - 30 * k, col, Math.round(27 * k), 'center'); };
    if (this.dr) { cx.globalAlpha = .7; arrow(this.dr.from === 1 ? ax1 : ax2, ay, this.dr.x, this.dr.y, HC, 6); cx.globalAlpha = 1; }
    else if (this.dir) drawArr(this.dir === 1 ? ax1 : ax2, this.dir === 1 ? ax2 : ax1, HC);
    else { cx.setLineDash([8, 8]); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax1, ay); cx.lineTo(ax2, ay); cx.stroke(); cx.setLineDash([]); text('끌어서', W / 2, ay + 38 * k, '#a1a1a8', Math.round(20 * k), 'center'); text('화살표 그리기', W / 2, ay + 64 * k, '#a1a1a8', Math.round(20 * k), 'center'); }
    if (this.res) { const a = this.q[3]; text(this.res.good ? '정답' : '정답: ' + (a ? '발열' : '흡열') + ' · ' + (a ? '물질 → 주변' : '주변 → 물질'), W / 2, H * .87, this.res.good ? '#30d158' : '#ff6b6b', Math.round(32 * k), 'center'); }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 화학 반응 11차시 · 냉장 가방 만들기 ----------
   한여름 캠핑장. 가방 가운데 음료 캔이 있다. 아래 팩 판에서 팩을 끌어 가방 칸에 넣고 [가방 닫기].
   팩에는 들어 있는 물질과 「무엇이 일어나는지」만 적혀 있고 이름·색은 모두 같은 꼴이다(차가운지·뜨거운지 단서 없음).
   - 흡열(질산 암모늄이 물에 녹을 때)인 냉각 팩만 음료의 열을 흡수해 음료를 차갑게 한다.
   - 발열 팩(손난로 · 산화 칼슘 + 물 · 염화 칼슘 + 물)이 하나라도 들어가면 열을 방출해 음료가 데워진다 → 0시간.
   - 음료에 닿는 안쪽 칸: 열이 음료 → 팩으로 잘 이동. 바깥 주머니: 팩이 바깥 공기의 열을 주로 흡수해 음료는 덜 차가워진다.
   기록 = 60초 동안 만든 가방들에서 음료가 10 ℃ 아래로 지켜진 시간의 합(시간, 예로 든 값). 높을수록 위. 열량 숫자는 쓰지 않는다. */
const BG_P = [
  // [물질, 무엇이 일어나나, 흡열이면 true]
  ['질산 암모늄', '물에 녹을 때', true],
  ['철 가루', '산소와 반응', false],
  ['산화 칼슘', '물과 반응', false],
  ['염화 칼슘', '물에 녹을 때', false]
];
const BAGG = { gate: true, id: 'bag', n: 11, title: '냉장 가방 만들기', link: '11차시 열에너지가 출입하는 반응 이용',
  how: '아래 판의 팩을 끌어 가방 칸에 넣고 [가방 닫기]를 눌러요. 음료가 10 ℃ 아래로 지켜진 시간이 쌓여요. 팩에 적힌 「무엇이 일어나는지」를 읽고 골라요. 60초 동안 가방을 여러 개 만들어요.',
  note: '기록 기준: 음료가 10 ℃ 아래로 지켜진 시간의 합이에요(예로 든 값, 시간은 빠르게). 높을수록 위예요. 칸에 넣은 팩을 판으로 끌어 빼면 다시 고를 수 있어요.',
  better: 'high', fmt: (v) => v.toFixed(1) + '시간', ph: '예) 질산 암모늄은 물에 녹을 때 음료의 열을 흡수하니까 음료에 닿는 칸에 넣었어요.',
  ui() { return '<button class="gb" data-r="bgclose" style="min-width:200px">가방 닫기</button>'; },
  bind() { CTL.querySelector('[data-r=bgclose]').onclick = () => this.close(); },
  init() { this.sum = 0; this.bags = 0; this.left = 60; this.res = null; this.hold = 0; this.dr = null; this.newBag(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      if (this.res) { this.res.t += dt; if (this.res.t > this.res.hold) this.newBag(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(Math.round(this.sum * 10) / 10, '가방 ' + this.bags + '개 · 10 ℃ 아래 ' + this.sum.toFixed(1) + '시간'); return false; } this.draw(); }); },
  newBag() {
    // 판: 팩 5개, 냉각 팩 2~3개 + 발열 팩 (색은 모두 같음)
    const nc = 2 + (Math.random() < .5 ? 1 : 0), tray = [];
    for (let i = 0; i < nc; i++) tray.push(0);
    while (tray.length < 5) tray.push(1 + Math.floor(Math.random() * 3));
    tray.sort(() => Math.random() - .5);
    this.tray = tray.map((p) => ({ p, at: null }));   // at: null = 판, 0~1 = 안쪽 칸, 2~3 = 바깥 주머니
    this.res = null; msg('');
  },
  geo() { const k = W / 1100, cxm = W * .5, cy = H * .40;
    const S = [[cxm - 190 * k, cy - 5 * k, 1], [cxm + 190 * k, cy - 5 * k, 1], [cxm - 400 * k, cy - 50 * k, 0], [cxm + 400 * k, cy - 50 * k, 0]];
    const T = this.tray.map((_, i) => [W * (.14 + i * .18), H * .82]);
    return { k, cxm, cy, S, T, pw: 176 * k, ph: 108 * k }; },
  posOf(i, g) { const t = this.tray[i]; return t.at == null ? g.T[i] : g.S[t.at]; },
  hitPack(p, g) { for (let i = this.tray.length - 1; i >= 0; i--) { const q = this.posOf(i, g); if (Math.abs(p.x - q[0]) < g.pw / 2 && Math.abs(p.y - q[1]) < g.ph / 2) return i; } return -1; },
  down(e) { if (this.res || this.done) return; const p = pt(e), g = this.geo(), i = this.hitPack(p, g); if (i >= 0) this.dr = { i, x: p.x, y: p.y }; },
  move(e) { if (!this.dr) return; const p = pt(e); this.dr.x = p.x; this.dr.y = p.y; },
  up() { if (!this.dr) return; const g = this.geo(), d = this.dr, t = this.tray[d.i]; this.dr = null;
    let best = -1, bd = 1e9; g.S.forEach((s, j) => { const dd = Math.hypot(d.x - s[0], d.y - s[1]); if (dd < bd) { bd = dd; best = j; } });
    if (bd < 110 * g.k) { const o = this.tray.findIndex((x) => x.at === best); if (o >= 0 && o !== d.i) this.tray[o].at = t.at; t.at = best; }
    else if (d.y > H * .62) t.at = null; },
  close() { if (this.res || this.done) return;
    const inn = this.tray.filter((t) => t.at != null);
    if (!inn.length) { msg('팩을 끌어 가방 칸에 넣어요', ''); return; }
    const hot = inn.filter((t) => !BG_P[t.p][2]), cold = inn.filter((t) => BG_P[t.p][2]);
    const C = cold.reduce((s, t) => s + (t.at < 2 ? 1 : .3), 0);
    let hrs = hot.length ? 0 : Math.max(0, 2.2 * C - 1.2); hrs = Math.round(hrs * 10) / 10;
    this.sum += hrs; this.bags++;
    // 음료 온도 곡선 (25 ℃에서 시작, 바깥 30 ℃, 예로 든 값)
    const tmin = hot.length ? 25 + 9 * hot.length : 25 - 8.5 * C, curve = [];
    for (let h = 0; h <= 8; h += .25) { const dip = h < 1 ? h : 1, rec = Math.max(0, h - 1 - hrs * .5) * 1.6; curve.push([h, Math.min(30, (25 + (tmin - 25) * dip) + (hot.length ? 0 : rec))]); }
    let line;
    if (hot.length) line = BG_P[hot[0].p][0] + ' 팩은 열을 방출해요. 열이 팩에서 음료로 가서 음료가 데워졌어요.';
    else if (hrs <= 0) line = cold.some((t) => t.at < 2) ? '열을 흡수하는 팩이 더 있어야 10 ℃ 아래로 내려가요.' : '바깥 주머니의 팩은 바깥 공기의 열을 주로 흡수해요. 음료에 닿게 넣어요.';
    else line = '음료의 열이 질산 암모늄 팩으로 이동했어요. 10 ℃ 아래 ' + hrs.toFixed(1) + '시간!';
    this.res = { hrs, hot: hot.length > 0, curve, t: 0, hold: hot.length || hrs <= 0 ? 2.6 : 1.6 };
    msg(line, hrs > 0 ? 'ok' : 'no'); },
  pack(x, y, i, g, lift) { const k = g.k, P = BG_P[this.tray[i].p];
    cx.save(); if (lift) { cx.shadowColor = 'rgba(0,0,0,.5)'; cx.shadowBlur = 16; }
    cx.fillStyle = '#d9dee4'; cx.beginPath(); cx.roundRect(x - g.pw / 2, y - g.ph / 2, g.pw, g.ph, 14); cx.fill(); cx.restore();
    cx.strokeStyle = '#8e98a3'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(x - g.pw / 2, y - g.ph / 2, g.pw, g.ph, 14); cx.stroke();
    text(P[0], x, y - 8 * k, '#1d1d1f', Math.round(30 * k), 'center');
    text(P[1], x, y + 32 * k, '#3a3a3c', Math.round(23 * k), 'center'); },
  wrap(s, x, y, maxW, size, col) { cx.font = '600 ' + size + 'px system-ui'; const ws = s.split(' '); let line = '', out = [];
    ws.forEach((w) => { const tt = line ? line + ' ' + w : w; if (cx.measureText(tt).width > maxW && line) { out.push(line); line = w; } else line = tt; }); out.push(line);
    out.forEach((l, i) => text(l, x, y + i * size * 1.2, col, size, 'center')); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.tray) return;
    const g = this.geo(), k = g.k, HC = '#ff9f43';
    // 가방: 바깥 주머니(위 양쪽) + 안쪽 칸
    cx.fillStyle = '#2b3440'; cx.beginPath(); cx.roundRect(g.cxm - 500 * k, g.cy - 130 * k, 1000 * k, 230 * k, 26); cx.fill();
    cx.fillStyle = '#1d2630'; cx.beginPath(); cx.roundRect(g.cxm - 300 * k, g.cy - 100 * k, 600 * k, 190 * k, 20); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 3; cx.setLineDash([10, 8]); cx.beginPath(); cx.moveTo(g.cxm - 300 * k, g.cy - 130 * k); cx.lineTo(g.cxm - 300 * k, g.cy + 100 * k); cx.moveTo(g.cxm + 300 * k, g.cy - 130 * k); cx.lineTo(g.cxm + 300 * k, g.cy + 100 * k); cx.stroke(); cx.setLineDash([]);
    text('바깥 주머니', g.cxm - 400 * k, g.cy + 50 * k, '#c8d2dc', Math.round(26 * k), 'center'); text('바깥 주머니', g.cxm + 400 * k, g.cy + 50 * k, '#c8d2dc', Math.round(26 * k), 'center');
    text('안쪽 칸 · 음료에 닿아요', g.cxm, g.cy + 132 * k, '#c8d2dc', Math.round(26 * k), 'center');
    // 빈 칸
    g.S.forEach((s) => { cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 2; cx.setLineDash([6, 6]); cx.beginPath(); cx.roundRect(s[0] - g.pw / 2, s[1] - g.ph / 2, g.pw, g.ph, 14); cx.stroke(); cx.setLineDash([]); });
    // 음료 캔
    cx.fillStyle = '#b9c3cc'; cx.beginPath(); cx.roundRect(g.cxm - 55 * k, g.cy - 85 * k, 110 * k, 150 * k, 16); cx.fill();
    cx.fillStyle = '#6f7d8a'; cx.fillRect(g.cxm - 55 * k, g.cy - 40 * k, 110 * k, 50 * k);
    text('음료', g.cxm, g.cy - 6 * k, '#fff', Math.round(26 * k), 'center');
    // 팩
    this.tray.forEach((t, i) => { if (this.dr && this.dr.i === i) return; const q = this.posOf(i, g); this.pack(q[0], q[1], i, g); });
    if (this.dr) this.pack(this.dr.x, this.dr.y, this.dr.i, g, true);
    text('팩 판 · 끌어서 가방 칸에 넣어요', W * .5, H * .69, '#a1a1a8', Math.round(22 * k), 'center');
    // 결과: 열 화살표 + 음료 온도 곡선
    if (this.res) {
      const R = this.res;
      this.tray.forEach((t, i) => { if (t.at == null) return; const q = g.S[t.at], cold = BG_P[t.p][2], toward = q[0] < g.cxm ? 1 : -1;
        const x1 = g.cxm + (-toward) * 62 * k, x2 = q[0] + toward * (g.pw / 2 + 6 * k);
        if (t.at < 2) { if (cold) arrow(x1, q[1] - 60 * k, x2, q[1] - 60 * k, HC, 6); else arrow(x2, q[1] - 60 * k, x1, q[1] - 60 * k, HC, 6); }
        else { const ox = q[0] - toward * 70 * k; if (cold) arrow(ox - toward * 40 * k, q[1] - 70 * k, q[0] - toward * 10 * k, q[1] - 70 * k, HC, 5); } });
      text('열', g.cxm, g.cy - 110 * k, HC, Math.round(26 * k), 'center');
      const gx = W * .62, gy = H * .66, gw = W * .32, gh = H * .22;
      cx.fillStyle = 'rgba(12,24,36,.95)'; cx.beginPath(); cx.roundRect(gx - 14 * k, gy - 40 * k, gw + 28 * k, gh + 70 * k, 14); cx.fill();
      text('음료 온도 (시간은 빠르게)', gx, gy - 12 * k, '#d6dde4', Math.round(18 * k), 'left');
      const Y = (v) => gy + gh - (v - 0) / 40 * gh, X = (h) => gx + h / 8 * gw, n = Math.min(R.curve.length, Math.ceil(R.t / 1.2 * R.curve.length));
      cx.strokeStyle = 'rgba(255,255,255,.4)'; cx.setLineDash([6, 6]); cx.beginPath(); cx.moveTo(gx, Y(10)); cx.lineTo(gx + gw, Y(10)); cx.stroke(); cx.setLineDash([]);
      text('10 ℃', gx + gw, Y(10) - 6 * k, '#d6dde4', Math.round(16 * k), 'right');
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); for (let j = 0; j < n; j++) { const p = R.curve[j]; j ? cx.lineTo(X(p[0]), Y(p[1])) : cx.moveTo(X(p[0]), Y(p[1])); } cx.stroke();
      text(R.hot ? '0시간 · 데워짐' : R.hrs.toFixed(1) + '시간', gx + gw / 2, gy + gh + 22 * k, R.hrs > 0 ? '#30d158' : '#ff6b6b', Math.round(24 * k), 'center');
    }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '가방 <b>' + this.bags + '</b>개 · 10 ℃ 아래 <b>' + this.sum.toFixed(1) + '</b>시간');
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

/* ---------- 화학 반응 3차시 · 남는 원자 없이! ----------
   화학식만 적힌 반응식이 하나씩 나온다. 분자 모형을 끌어(또는 눌러) 반응 전·후 접시에 담아
   원소마다 양쪽 원자 수가 같아지면 [완성!] → +1, 다르면 −1 · 60초
   분자 단위로만 담을 수 있어 첨자는 바꿀 수 없다. 담는 동안 원자 수는 보여 주지 않는다(직접 세기). */
const BAL_Q = [
  // [반응물, 생성물, 가장 간단한 계수]
  [['H2', 'O2'], ['H2O'], [2, 1, 2]],
  [['H2', 'Cl2'], ['HCl'], [1, 1, 2]],
  [['CO', 'O2'], ['CO2'], [2, 1, 2]],
  [['H2O2'], ['H2O', 'O2'], [2, 2, 1]],
  [['H2O'], ['H2', 'O2'], [2, 2, 1]],
  [['N2', 'O2'], ['NO'], [1, 1, 2]],
  [['O2'], ['O3'], [3, 2]],
  [['NO', 'O2'], ['NO2'], [2, 1, 2]],
];
const BAL_EL = { H: [15, '#ffffff', '#b9c7d6', '#1d2a38', '수소'], O: [21, '#ff8a80', '#d93025', '#ffffff', '산소'], C: [19, '#9aa0a8', '#4a4f57', '#ffffff', '탄소'], N: [19, '#9cc2ff', '#2f5fd0', '#ffffff', '질소'], Cl: [24, '#d4f5a8', '#4f9a2a', '#14300a', '염소'] };
const BAL_GEO = {
  H2: [['H', -11, 0], ['H', 11, 0]], O2: [['O', -16, 0], ['O', 16, 0]], N2: [['N', -14, 0], ['N', 14, 0]], Cl2: [['Cl', -18, 0], ['Cl', 18, 0]],
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]], H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  HCl: [['Cl', 10, 0], ['H', -20, 0]], CO: [['C', -14, 0], ['O', 15, 0]], CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  NO: [['N', -14, 0], ['O', 15, 0]], NO2: [['N', 0, -7], ['O', -26, 10], ['O', 26, 10]], O3: [['O', 0, -11], ['O', -28, 9], ['O', 28, 9]],
};
const BAL_toks = (f) => { const o = [], re = /([A-Z][a-z]?)(\d*)/g; let m; while ((m = re.exec(f))) o.push([m[1], m[2] ? +m[2] : 1, m[2]]); return o; };
const BAL_sub = (f) => f.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
const BAL_eqTxt = (L, R, k) => L.map((f, i) => (k[i] > 1 ? k[i] : '') + BAL_sub(f)).join(' + ') + ' → ' + R.map((f, i) => (k[L.length + i] > 1 ? k[L.length + i] : '') + BAL_sub(f)).join(' + ');
function BAL_atom(x, y, el, s) {
  const e = BAL_EL[el], r = e[0] * s, g = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e[1]); g.addColorStop(1, e[2]);
  cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.25)'; cx.lineWidth = 1; cx.stroke();
  cx.fillStyle = e[3]; cx.font = '800 ' + Math.round(r * (el.length > 1 ? .8 : 1.05)) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(el, x, y + 1); cx.textBaseline = 'alphabetic';
}
function BAL_mol(f, x, y, s) { BAL_GEO[f].forEach((p) => BAL_atom(x + p[1] * s, y + p[2] * s, p[0], s)); }
function BAL_fml(f, x, y, px, col, al) {
  const t = BAL_toks(f); let w = 0;
  t.forEach((q) => { cx.font = '800 ' + px + 'px system-ui'; w += cx.measureText(q[0]).width; if (q[2]) { cx.font = '800 ' + Math.round(px * .62) + 'px system-ui'; w += cx.measureText(q[2]).width + 1; } });
  x = al === 'left' ? x : x - w / 2; cx.fillStyle = col; cx.textAlign = 'left';
  t.forEach((q) => { cx.font = '800 ' + px + 'px system-ui'; cx.fillText(q[0], x, y); x += cx.measureText(q[0]).width; if (q[2]) { cx.font = '800 ' + Math.round(px * .62) + 'px system-ui'; cx.fillText(q[2], x + .5, y + px * .2); x += cx.measureText(q[2]).width + 1; } });
  return w;
}
const BALG = { gate: true, id: 'bal', n: 3, title: '남는 원자 없이!', link: '3차시 화학 반응식',
  how: '반응식이 화학식만으로 나와요. 아래 분자 모형을 끌거나 눌러 반응 전·후 접시에 담고, 담긴 분자를 누르면 하나씩 빠져요. 원소마다 양쪽 원자 수가 같아졌다고 생각하면 [완성!]을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 남는 원자 없이 맞으면 +1, 다르면 −1이에요. 분자째로만 담을 수 있어서 화학식(첨자)은 바꿀 수 없어요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 산소 원자처럼 양쪽에 다 있는 원자를 먼저 세어 볼래요.',
  ui() { return '<button class="gb" data-r="ok" style="min-width:180px">완성!</button><button class="gb gh" data-r="clr">비우기</button>'; },
  bind() { CTL.querySelector('[data-r=ok]').onclick = () => this.judge(); CTL.querySelector('[data-r=clr]').onclick = () => { if (this.done) return; this.k = this.k.map(() => 0); msg(''); this.draw(); }; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.t = 0; this.drag = null; this.pool = BAL_Q.slice().sort(() => Math.random() - .5); this.i = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.i % this.pool.length === 0 && this.i) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.i++ % this.pool.length]; this.k = this.q[0].concat(this.q[1]).map(() => 0); },
  // 접시와 꺼내는 곳의 자리 (1100×619 좌표)
  cols() { const q = this.q, out = [], P = [[40, 150, 490, 290], [570, 150, 490, 290]];
    [q[0], q[1]].forEach((side, s) => side.forEach((f, j) => { const p = P[s], cw = p[2] / side.length, x = p[0] + cw * (j + .5); out.push({ f: f, s: s, x: x, cw: cw, plate: [p[0] + cw * j, p[1], cw, p[3]], src: [x - Math.min(110, cw / 2 - 10), 452, Math.min(220, cw - 20), 140] }); }));
    return out; },
  hitR(p, r) { return p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; },
  loc(e) { const p = pt(e), k = W / 1100; return { x: p.x / k, y: p.y / (H / 619) }; },
  down(e) { if (this.done || !this.q) return; const p = this.loc(e), cs = this.cols();
    for (let i = 0; i < cs.length; i++) { if (this.hitR(p, cs[i].src)) { this.drag = { i: i, x: p.x, y: p.y, sx: p.x, sy: p.y }; this.draw(); return; } }
    for (let i = 0; i < cs.length; i++) { if (this.hitR(p, cs[i].plate) && this.k[i] > 0) { this.k[i]--; this.draw(); return; } } },
  move(e) { if (!this.drag) return; const p = this.loc(e); this.drag.x = p.x; this.drag.y = p.y; this.draw(); },
  up() { const d = this.drag; if (!d) return; this.drag = null; const cs = this.cols(), c = cs[d.i], tap = Math.hypot(d.x - d.sx, d.y - d.sy) < 14;
    if (tap || this.hitR(d, [c.s ? 570 : 40, 150, 490, 290])) { if (this.k[d.i] < 6) this.k[d.i]++; else msg('한 칸에 6개까지 담을 수 있어요', 'no'); }
    else if (this.hitR(d, [c.s ? 40 : 570, 150, 490, 290])) msg((c.s ? '생성물' : '반응물') + '은 ' + (c.s ? '오른쪽' : '왼쪽') + ' 접시에 담아요', 'no');
    this.draw(); },
  judge() { if (this.done || !this.q) return; const q = this.q, n = q[0].length, cnt = [{}, {}];
    if (this.k.some((v) => v < 1)) { msg('모든 물질을 한 개 이상 담아요', 'no'); return; }
    q[0].concat(q[1]).forEach((f, i) => BAL_toks(f).forEach((t) => { const o = cnt[i < n ? 0 : 1]; o[t[0]] = (o[t[0]] || 0) + t[1] * this.k[i]; }));
    const els = Object.keys(cnt[0]), bad = els.filter((e) => cnt[0][e] !== cnt[1][e]), best = BAL_eqTxt(q[0], q[1], q[2]);
    if (!bad.length) { this.ok++; const g = this.k.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; });
      msg('정답! ' + BAL_eqTxt(q[0], q[1], this.k) + (g > 1 ? ' · 가장 간단한 정수로는 ' + best : ''), 'ok'); }
    else { this.no++; const e = bad[0]; msg('아쉬워요. ' + BAL_EL[e][4] + ' 원자(' + e + ')가 반응 전 ' + cnt[0][e] + '개, 반응 후 ' + (cnt[1][e] || 0) + '개예요. 답: ' + best, 'no'); }
    this.next(); this.draw(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, f1 = Math.round(40 / k), f2 = Math.round(30 / k), f3 = Math.round(24 / k), q = this.q, cs = this.cols();
    cx.save(); cx.scale(k, H / 619);
    // 반응식 (화학식만)
    const parts = []; q[0].forEach((f, i) => { if (i) parts.push('+'); parts.push(f); }); parts.push('>'); q[1].forEach((f, i) => { if (i) parts.push('+'); parts.push(f); });
    let w = 0; const pw = parts.map((p) => { const v = p === '+' ? f1 * 1.4 : p === '>' ? f1 * 2.2 : BAL_fmlW(p, f1); w += v; return v; });
    let x = 550 - w / 2;
    parts.forEach((p, i) => { if (p === '+') text('+', x + pw[i] / 2, 112, '#fff', f1, 'center'); else if (p === '>') { const y = 112 - f1 * .32; cx.strokeStyle = cx.fillStyle = '#fff'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x + f1 * .4, y); cx.lineTo(x + pw[i] - f1 * .6, y); cx.stroke(); cx.beginPath(); cx.moveTo(x + pw[i] - f1 * .35, y); cx.lineTo(x + pw[i] - f1 * .75, y - 12); cx.lineTo(x + pw[i] - f1 * .75, y + 12); cx.fill(); } else BAL_fml(p, x, 112, f1, '#FFD60A', 'left'); x += pw[i]; });
    // 접시
    [[40, '반응 전'], [570, '반응 후']].forEach((p) => { cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(p[0], 150, 490, 290, 22); cx.fill(); cx.strokeStyle = '#3a3a3c'; cx.lineWidth = 2; cx.stroke(); text(p[1], p[0] + 18, 150 + f3 + 8, '#a1a1a8', f3, 'left'); });
    cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(552, 286); cx.lineTo(540, 276); cx.lineTo(540, 296); cx.fill();
    cs.forEach((c, i) => {
      const s = c.cw > 300 ? .9 : .78, sp = c.cw > 300 ? 74 : 58;
      for (let j = 0; j < this.k[i]; j++) { const col = j % 2, row = Math.floor(j / 2); BAL_mol(c.f, c.x + (col ? sp : -sp) * (this.k[i] === 1 && !col ? 0 : 1), 222 + row * 72 + Math.sin(this.t * 2 + j + i) * 2, s); }
      if (i > 0 && c.s === cs[i - 1].s) { cx.strokeStyle = '#3a3a3c'; cx.setLineDash([6, 6]); cx.beginPath(); cx.moveTo(c.plate[0], 190); cx.lineTo(c.plate[0], 430); cx.stroke(); cx.setLineDash([]); }
      // 꺼내는 곳
      const r = c.src; cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(r[0], r[1], r[2], r[3], 16); cx.fill(); cx.strokeStyle = '#48484a'; cx.lineWidth = 2; cx.stroke();
      BAL_mol(c.f, c.x, r[1] + 46, .9); BAL_fml(c.f, c.x, r[1] + 120, f2, '#fff');
    });
    if (this.drag) { cx.globalAlpha = .85; BAL_mol(cs[this.drag.i].f, this.drag.x, this.drag.y, .9); cx.globalAlpha = 1; }
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 604, 980, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 604, 980 * this.left / 60, 10);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };
function BAL_fmlW(f, px) { let w = 0; BAL_toks(f).forEach((q) => { cx.font = '800 ' + px + 'px system-ui'; w += cx.measureText(q[0]).width; if (q[2]) { cx.font = '800 ' + Math.round(px * .62) + 'px system-ui'; w += cx.measureText(q[2]).width + 1; } }); return w; }

/* ---------- 화학 반응 4차시 · 분자 주문서 ----------
   계수까지 맞춘 반응식과 주문 한 줄(어느 한 물질의 분자 수, 고정)이 나온다.
   나머지 물질의 분자 수를 ▲▼로 맞춰 [주문 확인] → 계수의 비대로 맞으면 +1, 다르면 −1 · 60초
   남는 분자 없이 모두 반응하는 경우만 묻는다. 분자 모형은 고른 개수만큼 보여 줄 뿐, 정답은 미리 보여 주지 않는다. */
BAL_GEO.NH3 = [['N', 0, 2], ['H', -24, 14], ['H', 24, 14], ['H', 0, -24]];
const ORD_NM = { N2: '질소', H2: '수소', NH3: '암모니아', O2: '산소', H2O: '물', Cl2: '염소', HCl: '염화 수소', H2O2: '과산화 수소', CO: '일산화 탄소', CO2: '이산화 탄소' };
const ORD_Q = [
  // [반응물, 생성물, 계수]
  [['N2', 'H2'], ['NH3'], [1, 3, 2]],
  [['N2', 'H2'], ['NH3'], [1, 3, 2]],
  [['H2', 'O2'], ['H2O'], [2, 1, 2]],
  [['H2', 'Cl2'], ['HCl'], [1, 1, 2]],
  [['H2O2'], ['H2O', 'O2'], [2, 2, 1]],
  [['CO', 'O2'], ['CO2'], [2, 1, 2]],
  [['H2O'], ['H2', 'O2'], [2, 2, 1]],
];
const ORDG = { gate: true, id: 'ord', n: 4, title: '분자 주문서', link: '4차시 화학 반응식 (2)',
  how: '계수까지 맞춘 반응식과 주문 한 줄이 나와요. 주문에 적힌 물질의 분자 수는 고정이에요. 남는 분자 없이 모두 반응하도록 나머지 물질의 분자 수를 ▲▼로 맞추고 [주문 확인]을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 분자 수가 계수의 비대로 맞으면 +1, 다르면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 계수의 비를 먼저 쓰고, 주문한 분자 수가 계수의 몇 배인지 봤어요.',
  ui() { return '<button class="gb" data-r="ok" style="min-width:200px">주문 확인</button><button class="gb gh" data-r="clr">비우기</button>'; },
  bind() { CTL.querySelector('[data-r=ok]').onclick = () => this.judge(); CTL.querySelector('[data-r=clr]').onclick = () => { if (this.done || !this.q) return; this.v = this.v.map((x, i) => (i === this.g ? x : 0)); msg(''); this.draw(); }; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.t = 0; this.pool = ORD_Q.slice().sort(() => Math.random() - .5); this.i = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.i % this.pool.length === 0 && this.i) this.pool.sort(() => Math.random() - .5);
    let q, m, g; do { q = this.pool[this.i++ % this.pool.length]; const mx = Math.max(...q[2]) > 2 ? 2 : 3; m = Math.random() < .8 ? 2 + Math.floor(Math.random() * (mx - 1)) : 1; g = Math.floor(Math.random() * q[2].length); }
    while (this.q && this.q === q && this.g === g && this.m === m);
    this.q = q; this.m = m; this.g = g; this.f = q[0].concat(q[1]); this.v = this.f.map((f, i) => (i === g ? q[2][i] * m : 0)); },
  // 칸 자리 (1100×619 좌표)
  cols() { const n = this.f.length, cw = n === 3 ? 330 : 440; return this.f.map((f, i) => { const x = 550 + (i - (n - 1) / 2) * cw; return { f: f, x: x, box: [x - 140, 168, 280, 250], mi: [x - 136, 432, 76, 70], pl: [x + 60, 432, 76, 70] }; }); },
  hitR(p, r) { return p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; },
  loc(e) { const p = pt(e); return { x: p.x / (W / 1100), y: p.y / (H / 619) }; },
  down(e) { if (this.done || !this.q) return; const p = this.loc(e);
    this.cols().forEach((c, i) => { if (i === this.g) { if (this.hitR(p, c.mi) || this.hitR(p, c.pl)) msg('주문에 적힌 분자 수는 바꿀 수 없어요', 'no'); return; }
      if (this.hitR(p, c.pl)) { if (this.v[i] < 9) this.v[i]++; else msg('9개까지 고를 수 있어요', 'no'); }
      else if (this.hitR(p, c.mi) && this.v[i] > 0) this.v[i]--; });
    this.draw(); },
  move() {}, up() {},
  judge() { if (this.done || !this.q) return; const q = this.q, k = q[2], ans = k.map((x) => x * this.m);
    if (this.v.some((x) => x < 1)) { msg('모든 물질의 분자 수를 1개 이상 골라요', 'no'); return; }
    const line = this.f.map((f, i) => ORD_NM[f] + ' ' + ans[i]).join(' · ') + ' (계수의 비 ' + k.join(' : ') + ')';
    if (this.v.every((x, i) => x === ans[i])) { this.ok++; msg('정답! ' + line, 'ok'); }
    else { this.no++; msg('아쉬워요. 답: ' + line, 'no'); }
    this.next(); this.draw(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, f1 = Math.round(40 / k), f2 = Math.round(30 / k), f3 = Math.round(24 / k), q = this.q, cs = this.cols(), nl = q[0].length;
    cx.save(); cx.scale(k, H / 619);
    // 반응식 (계수까지)
    const parts = []; this.f.forEach((f, i) => { if (i === nl) parts.push('>'); else if (i) parts.push('+'); parts.push([f, q[2][i]]); });
    let w = 0; const pw = parts.map((p) => { const v = p === '+' ? f1 * 1.4 : p === '>' ? f1 * 2.2 : BAL_fmlW(p[0], f1) + (p[1] > 1 ? f1 * .62 : 0); w += v; return v; });
    let x = 550 - w / 2;
    parts.forEach((p, i) => { if (p === '+') text('+', x + pw[i] / 2, 74, '#fff', f1, 'center'); else if (p === '>') { const y = 74 - f1 * .32; cx.strokeStyle = cx.fillStyle = '#fff'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x + f1 * .4, y); cx.lineTo(x + pw[i] - f1 * .6, y); cx.stroke(); cx.beginPath(); cx.moveTo(x + pw[i] - f1 * .35, y); cx.lineTo(x + pw[i] - f1 * .75, y - 12); cx.lineTo(x + pw[i] - f1 * .75, y + 12); cx.fill(); }
      else { let xx = x; if (p[1] > 1) { text(String(p[1]), xx, 74, '#FFD60A', f1, 'left'); xx += f1 * .62; } BAL_fml(p[0], xx, 74, f1, '#fff', 'left'); } x += pw[i]; });
    // 주문 한 줄
    const gf = this.f[this.g], gn = ORD_NM[gf], gv = this.v[this.g];
    text(this.g < nl ? '주문: ' + gn + ' 분자 ' + gv + '개를 남김없이 반응시켜요' : '주문: ' + gn + ' 분자 ' + gv + '개가 필요해요', 550, 132, '#FFD60A', f2, 'center');
    cs.forEach((c, i) => { const r = c.box, lock = i === this.g;
      cx.fillStyle = lock ? '#2a2614' : '#1c1c1f'; cx.beginPath(); cx.roundRect(r[0], r[1], r[2], r[3], 20); cx.fill(); cx.strokeStyle = lock ? '#8a7420' : '#3a3a3c'; cx.lineWidth = lock ? 3 : 2; cx.stroke();
      text(i < nl ? '반응물' : '생성물', r[0] + 16, r[1] + f3 + 6, '#a1a1a8', f3, 'left'); if (lock) text('주문 고정', r[0] + r[2] - 16, r[1] + f3 + 6, '#FFD60A', f3, 'right');
      // 고른 개수만큼 분자 모형 (3개씩 3줄)
      const n = this.v[i]; for (let j = 0; j < n; j++) { const cc = j % 3, rw = Math.floor(j / 3); BAL_mol(c.f, c.x + (cc - 1) * 84, r[1] + 84 + rw * 64 + Math.sin(this.t * 2 + j + i) * 1.5, .8); }
      // 개수와 ▲▼
      text(ORD_NM[c.f], c.x, 462, '#fff', f3, 'center'); text(n + '개', c.x, 494, lock ? '#FFD60A' : '#fff', f2, 'center');
      [[c.mi, '▼'], [c.pl, '▲']].forEach((b) => { const rr = b[0]; cx.fillStyle = lock ? '#232326' : '#2c2c2e'; cx.beginPath(); cx.roundRect(rr[0], rr[1], rr[2], rr[3], 14); cx.fill(); cx.strokeStyle = lock ? '#333' : '#48484a'; cx.lineWidth = 2; cx.stroke(); text(b[1], rr[0] + rr[2] / 2, rr[1] + rr[3] / 2 + f3 * .38, lock ? '#555' : '#fff', f2, 'center'); });
    });
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 604, 980, 10); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 604, 980 * this.left / 60, 10);
    cx.restore();
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 화학 반응 5차시 · 저울은 어떻게 될까? ----------
   실험 카드를 「같다」 / 「줄어든다」 칸으로 끌어 놓는다. 모든 실험은 저울 위에서 한다고 약속한다.
   맞으면 +1, 틀리면 −1 · 60초 · 까닭은 고른 뒤에만 보여 준다.
   늘어나는 경우(강철 솜 연소 등)는 6차시 내용이라 넣지 않는다. */
const MASS_Q = [
  // [실험, 0 같다 / 1 줄어든다, 까닭]
  ['뚜껑을 닫은 병 속에서 달걀 껍데기와 묽은 염산이 반응했다', 0, '생긴 기체가 병 밖으로 나가지 못해요'],
  ['뚜껑을 연 병 속에서 달걀 껍데기와 묽은 염산이 반응했다', 1, '생긴 기체가 병 밖으로 빠져나가요'],
  ['아이오딘화 칼륨과 질산 은 수용액을 섞어 노란 앙금이 생겼다', 0, '앙금이 생겨도 빠져나간 물질이 없어요'],
  ['염화 칼슘과 탄산 나트륨 수용액을 섞어 흰 앙금이 생겼다', 0, '앙금이 생겨도 빠져나간 물질이 없어요'],
  ['수산화 나트륨 용액과 묽은 염산을 섞어 붉은색이 무색이 되었다', 0, '색이 변해도 빠져나간 물질이 없어요'],
  ['열린 곳에서 종이를 태웠다', 1, '생긴 기체가 공기 중으로 날아가요'],
  ['뚜껑을 연 컵의 물에 발포 비타민을 넣었다', 1, '생긴 기체가 공기 중으로 빠져나가요'],
  ['뚜껑을 닫은 병의 물에 발포 비타민을 넣었다', 0, '생긴 기체가 병 안에 갇혀 있어요'],
  ['뚜껑을 연 비커에서 마그네슘과 묽은 염산이 반응했다', 1, '생긴 수소 기체가 빠져나가요'],
  ['뚜껑을 닫은 병 속 얼음이 모두 녹았다', 0, '상태만 변했고 빠져나간 물질이 없어요'],
  ['물이 든 비커에 설탕을 넣어 모두 녹였다', 0, '설탕은 녹아도 물속에 그대로 있어요'],
  ['탄산음료 병의 뚜껑을 열어 두었다', 1, '녹아 있던 기체가 빠져나가요'],
  ['뚜껑 없는 그릇에 담아 둔 물이 증발했다', 1, '수증기가 공기 중으로 날아가요'],
];
const MASSG = { gate: true, id: 'mass', n: 5, title: '저울은 어떻게 될까?', link: '5차시 화학 반응에서 보존되는 질량',
  how: '모든 실험은 전자저울 위에서 해요. 반응 뒤 저울 숫자가 어떻게 될지 생각해 실험 카드를 「같다」 또는 「줄어든다」 칸으로 끌어 놓아요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 기체가 생기는지, 그 기체가 병 밖으로 나갈 수 있는지 먼저 봤어요.',
  ui() { return ''; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.fb = ''; this.good = true; this.pool = MASS_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  home() { return { x: W / 2, y: H * .33 }; },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.drag = null; const h = this.home(); this.cx0 = h.x; this.cy0 = h.y; msg(this.fb, this.good ? 'ok' : 'no'); },
  bin(p) { if (p.y < H * .58) return -1; return p.x < W / 2 ? 0 : 1; },
  down(e) { if (this.done) return; const p = pt(e); if (Math.abs(p.x - this.cx0) < W * .3 && Math.abs(p.y - this.cy0) < H * .17) this.drag = { dx: this.cx0 - p.x, dy: this.cy0 - p.y }; },
  move(e) { if (!this.drag) return; const p = pt(e); this.cx0 = p.x + this.drag.dx; this.cy0 = p.y + this.drag.dy; },
  up() { if (!this.drag) return; this.drag = null; const b = this.bin({ x: this.cx0, y: this.cy0 + H * .06 });
    if (b < 0) { const h = this.home(); this.cx0 = h.x; this.cy0 = h.y; return; }
    const good = b === this.q[1], nm = ['같다', '줄어든다'][this.q[1]];
    good ? this.ok++ : this.no++; this.good = good;
    this.fb = (good ? '정답! ' : '아쉬워요. 답은 「' + nm + '」. ') + this.q[2] + '.';
    this.next(); },
  wrap(t, size, maxW) { cx.font = '600 ' + size + 'px system-ui'; const words = t.split(' '), lines = []; let cur = '';
    words.forEach((w) => { const s = cur ? cur + ' ' + w : w; if (cx.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; }); if (cur) lines.push(cur); return lines; },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const by = H * .6, bh = H * .25, bw = W / 2 - 32, hov = this.drag ? this.bin({ x: this.cx0, y: this.cy0 + H * .06 }) : -1;
    ['같다', '줄어든다'].forEach((n, i) => { const x = i * W / 2 + 16, on = hov === i;
      cx.fillStyle = on ? '#1d3a5c' : '#1c1c1f'; cx.beginPath(); cx.roundRect(x, by, bw, bh, 20); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
      text('저울 숫자가', x + bw / 2, by + bh * .38, '#a1a1a8', 24, 'center'); text(n, x + bw / 2, by + bh * .38 + 46, '#fff', 40, 'center');
      // 작은 저울 그림
      const sx = x + bw / 2, sy = by + bh - 26; cx.fillStyle = '#3a3a3c'; cx.fillRect(sx - 60, sy - 6, 120, 10); cx.fillRect(sx - 44, sy + 4, 88, 14);
    });
    const w = Math.min(W * .62, 620), size = 30, lines = this.wrap(this.q[0], size, w - 40), h = 40 + lines.length * (size + 10);
    cx.fillStyle = '#f5f5f7'; cx.beginPath(); cx.roundRect(this.cx0 - w / 2, this.cy0 - h / 2, w, h, 22); cx.fill();
    lines.forEach((l, i) => text(l, this.cx0, this.cy0 - h / 2 + 20 + size + i * (size + 10) - 4, '#1d1d1f', size, 'center'));
    if (!this.drag && this.cy0 < by) text('카드를 끌어 아래 칸에 놓아요', W / 2, this.cy0 + h / 2 + 34, '#a1a1a8', 22, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 22, W - 120, 12); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 22, (W - 120) * this.left / 60, 12);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 화학 반응 6차시 · 원자 저울 ----------
   양팔 저울 왼쪽 접시 = 반응 전, 오른쪽 접시 = 반응 뒤 저울 위에 남은 것. 원자 모형으로만 보여 준다.
   [왼쪽이 무겁다] [같다] [오른쪽이 무겁다] 중 고르면 그때 저울이 기운다. 맞으면 +1, 틀리면 −1 · 60초
   점수를 얻으려면 접시 위 원자의 종류와 수를 세어야 한다 (빠져나간 원자, 공기에서 결합한 원자).
   원자의 질량 값과 생긴 물질의 화학식은 쓰지 않는다. 같은 원소는 늘 같은 크기·색·글자. */
const AS_EL = { H: [15, '#ffffff', '#b9c7d6', '#1d2a38'], O: [21, '#ff8a80', '#d93025', '#ffffff'], C: [19, '#9aa0a8', '#4a4f57', '#ffffff'],
  Fe: [21, '#d7b49a', '#7a5236', '#ffffff'], Mg: [22, '#eef1f4', '#9aa3ad', '#1d2a38'] };
const AS_GEO = {
  H2: [['H', -11, 0], ['H', 11, 0]], O2: [['O', -16, 0], ['O', 16, 0]],
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]], H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  CO: [['C', -14, 0], ['O', 15, 0]], CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  CH4: [['H', -23, -17], ['H', 23, -17], ['H', -23, 17], ['H', 23, 17], ['C', 0, 0]],
  C: [['C', 0, 0]], Fe: [['Fe', 0, 0]], Mg: [['Mg', 0, 0]],
  FeO: [['Fe', -16, 0], ['O', 20, 0]], MgO: [['Mg', -17, 0], ['O', 20, 0]],
  S: []   // 설탕 입자: 육각형으로 따로 그림
};
const AS_Q = [
  // [어디서 · 무엇이, 반응 전(왼쪽 접시), 반응 뒤 저울 위(오른쪽 접시), 0 왼쪽 / 1 같다 / 2 오른쪽, 까닭]
  ['닫힌 상자 속에서 메테인이 탔다', ['CH4', 'O2', 'O2'], ['CO2', 'H2O', 'H2O'], 1, '원자의 배열만 바뀌고 종류와 수가 같아요'],
  ['닫힌 병 속에서 수소가 탔다', ['H2', 'H2', 'O2'], ['H2O', 'H2O'], 1, '수소 원자 4개, 산소 원자 2개 그대로예요'],
  ['열린 그릇에서 과산화 수소가 분해되었다', ['H2O2', 'H2O2'], ['H2O', 'H2O'], 0, '생긴 산소 분자가 공기 중으로 빠져나갔어요'],
  ['공기 중에서 강철 솜을 태웠다', ['Fe', 'Fe'], ['FeO', 'FeO'], 2, '공기 중 산소 원자가 철 원자와 결합했어요'],
  ['마개로 막은 병째 강철 솜을 태웠다', ['Fe', 'Fe', 'O2'], ['FeO', 'FeO'], 1, '병 속 산소 원자가 결합해 종류와 수가 같아요'],
  ['물에 설탕을 넣어 모두 녹였다', ['S', 'H2O', 'H2O'], ['H2O', 'S', 'H2O'], 1, '설탕 입자가 흩어질 뿐 수가 그대로예요'],
  ['공기 중에서 숯을 태웠다', ['C', 'C'], [], 0, '탄소 원자가 이산화 탄소가 되어 날아갔어요'],
  ['뚜껑 없는 그릇의 물이 증발했다', ['H2O', 'H2O', 'H2O'], ['H2O'], 0, '물 분자가 수증기가 되어 날아갔어요'],
  ['공기 중에서 마그네슘 리본을 태웠다', ['Mg', 'Mg'], ['MgO', 'MgO'], 2, '공기 중 산소 원자가 마그네슘 원자와 결합했어요'],
  ['닫힌 병 속에서 일산화 탄소가 탔다', ['CO', 'CO', 'O2'], ['CO2', 'CO2'], 1, '탄소 원자 2개, 산소 원자 4개 그대로예요'],
  ['탄산음료 병 뚜껑을 열어 두었다', ['H2O', 'H2O', 'CO2'], ['H2O', 'H2O'], 0, '녹아 있던 이산화 탄소가 빠져나갔어요'],
  ['탄산음료 병 뚜껑을 닫아 두었다', ['H2O', 'H2O', 'CO2'], ['H2O', 'H2O', 'CO2'], 1, '이산화 탄소가 병 안에 그대로 있어요'],
];
const AS_NM = ['왼쪽이 무겁다', '같다', '오른쪽이 무겁다'];
function AS_atom(x, y, el, s) {
  const e = AS_EL[el], r = e[0] * s, g = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e[1]); g.addColorStop(1, e[2]);
  cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.3)'; cx.lineWidth = 1; cx.stroke();
  cx.fillStyle = e[3]; cx.font = '800 ' + Math.round(r * (el.length > 1 ? .78 : 1.05)) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(el, x, y + 1); cx.textBaseline = 'alphabetic';
}
function AS_sugar(x, y, s) {
  const r = 24 * s; cx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; cx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } cx.closePath();
  cx.fillStyle = '#ffe9a8'; cx.fill(); cx.strokeStyle = '#c9a23a'; cx.lineWidth = 2; cx.stroke();
  cx.fillStyle = '#5a4300'; cx.font = '800 ' + Math.round(14 * s) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('설탕', x, y + 1); cx.textBaseline = 'alphabetic';
}
function AS_mol(f, x, y, s) { if (f === 'S') { AS_sugar(x, y, s); return; } AS_GEO[f].forEach((p) => AS_atom(x + p[1] * s, y + p[2] * s, p[0], s)); }
function AS_wid(f) { if (f === 'S') return 52; let a = 0; AS_GEO[f].forEach((p) => { a = Math.max(a, Math.abs(p[1]) + AS_EL[p[0]][0]); }); return a * 2; }
const ASCALEG = { gate: true, id: 'ascale', n: 6, title: '원자 저울', link: '6차시 화학 반응에서 보존되는 질량 (2)',
  how: '양팔 저울 왼쪽 접시에는 반응 전, 오른쪽 접시에는 반응 뒤 저울 위에 남은 원자가 놓여요. 원자의 종류와 수를 세어 [왼쪽이 무겁다] [같다] [오른쪽이 무겁다] 중 골라요. 고른 뒤에 저울이 기울어요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 접시마다 원소별로 원자 수를 세어 보고, 빠져나간 원자가 있는지 먼저 봤어요.',
  ui() { return AS_NM.map((n, i) => '<button class="gb" data-r="as' + i + '" style="width:100%;background:#2c2c2e;border:2px solid #48484a">' + n + '</button>').join(''); },
  bind() { [0, 1, 2].forEach((i) => { CTL.querySelector('[data-r=as' + i + ']').onclick = () => this.judge(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.tilt = 0; this.aim = 0; this.hold = 0; this.pool = AS_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      this.tilt += (this.aim - this.tilt) * Math.min(1, dt * 6);
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.pick = -1; this.aim = 0; this.hold = 0; },
  judge(i) { if (this.done || !this.q || this.pick >= 0) return; this.pick = i; const a = this.q[3], good = i === a;
    good ? this.ok++ : this.no++; this.aim = [-.13, 0, .13][a]; this.hold = 1.6;
    msg((good ? '정답! ' : '아쉬워요. 답은 「' + AS_NM[a] + '」. ') + this.q[4] + '.', good ? 'ok' : 'no'); },
  down() {}, move() {}, up() {},
  pan(list, x, y, s) {   // 접시 위에 분자를 한두 줄로 놓는다 (가운데 맞춤)
    if (!list.length) { text('(남은 것 없음)', x, y - 14 * s, '#8e8e93', Math.round(20 * s), 'center'); return; }
    const rows = list.length > 3 ? [list.slice(0, Math.ceil(list.length / 2)), list.slice(Math.ceil(list.length / 2))] : [list];
    rows.forEach((r, ri) => { const gap = 10 * s, ws = r.map((f) => AS_wid(f) * s), tw = ws.reduce((a, b) => a + b, 0) + gap * (r.length - 1); let px = x - tw / 2;
      r.forEach((f, i) => { AS_mol(f, px + ws[i] / 2, y - 30 * s - (rows.length - 1 - ri) * 52 * s, s); px += ws[i] + gap; }); });
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, s = 1.15 * k, px = W / 2, py = H * .68, L = W * .3;
    // 상황 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .08, H * .125, W * .84, H * .1, 14); cx.fill();
    text(this.q[0], W / 2, H * .125 + H * .1 / 2 + 10 * k, '#fff', Math.round(28 * k), 'center');
    // 받침대 (윗접시 저울: 막대 끝 기둥 위에 접시)
    cx.fillStyle = '#5a5a5e'; cx.beginPath(); cx.moveTo(px - 26 * k, H * .9); cx.lineTo(px + 26 * k, H * .9); cx.lineTo(px + 8 * k, py); cx.lineTo(px - 8 * k, py); cx.closePath(); cx.fill();
    cx.fillRect(px - 140 * k, H * .9, 280 * k, 12 * k);
    const a = this.tilt, ca = Math.cos(a), sa = Math.sin(a);
    cx.save(); cx.translate(px, py); cx.rotate(a); cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(-L - 20 * k, -6 * k, 2 * L + 40 * k, 12 * k, 6 * k); cx.fill(); cx.restore();
    [[-1, this.q[1], '반응 전'], [1, this.q[2], '반응 뒤 저울 위']].forEach((p) => {
      const ex = px + p[0] * L * ca, ey = py + p[0] * L * sa, bw = W * .34, top = ey - 46 * k;
      cx.fillStyle = '#9aa3ad'; cx.fillRect(ex - 5 * k, top, 10 * k, ey - top);
      cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(ex - bw / 2, top - 10 * k, bw, 12 * k, 6 * k); cx.fill();
      this.pan(p[1], ex, top - 8 * k, s);
      text(p[2], ex, ey + 46 * k, '#d6d6db', Math.round(24 * k), 'center');
    });
    dot0(px, py, 7 * k);
    if (this.pick < 0) text('원자를 세어 보고 옆 단추로 골라요', W / 2, H * .26, '#a1a1a8', Math.round(20 * k), 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 14, W - 120, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 14, (W - 120) * this.left / 60, 8);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
    function dot0(x, y, r) { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); }
  } };

/* ---------- 화학 반응 7차시 · 산소 추 맞추기 ----------
   문제 카드: 구리·마그네슘의 질량(또는 산화물의 질량)과 질량비(구리 : 산소 = 4 : 1, 마그네슘 : 산소 = 3 : 2).
   왼쪽 접시 = 결합하는 산소(가려 둔 주머니), 오른쪽 접시 = 학생이 끌어 올린 추(1 g, 0.5 g).
   [완성]을 누른 뒤에만 저울이 기운다. 수평이면 +1, 기울면 −1 · 60초
   점수를 얻으려면 질량비로 산소의 질량을 구해야 한다 (산소 질량과 화합물 질량을 헷갈리면 기운다).
   원자 모형·원자량은 쓰지 않는다(8차시). */
const RT_Q = [
  // [문제, 질량비, 산소 g]
  ['구리 4 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 1],
  ['구리 8 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 2],
  ['구리 6 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 1.5],
  ['구리 10 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 2.5],
  ['구리 14 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '구리 : 산소 = 4 : 1', 3.5],
  ['산화 구리(Ⅱ) 5 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 1],
  ['산화 구리(Ⅱ) 10 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 2],
  ['산화 구리(Ⅱ) 7.5 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 1.5],
  ['산화 구리(Ⅱ) 15 g 속에 들어 있는 산소는?', '구리 : 산소 = 4 : 1', 3],
  ['마그네슘 3 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 2],
  ['마그네슘 6 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 4],
  ['마그네슘 1.5 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 1],
  ['마그네슘 4.5 g이 산소와 남김없이 반응할 때 결합하는 산소는?', '마그네슘 : 산소 = 3 : 2', 3],
  ['산화 마그네슘 5 g 속에 들어 있는 산소는?', '마그네슘 : 산소 = 3 : 2', 2],
  ['산화 마그네슘 10 g 속에 들어 있는 산소는?', '마그네슘 : 산소 = 3 : 2', 4],
  ['산화 마그네슘 2.5 g 속에 들어 있는 산소는?', '마그네슘 : 산소 = 3 : 2', 1],
];
function RT_wt(x, y, m, k, a) {   // 추 한 개 (m = 1 또는 0.5)
  const w = (m === 1 ? 54 : 40) * k, h = (m === 1 ? 40 : 30) * k;
  cx.globalAlpha = a == null ? 1 : a;
  cx.fillStyle = m === 1 ? '#c9a227' : '#9fb7c9'; cx.beginPath(); cx.roundRect(x - w / 2, y - h, w, h, 8 * k); cx.fill();
  cx.fillStyle = m === 1 ? '#8a6d10' : '#5d7487'; cx.fillRect(x - 8 * k, y - h - 8 * k, 16 * k, 9 * k);
  text(m === 1 ? '1 g' : '0.5 g', x, y - h / 2 + 7 * k, '#111', Math.round((m === 1 ? 19 : 15) * k), 'center');
  cx.globalAlpha = 1;
}
const RATIOG = { gate: true, id: 'ratio', n: 7, title: '산소 추 맞추기', link: '7차시 일정 성분비 법칙',
  how: '문제 카드의 질량비로 결합하는 산소의 질량을 구해요. 아래의 1 g, 0.5 g 추를 끌어 오른쪽 접시에 올리고 [완성]을 눌러요. 그때 저울이 기울어요. 접시 위 추를 누르면 내려와요. 60초 동안 계속돼요.',
  note: '기록 기준: 수평이면 +1, 기울면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 산화 구리(Ⅱ) 문제에서는 구리와 산소를 더한 5칸 중 산소가 1칸이라고 생각했어요.',
  ui() { return '<button class="gb" data-r="rtok" style="min-width:200px">완성</button><button class="gb gh" data-r="rtclr">비우기</button>'; },
  bind() { CTL.querySelector('[data-r=rtok]').onclick = () => this.judge(); CTL.querySelector('[data-r=rtclr]').onclick = () => { if (this.pick < 0) this.pan = []; }; },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.tilt = 0; this.aim = 0; this.hold = 0; this.pool = RT_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      this.tilt += (this.aim - this.tilt) * Math.min(1, dt * 6);
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '수평 ' + this.ok + '번 · 기욺 ' + this.no + '번'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.pan = []; this.pick = -1; this.aim = 0; this.hold = 0; this.dr = null; },
  sum() { return Math.round(this.pan.reduce((a, b) => a + b, 0) * 10) / 10; },
  judge() { if (this.done || !this.q || this.pick >= 0) return; if (!this.pan.length) { msg('추를 끌어 오른쪽 접시에 먼저 올려요', ''); return; }
    const a = this.q[2], s = this.sum(), good = Math.abs(a - s) < 1e-6; this.pick = 1;
    good ? this.ok++ : this.no++; this.aim = good ? 0 : (s > a ? .12 : -.12); this.hold = 1.8;
    msg(good ? '수평! 산소 ' + a + ' g이에요.' : '기울었어요. 산소는 ' + a + ' g이에요. (' + this.q[1] + ')', good ? 'ok' : 'no'); },
  geo() { const k = W / 1100, px = W / 2, py = H * .66, L = W * .26; return { k, px, py, L, src: [[W * .1, H * .93, 1], [W * .2, H * .93, .5]] }; },
  panPos(i, g) { const a = this.tilt, ex = g.px + g.L * Math.cos(a), ey = g.py + g.L * Math.sin(a), top = ey - 46 * g.k - 10 * g.k;
    const col = i % 5, row = Math.floor(i / 5); return [ex - 2 * 50 * g.k + col * 50 * g.k, top - row * 46 * g.k]; },
  down(e) { if (this.pick >= 0 || !this.q) return; const p = pt(e), g = this.geo();
    for (const s of g.src) if (Math.abs(p.x - s[0]) < 36 * g.k && p.y > s[1] - 56 * g.k && p.y < s[1] + 6 * g.k) { this.dr = { m: s[2], x: p.x, y: p.y }; return; }
    for (let i = this.pan.length - 1; i >= 0; i--) { const q = this.panPos(i, g); if (Math.abs(p.x - q[0]) < 26 * g.k && p.y > q[1] - 46 * g.k && p.y < q[1] + 4 * g.k) { this.pan.splice(i, 1); return; } } },
  move(e) { if (!this.dr) return; const p = pt(e); this.dr.x = p.x; this.dr.y = p.y; },
  up() { if (!this.dr) return; const g = this.geo(), ex = g.px + g.L; if (this.dr.x > ex - 150 * g.k && this.dr.x < ex + 150 * g.k && this.dr.y < g.py + 20 * g.k && this.pan.length < 15) this.pan.push(this.dr.m); this.dr = null; },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const g = this.geo(), k = g.k, px = g.px, py = g.py, L = g.L;
    // 문제 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .05, H * .125, W * .9, H * .17, 14); cx.fill();
    text(this.q[0], W / 2, H * .125 + 40 * k, '#fff', Math.round(28 * k), 'center');
    text(this.q[1], W / 2, H * .125 + 78 * k, '#FFD60A', Math.round(26 * k), 'center');
    // 받침대 (윗접시 저울)
    cx.fillStyle = '#5a5a5e'; cx.beginPath(); cx.moveTo(px - 26 * k, H * .93); cx.lineTo(px + 26 * k, H * .93); cx.lineTo(px + 8 * k, py); cx.lineTo(px - 8 * k, py); cx.closePath(); cx.fill();
    cx.fillRect(px - 140 * k, H * .93, 280 * k, 12 * k);
    const a = this.tilt, ca = Math.cos(a), sa = Math.sin(a);
    cx.save(); cx.translate(px, py); cx.rotate(a); cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(-L - 20 * k, -6 * k, 2 * L + 40 * k, 12 * k, 6 * k); cx.fill(); cx.restore();
    [-1, 1].forEach((sd) => { const ex = px + sd * L * ca, ey = py + sd * L * sa, top = ey - 46 * k, bw = W * .26;
      cx.fillStyle = '#9aa3ad'; cx.fillRect(ex - 5 * k, top, 10 * k, ey - top);
      cx.fillStyle = '#cfd6de'; cx.beginPath(); cx.roundRect(ex - bw / 2, top - 10 * k, bw, 12 * k, 6 * k); cx.fill();
      text(sd < 0 ? '결합하는 산소' : '내가 올린 추', ex, ey + 40 * k, '#d6d6db', Math.round(22 * k), 'center');
      if (sd < 0) { // 가려 둔 산소 주머니
        cx.fillStyle = '#7fd1ff'; cx.beginPath(); cx.moveTo(ex - 60 * k, top - 10 * k); cx.quadraticCurveTo(ex - 72 * k, top - 90 * k, ex - 18 * k, top - 104 * k); cx.lineTo(ex + 18 * k, top - 104 * k); cx.quadraticCurveTo(ex + 72 * k, top - 90 * k, ex + 60 * k, top - 10 * k); cx.closePath(); cx.fill();
        cx.fillStyle = '#4d8fb8'; cx.fillRect(ex - 22 * k, top - 116 * k, 44 * k, 14 * k);
        text(this.pick >= 0 ? '산소 ' + this.q[2] + ' g' : '산소 ? g', ex, top - 46 * k, '#0c1824', Math.round(24 * k), 'center'); }
    });
    this.pan.forEach((m, i) => { const q = this.panPos(i, g); RT_wt(q[0], q[1], m, k); });
    text('합 ' + this.sum() + ' g', px + L * ca, py + L * sa + 70 * k, '#FFD60A', Math.round(22 * k), 'center');
    cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(px, py, 7 * k, 0, 6.2832); cx.fill();
    if (this.pick >= 0 && Math.abs(this.aim) < 1e-6) text('수평', px, py - 26 * k, '#30d158', Math.round(26 * k), 'center');
    // 추 상자
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .03, H * .8, W * .25, H * .17, 12); cx.fill();
    g.src.forEach((s) => RT_wt(s[0], s[1], s[2], k));
    text('끌어 올려요', W * .155, H * .8 + 24 * k, '#a1a1a8', Math.round(18 * k), 'center');
    if (this.dr) RT_wt(this.dr.x, this.dr.y + 20 * k, this.dr.m, k, .9);
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '수평 <b>' + this.ok + '</b> · 기욺 <b>' + this.no + '</b>');
  } };

/* ---------- 화학 반응 8차시 · 성분비 같을까? ----------
   두 시료를 입자 모형으로 보여 준다. 성분 원소의 질량비가 [같다] [다르다] 중 고르면 그때 질량 막대와 비가 나온다.
   맞으면 +1, 틀리면 −1 · 60초. 점수를 얻으려면 양(분자 수·알갱이 크기)이 아니라 물질의 종류(원자의 개수비)를 봐야 한다.
   혼합물(소금물·설탕물)은 섞은 양에 따라 비가 달라진다. 원자량 값은 쓰지 않고 비만 쓴다. 같은 원소는 늘 같은 크기·색·글자. */
const SG_EL = { H: [15, '#ffffff', '#b9c7d6', '#1d2a38'], O: [21, '#ff8a80', '#d93025', '#ffffff'], C: [19, '#9aa0a8', '#4a4f57', '#ffffff'],
  N: [19, '#9cc2ff', '#2f5fd0', '#ffffff'], Cu: [23, '#f6c39c', '#a4552a', '#ffffff'], Mg: [23, '#eef1f4', '#8e98a3', '#1d2a38'] };
const SG_GEO = {
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]], H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  CO: [['C', -14, 0], ['O', 15, 0]], CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  NH3: [['N', 0, 2], ['H', -24, 14], ['H', 24, 14], ['H', 0, -24]]
};
const SG_AM = { H: 1, C: 12, N: 14, O: 16, Cu: 64, Mg: 24 };
const SG_KO = { H: '수소', C: '탄소', N: '질소', O: '산소', Cu: '구리', Mg: '마그네슘' };
const SG_NM = { H2O: '물', H2O2: '과산화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', NH3: '암모니아', Cu: '산화 구리(Ⅱ)', Mg: '산화 마그네슘' };
// 시료: ['m', 화학식, 분자 수] · ['x', 금속, 한 변 칸 수] (규칙 배열 알갱이) · ['s', '소금'|'설탕', 녹인 입자 수, 물 분자 수]
const SG_Q = [
  [['m', 'H2O', 2], ['m', 'H2O', 6], 1, '같은 물이라 양이 달라도 수소 : 산소 = 1 : 8'],
  [['m', 'H2O', 3], ['m', 'H2O2', 3], 0, '수소 : 산소 개수비가 물은 2 : 1, 과산화 수소는 1 : 1로 달라요'],
  [['m', 'CO', 3], ['m', 'CO2', 3], 0, '탄소 : 산소 개수비가 일산화 탄소는 1 : 1, 이산화 탄소는 1 : 2로 달라요'],
  [['m', 'CO2', 1], ['m', 'CO2', 5], 1, '같은 이산화 탄소라 탄소 : 산소 = 3 : 8'],
  [['x', 'Cu', 2], ['x', 'Cu', 4], 1, '알갱이 크기와 상관없이 구리 : 산소 = 4 : 1'],
  [['s', '소금', 1, 6], ['s', '소금', 4, 6], 0, '소금물은 혼합물이라 섞은 양에 따라 달라요'],
  [['x', 'Mg', 4], ['x', 'Mg', 2], 1, '알갱이 크기와 상관없이 마그네슘 : 산소 = 3 : 2'],
  [['m', 'NH3', 2], ['m', 'NH3', 5], 1, '같은 암모니아라 질소 : 수소 = 14 : 3'],
  [['m', 'H2O2', 1], ['m', 'H2O2', 4], 1, '같은 과산화 수소라 수소 : 산소 = 1 : 16'],
  [['s', '설탕', 3, 6], ['s', '설탕', 1, 6], 0, '설탕물도 혼합물이라 섞은 양에 따라 달라요'],
  [['x', 'Cu', 4], ['x', 'Mg', 4], 0, '구리 : 산소 = 4 : 1, 마그네슘 : 산소 = 3 : 2로 달라요'],
  [['m', 'H2O', 4], ['m', 'NH3', 4], 0, '서로 다른 물질이라 성분 원소부터 달라요']
];
function SG_atom(x, y, el, s, lab) {
  const e = SG_EL[el], r = e[0] * s, g = cx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e[1]); g.addColorStop(1, e[2]);
  cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.3)'; cx.lineWidth = 1; cx.stroke();
  cx.fillStyle = e[3]; cx.font = '800 ' + Math.round(r * (el.length > 1 ? .78 : 1.05)) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(lab || el, x, y + 1); cx.textBaseline = 'alphabetic';
}
function SG_mol(f, x, y, s, a) { const ca = Math.cos(a || 0), sa = Math.sin(a || 0); SG_GEO[f].forEach((p) => SG_atom(x + (p[1] * ca - p[2] * sa) * s, y + (p[1] * sa + p[2] * ca) * s, p[0], s)); }
function SG_gcd(a, b) { return b ? SG_gcd(b, a % b) : a; }
/* 시료의 성분 질량 [[이름, 상대 질량, 색]] 과 비 글 */
function SG_mass(sp) {
  if (sp[0] === 's') { const so = sp[2], wa = sp[3] * 2; const g = SG_gcd(so, wa); return { b: [[sp[1], so, '#f4f6f8'], ['물', wa, '#78b4f0']], r: sp[1] + ' : 물 = ' + so / g + ' : ' + wa / g }; }
  let cnt = {};
  if (sp[0] === 'm') SG_GEO[sp[1]].forEach((p) => { cnt[p[0]] = (cnt[p[0]] || 0) + sp[2]; });
  else { const n = sp[2] * sp[2] / 2; cnt[sp[1]] = n; cnt.O = n; }
  const els = ['N', 'C', 'Cu', 'Mg', 'H', 'O'].filter((e) => cnt[e]);
  const m = els.map((e) => cnt[e] * SG_AM[e]), g = m.reduce((a, b) => SG_gcd(a, b));
  return { b: els.map((e, i) => [SG_KO[e], m[i], SG_EL[e][2]]), r: els.map((e) => SG_KO[e]).join(' : ') + ' = ' + m.map((v) => v / g).join(' : ') };
}
function SG_name(sp) { return sp[0] === 's' ? (sp[2] > 2 ? '진한 ' : '묽은 ') + sp[1] + '물' : sp[0] === 'x' ? (sp[2] > 2 ? '큰 ' : '작은 ') + SG_NM[sp[1]] + ' 알갱이' : SG_NM[sp[1]] + ' 분자 ' + sp[2] + '개'; }
const SAMEG = { gate: true, id: 'same', n: 8, title: '성분비 같을까?', link: '8차시 일정 성분비 법칙이 성립하는 까닭',
  how: '두 시료가 입자 모형으로 나와요. 두 시료에서 성분 원소의 질량비가 같은지 [같다] [다르다] 중 골라요. 고른 뒤에 질량 막대가 나와요. 양이 아니라 원자의 개수비를 보세요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞히면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 분자 수가 달라도 같은 물질이면 원자의 개수비가 같다는 걸 먼저 봤어요.',
  ui() { return ['같다', '다르다'].map((n, i) => '<button class="gb" data-r="sg' + i + '" style="width:100%;background:#2c2c2e;border:2px solid #48484a">' + n + '</button>').join(''); },
  bind() { [0, 1].forEach((i) => { CTL.querySelector('[data-r=sg' + i + ']').onclick = () => this.judge(i === 0 ? 1 : 0); }); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hold = 0; this.t = 0; this.pool = SG_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt; this.t += dt;
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); const q = this.pool[this.k++ % this.pool.length]; this.q = Math.random() < .5 ? q : [q[1], q[0], q[2], q[3]]; this.pick = -1; this.hold = 0; },
  judge(v) { if (this.done || !this.q || this.pick >= 0) return; this.pick = v; const good = v === this.q[2];
    good ? this.ok++ : this.no++; this.hold = 2.2;
    msg((good ? '정답! ' : '아쉬워요. 답은 「' + (this.q[2] ? '같다' : '다르다') + '」. ') + this.q[3] + '.', good ? 'ok' : 'no'); },
  down() {}, move() {}, up() {},
  sample(sp, x, y, w, h, s) {   // 판 가운데 (x,y), 크기 w×h 안에 그린다
    const t = this.t;
    if (sp[0] === 'm') { const n = sp[2], cols = Math.min(3, n), rows = Math.ceil(n / cols);
      for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
        SG_mol(sp[1], x + (c - (inRow - 1) / 2) * w / 3.2, y + (r - (rows - 1) / 2) * h / 3, s, Math.sin(t * .8 + i) * .3); } }
    else if (sp[0] === 'x') { const k = sp[2], d = 46 * s;
      for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) SG_atom(x + (i - (k - 1) / 2) * d, y + (j - (k - 1) / 2) * d, (i + j) % 2 ? 'O' : sp[1], s * .95); }
    else { cx.fillStyle = 'rgba(120,180,240,.18)'; cx.beginPath(); cx.roundRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, 12); cx.fill();
      const N = sp[3] + sp[2];
      for (let i = 0; i < N; i++) { const a = i * 2.39996 + t * .25, rr = Math.sqrt((i + .5) / N) * Math.min(w, h) * .42, px = x + Math.cos(a) * rr * 1.25, py = y + Math.sin(a) * rr * .9;
        if (i % Math.ceil(N / sp[2]) === 0 && i / Math.ceil(N / sp[2]) < sp[2]) { const q = 15 * s; cx.fillStyle = sp[1] === '소금' ? '#f4f6f8' : '#ffe9a8'; cx.strokeStyle = sp[1] === '소금' ? '#9aa3ad' : '#c9a23a'; cx.lineWidth = 2;
          cx.beginPath(); if (sp[1] === '소금') cx.roundRect(px - q, py - q, 2 * q, 2 * q, 4); else for (let v = 0; v < 6; v++) { const b = v * Math.PI / 3 + Math.PI / 6; cx[v ? 'lineTo' : 'moveTo'](px + Math.cos(b) * q * 1.15, py + Math.sin(b) * q * 1.15); }
          cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = '#3a4048'; cx.font = '800 ' + Math.round(11 * s) + 'px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(sp[1], px, py + 1); cx.textBaseline = 'alphabetic'; }
        else SG_mol('H2O', px, py, s * .8, a); } }
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const k = W / 1100, s = 1.05 * k, pw = W * .44, ph = H * .5, py = H * .2;
    text('두 시료에서 성분 원소의 질량비가 같을까?', W / 2, H * .15, '#fff', Math.round(26 * k), 'center');
    [[this.q[0], W * .04], [this.q[1], W * .52]].forEach((p) => {
      cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(p[1], py, pw, ph, 16); cx.fill();
      this.sample(p[0], p[1] + pw / 2, py + ph / 2 + 4 * k, pw, ph, s);
      text(SG_name(p[0]), p[1] + pw / 2, py + ph + 34 * k, '#d6d6db', Math.round(24 * k), 'center');
      if (this.pick >= 0) { const m = SG_mass(p[0]), tot = m.b.reduce((a, b) => a + b[1], 0); let bx = p[1] + 10 * k; const by = py + ph + 50 * k, bw = pw - 20 * k;
        m.b.forEach((b) => { const ww = bw * b[1] / tot; cx.fillStyle = b[2]; cx.beginPath(); cx.roundRect(bx, by, Math.max(2, ww - 3), 30 * k, 6); cx.fill();
          if (ww > 64 * k) text(b[0], bx + ww / 2, by + 22 * k, '#1d1d1f', Math.round(17 * k), 'center'); bx += ww; });
        text('질량비 ' + m.r, p[1] + pw / 2, by + 64 * k, '#ffd60a', Math.round(24 * k), 'center'); }
    });
    if (this.pick < 0) text('양이 아니라 원자의 개수비를 봐요', W / 2, py + ph + 80 * k, '#a1a1a8', Math.round(20 * k), 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 14, W - 120, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 14, (W - 120) * this.left / 60, 8);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

/* ---------- 화학 반응 9차시 · 주사기 딱 맞추기 ----------
   반응식 카드(물질마다 기체·고체·액체 표시)와 고정된 주사기 하나가 나온다.
   다른 반응물 주사기의 밀대를 끌어 남는 기체 없이 반응할 부피를 맞추고 [완성]을 누른다 (10 mL씩).
   함정 카드: 기체가 아닌 물질이 있는 반응 → [부피 규칙 없음]이 정답.
   맞으면 +1, 틀리면 −1 · 60초. 점수를 얻으려면 계수비 = 부피비(모두 기체일 때만)를 써야 한다.
   온도·압력은 일정, 물이 생기는 반응은 100 ℃보다 높게 해서 수증기로 본다. */
const SY_Q = [
  // [반응식 [계수, 화학식, 상태]…, 고정 물질 번호, 고정 부피, 묻는 물질 번호, 함정?]
  [[[2, 'H2', '기체'], [1, 'O2', '기체'], [2, 'H2O', '기체']], 0, 40, 1],
  [[[2, 'H2', '기체'], [1, 'O2', '기체'], [2, 'H2O', '기체']], 1, 30, 0],
  [[[2, 'H2', '기체'], [1, 'O2', '기체'], [2, 'H2O', '기체']], 0, 80, 1],
  [[[1, 'N2', '기체'], [3, 'H2', '기체'], [2, 'NH3', '기체']], 0, 20, 1],
  [[[1, 'N2', '기체'], [3, 'H2', '기체'], [2, 'NH3', '기체']], 1, 90, 0],
  [[[1, 'N2', '기체'], [3, 'H2', '기체'], [2, 'NH3', '기체']], 0, 10, 1],
  [[[1, 'H2', '기체'], [1, 'Cl2', '기체'], [2, 'HCl', '기체']], 1, 50, 0],
  [[[1, 'H2', '기체'], [1, 'Cl2', '기체'], [2, 'HCl', '기체']], 0, 20, 1],
  [[[2, 'CO', '기체'], [1, 'O2', '기체'], [2, 'CO2', '기체']], 0, 60, 1],
  [[[1, 'N2', '기체'], [1, 'O2', '기체'], [2, 'NO', '기체']], 0, 40, 1],
  [[[2, 'NO', '기체'], [1, 'O2', '기체'], [2, 'NO2', '기체']], 0, 40, 1],
  [[[1, 'CH4', '기체'], [2, 'O2', '기체'], [1, 'CO2', '기체'], [2, 'H2O', '기체']], 0, 30, 1],
  [[[2, 'Mg', '고체'], [1, 'O2', '기체'], [2, 'MgO', '고체']], 1, 30, 0, 1],
  [[[2, 'Cu', '고체'], [1, 'O2', '기체'], [2, 'CuO', '고체']], 1, 20, 0, 1],
  [[[1, 'C', '고체'], [1, 'O2', '기체'], [1, 'CO2', '기체']], 1, 40, 0, 1],
  [[[1, 'Fe', '고체'], [1, 'S', '고체'], [1, 'FeS', '고체']], 0, 10, 1, 1],
];
const SY_NM = { H2: '수소', O2: '산소', H2O: '수증기', N2: '질소', NH3: '암모니아', Cl2: '염소', HCl: '염화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', NO: '일산화 질소', NO2: '이산화 질소', CH4: '메테인', Mg: '마그네슘', MgO: '산화 마그네슘', Cu: '구리', CuO: '산화 구리(Ⅱ)', C: '탄소', Fe: '철', S: '황', FeS: '황화 철' };
const SY_NR = (q) => q[0].length - 1 - (q[0].length === 4 ? 1 : 0); // 반응물 수 (메테인 연소만 생성물 2개)
function SY_syr(x1, y, k, v, name, lock, hot, solid) {  // 가로 주사기, 끝(x1)이 오른쪽. 1 mL = 3k px, 밀대 손잡이는 몸통 뒤로 나와요
  const S = 3 * k, L = 100 * S, x0 = x1 - L, head = x1 - v * S, R = L + 16 * k;
  cx.fillStyle = 'rgba(160,200,230,.10)'; cx.strokeStyle = 'rgba(200,225,245,.8)'; cx.lineWidth = 2;
  cx.beginPath(); cx.roundRect(x0 - 6 * k, y - 26 * k, L + 6 * k, 52 * k, 8 * k); cx.fill(); cx.stroke();
  cx.fillStyle = 'rgba(200,225,245,.8)'; cx.fillRect(x1, y - 6 * k, 26 * k, 12 * k);
  for (let m = 0; m <= 100; m += 10) { const xx = x1 - m * S; cx.fillStyle = 'rgba(220,235,250,.8)'; cx.fillRect(xx - 1, y - 26 * k, 2, (m % 20 ? 8 : 14) * k); if (m % 20 === 0) text(String(m), xx, y - 32 * k, '#c8d4e0', Math.round(21 * k), 'center'); }
  if (v > 0) { cx.fillStyle = solid ? 'rgba(230,220,200,.35)' : 'rgba(127,209,255,.22)'; cx.fillRect(head + 4 * k, y - 22 * k, x1 - head - 6 * k, 44 * k); }
  cx.fillStyle = '#8e98a3'; cx.fillRect(head - 5 * k, y - 24 * k, 10 * k, 48 * k);
  cx.fillStyle = '#b5bec8'; cx.fillRect(head - R, y - 5 * k, R - 4 * k, 10 * k);
  cx.fillStyle = lock ? '#6b7480' : hot ? '#FFD60A' : '#d3d9e0'; cx.beginPath(); cx.roundRect(head - R - 16 * k, y - 32 * k, 16 * k, 64 * k, 5 * k); cx.fill();
  text(lock ? '고정' : '↔ 끌기', head - R - 8 * k, y + 58 * k, lock ? '#a1a1a8' : '#FFD60A', Math.round(25 * k), 'center');
  text(name, x0 - 6 * k, y - 62 * k, '#fff', Math.round(27 * k), 'left');
  text(v + ' mL', x1 + 12 * k, y + 62 * k, '#fff', Math.round(32 * k), 'center');
}
const SYRG = { gate: true, id: 'syr', n: 9, title: '주사기 딱 맞추기', link: '9차시 기체 반응 법칙',
  how: '반응식과 고정된 주사기 하나가 나와요. 남는 것 없이 반응하도록 아래 주사기의 밀대(↔)를 끌어 부피를 맞추고 [완성]을 눌러요. 반응식에 기체가 아닌 물질이 있으면 [부피 규칙 없음]을 눌러요. 60초 동안 계속돼요.',
  note: '기록 기준: 맞으면 +1, 틀리면 −1이에요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점', ph: '예) 마그네슘이 고체인 걸 못 보고 계수비로 부피를 맞췄어요. 다음엔 상태부터 볼래요.',
  ui() { return '<button class="gb" data-r="syok" style="min-width:160px">완성</button><button class="gb gh" data-r="syno">부피 규칙 없음</button>'; },
  bind() { CTL.querySelector('[data-r=syok]').onclick = () => this.judge(false); CTL.querySelector('[data-r=syno]').onclick = () => this.judge(true); },
  init() { this.ok = 0; this.no = 0; this.left = 60; this.hold = 0; this.pool = SY_Q.slice().sort(() => Math.random() - .5); this.k = 0; this.next(); msg(''); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; this.left -= dt;
      if (this.pick) { this.ft = Math.min(1, this.ft + dt / .7); }
      if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.next(); }
      if (this.left <= 0) { this.left = 0; this.done = true; CTL.innerHTML = ''; this.draw(); finish(this.ok - this.no, '맞음 ' + this.ok + '번 · 틀림 ' + this.no + '번'); return false; } this.draw(); }); },
  next() { if (this.k && this.k % this.pool.length === 0) this.pool.sort(() => Math.random() - .5); this.q = this.pool[this.k++ % this.pool.length]; this.v = 0; this.pick = 0; this.ft = 0; this.dr = null; this.res = ''; this.hold = 0; },
  ans() { const q = this.q, cg = q[0][q[1]][0], ca = q[0][q[3]][0]; return q[2] / cg * ca; },
  judge(none) { if (this.done || !this.q || this.pick) return; const q = this.q, trap = !!q[4];
    if (!none && !trap && this.v === 0) { msg('밀대를 끌어 부피를 먼저 맞춰요', ''); return; }
    let good, why;
    if (trap) { good = none; const s = q[0].filter((t) => t[2] !== '기체').map((t) => SY_NM[t[1]] + '(' + t[2] + ')').join(', ');
      why = (good ? '맞아요! ' : '') + '기체가 아닌 물질: ' + s + '. 부피의 정수비를 쓸 수 없어요.'; this.res = '부피 규칙 없음'; }
    else if (none) { good = false; why = '모두 기체라 부피 규칙을 쓸 수 있어요. 필요한 양은 ' + this.ans() + ' mL예요.'; this.res = SY_NM[q[0][q[3]][1]] + ' ' + this.ans() + ' mL가 필요'; }
    else { const cg = q[0][q[1]][0], ca = q[0][q[3]][0], gN = Math.min(q[2] / cg, this.v / ca), lg = q[2] - gN * cg, la = this.v - gN * ca;
      good = Math.abs(lg) < 1e-6 && Math.abs(la) < 1e-6;
      this.res = good ? '남는 기체 없음' : (lg > 1e-6 ? SY_NM[q[0][q[1]][1]] + ' ' + Math.round(lg) + ' mL 남음' : SY_NM[q[0][q[3]][1]] + ' ' + Math.round(la) + ' mL 남음');
      why = good ? '딱 맞아요! ' + SY_NM[q[0][q[1]][1]] + ' : ' + SY_NM[q[0][q[3]][1]] + ' = ' + cg + ' : ' + ca + ' (계수비 = 부피비)' : this.res + '. 필요한 양은 ' + this.ans() + ' mL예요.'; }
    good ? this.ok++ : this.no++; this.pick = good ? 1 : -1; this.ft = 0; this.hold = 1.9; msg(why, good ? 'ok' : 'no'); },
  geo() { const k = W / 1100; return { k, x1: W * .64, y1: H * .52, y2: H * .78, fx: W * .87, fy: H * .65 }; },
  down(e) { if (this.pick || !this.q) return; const p = pt(e), g = this.geo(), head = g.x1 - this.v * 4 * g.k;
    if (p.x > head - 360 * g.k && p.x < head + 14 * g.k && Math.abs(p.y - g.y2) < 44 * g.k) this.dr = { off: p.x - head }; },
  move(e) { if (!this.dr) return; const p = pt(e), g = this.geo(), head = Math.max(g.x1 - 300 * g.k, Math.min(g.x1, p.x - this.dr.off)); this.v = Math.round((g.x1 - head) / (3 * g.k) / 10) * 10; },
  up() { this.dr = null; },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    const q = this.q, g = this.geo(), k = g.k;
    // 반응식 카드
    cx.fillStyle = '#1c1c1f'; cx.beginPath(); cx.roundRect(W * .04, H * .08, W * .92, H * .27, 14); cx.fill();
    const px = Math.round(34 * k), nr = SY_NR(q), parts = [];
    q[0].forEach((t, i) => { if (i) parts.push(i === nr ? '→' : '+'); parts.push(t); });
    let w = 0; const pw = (p) => { if (typeof p === 'string') return px * (p === '→' ? 2 : 1.4); cx.font = '800 ' + px + 'px system-ui'; return (p[0] > 1 ? cx.measureText(String(p[0])).width + 2 : 0) + BAL_fmlW(p[1], px); };
    parts.forEach((p) => { w += pw(p); });
    let x = W / 2 - w / 2; const ey = H * .08 + 52 * k;
    parts.forEach((p) => { const ww = pw(p);
      if (p === '+') text('+', x + ww / 2, ey, '#fff', px, 'center');
      else if (p === '→') arrow(x + px * .3, ey - px * .32, x + ww - px * .3, ey - px * .32, '#fff', Math.max(3, px * .1));
      else { let xx = x; if (p[0] > 1) { cx.font = '800 ' + px + 'px system-ui'; cx.fillStyle = '#fff'; cx.textAlign = 'left'; cx.fillText(String(p[0]), xx, ey); xx += cx.measureText(String(p[0])).width + 2; }
        BAL_fml(p[1], xx, ey, px, '#fff', 'left');
        const m = x + ww / 2, gas = p[2] === '기체'; cx.fillStyle = gas ? 'rgba(127,209,255,.18)' : 'rgba(255,179,138,.22)'; cx.strokeStyle = gas ? 'rgba(127,209,255,.7)' : 'rgba(255,179,138,.8)'; cx.lineWidth = 2;
        cx.beginPath(); cx.roundRect(m - 32 * k, ey + 12 * k, 64 * k, 26 * k, 6 * k); cx.fill(); cx.stroke(); text(p[2], m, ey + 31 * k, '#fff', Math.round(16 * k), 'center'); }
      x += ww; });
    const G = q[0][q[1]], A = q[0][q[3]];
    text(SY_NM[G[1]] + ' ' + q[2] + ' mL가 남김없이 반응하려면 ' + SY_NM[A[1]] + '는 몇 mL?', W / 2, H * .08 + 126 * k, '#FFD60A', Math.round(25 * k), 'center');
    text('온도·압력 일정' + (q[0].some((t) => t[1] === 'H2O') ? ' · 물은 100 ℃보다 높아 수증기' : ''), W / 2, H * .08 + 152 * k, '#a1a1a8', Math.round(20 * k), 'center');
    // 반응 용기와 관
    cx.strokeStyle = 'rgba(200,225,245,.55)'; cx.lineWidth = 6 * k; cx.beginPath(); cx.moveTo(g.x1 + 26 * k, g.y1); cx.lineTo(g.fx - 75 * k, g.y1); cx.lineTo(g.fx - 75 * k, g.fy); cx.moveTo(g.x1 + 26 * k, g.y2); cx.lineTo(g.fx - 75 * k, g.y2); cx.lineTo(g.fx - 75 * k, g.fy); cx.lineTo(g.fx - 54 * k, g.fy); cx.stroke();
    cx.fillStyle = 'rgba(160,200,230,.08)'; cx.strokeStyle = 'rgba(200,225,245,.8)'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(g.fx - 75 * k, g.fy - 70 * k, 150 * k, 140 * k, 14 * k); cx.fill(); cx.stroke();
    text('반응 용기', g.fx, g.fy + 98 * k, '#a1a1a8', Math.round(22 * k), 'center');
    if (this.pick) { const a = this.ft; cx.globalAlpha = a; cx.fillStyle = this.pick > 0 ? 'rgba(48,209,88,.25)' : 'rgba(255,69,58,.25)'; cx.beginPath(); cx.roundRect(g.fx - 71 * k, g.fy - 66 * k, 142 * k, 132 * k, 12 * k); cx.fill();
      text(this.pick > 0 ? '✓' : '✗', g.fx, g.fy - 4 * k, this.pick > 0 ? '#30d158' : '#FF453A', Math.round(48 * k), 'center');
      const rs = this.res, cut = rs.indexOf(' ', 4) > 0 && rs.length > 7 ? rs.lastIndexOf(' ') : -1;
      if (cut > 0) { text(rs.slice(0, cut), g.fx, g.fy + 30 * k, '#fff', Math.round(18 * k), 'center'); text(rs.slice(cut + 1), g.fx, g.fy + 54 * k, '#fff', Math.round(18 * k), 'center'); }
      else text(rs, g.fx, g.fy + 38 * k, '#fff', Math.round(18 * k), 'center');
      cx.globalAlpha = 1; }
    // 주사기 두 개
    const gv = this.pick ? Math.round(q[2] * (1 - this.ft)) : q[2], av = this.pick && this.pick > 0 && !q[4] ? Math.round(this.v * (1 - this.ft)) : this.v;
    SY_syr(g.x1, g.y1, k, gv, SY_NM[G[1]] + ' (' + G[2] + ')', true, false, G[2] !== '기체');
    SY_syr(g.x1, g.y2, k, av, SY_NM[A[1]] + ' (' + A[2] + ')', false, !!this.dr, A[2] !== '기체');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, H - 10, W - 120, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, H - 10, (W - 120) * this.left / 60, 7);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞음 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };

const GAMES = { chg: RXG, flow: FLOWG, bag: BAGG, lime: LIMEG, bal: BALG, ord: ORDG, mass: MASSG, ascale: ASCALEG, ratio: RATIOG, same: SAMEG, syr: SYRG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
