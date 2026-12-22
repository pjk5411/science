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

/* ---------- 지권의 변화 2차시 · 광물 감별소 (끌어서 실험하고 담기) ----------
   이름 모르는 광물 X 를 손가락(마우스)으로 끌어 조흔판(문지르기)·염산 접시·클립 더미에 가져가 확인한 뒤, 아래 후보 상자에 담는다.
   맞히면 4 − 실험 수(1번 3점 · 2번 2점 · 3번 1점), 틀리면 −1점. 겉색이 같은 후보가 있어 「결과가 서로 다른 특성」을 골라야 점수가 남.
   상자에 특성(겉색·조흔색·염산·클립)이 적혀 있어 이름·값 암기는 필요 없음. 60초. 맨 처음 한 판은 연습(기록 없음).
   과학 약속: 조흔색 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색, 금 노란색, 황철석 검은색. 거품은 방해석, 클립은 자철석만.
   X 는 겉색 무리가 같으면 같은 모양·색으로 그려 모양으로는 맞힐 수 없음. */
const MN_STAT = { useless: 0, miss: 0, hit: 0, open: 0 };
const MN_INFO = {
  quartz: { n: '석영', cn: '밝은색', g: 'w', st: '흰색', acid: false, mag: false },
  calcite: { n: '방해석', cn: '밝은색', g: 'w', st: '흰색', acid: true, mag: false },
  feld: { n: '장석', cn: '밝은색', g: 'w', st: '흰색', acid: false, mag: false },
  biotite: { n: '흑운모', cn: '검은색', g: 'k', st: '흰색', acid: false, mag: false },
  magnetite: { n: '자철석', cn: '검은색', g: 'k', st: '검은색', acid: false, mag: true },
  hematite: { n: '적철석', cn: '검은색', g: 'k', st: '적갈색', acid: false, mag: false },
  gold: { n: '금', cn: '노란색', g: 'y', st: '노란색', acid: false, mag: false },
  pyrite: { n: '황철석', cn: '노란색', g: 'y', st: '검은색', acid: false, mag: false } };
const MN_CASES = [['magnetite', 'hematite', 'biotite'], ['quartz', 'calcite'], ['gold', 'pyrite'], ['feld', 'calcite'],
  ['quartz', 'calcite', 'magnetite', 'hematite'], ['feld', 'calcite', 'biotite', 'magnetite'], ['gold', 'pyrite', 'hematite', 'biotite']];
