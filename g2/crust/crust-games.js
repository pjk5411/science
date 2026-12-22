/* 지권의 변화 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 지권의 변화 1차시 · 지구 속 열기 보스전 (반 협동 보스전) ----------
   반 전체가 「꽉 닫힌 지구」 한 개를 함께 연다. 맞힐 때마다 지구본의 잘린 틈이 넓어지며 속 단면이 보인다(층 이름은 다 열린 뒤에만).
   한 문제 = 아래 세 종류 가운데 하나(모둠마다 시작 종류가 다르고 돌아감).
     가 ▲ 지구계: 풍경에서 동그라미 친 것 / 카드에 적힌 것은 지권·수권·기권·생물권·외권 가운데 어느 것일까
     나 ● 상호작용: 현상에서 영향을 주고받은 두 요소 고르기
     다 ■ 층상 구조: 실제 비율 단면에 표시한 깊이 · 층의 특징으로 층 이름 고르기
   맞히면 체력 1 줄고, 틀리면 반쯤 회복(틀림 2번 = 체력 +1). 체력이 「마지막 한 방」 아래로 내려가면 모두에게
   ★ 실제 비율 단면에서 A~D 가운데 물음에 맞는 층 고르기(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때는 혼자 쓰는 작은 보스로 한다. 개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제).
   과학 약속: 빙하·지하수 = 수권, 사람 = 생물권, 깊이는 교과서 대략값(대륙 지각 약 35 km, 2900 km, 5100 km, 6400 km), 외핵만 액체로 추정.
   그림: 풍경·지구본·단면은 정밀 그림 도구(CRA). */
const OP_SH = ['▲', '●', '■'], OP_TEAM = ['가', '나', '다'], OP_KIND = ['sys', 'link', 'layer'];
const OP_ST = { sys: [0, 0], link: [0, 0], layer: [0, 0], fin: [0, 0] };
const OP_SP = ['지권', '수권', '기권', '생물권', '외권'], OP_LN = ['지각', '맨틀', '외핵', '내핵'];
/* 풍경 속 자리(CRA.scene 논리 좌표)와 답 */
const OP_PIC = [[250, 96, 0, '바위 봉우리'], [930, 346, 1, '바닷물'], [930, 432, 0, '모래사장의 모래'], [392, 318, 1, '계곡물'], [220, 440, 1, '땅속 지하수'], [580, 166, 2, '바람이 부는 공기'],
  [566, 336, 3, '야생화'], [836, 212, 3, '갈매기'], [1036, 52, 4, '달이 있는 우주 공간']];
const OP_TXT = [['남극의 빙하', 1, '언 물도 지구에 있는 물이에요.'], ['호수의 물', 1, '지구에 있는 물이에요.'], ['오존층이 있는 높은 하늘의 대기', 2, '지구를 둘러싼 대기예요.'], ['공기 속 산소와 질소', 2, '대기를 이루는 기체예요.'],
  ['땅속 깊은 곳의 마그마', 0, '지구 내부의 물질이에요.'], ['흙과 암석', 0, '땅을 이루는 물질이에요.'], ['바닷속 산호', 3, '살아 있는 생물이에요.'], ['흙 속 세균', 3, '작아도 살아 있는 생물이에요.'], ['등산하는 사람', 3, '사람도 생물이에요.'],
  ['인공위성이 도는 우주 공간', 4, '기권 바깥의 우주 공간이에요.']];
const OP_LINK = [['강물이 흐르며 강가의 땅을 깎는다', 1, 0], ['화산재가 하늘을 가려 기온이 낮아진다', 0, 2], ['나무가 광합성을 하며 산소를 내보낸다', 3, 2], ['바람이 불어 파도가 높아진다', 2, 1],
  ['가뭄으로 물이 부족해 식물이 시든다', 1, 3], ['운석이 떨어져 땅에 구덩이가 생긴다', 4, 0], ['파도가 바닷가의 암석을 깎는다', 1, 0], ['식물의 뿌리가 바위 틈을 넓힌다', 3, 0],
  ['태양 빛이 대기를 데운다', 4, 2], ['바닷물이 증발해 대기 중 수증기가 된다', 1, 2]];