const MN_TINT = { k: '#36343a', y: '#dcae38', w: '#dfe4e4' };
const MN_PW = { '흰색': '#ffffff', '검은색': '#a9a9b0', '적갈색': '#f07a5e', '노란색': '#ffd45a' };
const MN_P = { x: 24, y: 96, w: 400, h: 290 }, MN_HOME = { x: 610, y: 228 }, MN_DISH = { x: 884, y: 262 }, MN_CLIP = { x: 1140, y: 268 }, MN_BY = 486, MN_BH = 228;
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="mineral"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="mineral"] .ghud,.gm[data-game="mineral"] .ghud *{font-size:30px!important}.gm[data-game="mineral"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="mineral"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="mineral"] .gnote{font-size:24px}.gm[data-game="mineral"] .gside .small{font-size:23px}' +
    '.gm[data-game="mineral"] .gb{min-height:68px;font-size:26px}.gm[data-game="mineral"].playing .ghow{display:none}' +
    '#sc-game[data-game="mineral"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mineral"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const MNG = { gate: true, id: 'mineral', n: 1, title: '광물 감별소', link: '2차시 광물의 특성',
  how: '광물 X를 끌어 실험해요. 조흔판에는 대고 문지르고, 염산 접시와 클립 더미에는 올려놓아요. 알아냈으면 아래 후보 상자에 끌어 담아요. 실험을 적게 하고 맞힐수록 점수가 커요(1번 3점 · 2번 2점 · 3번 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 겉색이 같은 검은 광물은 염산을 해도 모두 거품이 없었어요. 다음에는 결과가 서로 다른 조흔판부터 할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1290, H / 724); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1290 * k) / 2) / k, y: (q.y - (H - 724 * k) / 2) / k }; },
  boxes() { const n = this.cs.cands.length, w = (1266 - (n - 1) * 12) / n; return this.cs.cands.map((c, i) => ({ x: 12 + i * (w + 12), y: MN_BY, w, h: MN_BH, c })); },
  mkLayer() { if (!this.layer) { this.layer = document.createElement('canvas'); this.layer.width = MN_P.w * 2; this.layer.height = MN_P.h * 2; } },
  cover() {
    /* 시작 전: 실험대를 미리 보여 줌 (어느 광물인지 단서는 없음) */
    this.mkLayer(); this.layer.getContext('2d').setTransform(1, 0, 0, 1, 0, 0); this.layer.getContext('2d').clearRect(0, 0, this.layer.width, this.layer.height);
    this.cs = { cands: MN_CASES[0], ans: 'magnetite' }; this.open = {}; this.res = null; this.act = null; this.drag = null; this.stuck = false; this.picked = -1; this.clock = 0; this.m = { x: MN_HOME.x, y: MN_HOME.y };
    this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.88)'; cx.beginPath(); cx.roundRect(305, 180, 680, 210, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    cx.textAlign = 'center'; cx.fillStyle = '#fff'; cx.font = '900 76px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('광물 감별소', 645, 282);
    cx.fillStyle = '#ffd60a'; cx.font = '800 34px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('시작하기를 누르면 시간이 흘러요', 645, 348);
    cx.restore();
  },
  init() {
    this.prac = !MNG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; MN_STAT.useless = 0; MN_STAT.miss = 0; MN_STAT.hit = 0; MN_STAT.open = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.bag = []; this.last = ''; this.clock = 0;
    this.mkLayer();
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 광물 X를 끌어 실험 도구에 가져가 봐요.' : '실험을 적게 할수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.clock += dt;
      this.tick(dt);
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.drag = null; this.draw(); finish(this.score, '감별한 광물 ' + this.hit + '개' + (this.hit ? ' · 평균 실험 ' + (this.opened / this.hit).toFixed(1) + '번' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (MNG._pracDone) return; MNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let cands;
    if (this.prac) cands = MN_CASES[0].slice();
    else { if (!this.bag.length) this.bag = MN_CASES.slice().sort(() => Math.random() - .5); cands = this.bag.pop().slice(); }
    cands.sort(() => Math.random() - .5);
    let ans, tries = 0; do { ans = cands[Math.floor(Math.random() * cands.length)]; tries++; } while (ans === this.last && tries < 8); this.last = ans;
    this.cs = { cands, ans };
    this.round++; this.open = {}; this.res = null; this.pause = 0; this.m = { x: MN_HOME.x, y: MN_HOME.y }; this.drag = null; this.act = null; this.len = 0; this.stuck = false; this.picked = -1;
    const lc = this.layer.getContext('2d'); lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, this.layer.width, this.layer.height); lc.setTransform(2, 0, 0, 2, 0, 0);
  },
  nOpen() { return Object.keys(this.open).length; },
  useful(k) { const g = MN_INFO[this.cs.ans].g, L = this.cs.cands.filter((c) => MN_INFO[c].g === g).map((c) => MN_INFO[c][k]); return L.some((x) => x !== L[0]); },
  record(k) {
    if (this.open[k]) return; this.open[k] = true; const s = MN_INFO[this.cs.ans];
    msg(k === 'st' ? '가루 색이 ' + s.st + '이에요.' : k === 'acid' ? (s.acid ? '거품이 생겨요!' : '거품이 생기지 않아요.') : (s.mag ? '클립이 달라붙어요!' : '클립이 붙지 않아요.'), '');
  },
  tick(dt) {
    if (this.act) { const a = this.act; a.t += dt;
      if (a.k === 'acid' && a.t > .45) this.record('acid');
      if (a.k === 'mag' && a.t > .3) { this.record('mag'); if (MN_INFO[this.cs.ans].mag) this.stuck = true; }
      if (a.t > (a.k === 'acid' ? 1.6 : 1)) this.act = null; }
    else if (!this.drag && !this.res) { this.m.x += (MN_HOME.x - this.m.x) * Math.min(1, dt * 9); this.m.y += (MN_HOME.y - this.m.y) * Math.min(1, dt * 9); }
  },
  onPlate(x, y) { return x > MN_P.x + 12 && x < MN_P.x + MN_P.w - 12 && y > MN_P.y + 12 && y < MN_P.y + MN_P.h - 12; },
  submit(i) {
    const b = this.boxes()[i];
    if (!this.nOpen()) { msg('먼저 실험을 한 가지 이상 해요.', 'no'); return; }
    const n = this.nOpen(), good = b.c === this.cs.ans, gain = good ? Math.max(1, 4 - n) : -1, anyUseless = Object.keys(this.open).some((k) => !this.useful(k));
    this.res = { good, gain }; this.picked = i; this.m = { x: b.x + 40, y: b.y + 34 };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += n; MN_STAT.hit++; MN_STAT.open += n; } else MN_STAT.miss++; if (anyUseless) MN_STAT.useless++; }
    const why = good ? '' : (Object.keys(this.open).every((k) => !this.useful(k)) ? '한 실험은 겉색이 같은 후보가 모두 같은 결과예요. 상자에서 값이 서로 다른 특성을 골라요.' : '실험 결과와 상자의 특성을 하나씩 비교해 봐요.');
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + why, good ? 'ok' : 'no');
    this.pause = good ? 1.8 : 3.6;
  },
  down(e) {
    if (this.done || this.res || this.act) return; const p = this.p(e);
    if (Math.hypot(p.x - this.m.x, p.y - this.m.y) > 120) return;
    this.drag = { dx: this.m.x - p.x, dy: this.m.y - p.y, px: null, py: null };
  },
  move(e) {
    const d = this.drag; if (!d || this.done || this.res) return; const p = this.p(e);
    this.m.x = Math.max(60, Math.min(1230, p.x + d.dx)); this.m.y = Math.max(96, Math.min(660, p.y + d.dy));
    const tx = this.m.x, ty = this.m.y + 46;
    if (this.onPlate(tx, ty)) {
      if (d.px != null) { const L = Math.hypot(tx - d.px, ty - d.py);
        if (L > 4) { if (window.CR2) CR2.powder(this.layer.getContext('2d'), d.px - MN_P.x, d.py - MN_P.y, tx - MN_P.x, ty - MN_P.y, this.cs.ans, Math.floor(this.len) % 97 + 3); this.len += L; d.px = tx; d.py = ty; if (this.len > 130) this.record('st'); } }
      else { d.px = tx; d.py = ty; }
    } else d.px = null;
  },
  up() {
    const d = this.drag; if (!d) return; this.drag = null; if (this.done || this.res) return;
    const x = this.m.x, y = this.m.y;
    if (y > MN_BY - 40) { const B = this.boxes(); for (let i = 0; i < B.length; i++) if (x >= B[i].x - 6 && x <= B[i].x + B[i].w + 6) { this.submit(i); return; } }
    if (Math.hypot(x - MN_DISH.x, y - MN_DISH.y) < 135) { this.m = { x: MN_DISH.x, y: MN_DISH.y - 6 }; this.act = { k: 'acid', t: 0 }; return; }
    if (x > 1010 && y < 430) { this.m = { x: MN_CLIP.x, y: MN_CLIP.y - 20 }; this.act = { k: 'mag', t: 0 }; return; }
    if (this.onPlate(x, y + 46) && !this.open.st) msg('조흔판에 댄 채로 끌어 문질러요.', '');
  },
  draw(still) {
    const k = this.k(), R = window.CR2, c = this.cs; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    const box = (x, y, w, h, r, f) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); if (f) { cx.fillStyle = f; cx.fill(); } };
    const lbl = (t, x, y, col, px) => { cx.fillStyle = col; cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; cx.textAlign = 'center'; cx.fillText(t, x, y); };
    const chip = (t, x, y, col, px) => { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const w = cx.measureText(t).width + 30; box(x - w / 2, y - px * .98, w, px * 1.42, px * .7, 'rgba(8,12,18,.84)'); lbl(t, x, y, col, px); };
    const rnd = (i, a) => Math.abs(Math.sin(i * a) * 43758.5) % 1;
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '광물 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    let g;
    if (R) cx.drawImage(R.texture('wood', 645, 236, 7), 0, 0, 1290, 472); else box(0, 0, 1290, 472, 0, '#5a3f28');
    g = cx.createRadialGradient(610, 230, 80, 645, 230, 720); g.addColorStop(0, 'rgba(255,235,200,.12)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); cx.fillStyle = g; cx.fillRect(0, 0, 1290, 472);
    g = cx.createLinearGradient(0, 472, 0, 724); g.addColorStop(0, '#152131'); g.addColorStop(1, '#0a111b'); cx.fillStyle = g; cx.fillRect(0, 472, 1290, 252); cx.fillStyle = 'rgba(255,230,190,.35)'; cx.fillRect(0, 470, 1290, 3);
    const s = MN_INFO[c.ans], a = this.act;
    /* 조흔판 */
    if (R) R.plate(cx, MN_P.x, MN_P.y, MN_P.w, MN_P.h); else box(MN_P.x, MN_P.y, MN_P.w, MN_P.h, 22, '#ddd8ca');
    cx.drawImage(this.layer, MN_P.x, MN_P.y, MN_P.w, MN_P.h); chip('조흔판 · 문지르기', 224, 426, '#fff', 28);
    /* 염산 접시 */
    const DX = MN_DISH.x, DY = MN_DISH.y;
    cx.fillStyle = 'rgba(0,0,0,.4)'; cx.beginPath(); cx.ellipse(DX + 10, DY + 74, 122, 40, 0, 0, 6.2832); cx.fill();
    g = cx.createRadialGradient(DX - 30, DY + 30, 10, DX, DY + 50, 130); g.addColorStop(0, 'rgba(235,248,255,.55)'); g.addColorStop(1, 'rgba(150,190,220,.25)'); cx.fillStyle = g; cx.beginPath(); cx.ellipse(DX, DY + 56, 118, 48, 0, 0, 6.2832); cx.fill();
    cx.strokeStyle = 'rgba(235,248,255,.95)'; cx.lineWidth = 4; cx.stroke(); cx.lineWidth = 2; cx.beginPath(); cx.ellipse(DX, DY + 50, 100, 36, 0, 0, 6.2832); cx.stroke();
    chip('묽은 염산', DX, 426, '#ffcfc6', 28);
    /* 클립 더미 */
    if (R) for (let i = 1; i < 46; i++) R.clip(cx, MN_CLIP.x - 100 + rnd(i, 12.9898) * 200, MN_CLIP.y + 26 + rnd(i, 78.233) * 90, rnd(i, 39.425) * 6.28, 1.5);
    chip('클립 더미', MN_CLIP.x, 426, '#cfe4ff', 28);
    /* 후보 상자 */
    this.boxes().forEach((b, i) => {
      const o = MN_INFO[b.c], right = this.res && b.c === c.ans, wrong = this.res && this.picked === i && !right;
      const hov = this.drag && this.m.y > MN_BY - 40 && this.m.x >= b.x - 6 && this.m.x <= b.x + b.w + 6;
      g = cx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, right ? '#2b6a40' : wrong ? '#6a2b2b' : '#8a5f38'); g.addColorStop(1, right ? '#183a25' : wrong ? '#3c1a1a' : '#4a3019'); box(b.x, b.y, b.w, b.h, 16, g);
      cx.strokeStyle = hov ? '#ffd60a' : right ? '#7cf29a' : wrong ? '#ff8a80' : 'rgba(255,230,190,.45)'; cx.lineWidth = hov || right || wrong ? 6 : 2.5; cx.stroke();
      box(b.x + 10, b.y + 62, b.w - 20, b.h - 72, 12, 'rgba(5,9,15,.76)');
      const mx = b.x + b.w / 2, fs = b.w < 340 ? 28 : 31;
      lbl(o.n + ' 상자', mx, b.y + 46, '#fff', 36);
      lbl('겉색 ' + o.cn, mx, b.y + 98, '#dbe3ec', fs);
      lbl('조흔색 ' + o.st, mx, b.y + 137, MN_PW[o.st], fs);
      lbl('염산 거품 ' + (o.acid ? '○' : '×'), mx, b.y + 176, '#ffcfc6', fs);
      lbl('클립 ' + (o.mag ? '○' : '×'), mx, b.y + 215, '#cfe4ff', fs);
    });
    /* 광물 X */
    if (!this.res) { chip('광물 X', MN_HOME.x, 98, '#ffd60a', 36); chip('겉색 · ' + s.cn, MN_HOME.x, 372, '#fff', 30); }
    const size = this.res ? 30 : this.drag && this.m.y > MN_BY - 60 ? 56 : 84;
    if (!this.drag && !this.res && !a) { cx.strokeStyle = 'rgba(255,214,10,' + (.45 + .35 * Math.sin(this.clock * 4)) + ')'; cx.lineWidth = 4; cx.setLineDash([12, 10]); cx.beginPath(); cx.ellipse(MN_HOME.x, MN_HOME.y + 80, 108, 28, 0, 0, 6.2832); cx.stroke(); cx.setLineDash([]); }
    /* 스포이트 */
    const dy = a && a.k === 'acid' ? 140 : 116;
    g = cx.createLinearGradient(DX - 20, 0, DX + 20, 0); g.addColorStop(0, '#7d1f16'); g.addColorStop(.4, '#e65a47'); g.addColorStop(1, '#8e241a'); box(DX - 18, dy - 66, 36, 40, 16, g); box(DX - 22, dy - 28, 44, 13, 4, '#2b333d');
    cx.fillStyle = 'rgba(215,235,255,.28)'; cx.strokeStyle = 'rgba(235,245,255,.95)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(DX - 11, dy - 15); cx.lineTo(DX - 11, dy + 24); cx.lineTo(DX - 3, dy + 46); cx.lineTo(DX + 3, dy + 46); cx.lineTo(DX + 11, dy + 24); cx.lineTo(DX + 11, dy - 15); cx.closePath(); cx.fill(); cx.stroke();
    if (R) R.lump(cx, this.m.x, this.m.y, size, MN_TINT[s.g], 9);
    if (this.stuck && R && !this.res) for (let i = 0; i < 9; i++) { const an = .15 + i * .34; R.clip(cx, this.m.x + Math.cos(an) * size * .86, this.m.y + Math.sin(an) * size * .7, an, 1.4); }
    if (a && a.k === 'acid') {
      if (a.t < .3) { cx.fillStyle = 'rgba(200,235,255,.95)'; cx.beginPath(); cx.arc(DX, dy + 52 + a.t * 90, 9, 0, 6.2832); cx.fill(); }
      else if (s.acid) for (let i = 1; i < 32; i++) { const h1 = rnd(i, 12.9898), u = (a.t * 1.3 + h1) % 1, bx = DX + (rnd(i, 7.31) - .5) * 130, by = DY - 30 - u * 84, r = 3 + 8 * h1; cx.fillStyle = 'rgba(225,243,255,' + (.5 * (1 - u)) + ')'; cx.strokeStyle = 'rgba(255,255,255,' + (1 - u) + ')'; cx.lineWidth = 2.4; cx.beginPath(); cx.arc(bx, by, r, 0, 6.2832); cx.fill(); cx.stroke(); }
      if (a.t > .45) chip(s.acid ? '거품 ○' : '거품 ×', DX, 98, s.acid ? '#7cf29a' : '#fff', 32);
    }
    if (a && a.k === 'mag' && a.t > .3) chip(s.mag ? '클립 ○' : '클립 ×', MN_CLIP.x, 118, s.mag ? '#7cf29a' : '#fff', 32);
    /* 관찰 메모 */
    const L = []; if (this.open.st) L.push('가루 색 ' + s.st); if (this.open.acid) L.push('염산 거품 ' + (s.acid ? '○' : '×')); if (this.open.mag) L.push('클립 ' + (s.mag ? '○' : '×'));
    const memo = still === true ? '광물 X를 도구로 끌어가 실험해요' : this.res ? '광물 X는 ' + s.n + (this.res.good ? ' · 정답!' : (c.ans === 'biotite' ? '였어요' : '이었어요')) : L.length ? '관찰 메모 · ' + L.join(' · ') : '광물 X를 도구로 끌어가 실험해요';
    chip(memo, 645, 462, this.res ? (this.res.good ? '#7cf29a' : '#ffb4a8') : '#ffd60a', 29);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mineral = function () {
  const s = MN_STAT;
  if (!s.miss && !s.useless) return { hint: '구별에 쓸모 있는 특성을 잘 골랐어요.' };
  if (s.useless >= s.miss) return { weak: '후보가 다른 특성 고르기', hint: '겉색이 같은 광물은 결과가 서로 다른 실험을 골라야 해요. 염산과 클립은 방해석·자철석을 가릴 때 쓸모 있어요.' };
  return { weak: '특성 결과 비교', hint: '조흔색, 염산 거품, 클립 결과를 상자의 특성과 하나씩 맞춰 봐요.' };
};

const GAMES = { opn: OPG, mineral: MNG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