const OP_DEP = [[20, 0, '대륙에서'], [8, 0, '대륙에서'], [300, 1, ''], [1500, 1, ''], [2500, 1, ''], [3200, 2, ''], [4500, 2, ''], [5500, 3, ''], [6200, 3, '']];
const OP_FEAT = [['가장 얇은 층', 0], ['시추로 직접 확인할 수 있는 층', 0], ['부피가 가장 큰 층', 1], ['지각보다 밀도가 큰 암석으로 된 고체 층', 1], ['액체 상태로 추정되는 층', 2],
  ['지구 중심이 있는 층', 3], ['철·니켈 같은 금속으로 되어 있고 고체로 추정되는 층', 3]];
const OP_FIN = [['액체로 추정되는 층은?', 2], ['부피가 가장 큰 층은?', 1], ['지구 중심이 있는 층은?', 3], ['맨틀 바로 위에 있는 가장 얇은 층은?', 0]];
const OP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const OP_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const OP_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const OP_RE = 6400, OP_B = [0, 35, 2900, 5100, 6400];
function OP_Q(kind, seed) {
  const R = OP_RNG(seed * 7919 + 61);
  if (kind === 'sys') {
    const pic = R() < .55, it = pic ? OP_PIC[Math.floor(R() * OP_PIC.length)] : OP_TXT[Math.floor(R() * OP_TXT.length)], ans = pic ? it[2] : it[1];
    const others = OP_SHUF(R, [0, 1, 2, 3, 4].filter((i) => i !== ans)).slice(0, 3), ord = OP_SHUF(R, others.concat([ans]));
    return { kind, pic, it, q: pic ? '동그라미 친 것은 지구계의 어느 요소일까?' : '카드에 적힌 것은 지구계의 어느 요소일까?', opts: ord.map((i) => OP_SP[i]), ans: ord.indexOf(ans),
      why: (pic ? it[3] : it[0]) + '은(는) ' + OP_SP[ans] + '이에요.' + (pic ? '' : ' ' + it[2]), hint: '땅·물·공기·생물·우주 가운데 무엇인지 먼저 떠올려 봐요. 빙하와 지하수도 물이에요.' };
  }
  if (kind === 'link') {
    const L = OP_LINK[Math.floor(R() * OP_LINK.length)], key = (a, b) => Math.min(a, b) + '-' + Math.max(a, b), good = key(L[1], L[2]);
    const pool = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) if (a + '-' + b !== good) pool.push([a, b]);
    const pick = OP_SHUF(R, pool).slice(0, 3).concat([[Math.min(L[1], L[2]), Math.max(L[1], L[2])]]), ord = OP_SHUF(R, pick);
    return { kind, ph: L[0], q: '이 현상에서 영향을 주고받은 두 요소는?', opts: ord.map((p) => OP_SP[p[0]] + ' · ' + OP_SP[p[1]]), ans: ord.findIndex((p) => key(p[0], p[1]) === good),
      why: L[0] + ' → ' + OP_SP[L[1]] + '와(과) ' + OP_SP[L[2]] + '가 영향을 주고받아요.', hint: '무엇이 무엇을 바꾸었는지 찾아요. 물이면 수권, 공기면 기권, 살아 있는 것이면 생물권이에요.' };
  }
  if (kind === 'layer') {
    const ord = OP_SHUF(R, [0, 1, 2, 3]);
    if (R() < .5) { const D = OP_DEP[Math.floor(R() * OP_DEP.length)];
      return { kind, sub: 'dep', d: D[0], note: D[2], q: (D[2] ? D[2] + ' ' : '') + '깊이 약 ' + D[0].toLocaleString('ko-KR') + ' km에 있는 층은?', opts: ord.map((i) => OP_LN[i]), ans: ord.indexOf(D[1]),
        why: '깊이 약 ' + D[0].toLocaleString('ko-KR') + ' km는 ' + OP_LN[D[1]] + '이에요. 경계: 대륙 지각 약 35 km · 약 2900 km · 약 5100 km.', hint: '경계 깊이를 떠올려요. 지각 아래 약 2900 km까지 맨틀, 약 5100 km까지 외핵, 그 아래 내핵이에요.' }; }
    const F = OP_FEAT[Math.floor(R() * OP_FEAT.length)];
    return { kind, sub: 'feat', q: F[0] + '은?', opts: ord.map((i) => OP_LN[i]), ans: ord.indexOf(F[1]), why: F[0] + '은 ' + OP_LN[F[1]] + '이에요.', hint: '지각은 가장 얇고, 맨틀은 가장 크며 고체, 외핵만 액체로 추정, 내핵은 중심의 고체예요.' };
  }
  const F = OP_FIN[Math.floor(R() * OP_FIN.length)], let4 = OP_SHUF(R, [0, 1, 2, 3]);   /* let4[층] = 그 층에 붙인 글자 번호 */
  return { kind: 'fin', lab: let4, q: '★ ' + F[0], opts: ['A', 'B', 'C', 'D'], ans: let4[F[1]], why: OP_LN[F[1]] + '이에요. ' + (F[1] === 2 ? '외핵만 액체로 추정해요.' : F[1] === 1 ? '맨틀이 지구 부피의 약 80 %예요.' : F[1] === 3 ? '내핵은 중심의 고체로 추정해요.' : '지각은 가장 바깥의 얇은 층이에요.'),
    hint: '바깥부터 지각 · 맨틀 · 외핵 · 내핵 순서예요. 실제 비율이라 지각은 선처럼 얇아요.' };
}
const OPG = { gate: true, id: 'opn', n: 1, title: '지구 속 열기 보스전', link: '1차시 지구계와 지권의 층상 구조',
  how: '반 전체가 「꽉 닫힌 지구」를 함께 열어요. 지구계, 상호작용, 층상 구조 문제가 나와요. 오른쪽에서 알맞은 것을 골라요. 맞히면 지구의 틈이 넓어지고, 틀리면 조금 닫혀요. 거의 열리면 단면에서 층을 찾는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방은 2점). 높을수록 위예요. 지구본 해안선은 실제 모양, 단면은 실제 비율이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 빙하를 지권으로 골랐는데, 언 물이라 수권이었어요. 다음엔 무엇으로 이루어졌는지부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !OPG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !OPG._hooked) { OPG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== OPG._lastHp) { OPG._lastHp = h; OPG._fresh = true; } }); }
    OPG._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 물음을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + OP_TEAM[this.team] + ' ' + OP_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (OPG._fresh) { OPG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 지구 속을 활짝 열었어요!' : '닫힌 지구 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (OPG._pracDone) return; OPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : OP_KIND[(this.team + this.qn) % 3];
    this.q = OP_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  nb() { return this.q ? this.q.opts.length : 4; },
  btn(i) { const n = this.nb(), h = n <= 2 ? 120 : n === 3 ? 96 : 76, g = n <= 2 ? 24 : 10; return { x: 676, y: 268 + i * (h + g), w: 408, h }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.nb(); i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = OP_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.5; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('지구 속을 활짝 열었어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; s.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; },
  /* 보스: 잘린 틈이 열린 지구본(열린 만큼 속 단면이 보임) */
  boss3d(x, y, r, open, beat) { if (!window.CRA) return; CRA.globe(cx, x, y, r, { lon: 122, lat: 14, atm: .06 });
    if (open <= .01) return; const a0 = -Math.PI / 2 - .05, a1 = a0 + open * 1.9;
    cx.save(); cx.beginPath(); cx.moveTo(x, y); cx.arc(x, y, r + .5, a0, a1); cx.closePath(); cx.clip(); cx.fillStyle = '#000'; cx.fillRect(x - r, y - r, 2 * r, 2 * r); CRA.section(cx, x, y, r); cx.restore();
    cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); cx.lineTo(x, y); cx.lineTo(x + Math.cos(a1) * r, y + Math.sin(a1) * r); cx.stroke();
    if (beat) { const am = (a0 + a1) / 2; [[1, '맨틀'], [2, '외핵'], [3, '내핵']].forEach((p) => { const rr = r * (1 - (OP_B[p[0]] + OP_B[p[0] + 1]) / 2 / OP_RE); text(p[1], x + Math.cos(am) * rr, y + Math.sin(am) * rr + 5, '#fff', 13, 'center'); }); } },
  /* 실제 비율 단면 + 표시 */
  sect(x, y, r, q) { if (!window.CRA) return; CRA.section(cx, x, y, r); cx.strokeStyle = '#5ba6e6'; cx.lineWidth = 3; cx.beginPath(); cx.arc(x, y, r + 2, 0, 6.2832); cx.stroke();
    const ok = this.fb && this.fb.ok;
    if (q.kind === 'layer' && q.sub === 'dep') { const rr = r * (1 - q.d / OP_RE), a = -2.2, px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.beginPath(); cx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); cx.lineTo(px, py); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(px, py, 10, 0, 6.2832); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.stroke();
      const lab = '깊이 약 ' + q.d.toLocaleString('ko-KR') + ' km'; cx.font = '700 22px system-ui'; const w = cx.measureText(lab).width + 24, lx = Math.max(24, px - w - 16); cx.fillStyle = 'rgba(10,12,18,.85)'; OP_RR(lx, py - 22, w, 36, 10); cx.fill(); text(lab, lx + 12, py + 4, '#ffd60a', 22, 'left');
      if (ok) text(q.opts[q.ans], px, py + 36, '#7cf29a', 24, 'center'); }
    if (q.kind === 'fin') { const am = -1.05, L = 'ABCD', lx = x + r + 56;
      for (let li = 0; li < 4; li++) { const rr = li === 0 ? r - 2 : r * (1 - (OP_B[li] + OP_B[li + 1]) / 2 / OP_RE), px = x + Math.cos(am) * rr, py = y + Math.sin(am) * rr;
        cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(px, py); cx.lineTo(lx - 22, py); cx.stroke(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(px, py, 5, 0, 6.2832); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 1.5; cx.stroke();
        cx.fillStyle = ok && q.lab[li] === q.ans ? '#30d158' : '#fff'; cx.beginPath(); cx.arc(lx, py, 20, 0, 6.2832); cx.fill(); text(L[q.lab[li]], lx, py + 8, '#0d1520', 24, 'center'); } } },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; OP_RR(16, 52, 640, 540, 18); cx.fill();
    const head = q.kind === 'sys' ? '지구계 ▲' : q.kind === 'link' ? '상호작용 ●' : q.kind === 'layer' ? '층상 구조 ■' : '★ 마지막 한 방';
    text(head, 336, 92, q.kind === 'fin' ? '#ff9f0a' : '#ffd60a', 28, 'center');
    if (q.kind === 'sys' && q.pic && window.CRA) { const s = 616 / 1120, X0 = 28, Y0 = 120; cx.save(); OP_RR(X0, Y0, 616, 460 * s, 14); cx.clip(); cx.translate(X0, Y0); cx.scale(s, s); CRA.scene(cx, this.t, { space: 1, soil: 'gw' }); cx.restore();
      const px = X0 + q.it[0] * s, py = Y0 + q.it[1] * s, rr = 30 + 3 * Math.sin(this.t * 4); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 5; cx.setLineDash([10, 7]); cx.beginPath(); cx.arc(px, py, rr, 0, 6.2832); cx.stroke(); cx.setLineDash([]);
      text(ok ? q.it[3] : '동그라미 친 것', 336, 470, ok ? '#7cf29a' : '#fff', 34, 'center'); text('풍경 크기는 이해를 돕기 위한 그림', 336, 560, '#8a96a3', 18, 'center'); }
    else if (q.kind === 'sys') { cx.fillStyle = '#f4efe3'; OP_RR(76, 200, 520, 220, 22); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.stroke();
      const L = this.wrap(q.it[0], 470, 44); L.slice(0, 2).forEach((ln, i) => text(ln, 336, 300 + (i - (L.length - 1) / 2) * 56 + 16, '#1b2430', 44, 'center'));
      text('카드에 적힌 것', 336, 470, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'link') { const L = this.wrap(q.ph, 560, 40); L.slice(0, 3).forEach((ln, i) => text(ln, 336, 270 + (i - (L.length - 1) / 2) * 54, '#fff', 40, 'center'));
      ['?', '?'].forEach((s, i) => { const bx = 200 + i * 272; cx.fillStyle = 'rgba(255,214,10,.16)'; OP_RR(bx - 70, 400, 140, 76, 16); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); text(s, bx, 452, '#ffd60a', 40, 'center'); });
      cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(278, 438); cx.lineTo(394, 438); cx.stroke(); text('영향을 주고받아요', 336, 530, '#c9d3df', 22, 'center'); }
    else if (q.kind === 'layer' && q.sub === 'feat') { this.sect(336, 330, 200, q); cx.fillStyle = 'rgba(10,12,18,.82)'; OP_RR(80, 120, 512, 58, 14); cx.fill(); const L = this.wrap(q.q.replace(/은\?$/, ''), 480, 26); text(L[0] + (L.length > 1 ? '…' : ''), 336, 158, '#fff', 26, 'center'); text('실제 비율 단면 · 층 이름은 숨겼어요', 336, 570, '#8a96a3', 18, 'center'); }
    else { this.sect(q.kind === 'fin' ? 300 : 336, 330, 220, q); text(q.kind === 'fin' ? '실제 비율 단면 · 바깥이 지표' : '실제 비율 단면 · 노란 점이 그 깊이', 336, 580, '#8a96a3', 18, 'center'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; OP_RR(676, 50, 408, 140, 16); cx.fill();
    this.boss3d(742, 120, 56, 1 - f, b.hp <= 0);
    text(b.hp <= 0 ? '지구 속을 열었어요!' : '꽉 닫힌 지구' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 812, 90, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; OP_RR(812, 104, 256, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { OP_RR(812, 104, Math.max(12, 256 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(812 + 256 * (b.fin / b.max) - 1, 100, 2, 30);
    text('닫힌 정도 ' + b.hp + ' / ' + b.max, 812, 156, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? OP_TEAM[this.team] + ' ' + OP_SH[this.team] + ' 모둠' : '', 1068, 182, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const col = q.kind === 'fin' ? '#ff9f0a' : '#fff', QL = this.wrap(q.q, 400, 25);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 222 + i * 32, col, 25, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < this.nb(); i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; OP_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      const px = lab.length <= 8 ? 32 : 26; text(lab, bt.x + bt.w / 2, bt.y + bt.h / 2 + px * .36, '#fff', px, 'center');
      if (ok && isA) text('✓', bt.x + bt.w - 26, bt.y + bt.h / 2 + 10, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.opn = function () {
  const nm = { sys: '지구계 요소 고르기', link: '상호작용하는 두 요소 고르기', layer: '깊이·특징으로 층 찾기', fin: '단면에서 층 찾기' },
    tip = { sys: '무엇으로 이루어졌는지 봐요. 빙하·지하수·호수는 수권, 사람·세균은 생물권, 대기 바깥은 외권이에요.',
      link: '무엇이 무엇을 바꾸었는지 두 가지를 찾아요. 태양 빛은 외권에서 와요.',
      layer: '대륙 지각 약 35 km · 약 2900 km · 약 5100 km 경계를 기억해요. 외핵만 액체로 추정해요.',
      fin: '바깥부터 지각 · 맨틀 · 외핵 · 내핵이에요. 실제 비율이라 지각은 선처럼 얇아요.' };
  let worst = null, wr = 0; Object.keys(OP_ST).forEach((k) => { const s = OP_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '지구계 다섯 요소와 지권의 네 층(지각·맨틀·외핵·내핵)을 떠올려요.' };
};

/* ---------- 지권의 변화 2차시 · 광물 수사대 (사건 추리) ----------
   이름 모르는 광물 X 가 나옴. 왼쪽 후보의 특성표(겉색·조흔색·염산·클립·굳기)를 보고, 오른쪽 실험 카드 중 후보를 갈라 주는 것만 골라 연 뒤 후보를 고름.
   맞히면 5 − 연 실험 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트. 겉색이 같은 후보만 모아 두어 「어떤 특성이 구별에 쓸모 있는가」를 써야 점수가 남.
   특성표를 주므로 이름·값 암기는 필요 없음. 굳기 카드는 석영·방해석 / 장석·방해석 사건에만 나옴(방해석에 흠집이 나는지).
   과학 약속: 조흔색 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색, 금 노란색, 황철석 검은색. 거품은 방해석, 클립은 자철석만.
   X 는 같은 겉색 무리면 같은 모양으로 그려 모양으로 맞힐 수 없음. 60초. 맨 처음 한 판은 연습(기록 없음). */
const MN_STAT = { useless: 0, miss: 0, hit: 0, open: 0 };
const MN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MN_INFO = {
  quartz: { n: '석영', cn: '무색·흰색', st: '흰색', acid: false, mag: false, hard: true },
  calcite: { n: '방해석', cn: '무색·흰색', st: '흰색', acid: true, mag: false, hard: false },
  feld: { n: '장석', cn: '흰색', st: '흰색', acid: false, mag: false, hard: true },
  biotite: { n: '흑운모', cn: '검은색', st: '흰색', acid: false, mag: false },
  magnetite: { n: '자철석', cn: '검은색', st: '검은색', acid: false, mag: true },
  hematite: { n: '적철석', cn: '검은색', st: '적갈색', acid: false, mag: false },
  gold: { n: '금', cn: '노란색', st: '노란색', acid: false, mag: false },
  pyrite: { n: '황철석', cn: '노란색', st: '검은색', acid: false, mag: false } };
const MN_CASES = [
  { c: ['magnetite', 'hematite', 'biotite'] }, { c: ['quartz', 'calcite'], hard: true }, { c: ['feld', 'calcite'], hard: true },
  { c: ['gold', 'pyrite'] }, { c: ['quartz', 'calcite', 'magnetite', 'hematite'] }, { c: ['feld', 'calcite', 'biotite', 'magnetite'] }, { c: ['quartz', 'hematite', 'gold', 'pyrite'] }];
const MN_TINT = { '검은색': '#3a383f', '노란색': '#dcae38', '흰색': '#dfe4e4', '무색·흰색': '#dfe4e4' };
const MN_CARD = { st: { t: '조흔판에 긁기', sub: '가루 색을 확인' }, hard: { t: '방해석과 서로 긁기', sub: '방해석에 흠집이 나나?' }, acid: { t: '묽은 염산 떨어뜨리기', sub: '거품이 생기나?' }, mag: { t: '클립에 대기', sub: '클립이 붙나?' } };
const MN_VAL = { st: (o) => '가루 색 · ' + o.st, hard: (o) => (o.hard ? '방해석에 흠집이 남' : '비슷해서 흠집 비교 안 됨'), acid: (o) => (o.acid ? '거품이 생겨요' : '거품이 없어요'), mag: (o) => (o.mag ? '클립이 붙어요' : '클립이 안 붙어요') };
const MNG = { gate: true, id: 'mineral', n: 1, title: '광물 수사대', link: '2차시 광물의 특성',
  how: '광물 X의 정체를 밝혀요. 후보의 특성표를 보고, 오른쪽 실험 카드 중 후보를 갈라 주는 것만 눌러 열어요. 그다음 후보를 골라 [정체 확정]을 눌러요. 실험을 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 겉색이 같은 검은 광물에서 염산을 먼저 열었더니 모두 거품이 없어 쓸모가 없었어요. 결과가 서로 다른 조흔색을 먼저 열래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return this.cs.cards.map((k, i) => ({ x: 690, y: 104 + i * 97, w: 394, h: 89, k })); },
  cand(i) { return { x: 26 + (i % 2) * 320, y: 312 + Math.floor(i / 2) * 148, w: 312, h: 142, i }; },
  okB() { return { x: 690, y: 504, w: 394, h: 100 }; },
  init() {
    this.prac = !MNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; MN_STAT.useless = 0; MN_STAT.miss = 0; MN_STAT.hit = 0; MN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.bag = []; this.last = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 실험 카드를 열고 광물의 정체를 골라요.' : '실험을 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 실험 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (MNG._pracDone) return; MNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let cs;
    if (this.prac) cs = MN_CASES[0];
    else { if (!this.bag.length) this.bag = MN_CASES.slice().sort(() => Math.random() - .5); cs = this.bag.pop(); }
    const cands = cs.c.slice().sort(() => Math.random() - .5);
    let ans; let tries = 0; do { ans = cands[Math.floor(Math.random() * cands.length)]; tries++; } while (ans === this.last && tries < 8); this.last = ans;
    this.cs = { cands, ans, hard: !!cs.hard, cards: cs.hard ? ['st', 'hard', 'acid', 'mag'] : ['st', 'acid', 'mag'] };
    this.round++; this.open = {}; this.guess = -1; this.res = null;
  },
  nOpen() { return Object.keys(this.open).length; },
  useful(k) { const v = this.cs.cands.map((c) => MN_VAL[k](MN_INFO[c])); return v.some((x) => x !== v[0]); },
  confirm() {
    if (this.res || this.pause > 0) return;
    const n = this.nOpen();
    if (!n) { msg('실험 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('왼쪽 후보 중 하나를 골라요.', 'no'); return; }
    const pick = this.cs.cands[this.guess], good = pick === this.cs.ans, gain = good ? 5 - n : -1, anyUseless = Object.keys(this.open).some((k) => !this.useful(k));
    this.res = { good, gain };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += n; MN_STAT.hit++; MN_STAT.open += n; } else MN_STAT.miss++; if (anyUseless) MN_STAT.useless++; }
    const why = good ? '' : (Object.keys(this.open).every((k) => !this.useful(k)) ? '연 실험은 후보가 모두 같은 결과예요. 특성표에서 값이 서로 다른 특성을 골라요.' : '실험 결과와 특성표를 비교해 맞지 않는 후보를 지워 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 2.4 : 4.4;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.k] = true; });
    for (let i = 0; i < this.cs.cands.length; i++) if (hit(this.cand(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const c = this.cs, ans = MN_INFO[c.ans];
    cx.fillStyle = '#141c2a'; MN_RR(14, 66, 656, 548, 14); cx.fill();
    text('광물 X', 34, 112, '#fff', 36, 'left');
    text('겉색 · ' + ans.cn, 34, 156, '#ffd60a', 30, 'left');
    text('특성표를 보고 정체를 밝혀요', 34, 192, '#aeb8c6', 23, 'left');
    if (window.CR2) CR2.lump(cx, 510, 170, 88, MN_TINT[ans.cn] || '#cccccc', 9);
    if (this.res) text('정답: ' + ans.n, 34, 244, this.res.good ? '#7cf29a' : '#ffb4a8', 34, 'left');
    text('후보 특성표 (눌러서 고르기)', 34, 298, '#c7c7cc', 22, 'left');
    for (let i = 0; i < c.cands.length; i++) { const b = this.cand(i), s = MN_INFO[c.cands[i]], sel = this.guess === i, right = this.res && c.cands[i] === c.ans, wrong = this.res && sel && !right;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; MN_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(s.n, b.x + 14, b.y + 38, '#fff', 32, 'left');
      text('겉색 ' + s.cn + ' · 가루 ' + s.st, b.x + 14, b.y + 72, '#e4ebf3', 22, 'left');
      text('염산 거품 ' + (s.acid ? '○' : '×') + ' · 클립 ' + (s.mag ? '○' : '×'), b.x + 14, b.y + 103, '#c3cddb', 22, 'left');
      if (c.hard) text(s.hard ? '방해석에 흠집을 냄' : '방해석과 굳기 같음', b.x + 14, b.y + 132, '#c3cddb', 22, 'left'); }
    text('실험 카드 · 필요한 것만 열어요', 690, 92, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.open[b.k] || !!this.res, d = MN_CARD[b.k];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; MN_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text(d.t, b.x + 18, b.y + 37, on ? '#8cc2ff' : '#ffd60a', 26, 'left');
      text(on ? MN_VAL[b.k](ans) : d.sub, b.x + 18, b.y + 73, on ? '#fff' : '#aeaeb2', on ? 27 : 21, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.nOpen() > 0 && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; MN_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('정체 확정!', ob.x + ob.w / 2, ob.y + 62, ready ? '#fff' : '#aeaeb2', 34, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mineral = function () {
  const s = MN_STAT;
  if (!s.miss && !s.useless) return { hint: '구별에 쓸모 있는 특성을 잘 골랐어요.' };
  if (s.useless >= s.miss) return { weak: '후보가 같은 특성 고르기', hint: '겉색이 같은 광물은 결과가 서로 다른 특성을 골라야 해요. 염산과 클립은 방해석·자철석을 가릴 때만 쓸모 있어요.' };
  return { weak: '특성 결과 비교', hint: '조흔색, 염산 거품, 클립 결과를 특성표와 하나씩 맞춰 보고 맞지 않는 후보를 지워요.' };
};

const GAMES = { opn: OPG, mineral: MNG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
