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
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + OP_TEAM[this.team] + ' ' + OP_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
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

/* ---------- 지권의 변화 3차시 · 암석 주문 제작소 (손맛 조준: 꾹 눌러 마그마를 올리고, 알맞은 깊이에서 손을 떼기) ----------
   주문서의 암석(사진·돋보기 또는 이름·장소)을 보고, 두 마그마 방(㉠ 어두운 광물 많음 · ㉡ 밝은 광물 많음) 중 하나를 꾹 누르면
   마그마가 지하에서 위로 올라온다. 손을 뗀 깊이에서 식어 암석이 만들어진다(지표까지 올라오면 용암이 되어 분출).
   색(어느 방)과 식은 곳(어느 깊이)을 둘 다 맞혀야 3점. 화산암 주문의 「구멍」만 다르면 2점, 색이나 결정 크기가 틀리면 0점.
   60초. 맨 처음 한 장은 연습(기록 없음). 과학 약속: 마그마는 아래에서 위로 올라옴. 결정 크기는 식는 깊이(빠르기), 색은 광물에 따라.
   지표 부근·지표 = 화산암(현무암·유문암), 지하 깊은 곳 = 심성암(반려암·화강암). 중간 깊이는 중간 크기라 주문에 없음.
   깊이·시간·결정 크기는 과장. */
const IG_STAT = { color: 0, size: 0, hole: 0, hit: 0 };
const IG_NAME = { basalt: '현무암', gabbro: '반려암', rhyolite: '유문암', granite: '화강암' };
const IG_ORDERS = [
  { id: 'p-bh', r: 'basalt', pores: true, show: 'photo' }, { id: 'p-b', r: 'basalt', pores: false, show: 'photo' },
  { id: 'p-r', r: 'rhyolite', show: 'photo' }, { id: 'p-g', r: 'gabbro', show: 'photo' }, { id: 'p-gr', r: 'granite', show: 'photo' },
  { id: 'n-gr', r: 'granite', show: 'name', text: ['화강암'] }, { id: 'n-ga', r: 'gabbro', show: 'name', text: ['반려암'] },
  { id: 'n-rh', r: 'rhyolite', show: 'name', text: ['유문암'] }, { id: 'n-ba', r: 'basalt', show: 'name', text: ['현무암'] },
  { id: 't-jj', r: 'basalt', pores: true, show: 'name', text: ['제주도 바닷가의', '구멍 난 검은 돌'] },
  { id: 't-bh', r: 'granite', show: 'name', text: ['북한산의', '밝은 바위'] },
  { id: 't-dk', r: 'gabbro', show: 'name', text: ['어두운색', '심성암'] },
  { id: 't-lt', r: 'rhyolite', show: 'name', text: ['밝은색', '화산암'] }];
const IG_GY = 176, IG_BOT = 596, IG_VENT = { dark: 556, light: 836 }, IG_X0 = 396, IG_X1 = 996;
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="igneous"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="igneous"] .ghud,.gm[data-game="igneous"] .ghud *{font-size:30px!important}.gm[data-game="igneous"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="igneous"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="igneous"] .gnote{font-size:24px}.gm[data-game="igneous"] .gside .small{font-size:23px}' +
    '.gm[data-game="igneous"] .gb{min-height:68px;font-size:26px}.gm[data-game="igneous"].playing .ghow{display:none}' +
    '#sc-game[data-game="igneous"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="igneous"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const IGG = { gate: true, id: 'igneous', n: 1, title: '암석 주문 제작소', link: '3차시 화성암',
  how: '주문서의 암석을 만들어요. 마그마 방 ㉠·㉡ 가운데 하나를 꾹 누르면 마그마가 올라오고, 손을 떼면 그곳에서 식어요. 지표까지 올라오면 용암이 분출해요. 색과 결정 크기를 모두 맞히면 3점, 구멍만 다르면 2점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 깊이·시간·결정 크기는 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 결정이 큰 암석 주문은 지하 깊은 곳에서 손을 떼야 했어요. 색은 마그마 방을 고를 때 정해졌어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1290, H / 724); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1290 * k) / 2) / k, y: (q.y - (H - 724 * k) / 2) / k }; },
  cover() {
    this.clock = 0; this.ord = null; this.run = null; this.res = null; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.9)'; cx.beginPath(); cx.roundRect(305, 232, 680, 210, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    cx.textAlign = 'center'; cx.fillStyle = '#fff'; cx.font = '900 70px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('암석 주문 제작소', 645, 332);
    cx.fillStyle = '#ffd60a'; cx.font = '800 34px "Pretendard Variable",Pretendard,sans-serif'; cx.fillText('시작하기를 누르면 시간이 흘러요', 645, 400);
    cx.restore();
  },
  init() {
    this.prac = !IGG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; IG_STAT.color = 0; IG_STAT.size = 0; IG_STAT.hole = 0; IG_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.bag = []; this.clock = 0;
    this.newOrder(); msg(this.prac ? '연습이에요(기록 없음). 마그마 방을 꾹 눌렀다가 알맞은 곳에서 손을 떼요.' : '색과 깊이를 함께 맞혀요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.clock += dt;
      this.tick(Math.min(dt, .1));
      if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newOrder(); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.run = null; this.draw(); finish(this.score, '주문대로 만든 암석 ' + this.hit + '개 · 주문 ' + (this.res ? this.round : this.round - 1) + '장'); return false; } }
      this.draw(); });
  },
  endPrac() { if (IGG._pracDone) return; IGG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newOrder() {
    if (this.prac) this.ord = IG_ORDERS[4];
    else { if (!this.bag.length) { const a = IG_ORDERS.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } this.bag = a; } this.ord = this.bag.pop(); }
    this.round++; this.run = null; this.res = null; this.pause = 0; this.speed = .9 + Math.random() * .3;
  },
  zone(d) { return d < .09 ? 'lava' : d < .3 ? 'near' : d < .66 ? 'mid' : 'deep'; },
  grain(d) { let u = Math.max(0, Math.min(1, (d - .14) / .62)); u = u * u * (3 - 2 * u); return .026 + (.15 - .026) * u; },
  tick(dt) {
    const r = this.run; if (!r) return;
    if (r.hold) { r.t += dt * this.speed; r.d = Math.max(0, 1 - (.25 * r.t + .08 * r.t * r.t)); if (r.d <= 0) this.release(); }
    else if (!this.res) { r.cool += dt; if (r.cool > .75) this.judge(); }
  },
  down(e) {
    if (this.done || this.res || this.run) return; const p = this.p(e);
    for (const k of ['dark', 'light']) if (Math.abs(p.x - IG_VENT[k]) < 140 && p.y > 470) { this.run = { k, hold: true, t: 0, d: 1, cool: 0 }; msg('손을 떼면 그곳에서 식어요', ''); return; }
    msg('아래의 마그마 방 ㉠ 또는 ㉡을 꾹 눌러요', 'no');
  },
  move() {},
  up() { this.release(); },
  release() { const r = this.run; if (!r || !r.hold) return; r.hold = false; r.cool = 0; },
  judge() {
    const r = this.run, o = this.ord, z = this.zone(r.d), type = r.k === 'dark' ? (this.grain(r.d) < .045 ? 'basalt' : 'gabbro') : (this.grain(r.d) < .045 ? 'rhyolite' : 'granite');
    const wantColor = (o.r === 'basalt' || o.r === 'gabbro') ? 'dark' : 'light', wantSmall = (o.r === 'basalt' || o.r === 'rhyolite');
    const colorOk = r.k === wantColor, sizeOk = wantSmall ? (z === 'lava' || z === 'near') : z === 'deep';
    const pores = z === 'lava' && r.k === 'dark', holeOk = o.r !== 'basalt' || o.pores === undefined || pores === o.pores;
    const gain = !colorOk || !sizeOk ? 0 : holeOk ? 3 : 2;
    let why = '';
    if (!colorOk) why = '색이 달라요. 색은 마그마 속 광물에 따라 정해져요.';
    else if (z === 'mid') why = '결정이 중간 크기예요. ' + (wantSmall ? '더 위에서' : '더 아래에서') + ' 식혀요.';
    else if (!sizeOk) why = wantSmall ? '결정이 커요. 작은 결정은 지표 가까이에서 빨리 식혀요.' : '결정이 작아요. 큰 결정은 깊은 곳에서 천천히 식혀요.';
    else if (!holeOk) why = o.pores ? '구멍은 용암이 지표로 나와 가스가 빠질 때 생겨요.' : '구멍이 없으려면 지표로 나오기 전 땅속에서 식혀요.';
    this.res = { gain, colorOk, sizeOk, type, pores, z, cs: this.grain(r.d) };
    if (!this.prac) { this.score += gain; if (gain >= 2) this.hit++; if (gain === 3) IG_STAT.hit++; else if (!colorOk) IG_STAT.color++; else if (!sizeOk) IG_STAT.size++; else IG_STAT.hole++; }
    msg(gain === 3 ? '주문대로예요! ' + (this.prac ? '' : '+3점') : (gain === 2 ? '거의 맞았어요 ' + (this.prac ? '' : '+2점') + ' · ' : '아쉬워요. ') + why, gain ? 'ok' : 'no');
    this.res.why = why; this.pause = gain === 3 ? 1.5 : 3;
  },
  draw(still) {
    const k = this.k(), A = window.CRA, R = window.CR3, o = this.ord, r = this.run, res = this.res, T = this.clock || 0;
    cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1290 * k) / 2, (H - 724 * k) / 2); cx.scale(k, k);
    const font = (px, wt) => (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,sans-serif';
    const box = (x, y, w, h, rd, f) => { cx.beginPath(); cx.roundRect(x, y, w, h, rd); if (f) { cx.fillStyle = f; cx.fill(); } };
    const lbl = (t, x, y, col, px, wt) => { cx.fillStyle = col; cx.font = font(px, wt); cx.textAlign = 'center'; cx.fillText(t, x, y); };
    const chip = (t, x, y, col, px) => { cx.font = font(px); const w = cx.measureText(t).width + 30; box(x - w / 2, y - px * .98, w, px * 1.42, px * .7, 'rgba(8,12,18,.86)'); lbl(t, x, y, col, px); };
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1290, 724);
    /* ----- 가운데: 땅속 단면 ----- */
    const X0 = IG_X0, X1 = IG_X1, WW = X1 - X0;
    cx.save(); cx.beginPath(); cx.rect(X0, 0, WW, 724); cx.clip();
    if (A) { A.sky(cx, X0, 0, WW, IG_GY, T); A.cloud(cx, X0 + 80 + (T * 4) % 40, 78, .4, 3); A.cloud(cx, X0 + 500 + (T * 3) % 30, 96, .34, 5); }
    if (R) { R.crust(cx, X0, IG_GY, WW, 724 - IG_GY); R.grass(cx, X0, IG_GY, WW, 4); }
    let hg = cx.createLinearGradient(0, IG_GY, 0, 724); hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(255,90,20,.32)'); cx.fillStyle = hg; cx.fillRect(X0, IG_GY, WW, 724 - IG_GY);
    for (const key of ['dark', 'light']) {
      const vx = IG_VENT[key], mine = r && r.k === key, d = mine ? r.d : 1, y = IG_GY + d * (IG_BOT - IG_GY), erupt = mine && !r.hold && this.zone(d) === 'lava';
      if (R) R.mound(cx, vx, IG_GY - 96, 270, 100, T, erupt);
      if (R) { cx.save(); cx.beginPath(); cx.moveTo(vx - 6, IG_GY - 72); cx.lineTo(vx + 6, IG_GY - 72); cx.lineTo(vx + 14, 640); cx.lineTo(vx - 14, 640); cx.closePath(); cx.clip(); cx.globalAlpha = .55; cx.drawImage(R.magmaTex(), vx - 90, IG_GY - 80, 180, 600); cx.restore(); }
      /* 마그마 방 */
      if (R) R.magma(cx, vx, 650, 118, 52, T, { seed: key === 'dark' ? 6 : 9 });
      box(vx - 112, 628, 224, 72, 16, key === 'dark' ? 'rgba(36,48,40,.93)' : 'rgba(122,92,70,.93)'); cx.strokeStyle = mine ? '#ffd60a' : 'rgba(255,235,210,.8)'; cx.lineWidth = mine ? 6 : 3; cx.stroke();
      lbl(key === 'dark' ? '마그마 ㉠' : '마그마 ㉡', vx, 660, '#fff', 30, 900); lbl(key === 'dark' ? '어두운 광물 많음' : '밝은 광물 많음', vx, 690, '#ffe9cf', 22);
      /* 올라오는 마그마 · 식은 암석 */
      if (mine) {
        if (!r.hold && this.zone(d) === 'lava') {
          cx.save(); cx.beginPath(); cx.moveTo(vx + 4, IG_GY - 74); cx.bezierCurveTo(vx + 30, IG_GY - 40, vx + 50, IG_GY - 12, vx + 96, IG_GY - 8); cx.quadraticCurveTo(vx + 150, IG_GY - 20, vx + 150, IG_GY + 8); cx.quadraticCurveTo(vx + 40, IG_GY + 22, vx - 110, IG_GY + 8); cx.quadraticCurveTo(vx - 80, IG_GY - 18, vx - 40, IG_GY - 8); cx.quadraticCurveTo(vx - 20, IG_GY - 34, vx - 4, IG_GY - 74); cx.closePath(); cx.clip();
          if (R) { cx.drawImage(R.magmaTex(), vx - 140 + (T * 10) % 30, IG_GY - 90, 320, 120); if (res) { cx.globalAlpha = .92; cx.drawImage(R.flat(res.type, res.pores, 10, 360, 140, 2.6, res.cs), vx - 130, IG_GY - 80, 300, 106); } } cx.restore();
        } else if (R) {
          if (res) { cx.save(); R.blob(cx, vx, y, 92, 46, 0, 2); cx.clip(); cx.drawImage(R.flat(res.type, false, 10, 300, 160, 2.0, res.cs), vx - 106, y - 56, 212, 112); const sh = cx.createRadialGradient(vx - 26, y - 20, 6, vx, y, 100); sh.addColorStop(0, 'rgba(255,255,255,.14)'); sh.addColorStop(1, 'rgba(0,0,0,.5)'); cx.fillStyle = sh; cx.fillRect(vx - 110, y - 60, 220, 120); cx.restore(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; R.blob(cx, vx, y, 92, 46, 0, 2); cx.stroke(); }
          else R.magma(cx, vx, y, 92, 46, T, { seed: 2, hot: r.hold ? 1 : 1 - r.cool });
        }
      }
    }
    /* 깊이 이름 (결정 크기는 적지 않음) */
    cx.setLineDash([10, 10]); cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 2;
    for (const d of [.3, .66]) { cx.beginPath(); cx.moveTo(X0, IG_GY + d * (IG_BOT - IG_GY)); cx.lineTo(X1, IG_GY + d * (IG_BOT - IG_GY)); cx.stroke(); }
    cx.setLineDash([]);
    chip('지표', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY - 14, '#fff', 24);
    chip('지하 얕은 곳', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY + 70, '#ffe9cf', 24);
    chip('중간 깊이', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY + 208, '#ffe9cf', 24);
    chip('지하 깊은 곳', (IG_VENT.dark + IG_VENT.light) / 2, IG_GY + 366, '#ffe9cf', 24);
    if (!r && !res && still !== true) chip('▲ 꾹 누르기', (IG_VENT.dark + IG_VENT.light) / 2, 612, '#ffd60a', 26);
    cx.restore();
    /* ----- 왼쪽: 주문서 ----- */
    box(12, 76, 372, 636, 20, '#efe3c6'); box(24, 88, 348, 612, 14); cx.strokeStyle = 'rgba(110,80,40,.45)'; cx.lineWidth = 2; cx.stroke();
    lbl(o ? '주문서 ' + this.round : '주문서', 198, 138, '#3a2a14', 40, 900);
    if (o && R) {
      if (o.show === 'photo') {
        R.rock(cx, 198, 262, 112, o.r, { pores: !!o.pores, seed: 9 });
        R.lens(cx, 198, 516, 118, o.r, { pores: !!o.pores, seed: 9 }); R.ring(cx, 198, 516, 120);
        lbl('돋보기로 본 모습', 198, 676, '#3a2a14', 28);
      } else {
        const t = o.text; lbl('이 암석을 만들어 주세요', 198, 228, '#7a5a2c', 27);
        const fs = t[0].length > 7 || (t[1] || '').length > 7 ? 38 : 54;
        t.forEach((s, i) => lbl(s, 198, (t.length === 1 ? 408 : 374) + i * 66, '#2a1c0c', t.length === 1 ? 72 : fs, 900));
        lbl('색과 결정 크기를 떠올려요', 198, 560, '#7a5a2c', 27);
      }
    } else lbl('주문을 기다려요', 198, 380, '#7a5a2c', 32);
    /* ----- 오른쪽: 만든 암석 ----- */
    box(1008, 76, 270, 636, 20, '#172332');
    lbl('만든 암석', 1143, 134, '#dfe8f2', 34, 900);
    if (res && R) {
      R.rock(cx, 1143, 236, 92, res.type, { pores: res.pores, seed: 9, cs: res.cs });
      R.lens(cx, 1143, 420, 92, res.type, { pores: res.pores, seed: 9, cs: res.cs }); R.ring(cx, 1143, 420, 94);
      lbl(res.z === 'mid' ? '중간 크기 결정' : IG_NAME[res.type], 1143, 566, '#fff', res.z === 'mid' ? 30 : 40, 900);
      lbl('색 ' + (res.colorOk ? '○' : '×') + '   결정 ' + (res.sizeOk ? '○' : '×'), 1143, 618, res.colorOk && res.sizeOk ? '#7cf29a' : '#ffb4a8', 32);
      lbl(res.gain ? (res.gain === 3 ? '딱 맞아요!' : '구멍이 달라요') : '다음 주문에서!', 1143, 676, res.gain === 3 ? '#ffd60a' : '#dfe8f2', 32, 900);
    } else {
      cx.fillStyle = '#0d1520'; cx.beginPath(); cx.arc(1143, 336, 96, 0, 6.2832); cx.fill(); lbl('?', 1143, 368, '#5d6b7a', 92, 900);
      lbl(r ? (r.hold ? '올라오는 중…' : '식는 중…') : '아직 없어요', 1143, 490, '#8593a3', 28);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.igneous = function () {
  const s = IG_STAT;
  if (!s.color && !s.size && !s.hole) return { hint: '색과 결정 크기를 따로 잘 판단했어요.' };
  if (s.size >= s.color && s.size >= s.hole) return { weak: '식는 깊이와 결정 크기', hint: '결정이 큰 암석은 깊은 곳에서 천천히, 작은 암석은 지표 가까이에서 빨리 식어요.' };
  if (s.color >= s.hole) return { weak: '광물과 암석의 색', hint: '암석의 색은 식는 빠르기가 아니라 마그마 속 광물에 따라 정해져요.' };
  return { weak: '현무암의 구멍', hint: '구멍은 용암이 지표로 나와 가스가 빠질 때 생겨요.' };
};

/* ---------- 지권의 변화 4차시 · 지층 절벽 오르기 (확신 걸기) ----------
   왼쪽 줄무늬 절벽에서 깃발 위의 층(1·2·3층)을 눌러 「몇 층을 걸지」 먼저 정하고, 오른쪽 문제의 답을 누름.
   맞으면 건 만큼 올라가고(1·2·3층), 틀리면 건 것보다 하나 적게 미끄러짐(0·1·2층). 땅 아래로는 안 내려감. 기록 = 올라간 높이(층).
   문제: 알갱이 크기(역암·사암·이암) / 석회암 / 쌓이는 곳 / 만들어지는 과정 / 줄무늬와 흔적. 그림에는 이름을 적지 않음.
   60초, 맨 처음 두 문제는 연습(기록 없음). 3차시(손맛 조준)와 다른 방식.
   과학 약속: 흐르는 물에서 큰 알갱이가 가까이, 작은 알갱이가 멀리 쌓임. 석회암은 크기로 나누지 않음. 다져짐은 위에 쌓인 퇴적물의 무게. */
const CL_STAT = { size: 0, sizex: 0, lime: 0, limex: 0, place: 0, placex: 0, proc: 0, procx: 0, trace: 0, tracex: 0 };
const CL_SC = [
  { k: 'size', pic: 'cong', q: '이 암석의 이름은?', o: ['역암', '사암', '이암'], a: 0, why: '자갈이 섞여 있어요. 역암이에요.' },
  { k: 'size', pic: 'sandstone', q: '이 암석의 이름은?', o: ['역암', '사암', '이암'], a: 1, why: '주로 모래 알갱이로 되어 있어요. 사암이에요.' },
  { k: 'size', pic: 'redsand', q: '색이 붉은 이 암석의 이름은?', o: ['역암', '사암', '이암'], a: 1, why: '색이 달라도 주로 모래가 굳었으면 사암이에요.' },
  { k: 'size', pic: 'mudstone', q: '묽은 염산에 거품이 없는 이 암석은?', o: ['역암', '사암', '이암'], a: 2, why: '낱알이 안 보일 만큼 작은 진흙이 굳은 이암이에요.' },
  { k: 'lime', pic: 'acid', q: '묽은 염산을 떨어뜨렸어요. 이 암석은?', o: ['이암', '석회암', '사암'], a: 1, why: '거품(이산화 탄소)이 생기는 석회암이에요.' },
  { k: 'lime', pic: 'limestone', q: '석회암을 이루는 것은?', o: ['식은 마그마', '석회질 물질·조개껍데기', '큰 자갈'], a: 1, why: '바닷물 속 석회질 물질이나 조개껍데기 등이 쌓여 굳어요.' },
  { k: 'lime', pic: 'three', q: '알갱이 크기로 나누지 않는 암석은?', o: ['역암', '석회암', '이암'], a: 1, why: '석회암은 알갱이 크기가 아니라 이루는 물질로 구별해요.' },
  { k: 'place', pic: 'map0', q: '★ 자리에 주로 쌓이는 것은?', o: ['자갈', '모래', '진흙'], a: 0, why: '큰 알갱이는 빨리 가라앉아 강어귀 가까이에 쌓여요.' },
  { k: 'place', pic: 'map2', q: '★ 자리에 주로 쌓이는 것은?', o: ['자갈', '모래', '진흙'], a: 2, why: '작은 진흙은 오래 떠서 먼 바다까지 가요.' },
  { k: 'place', pic: 'map2', q: '★ 자리의 퇴적물이 굳으면?', o: ['역암', '사암', '이암'], a: 2, why: '먼 곳에는 진흙이 쌓이고, 굳으면 이암이 돼요.' },
  { k: 'place', pic: 'map1', q: '★ 자리의 퇴적물이 굳으면?', o: ['역암', '사암', '이암'], a: 1, why: '중간 거리에는 주로 모래가 쌓여 사암이 돼요.' },
  { k: 'proc', pic: 'loose', q: '헐겁게 쌓인 알갱이에 먼저 일어나는 일은?', o: ['열에 녹는다', '위의 무게에 다져진다', '식어서 결정이 된다'], a: 1, why: '위에 퇴적물이 쌓일수록 눌려 틈이 줄어요.' },
  { k: 'proc', pic: 'tight', q: '다져진 알갱이가 암석이 되려면?', o: ['광물 성분이 붙여야 한다', '마그마가 되어야 한다', '바람에 날려야 한다'], a: 0, why: '물에 녹아 있던 광물 성분이 틈에 쌓여 알갱이를 붙여요.' },
  { k: 'proc', pic: 'tight', q: '아랫부분의 틈이 줄어든 까닭은?', o: ['마그마의 열', '위에 쌓인 퇴적물의 무게', '알갱이가 녹아서'], a: 1, why: '위에 쌓인 퇴적물이 누르는 무게 때문이에요. 녹지 않아요.' },
  { k: 'trace', pic: 'stripes', q: '이런 가로줄무늬를 무엇이라 할까?', o: ['층리', '조흔색', '결정'], a: 0, why: '서로 다른 퇴적물이 번갈아 쌓여 생긴 층리예요.' },
  { k: 'trace', pic: 'stripes', q: '줄무늬가 생긴 까닭은?', o: ['천천히 식어서', '퇴적물이 번갈아 쌓여서', '바람에 긁혀서'], a: 1, why: '알갱이의 크기나 색이 다른 퇴적물이 번갈아 쌓였어요.' },
  { k: 'trace', pic: 'foot', q: '바위에 남은 발자국 같은 것을?', o: ['층리', '화석', '광물'], a: 1, why: '옛 생물의 몸체나 흔적이 남은 것이 화석이에요.' }
];
const CL_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const CL_LH = 56, CL_X = 16, CL_W = 330, CL_BASE = 452;
const CL_TYPES = [['sand', null], ['mud', null], ['gravel', null], ['sand', 'rgba(150,60,30,.3)'], ['lime', null], ['mud', 'rgba(120,80,40,.25)']];
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="climb"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="climb"] .ghud,.gm[data-game="climb"] .ghud *{font-size:30px!important}.gm[data-game="climb"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="climb"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="climb"] .gnote{font-size:24px}.gm[data-game="climb"] .gside .small{font-size:23px}' +
    '.gm[data-game="climb"] .gb{min-height:68px;font-size:26px}.gm[data-game="climb"].playing .ghow{display:none}' +
    '#sc-game[data-game="climb"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="climb"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const CLG = { gate: true, id: 'climb', n: 4, title: '지층 절벽 오르기', link: '4차시 퇴적암',
  how: '① 절벽에서 깃발 위의 층(1·2·3층)을 눌러 몇 층을 걸지 먼저 정해요. ② 답을 눌러요. 맞으면 건 만큼 올라가고, 틀리면 1층 걸기는 그대로, 2층은 1층, 3층은 2층 미끄러져요. 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 올라간 높이(층)예요. 높을수록 위예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '층',
  ph: '예) 색만 보고 3층을 걸었다가 미끄러졌어요. 다음엔 알갱이 크기를 먼저 보고 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  btns() { return [0, 1, 2].map((i) => ({ x: 366 + i * 244, y: 488, w: 232, h: 118, i })); },
  cover() {
    this.h = 0; this.show = 0; this.bet = 0; this.res = null; this.cur = null; this.st = 0; this.prac = false; this.round = 0; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.92)'; CL_RR(360, 200, 720, 220, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('지층 절벽 오르기', 720, 300, 660, 64, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 720, 376, 660, 32, '#ffd60a', 800); cx.restore();
  },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  lines(s, mw, px, wt) { cx.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; if (cx.measureText(s).width <= mw) return [s]; const w = s.split(/(?<=[ ·])/); let a = '', out = []; w.forEach((t) => { if (cx.measureText(a + t).width > mw && a) { out.push(a.trim()); a = t; } else a += t; }); out.push(a.trim()); return out; },
  init() {
    this.prac = !CLG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(CL_STAT).forEach((k) => { CL_STAT[k] = 0; }); }
    this.h = 0; this.show = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bet = 0; this.res = null; this.bag = []; this.last = -1; this.st = 0; this.drag = false;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 깃발 위의 층을 먼저 눌러요.' : '확신이 클수록 높이 걸어요. 틀리면 미끄러져요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      this.show += (this.h - this.show) * Math.min(1, raw * 4);
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.show = this.h; this.draw(); finish(this.h, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CLG._pracDone) return; CLG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = CL_SC.map((s, i) => i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 7;
    this.cur = CL_SC[k]; this.last = k; this.res = null; this.bet = 0; this.st = 0; this.round++;
  },
  flagY() { return CL_BASE; },
  setBet(y) { const d = this.flagY() - y; this.bet = Math.max(1, Math.min(3, Math.ceil(d / CL_LH))); msg(this.bet + '층을 걸었어요. 이제 답을 눌러요.', ''); },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    if (p.x < CL_X + CL_W + 14 && p.y > this.flagY() - 3 * CL_LH - 30 && p.y < this.flagY() + 20) { this.drag = true; this.setBet(p.y); return; }
    for (const b of this.btns()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.answer(b.i); return; }
  },
  move(e) { if (this.drag && !this.res) this.setBet(this.p(e).y); },
  up() { this.drag = false; },
  answer(i) {
    if (!this.bet) { msg('먼저 절벽에서 몇 층을 걸지 눌러요.', 'no'); return; }
    const S = this.cur, good = i === S.a, c = this.bet, gain = good ? c : -Math.min(this.h, c - 1);
    this.res = { good, gain, pick: i }; this.h += gain;
    if (!this.prac) { if (good) this.hit++; CL_STAT[S.k]++; if (!good) CL_STAT[S.k + 'x']++; }
    msg((good ? '정답! ' : '아쉬워요. ') + (gain > 0 ? gain + '층 올라가요' : gain < 0 ? (-gain) + '층 미끄러져요' : '제자리예요'), good ? 'ok' : 'no'); this.pause = good ? 2.4 : 4;
  },
  cliff(still) {
    const R = window.CR4, sh = this.show, off = sh * CL_LH, H0 = 619;
    cx.save(); CL_RR(CL_X, 56, CL_W, 551, 16); cx.clip();
    const sky = cx.createLinearGradient(0, 56, 0, 607); sky.addColorStop(0, '#2b5f96'); sky.addColorStop(1, '#a9d2ea'); cx.fillStyle = sky; cx.fillRect(CL_X, 56, CL_W, 551);
    /* 층: 0층 = 바닷가 바닥. 화면에서는 깃발이 CL_BASE 에 오도록 절벽이 내려감 */
    const first = Math.max(0, Math.floor((off - (H0 - CL_BASE)) / CL_LH)), lastL = first + 14;
    for (let n = first; n < lastL; n++) {
      const y1 = CL_BASE + off - n * CL_LH, y0 = y1 - CL_LH; if (y0 > 610 || y1 < 50) continue;
      const T = CL_TYPES[n % CL_TYPES.length], inset = 14 * Math.abs(Math.sin(n * 2.3));
      if (R) R.band(cx, CL_X - 4 + inset * .2, CL_W - 34 - inset, y0, y1, T[0], n % 9 + 1, { ti: n + 1, bi: n, amp: 3, tint: T[1] });
      cx.fillStyle = 'rgba(0,0,0,.28)'; cx.fillRect(CL_X, y1 - 3, CL_W - 34 - inset, 4);
    }
    const sea = CL_BASE + off; if (sea < 607) { const g = cx.createLinearGradient(0, sea, 0, 607); g.addColorStop(0, '#2f83ad'); g.addColorStop(1, '#0c3354'); cx.fillStyle = g; cx.fillRect(CL_X, sea, CL_W, 607 - sea); cx.strokeStyle = 'rgba(235,250,255,.8)'; cx.lineWidth = 3; cx.beginPath(); for (let x = CL_X; x <= CL_X + CL_W; x += 8) { const yy = sea + 3 + Math.sin(x * .09 + this.st * 2.4) * 2.5; x === CL_X ? cx.moveTo(x, yy) : cx.lineTo(x, yy); } cx.stroke(); }
    /* 걸 수 있는 층 */
    const fy = this.flagY();
    if (still !== true && !this.res) for (let i = 1; i <= 3; i++) {
      const y0 = fy - i * CL_LH, on = this.bet >= i, top = this.bet === i;
      cx.fillStyle = on ? 'rgba(255,214,10,.34)' : 'rgba(255,255,255,.08)'; cx.fillRect(CL_X + 4, y0 + 3, CL_W - 8, CL_LH - 6);
      cx.strokeStyle = top ? '#ffd60a' : 'rgba(255,255,255,.75)'; cx.lineWidth = top ? 5 : 2.5; cx.setLineDash(top ? [] : [9, 7]); cx.strokeRect(CL_X + 4, y0 + 3, CL_W - 8, CL_LH - 6); cx.setLineDash([]);
      cx.fillStyle = top ? '#ffd60a' : 'rgba(8,12,18,.86)'; CL_RR(CL_X + 16, y0 + 10, 118, 38, 19); cx.fill(); this.fit(i + '층 걸기', CL_X + 75, y0 + 38, 106, 25, top ? '#1b1404' : '#fff', 900);
    }
    /* 깃발 (올라간 높이) */
    const fx = CL_X + CL_W - 92; cx.strokeStyle = '#eef2f6'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(fx, fy - 74); cx.stroke();
    const wv = Math.sin(this.st * 5) * 3; cx.fillStyle = '#ff453a'; cx.beginPath(); cx.moveTo(fx + 2, fy - 74); cx.quadraticCurveTo(fx + 28, fy - 70 + wv, fx + 56, fy - 58); cx.quadraticCurveTo(fx + 28, fy - 50 - wv, fx + 2, fy - 44); cx.closePath(); cx.fill();
    cx.fillStyle = 'rgba(0,0,0,.4)'; cx.beginPath(); cx.ellipse(fx, fy + 2, 20, 5, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = 'rgba(8,12,18,.9)'; CL_RR(CL_X + 20, fy + 14, 160, 44, 12); cx.fill(); this.fit('지금 ' + this.h + '층', CL_X + 100, fy + 45, 148, 30, '#ffd60a', 900);
    cx.restore();
  },
  pic(S) {
    const R = window.CR4, x = 366, y = 134, w = 720, h = 340, mx = x + w / 2, my = y + h / 2; if (!R) return;
    cx.save(); CL_RR(x, y, w, h, 16); cx.fillStyle = '#14202f'; cx.fill(); cx.clip();
    const t = this.st;
    if (S.pic === 'three') { ['cong', 'limestone', 'mudstone'].forEach((ty, i) => R.rock(cx, x + 130 + i * 230, my, 98, ty, { seed: ty.length + 2 })); }
    else if (S.pic === 'cong' || S.pic === 'sandstone' || S.pic === 'redsand' || S.pic === 'mudstone' || S.pic === 'limestone' || S.pic === 'acid') {
      const ty = S.pic === 'acid' ? 'limestone' : S.pic, sd = ty.length + 2;
      R.rock(cx, x + 190, my, 138, ty, { seed: sd }); R.lens(cx, x + 530, my - 4, 140, ty, { seed: sd }); R.ring(cx, x + 530, my - 4, 140);
      this.fit('돋보기로 본 모습', x + 530, y + h - 12, 300, 22, '#c9d6e4', 700);
      if (S.pic === 'acid') { for (let k = 0; k < 24; k++) { const u = (t * .9 + k * .137) % 1, bx = x + 190 + ((k * 37) % 100 - 50) * 1.3, by = my - 46 + ((k * 53) % 40 - 20) - u * 50; cx.strokeStyle = 'rgba(245,252,255,' + (1 - u * .8) + ')'; cx.fillStyle = 'rgba(220,240,255,.35)'; cx.lineWidth = 2.4; cx.beginPath(); cx.arc(bx, by, 4 + (k % 5) * 2 * (1 - u * .5), 0, 6.2832); cx.fill(); cx.stroke(); } this.fit('묽은 염산 → 거품', x + 190, y + h - 12, 300, 24, '#7cf29a', 900); }
    }
    else if (S.pic.slice(0, 3) === 'map') {
      const n = +S.pic[3], star = [235, 455, 900][n];
      cx.save(); cx.translate(x, y - 58); cx.scale(w / 1120, w / 1120); R.profile(cx, t, 100);
      const sx = star, sy = R.floorY(sx) - 26 + Math.sin(t * 4) * 4; cx.fillStyle = '#ffd60a'; cx.strokeStyle = '#1b1404'; cx.lineWidth = 5; cx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr0 = i % 2 ? 15 : 34; cx.lineTo(sx + Math.cos(a) * rr0, sy + Math.sin(a) * rr0); } cx.closePath(); cx.stroke(); cx.fill(); cx.restore();
      cx.fillStyle = 'rgba(8,12,18,.86)'; CL_RR(x + 250, y + 12, 360, 40, 12); cx.fill(); this.fit('강물이 바다로 흘러드는 곳 (옆 모습)', x + 430, y + 40, 340, 22, '#fff', 800);
    }
    else if (S.pic === 'loose' || S.pic === 'tight') { R.grains(cx, mx, my, 150, 'sand', S.pic === 'loose' ? 0 : 1, 0, t); R.ring(cx, mx, my, 150); this.fit('알갱이를 크게 본 모습', x + 130, y + h - 16, 240, 23, '#c9d6e4', 700); }
    else if (S.pic === 'stripes') { const T = [['sand', null], ['mud', null], ['gravel', null], ['sand', 'rgba(150,60,30,.3)'], ['mud', null], ['sand', null]]; T.forEach((q, i) => R.band(cx, x + 80, w - 160, y + 26 + i * 48, y + 74 + i * 48, q[0], i + 2, { ti: i + 1, bi: i + 2, amp: 4, tint: q[1] })); }
    else if (S.pic === 'foot') {
      R.band(cx, x + 40, w - 80, y + 20, y + h - 20, 'mud', 3, { amp: 6, s: 1.2 });
      [[x + 190, y + 228, -.25], [x + 350, y + 128, .12], [x + 505, y + 232, -.08]].forEach((f) => {
        const shape = () => { cx.beginPath(); cx.moveTo(0, 54); cx.bezierCurveTo(-22, 52, -30, 34, -28, 18); cx.bezierCurveTo(-42, 6, -60, -14, -70, -46); cx.bezierCurveTo(-52, -40, -30, -22, -15, -6); cx.bezierCurveTo(-15, -32, -11, -58, 0, -82); cx.bezierCurveTo(11, -58, 15, -32, 15, -6); cx.bezierCurveTo(30, -22, 52, -40, 70, -46); cx.bezierCurveTo(60, -14, 42, 6, 28, 18); cx.bezierCurveTo(30, 34, 22, 52, 0, 54); cx.closePath(); };
        cx.save(); cx.translate(f[0], f[1]); cx.rotate(f[2]); cx.translate(4, 5); shape(); cx.fillStyle = 'rgba(255,238,214,.55)'; cx.fill(); cx.translate(-7, -9); shape(); cx.fillStyle = 'rgba(14,8,4,.75)'; cx.fill(); cx.translate(3, 4); shape(); cx.fillStyle = 'rgba(58,44,34,.92)'; cx.fill(); cx.restore();
      });
    }
    cx.restore();
  },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    if (still !== true) hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 높이 <b>' + this.h + '</b>층', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.cliff(still);
    const S = this.cur, res = this.res;
    cx.fillStyle = '#1c1c1f'; CL_RR(366, 56, 720, 68, 14); cx.fill();
    if (S) {
      this.fit(S.q, 726, 102, 690, 36, '#ffd60a', 900);
      this.pic(S);
      if (res) { cx.fillStyle = res.good ? '#123c24' : '#481c20'; CL_RR(380, 394, 692, 72, 14); cx.fill(); const L = this.lines(S.why, 660, 26, 800); L.forEach((s, i) => this.fit(s, 726, (L.length > 1 ? 424 : 440) + i * 31, 668, 26, '#fff', 800)); }
      this.btns().forEach((b) => {
        const right = res && b.i === S.a, wrong = res && res.pick === b.i && !res.good;
        cx.fillStyle = right ? '#1f7a44' : wrong ? '#8a2f35' : '#2c2c2e'; CL_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ffb4a8' : this.bet ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
        const L = this.lines(S.o[b.i], b.w - 24, 32, 900); L.forEach((s, i) => this.fit(s, b.x + b.w / 2, b.y + b.h / 2 + 11 + (i - (L.length - 1) / 2) * 38, b.w - 18, 32, '#fff', 900));
        if (right) this.fit('정답', b.x + b.w - 34, b.y + 24, 56, 20, '#7cf29a', 900);
        if (wrong) this.fit('내 답', b.x + b.w - 34, b.y + 24, 56, 20, '#ffd2cc', 900);
      });
    } else { cx.fillStyle = '#14202f'; CL_RR(366, 134, 720, 472, 16); cx.fill(); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.climb = function () {
  const S = CL_STAT, L = [['size', '알갱이 크기로 암석 나누기', '자갈이 섞이면 역암, 주로 모래면 사암, 주로 진흙이면 이암이에요.'], ['lime', '석회암 구별하기', '석회암은 크기가 아니라 석회질 물질로 구별해요. 묽은 염산에 거품이 나요.'], ['place', '알갱이가 쌓이는 곳', '큰 알갱이는 가까이, 작은 알갱이는 먼 곳에 쌓여요.'], ['proc', '퇴적암이 만들어지는 과정', '쌓임 → 다져짐 → 광물 성분이 붙임 순서예요. 녹지 않아요.'], ['trace', '층리와 화석', '번갈아 쌓이면 층리, 생물의 몸체나 흔적이 남으면 화석이에요.']];
  let w = null; L.forEach((r) => { if (S[r[0] + 'x'] && (!w || S[r[0] + 'x'] > S[w[0] + 'x'])) w = r; });
  return w ? { weak: w[1], hint: w[2] } : { hint: '틀린 문제 없이 잘 올라갔어요.' };
};

/* ---------- 지권의 변화 5차시 · 줄무늬 압축기 (손맛 조준: 누를 방향 돌려 맞추기) ----------
   왼쪽 「목표」 암석의 줄무늬를 보고, 오른쪽 압축기의 누름판을 끌어 돌려 누를 방향을 정한 뒤 [꾹 누르기].
   점토 속 알갱이가 눌린 방향에 수직으로 늘어서 줄무늬가 생기고, 목표와의 각도 차이로 점수(8° 이내 3점, 20° 이내 2점, 35° 이내 1점).
   사이사이에 「이 암석이 나오게 하려면 어떤 원래 암석을 넣을까?」 문제(맞으면 2점).
   60초, 맨 처음 두 문제는 연습. 4차시(확신 걸기)와 다른 방식. 그림에는 정답 방향을 미리 그리지 않음.
   과학 약속: 엽리는 누른 방향에 수직. 사암→규암, 석회암→대리암, 이암→편암→편마암, 화강암→편마암. 녹지 않음. */
const PG_STAT = { dir: 0, dirx: 0, rock: 0, rockx: 0 };
const PG_ANG = [0, 30, 45, 60, 90, 120, 135, 150];
const PG_ROCKS = [['sandstone', '사암'], ['limestone', '석회암'], ['mudstone', '이암'], ['granite', '화강암']];
const PG_Q = [
  { r: 'marble', n: '대리암', a: ['limestone'], why: '석회암이 열과 압력을 받으면 대리암이 돼요.' },
  { r: 'quartzite', n: '규암', a: ['sandstone'], why: '사암이 열과 압력을 받으면 규암이 돼요.' },
  { r: 'schist', n: '편암', a: ['mudstone'], why: '이암이 열과 압력을 받으면 편암이 돼요.' },
  { r: 'gneiss', n: '편마암', a: ['mudstone', 'granite'], why: '이암은 편암을 거쳐, 화강암은 높은 열·압력에서 편마암이 돼요.' }
];
const PG_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const PG_D = Math.PI / 180;
const PG_C = { x: 766, y: 334, r: 122 }, PG_BTN = { x: 636, y: 532, w: 260, h: 70 };
const PG_DOTS = (function () { const o = []; let n = 0; while (o.length < 22 && n < 900) { n++; const h = Math.sin(n * 127.1) * 43758.5453, h2 = Math.sin(n * 269.5 + 3.1) * 43758.5453, a = (h - Math.floor(h)) * 6.2832, q = Math.sqrt(h2 - Math.floor(h2)) * .84, x = Math.cos(a) * q, y = Math.sin(a) * q; if (o.every((p) => Math.hypot(p[0] - x, p[1] - y) > .27)) o.push([x, y]); } return o; })();
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="press"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="press"] .ghud,.gm[data-game="press"] .ghud *{font-size:30px!important}.gm[data-game="press"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="press"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="press"] .gnote{font-size:24px}.gm[data-game="press"] .gside .small{font-size:23px}' +
    '.gm[data-game="press"] .gb{min-height:68px;font-size:26px}.gm[data-game="press"].playing .ghow{display:none}' +
    '#sc-game[data-game="press"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="press"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PRG = { gate: true, id: 'press', title: '줄무늬 압축기', link: '5차시 변성암',
  how: '① 왼쪽 목표의 줄무늬 방향을 봐요. ② 누름판을 끌어 돌려 누를 방향을 정하고 [꾹 누르기]를 눌러요. 방향이 가까울수록 점수가 커요. ③ 중간에 「어떤 암석을 넣을까?」 문제도 나와요. 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 그림은 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 줄무늬와 같은 방향으로 눌렀다가 틀렸어요. 누른 방향에 수직으로 줄무늬가 생기니까 90° 돌려서 누를래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  opts() { return PG_ROCKS.map((r, i) => ({ x: 450 + (i % 2) * 318, y: 134 + (i / 2 | 0) * 238, w: 312, h: 232, i })); },
  cover() {
    this.score = 0; this.cur = null; this.st = 0; this.prac = false; this.round = 0; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.94)'; PG_RR(190, 200, 720, 220, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('줄무늬 압축기', 550, 300, 660, 64, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 376, 660, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(PG_STAT).forEach((k) => { PG_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.st = 0; this.drag = false; this.lastAng = -1; this.lastQ = -1;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 누름판을 끌어 돌려 봐요.' : '줄무늬가 나올 방향으로 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.run >= 0 && this.run < 1) { this.run = Math.min(1, this.run + raw / .8); if (this.run >= 1) this.judge(); }
      else if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PRG._pracDone) return; PRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.run = -1; this.pick = -1;
    const isQ = this.prac ? this.round === 2 : this.round % 3 === 0;
    if (isQ) { let i; do { i = Math.floor(Math.random() * PG_Q.length); } while (i === this.lastQ); this.lastQ = i; this.cur = { t: 'rock', q: PG_Q[i] }; }
    else {
      let a; do { a = PG_ANG[Math.floor(Math.random() * PG_ANG.length)]; } while (a === this.lastAng); this.lastAng = a;
      this.cur = { t: 'dir', ang: a };
      /* 누름판 처음 방향: 정답에서 35° 넘게 떨어진 곳 */
      let p; do { p = Math.random() * 180; } while (this.diff(p + 90, a) < 35); this.phi = p;
    }
  },
  diff(a, b) { let d = Math.abs(a - b) % 180; return d > 90 ? 180 - d : d; },
  judge() {
    const e = this.diff(this.phi + 90, this.cur.ang), pts = e <= 8 ? 3 : e <= 20 ? 2 : e <= 35 ? 1 : 0;
    this.res = { e, pts }; this.score += pts; if (!this.prac) { PG_STAT.dir++; if (pts < 2) PG_STAT.dirx++; if (pts) this.hit++; }
    msg((pts === 3 ? '딱 맞아요! ' : pts ? '가까워요! ' : '빗나갔어요. ') + (pts ? '+' + pts + '점' : '줄무늬는 누른 방향에 수직이에요'), pts >= 2 ? 'ok' : 'no'); this.pause = pts >= 2 ? 2.2 : 3.2;
  },
  choose(i) {
    const q = this.cur.q, good = q.a.indexOf(PG_ROCKS[i][0]) >= 0; this.res = { good }; this.pick = i;
    if (good) this.score += 2; if (!this.prac) { PG_STAT.rock++; if (!good) PG_STAT.rockx++; else this.hit++; }
    msg(good ? '맞아요! +2점' : '아쉬워요.', good ? 'ok' : 'no'); this.pause = good ? 2.4 : 3.6;
  },
  turn(p) { let a = Math.atan2(p.y - PG_C.y, p.x - PG_C.x) / PG_D; if (a < 0) a += 180; this.phi = a % 180; },
  down(e) {
    if (this.done || this.res || this.pause > 0 || this.run >= 0) return; const p = this.p(e);
    if (this.cur.t === 'rock') { for (const b of this.opts()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.choose(b.i); return; } return; }
    if (p.x > PG_BTN.x && p.x < PG_BTN.x + PG_BTN.w && p.y > PG_BTN.y && p.y < PG_BTN.y + PG_BTN.h) { this.run = 0; msg('꾹 누르는 중…', ''); return; }
    const d = Math.hypot(p.x - PG_C.x, p.y - PG_C.y); if (p.x > 446 && d < 240) { this.drag = true; this.turn(p); }
  },
  move(e) { if (this.drag && this.run < 0) this.turn(this.p(e)); },
  up() { this.drag = false; },
  press() {
    const C = PG_C, a = (this.phi || 0) * PG_D, u = this.run < 0 ? 0 : Math.min(1, this.run), s = 1 - .42 * u;
    /* 점토 원판: 누른 방향으로 s 배, 수직 방향으로 1/s 배 (넓이 그대로) */
    cx.save(); cx.translate(C.x, C.y); cx.rotate(a); cx.scale(s, 1 / s); cx.rotate(-a);
    const g = cx.createRadialGradient(-40, -46, 10, 0, 0, C.r * 1.1); g.addColorStop(0, '#eab178'); g.addColorStop(.7, '#cf8c50'); g.addColorStop(1, '#8c5a30');
    cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, C.r, 0, 6.2832); cx.fill();
    PG_DOTS.forEach((d, i) => { const x = d[0] * C.r, y = d[1] * C.r, gg = cx.createRadialGradient(x - 5, y - 6, 1, x, y, 15); gg.addColorStop(0, '#9db2dc'); gg.addColorStop(1, '#27407a'); cx.fillStyle = gg; cx.beginPath(); cx.arc(x, y, 12 + (i % 3) * 2, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(20,20,40,.5)'; cx.lineWidth = 1.5; cx.stroke(); });
    cx.restore();
    /* 누름판 두 개 */
    const half = C.r * s + 16;
    [-1, 1].forEach((side) => {
      cx.save(); cx.translate(C.x, C.y); cx.rotate(a); cx.translate(side * (half + 6), 0);
      const L = 210 / Math.max(.8, Math.sqrt(s)), wg = cx.createLinearGradient(-15, 0, 15, 0); wg.addColorStop(0, '#d9a46c'); wg.addColorStop(.5, '#a9713f'); wg.addColorStop(1, '#6d4524');
      cx.fillStyle = wg; PG_RR(-15, -L / 2, 30, L, 10); cx.fill(); cx.strokeStyle = 'rgba(40,22,8,.6)'; cx.lineWidth = 2; cx.stroke();
      cx.strokeStyle = 'rgba(70,40,16,.45)'; for (let q = -L / 2 + 18; q < L / 2 - 10; q += 26) { cx.beginPath(); cx.moveTo(-9, q); cx.quadraticCurveTo(0, q + 7, 9, q + 2); cx.stroke(); }
      cx.restore();
      if (u < 1) { const r1 = half + 64 - Math.sin(this.st * 4) * 5, r2 = half + 30; arrow(C.x + Math.cos(a) * r1 * side, C.y + Math.sin(a) * r1 * side, C.x + Math.cos(a) * r2 * side, C.y + Math.sin(a) * r2 * side, '#ffd60a', 8); }
    });
    if (this.res && this.cur.t === 'dir') {
      const line = (ang, col, dash, w) => { const t = ang * PG_D; cx.strokeStyle = col; cx.lineWidth = w; cx.setLineDash(dash); cx.beginPath(); cx.moveTo(C.x - Math.cos(t) * 176, C.y - Math.sin(t) * 176); cx.lineTo(C.x + Math.cos(t) * 176, C.y + Math.sin(t) * 176); cx.stroke(); cx.setLineDash([]); };
      line(this.phi + 90, '#ffffff', [], 8); line(this.cur.ang, '#7cf29a', [16, 12], 6);
      cx.fillStyle = 'rgba(6,10,16,.94)'; PG_RR(456, 132, 620, 48, 12); cx.fill(); this.fit('흰 선 = 내가 만든 줄무늬 · 점선 = 목표 (' + Math.round(this.res.e) + '° 차이)', 766, 165, 600, 25, '#fff', 800);
    }
  },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    if (still !== true) hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur, R = window.CR5;
    cx.fillStyle = '#1c1c1f'; PG_RR(16, 56, 1068, 66, 14); cx.fill();
    cx.fillStyle = '#14202f'; PG_RR(16, 130, 422, 480, 16); cx.fill(); PG_RR(446, 130, 638, 480, 16); cx.fill();
    if (!S || !R) { cx.restore(); return; }
    if (S.t === 'dir') {
      this.fit('목표와 같은 줄무늬가 생기게 눌러요', 550, 101, 1040, 36, '#ffd60a', 900);
      R.lens(cx, 227, 360, 168, 'gstripe', { rot: S.ang * PG_D, span: 1.15, seed: 6 }); R.ring(cx, 227, 360, 168);
      this.fit('목표 암석을 크게 본 모습', 227, 580, 390, 30, '#fff', 900);
      this.press();
      if (!this.res) { cx.fillStyle = this.run >= 0 ? '#3a4656' : '#0a84ff'; PG_RR(PG_BTN.x, PG_BTN.y, PG_BTN.w, PG_BTN.h, 18); cx.fill(); this.fit('꾹 누르기', PG_C.x, PG_BTN.y + 47, 240, 34, '#fff', 900);
        this.fit('끌어서', 512, 560, 120, 24, '#9fb4c8', 700); this.fit('돌려요', 512, 590, 120, 24, '#9fb4c8', 700); }
      else this.fit(this.res.pts ? '+' + this.res.pts + '점' : '0점', PG_C.x, 582, 300, 46, this.res.pts ? '#7cf29a' : '#ffb4a8', 900);
    } else {
      const q = S.q, res = this.res;
      this.fit(q.n + '이 나오려면 어떤 암석을 넣을까?', 550, 101, 1040, 36, '#ffd60a', 900);
      R.rock(cx, 227, 312, 160, q.r, { seed: q.r.length + 3 }); this.fit(q.n, 227, 476, 390, 40, '#fff', 900);
      if (res) { const words = q.why.split(' '); let a = '', L = []; cx.font = '800 26px "Pretendard Variable",Pretendard,sans-serif'; words.forEach((w) => { if (cx.measureText(a + w).width > 380 && a) { L.push(a.trim()); a = ''; } a += w + ' '; }); L.push(a.trim()); cx.fillStyle = res.good ? '#123c24' : '#481c20'; PG_RR(28, 500, 398, 100, 14); cx.fill(); L.forEach((s, i) => this.fit(s, 227, 560 + (i - (L.length - 1) / 2) * 31, 384, 26, '#fff', 800)); }
      this.opts().forEach((b) => {
        const ty = PG_ROCKS[b.i][0], right = res && q.a.indexOf(ty) >= 0, wrong = res && this.pick === b.i && !res.good;
        cx.fillStyle = right ? '#1f7a44' : wrong ? '#8a2f35' : '#2c2c2e'; PG_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ffb4a8' : '#64aaff'; cx.lineWidth = 3; cx.stroke();
        R.rock(cx, b.x + b.w / 2, b.y + 98, 82, ty, { shadow: false }); this.fit(PG_ROCKS[b.i][1], b.x + b.w / 2, b.y + 210, b.w - 20, 36, '#fff', 900);
        if (right) this.fit('정답', b.x + b.w - 40, b.y + 32, 66, 24, '#7cf29a', 900);
        if (wrong) this.fit('내 답', b.x + b.w - 40, b.y + 32, 66, 24, '#ffd2cc', 900);
      });
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.press = function () {
  const S = PG_STAT;
  if (S.dirx && S.dirx >= S.rockx) return { weak: '누른 방향과 줄무늬 방향', hint: '줄무늬는 누른 방향에 수직으로 생겨요. 목표 줄무늬에서 90° 돌린 방향으로 눌러요.' };
  if (S.rockx) return { weak: '원래 암석과 변성암 짝', hint: '사암→규암, 석회암→대리암, 이암→편암→편마암, 화강암→편마암이에요.' };
  return { hint: '방향과 짝 모두 잘 맞췄어요.' };
};

/* ---------- 지권의 변화 6차시 · 암석 탐정 (사건 추리: 돌의 지난날을 과정 카드로 되살리기) ----------
   「처음」 돌과 「지금」 돌을 보고, 그 사이에 겪은 일을 과정 카드로 차례차례 놓아 맞힌다.
   증거 3장(돋보기·둘레·흔적)은 눌러서 열 수 있고, 적게 열고 맞힐수록 점수가 크다(0장 4점 · 1장 3점 · 2장 2점 · 3장 1점, 틀리면 −1).
   처음과 지금이 같아도 겪은 길이 다를 수 있어(화강암 → 편마암: 바로 / 퇴적암을 거쳐) 증거를 봐야 한다. 75초, 첫 문제는 연습.
   과학 약속: 부서져 운반·쌓이면 퇴적물, 눌려 굳으면 퇴적암, 녹지 않고 열·압력을 받으면 변성암, 녹으면 마그마, 식어 굳으면 화성암.
   퇴적물에서 바로 변성암·마그마가 되지 않음(먼저 퇴적암). 그림은 새로 그림(CR5 암석). */
const AH_STAT = { path: 0, clue: 0, miss: 0 };
const AH_P = { W: '부서짐·운반·쌓임', L: '눌리고 굳음', P: '높은 열·압력', M: '녹음', C: '식어서 굳음' };
const AH_KEYS = ['W', 'L', 'P', 'M', 'C'];
const AH_NEXT = { ig: { W: 'sd', P: 'meta', M: 'mg' }, sd: { L: 'sed' }, sed: { W: 'sd', P: 'meta', M: 'mg' }, meta: { W: 'sd', M: 'mg' }, mg: { C: 'ig' } };
const AH_KN = { ig: '화성암', sd: '퇴적물', sed: '퇴적암', meta: '변성암', mg: '마그마' };
const AH_KIND = { schist: 'meta', mudstone: 'sed', granite: 'ig', basalt: 'ig', sandstone: 'sed', cong: 'sed', limestone: 'sed', gncong: 'sed', gneiss: 'meta', marble: 'meta', quartzite: 'meta', bsand: 'sd' };
const AH_CASES = [
  { s: ['granite', '화강암'], e: ['sandstone', '사암'], path: ['W', 'L'], clue: [['돋보기', '둥글게 닳은 모래알이 굳어 있어요'], ['둘레', '옛 강어귀에 층층이 쌓인 곳이에요'], ['알갱이', '단단한 석영 알갱이가 많아요']] },
  { s: ['gneiss', '편마암'], e: ['gncong', '역암'], path: ['W', 'L'], clue: [['돋보기', '자갈마다 검고 흰 줄무늬가 있어요'], ['둘레', '자갈과 모래가 함께 굳어 있어요'], ['겉', '자갈 모서리가 둥글게 닳았어요']] },
  { s: ['limestone', '석회암'], e: ['marble', '대리암'], path: ['P'], clue: [['돋보기', '큰 결정이 빈틈없이 맞물려요'], ['흔적', '녹았던 흔적은 없어요'], ['염산', '묽은 염산에 거품이 나요']] },
  { s: ['mudstone', '이암'], e: ['granite', '화강암'], path: ['M', 'C'], clue: [['돋보기', '큰 결정이 방향 없이 섞였어요'], ['둘레', '땅속에서 천천히 굳은 곳이에요'], ['흔적', '진흙의 층 모양은 남아 있지 않아요']] },
  { s: ['mudstone', '이암'], e: ['schist', '편암'], path: ['P'], clue: [['돋보기', '납작한 광물이 나란히 늘어섰어요'], ['겉', '줄 방향을 따라 반짝여요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['gneiss', '편마암'], e: ['granite', '화강암'], path: ['M', 'C'], clue: [['돋보기', '큰 결정이 방향 없이 섞였어요'], ['둘레', '땅속에서 천천히 굳은 곳이에요'], ['겉', '줄무늬는 남아 있지 않아요']] },
  { s: ['granite', '화강암'], e: ['quartzite', '규암'], path: ['W', 'L', 'P'], clue: [['돋보기', '모래알이 다시 자라 맞물렸어요'], ['흔적', '모래가 쌓였던 층 모양이 남았어요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['granite', '화강암'], e: ['gneiss', '편마암'], path: ['P'], clue: [['돋보기', '큰 광물이 눌려 줄지어 있어요'], ['흔적', '자갈이나 진흙 층의 흔적은 없어요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['granite', '화강암'], e: ['gneiss', '편마암'], path: ['W', 'L', 'P'], clue: [['돋보기', '큰 광물이 눌려 줄지어 있어요'], ['흔적', '진흙이 층층이 쌓였던 흔적이 있어요'], ['둘레', '녹았던 흔적은 없어요']] },
  { s: ['basalt', '현무암'], e: ['bsand', '검은 모래'], path: ['W'], clue: [['돋보기', '검은 돌 부스러기 알갱이예요'], ['둘레', '검은 바위 바닷가 바로 옆이에요'], ['겉', '알갱이가 아직 굳지 않았어요']] },
  { s: ['sandstone', '사암'], e: ['cong', '역암'], path: ['W', 'L'], clue: [['돋보기', '자갈 속에 모래알이 보여요'], ['둘레', '자갈과 모래가 함께 굳어 있어요'], ['겉', '자갈 모서리가 둥글게 닳았어요']] }
];
const AH_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="history"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="history"] .ghud,.gm[data-game="history"] .ghud *{font-size:30px!important}.gm[data-game="history"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="history"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="history"] .gnote{font-size:24px}.gm[data-game="history"] .gside .small{font-size:23px}' +
    '.gm[data-game="history"] .gb{min-height:68px;font-size:26px}.gm[data-game="history"].playing .ghow{display:none}' +
    '#sc-game[data-game="history"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="history"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const AHG = { gate: true, id: 'history', title: '암석 탐정', link: '6차시 암석의 순환',
  how: '① 처음 돌과 지금 돌을 봐요. ② 그 사이에 겪은 일을 아래 과정 카드로 차례대로 놓아요. ③ [이 길이 맞아!]를 눌러요. 증거는 눌러서 볼 수 있지만 적게 볼수록 점수가 커요(0장 4점 … 3장 1점, 틀리면 −1점). 첫 문제는 연습이에요.',
  note: '기록 기준: 75초 동안 모은 점수예요. 처음과 지금이 같아도 겪은 길은 다를 수 있어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 편마암이 된 길이 두 가지라 틀렸어요. 다음에는 흔적 증거를 먼저 열어 퇴적암을 거쳤는지 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  wrap(s, mw, px) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const L = []; let a = ''; s.split(' ').forEach((w) => { if (a && cx.measureText(a + ' ' + w).width > mw) { L.push(a); a = w; } else a = a ? a + ' ' + w : w; }); L.push(a); return L; },
  pbtn(i) { return { x: 14 + i * 216, y: 462, w: 208, h: 68, i }; },
  slot(i) { return { x: 162 + i * 256, y: 374, w: 232, h: 70 }; },
  clueBox(i) { return { x: 430 + i * 220, y: 62, w: 210, h: 296 }; },
  CLR: { x: 200, y: 542, w: 200, h: 68 }, OK: { x: 424, y: 542, w: 470, h: 68 },
  pic(type, x, y, r) { if (!window.CR5 || !window.CR6) return; if (type === 'gncong') window.CR6.gncong(cx, x, y, r); else if (type === 'bsand') window.CR6.token(cx, 'sed', x, y, r, 0, 'bsand'); else window.CR5.rock(cx, x, y, r, type, { shadow: false }); },
  cover() {
    this.score = 0; this.cur = null; this.prac = false; this.round = 0; this.left = 75; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.95)'; AH_RR(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('암석 탐정', 550, 300, 660, 70, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 380, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !AHG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; AH_STAT.path = 0; AH_STAT.clue = 0; AH_STAT.miss = 0; }
    this.score = 0; this.hit = 0; this.left = 75; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 과정 카드를 눌러 길을 만들어요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); } }
      else if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (AHG._pracDone) return; AHG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.seq = []; this.open = [false, false, false]; if (!this.prac && this.round > 1) msg('');
    if (this.prac) this.cur = AH_CASES[0];
    else {
      if (!this.bag.length) { this.bag = AH_CASES.slice(1).map((c) => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map((v) => v[1]); }
      this.cur = this.bag.pop();
    }
  },
  walk(start, seq) { let k = start; const out = [k]; for (const p of seq) { k = AH_NEXT[k] && AH_NEXT[k][p]; if (!k) return null; out.push(k); } return out; },
  judge() {
    const c = this.cur, good = this.seq.join() === c.path.join(), n = this.open.filter(Boolean).length;
    const pts = good ? Math.max(1, 4 - n) : -1;
    this.score = Math.max(0, this.score + pts); this.res = { good, pts };
    if (!this.prac) { if (good) this.hit++; else { AH_STAT.miss++; const w = this.walk(AH_KIND[c.s[0]], this.seq); if (!w || w[w.length - 1] !== AH_KIND[c.e[0]]) AH_STAT.path++; else AH_STAT.clue++; } }
    if (good) msg('길을 밝혔어요! +' + pts + '점', 'ok');
    else {
      const w = this.walk(AH_KIND[c.s[0]], this.seq);
      msg(!w ? '그 순서로는 바뀔 수 없어요. 정답 길을 봐요.' : w[w.length - 1] !== AH_KIND[c.e[0]] ? '그 길은 ' + AH_KN[w[w.length - 1]] + '에서 끝나요. 정답 길을 봐요.' : '갈 수 있는 길이지만 이 돌의 흔적과는 달라요.', 'no');
    }
    this.pause = good ? 2.8 : 4.4;
  },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.clueBox(i))) { this.open[i] = true; return; }
    for (let i = 0; i < 3; i++) if (hit(this.slot(i)) && i < this.seq.length) { this.seq.length = i; return; }
    for (let i = 0; i < 5; i++) if (hit(this.pbtn(i))) { if (this.seq.length < 3) this.seq.push(AH_KEYS[i]); else msg('칸이 다 찼어요. 칸을 눌러 지워요.', ''); return; }
    if (hit(this.CLR)) { this.seq = []; return; }
    if (hit(this.OK)) { if (!this.seq.length) { msg('과정 카드를 하나 이상 놓아요.', 'no'); return; } this.judge(); }
  },
  move() {}, up() {},
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    if (still !== true) hud(this.prac ? '연습 문제 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const c = this.cur; if (!c || !window.CR5) { cx.restore(); return; }
    /* 처음 · 지금 */
    cx.fillStyle = '#14202f'; AH_RR(14, 62, 404, 296, 16); cx.fill();
    this.fit('처음', 112, 104, 170, 32, '#9fd3ff', 900); this.fit('지금', 320, 104, 170, 32, '#ffd60a', 900);
    this.pic(c.s[0], 112, 206, 66); this.pic(c.e[0], 320, 206, 72);
    this.fit(c.s[1], 112, 306, 180, 34, '#fff', 900); this.fit(c.e[1], 320, 306, 180, 34, '#fff', 900);
    this.fit('?', 216, 224, 40, 60, '#ffd60a', 900);
    this.fit('무슨 일을 겪었을까?', 216, 346, 390, 26, '#c9d6e4', 800);
    /* 증거 3장 */
    for (let i = 0; i < 3; i++) {
      const b = this.clueBox(i), op = this.open[i] || (this.res && !this.res.good);
      cx.fillStyle = op ? '#22344c' : '#1c1c24'; AH_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = op ? '#9fd3ff' : '#ffd60a'; cx.lineWidth = 3; cx.stroke();
      this.fit('증거 ' + (i + 1) + ' · ' + c.clue[i][0], b.x + b.w / 2, b.y + 44, b.w - 16, 27, op ? '#9fd3ff' : '#ffd60a', 900);
      if (op) { const L = this.wrap(c.clue[i][1], b.w - 24, 30); L.forEach((s, j) => this.fit(s, b.x + b.w / 2, b.y + 180 + (j - (L.length - 1) / 2) * 42, b.w - 16, 30, '#fff', 800)); }
      else { this.fit('?', b.x + b.w / 2, b.y + 184, 100, 90, 'rgba(255,214,10,.85)', 900); this.fit('눌러서 보기', b.x + b.w / 2, b.y + 264, b.w - 20, 26, '#c9d6e4', 800); }
    }
    /* 시간 줄 */
    this.fit('처음', 74, 420, 120, 30, '#9fd3ff', 900); this.fit('지금', 1026, 420, 120, 30, '#ffd60a', 900);
    const shown = this.res && !this.res.good ? c.path : this.seq;
    for (let i = 0; i < 3; i++) {
      const b = this.slot(i), v = shown[i];
      arrow(b.x - 22, b.y + 35, b.x - 2, b.y + 35, '#8a9bb0', 5);
      cx.fillStyle = v ? (this.res ? '#1f7a44' : '#0a84ff') : 'rgba(255,255,255,.06)'; AH_RR(b.x, b.y, b.w, b.h, 14); cx.fill();
      cx.setLineDash(v ? [] : [10, 8]); cx.strokeStyle = v ? '#bfe2ff' : '#64788f'; cx.lineWidth = 2.5; cx.stroke(); cx.setLineDash([]);
      this.fit(v ? AH_P[v] : (i + 1) + '번째', b.x + b.w / 2, b.y + 45, b.w - 14, v ? 29 : 26, v ? '#fff' : '#7d91a8', 900);
    }
    arrow(912, 409, 940, 409, '#8a9bb0', 5);
    if (!this.res) {
      for (let i = 0; i < 5; i++) { const b = this.pbtn(i); cx.fillStyle = '#2c2c2e'; AH_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 3; cx.stroke(); this.fit(AH_P[AH_KEYS[i]], b.x + b.w / 2, b.y + 44, b.w - 14, 29, '#fff', 900); }
      cx.fillStyle = '#1c2733'; AH_RR(this.CLR.x, this.CLR.y, this.CLR.w, this.CLR.h, 16); cx.fill(); cx.strokeStyle = '#8a9bb0'; cx.lineWidth = 2.5; cx.stroke(); this.fit('지우기', this.CLR.x + 100, this.CLR.y + 44, 180, 30, '#c9d6e4', 800);
      cx.fillStyle = this.seq.length ? '#0a84ff' : '#1c3550'; AH_RR(this.OK.x, this.OK.y, this.OK.w, this.OK.h, 16); cx.fill(); this.fit('이 길이 맞아!', this.OK.x + this.OK.w / 2, this.OK.y + 46, this.OK.w - 20, 36, '#fff', 900);
    } else {
      const g = this.res.good, ks = this.walk(AH_KIND[c.s[0]], c.path);
      cx.fillStyle = g ? '#123c24' : '#3a2024'; AH_RR(14, 456, 1072, 156, 18); cx.fill(); cx.strokeStyle = g ? '#7cf29a' : '#ffb4a8'; cx.lineWidth = 3; cx.stroke();
      this.fit(g ? '맞았어요! +' + this.res.pts + '점' : '정답 길 (−1점)', 550, 500, 1040, 34, g ? '#7cf29a' : '#ffb4a8', 900);
      let s = c.s[1]; for (let i = 0; i < c.path.length; i++) s += ' → ' + (i === c.path.length - 1 ? c.e[1] : AH_KN[ks[i + 1]]);
      this.fit(s, 550, 550, 1040, 38, '#fff', 900);
      this.fit(c.path.map((p) => AH_P[p]).join(' → '), 550, 596, 1040, 28, '#ffd60a', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.history = function () {
  const S = AH_STAT;
  if (S.clue && S.clue >= S.path) return { weak: '흔적을 보고 길 고르기', hint: '처음과 지금이 같아도 길은 여러 가지예요. 「흔적」 증거에서 퇴적암을 거쳤는지 살펴봐요.' };
  if (S.path) return { weak: '과정의 순서', hint: '부서져 쌓이면 퇴적물 → 눌려 굳으면 퇴적암, 녹으면 마그마 → 식으면 화성암이에요.' };
  return { hint: '길을 모두 잘 밝혔어요.' };
};

/* ---------- 지권의 변화 7차시 · 바위 거인 흙 만들기 (반 협동 보스전) ----------
   반 전체가 「바위 거인」 하나를 함께 흙으로 만든다. 카드를 끌어 거인에게 던져 맞히면 거인의 바위가 떨어져 나가 흙이 쌓이고 풀이 자란다.
   (1차시 보전과 다르게: 누르기가 아니라 끌어 던지기, 보스가 눈앞에서 부서져 흙이 됨)
   모둠마다 시작 종류가 다르고 돌아감.
     가 ▲ 까닭: 바위에 일어난 일을 보고 원인 카드(물이 얾 · 식물 뿌리 · 공기 속 산소 · 물이 녹임) 던지기
     나 ● 가리기: 풍화인 것과 아닌 것(옮기기 · 굳기 · 식기 · 열과 압력)
     다 ■ 흙: 토양이 만들어지는 층과 순서
   마지막 한 방 ★ 흙이 생기는 순서대로 카드 네 장 던지기(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html). 수업에 연결되지 않으면 혼자 쓰는 작은 거인.
   과학 약속: 풍화 = 지표의 암석이 잘게 부서지고 성분이 변함(옮기기·굳기·변성은 아님). 토양은 바위 → 조각·모래 → 겉흙 → 속흙.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
const GI_SH = ['▲', '●', '■'], GI_TEAM = ['가', '나', '다'], GI_KIND = ['cause', 'judge', 'soil'];
const GI_ST = { cause: [0, 0], judge: [0, 0], soil: [0, 0], fin: [0, 0] };
const GI_TOOL = { ice: '물이 얼 때', root: '식물 뿌리', air: '공기 속 산소', water: '물에 녹음', yes: '풍화예요', no: '풍화가 아니에요', rock: '바위', frag: '바위 조각·모래', top: '겉흙', sub: '속흙' };
const GI_CAUSE = [['ice', '겨울을 지날 때마다 바위틈이 점점 벌어져요', ''], ['ice', '높은 산에서 낮에 녹은 눈이 밤마다 틈 속에서 다시 얼어요', ''], ['ice', '', 'vIce'],
  ['root', '바위 위에서 자란 나무 밑으로 바위가 갈라졌어요', ''], ['root', '길바닥 틈의 나무 둘레에서 돌바닥이 들려 올라와요', ''], ['root', '', 'vRoot'],
  ['air', '철이 든 암석의 겉이 붉게 변하고 부슬부슬해졌어요', ''], ['air', '갓 깬 면은 검은데 오래 드러난 겉은 붉은 갈색이에요', ''], ['air', '', 'vRed'],
  ['water', '석회암 지대의 땅속에 커다란 동굴이 생겼어요', ''], ['water', '빗물이 오래 흐른 석회암 겉에 홈과 구멍이 파였어요', ''], ['water', '', 'vCave']];
const GI_WHY = { ice: '물은 얼면 부피가 커져 틈을 벌려요.', root: '식물의 뿌리가 자라며 바위틈을 넓혀요.', air: '공기 속 산소와 반응하면 붉게 변하고 약해져요.', water: '물(지하수)은 석회암을 녹여요.' };
const GI_JUDGE = [['yes', '나무뿌리가 자라며 바위틈을 벌려요'], ['yes', '바위틈의 물이 얼어 바위가 갈라져요'], ['yes', '바위 겉이 산소와 반응해 붉게 부스러져요'], ['yes', '지하수가 석회암을 녹여요'], ['yes', '낮과 밤의 온도 차가 되풀이되어 바위 겉에 금이 가요'],
  ['no', '강물이 모래를 바다로 실어 날라요', '옮기는 것(운반)은 풍화가 아니에요.'], ['no', '바다 밑의 퇴적물이 눌려 굳어요', '눌려 굳으면 퇴적암이 돼요.'], ['no', '마그마가 식어 굳어요', '마그마가 식으면 화성암이 돼요.'], ['no', '땅속 암석이 높은 열과 압력을 받아 변해요', '열·압력으로 변하면 변성암이에요.'], ['no', '바람에 날린 모래가 다른 곳에 쌓여요', '옮겨 쌓이는 것은 풍화가 아니에요.']];
const GI_SOIL = [['rock', '흙이 생기기 전, 가장 먼저 있던 것은?'], ['frag', '바위가 갈라져 부서지면 생기는 것은?'], ['top', '생물의 흔적이 섞여 식물이 잘 자라는 층은?'], ['sub', '물에 씻겨 내려온 진흙이 쌓인 층은?'], ['sub', '네 가지 가운데 가장 나중에 생기는 것은?'], ['sub', '겉흙 바로 아래에 놓이는 층은?'],
  ['rock', '', 0], ['frag', '', 1], ['top', '', 2], ['sub', '', 3]];
const GI_LAYW = { rock: '단단한 바위가 가장 먼저 있었어요.', frag: '바위가 부서지면 조각과 모래가 돼요.', top: '생물의 흔적이 섞인 겉흙에서 식물이 자라요.', sub: '속흙은 겉흙에서 씻겨 내려온 것이 쌓여 가장 나중에 생겨요.' };
const GI_ORDER = ['rock', 'frag', 'top', 'sub'];
const GI_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const GI_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const GI_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const GI_H = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function GI_Q(kind, seed) {
  const R = GI_RNG(seed * 7919 + 77);
  if (kind === 'cause') { const it = GI_CAUSE[Math.floor(R() * GI_CAUSE.length)], opts = GI_SHUF(R, ['ice', 'root', 'air', 'water']);
    return { kind, text: it[1], view: it[2], q: '이 바위를 바꾼 것은?', opts, ans: it[0], why: GI_WHY[it[0]], hint: '얼음·뿌리·산소·물 가운데, 바위에 무엇이 닿아 있었는지 봐요.' }; }
  if (kind === 'judge') { const it = GI_JUDGE[Math.floor(R() * GI_JUDGE.length)];
    return { kind, text: it[1], q: '이것은 풍화일까?', opts: ['yes', 'no'], ans: it[0], why: it[0] === 'yes' ? '바위가 부서지거나 성분이 변해요. 풍화예요.' : it[2], hint: '바위가 그 자리에서 부서지거나 성분이 변하면 풍화예요.' }; }
  if (kind === 'soil') { const it = GI_SOIL[Math.floor(R() * GI_SOIL.length)], pic = it[2] != null;
    return { kind, text: it[1], lay: pic ? it[2] : null, q: pic ? '밝게 표시한 층은?' : it[1], opts: ['rock', 'frag', 'top', 'sub'], ans: it[0], why: GI_LAYW[it[0]], hint: '바위 → 조각·모래 → 겉흙 → 속흙 순서로 생겨요.' }; }
  return { kind: 'fin', q: '★ 생긴 순서대로 네 장을 던져요', opts: GI_SHUF(R, ['rock', 'frag', 'top', 'sub']), ans: null, step: 0, why: '바위 → 바위 조각·모래 → 겉흙 → 속흙 순서예요.', hint: '속흙은 겉흙에서 씻겨 내려와 생겨요.' };
}
/* 카드 그림 기호 */
function GI_icon(k, x, y, s) {
  cx.save(); cx.translate(x, y); cx.scale(s, s); cx.lineCap = 'round';
  const dot = (a, b, r, col) => { cx.fillStyle = col; cx.beginPath(); cx.arc(a, b, r, 0, 6.2832); cx.fill(); };
  if (k === 'ice') { cx.strokeStyle = '#cfeeff'; cx.lineWidth = 3.4; for (let i = 0; i < 6; i++) { const a = i * 1.0472, c = Math.cos(a), n = Math.sin(a); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(c * 20, n * 20); cx.moveTo(c * 11, n * 11); cx.lineTo(c * 11 + Math.cos(a + .8) * 8, n * 11 + Math.sin(a + .8) * 8); cx.moveTo(c * 11, n * 11); cx.lineTo(c * 11 + Math.cos(a - .8) * 8, n * 11 + Math.sin(a - .8) * 8); cx.stroke(); } }
  else if (k === 'root') { cx.strokeStyle = '#d9a870'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(0, -6); cx.lineTo(0, 12); cx.lineTo(-2, 22); cx.stroke(); cx.lineWidth = 3; cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(-12, 4, -16, 18); cx.moveTo(0, 4); cx.quadraticCurveTo(12, 8, 17, 19); cx.stroke(); cx.fillStyle = '#7cc24f'; cx.beginPath(); cx.ellipse(-9, -14, 11, 6, .6, 0, 6.2832); cx.ellipse(9, -16, 11, 6, -.6, 0, 6.2832); cx.fill(); }
  else if (k === 'air') { dot(-9, -4, 11, '#f0685a'); dot(7, -4, 11, '#f0685a'); dot(-12, -8, 3.5, '#ffd9d4'); dot(4, -8, 3.5, '#ffd9d4'); dot(8, 14, 7, '#f0685a'); dot(18, 14, 7, '#f0685a'); }
  else if (k === 'water') { cx.fillStyle = '#54b3f0'; cx.beginPath(); cx.moveTo(0, -22); cx.bezierCurveTo(8, -8, 15, 0, 15, 7); cx.arc(0, 7, 15, 0, Math.PI); cx.bezierCurveTo(-15, 0, -8, -8, 0, -22); cx.fill(); dot(-5, 7, 4, '#e6f6ff'); }
  else if (k === 'yes') { cx.strokeStyle = '#30d158'; cx.lineWidth = 6; cx.beginPath(); cx.arc(0, 0, 17, 0, 6.2832); cx.stroke(); }
  else if (k === 'no') { cx.strokeStyle = '#ff6b6b'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(-15, -15); cx.lineTo(15, 15); cx.moveTo(15, -15); cx.lineTo(-15, 15); cx.stroke(); }
  else if (k === 'rock') { cx.fillStyle = '#b9aca0'; cx.beginPath(); cx.moveTo(-21, 17); cx.lineTo(-17, -6); cx.lineTo(-3, -18); cx.lineTo(14, -12); cx.lineTo(22, 17); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(60,40,30,.6)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(-3, -18); cx.lineTo(0, 2); cx.lineTo(-8, 17); cx.moveTo(0, 2); cx.lineTo(16, 8); cx.stroke(); }
  else if (k === 'frag') { [[-12, 9, 9], [6, 10, 11], [-2, -6, 8], [15, -3, 6], [-18, -4, 5]].forEach((p, i) => dot(p[0], p[1], p[2], ['#c9b7a6', '#9b8d80', '#b58f7a'][i % 3])); }
  else if (k === 'top') { cx.fillStyle = '#5b3d25'; GI_RR(-22, 0, 44, 18, 5); cx.fill(); cx.strokeStyle = '#7cc24f'; cx.lineWidth = 3; cx.beginPath(); for (let i = -2; i <= 2; i++) { cx.moveTo(i * 8, 0); cx.quadraticCurveTo(i * 9, -10, i * 11, -18 + Math.abs(i) * 4); } cx.stroke(); }
  else { cx.fillStyle = '#5b3d25'; GI_RR(-22, -18, 44, 13, 4); cx.fill(); cx.fillStyle = '#c47a42'; GI_RR(-22, -4, 44, 22, 5); cx.fill(); [[-10, 5], [2, 10], [12, 3]].forEach((p) => dot(p[0], p[1], 3, '#e9b47c')); }
  cx.restore();
}
/* 거인 몸 조각: 떨어지는 순서대로 [중심x, 중심y, 반지름x, 반지름y] (발 가운데가 0,0) */
const GI_PART = [[168, -128, 40, 42], [-168, -128, 40, 42], [138, -198, 28, 50], [-138, -198, 28, 50], [112, -276, 42, 48], [-112, -276, 42, 48], [0, -432, 34, 22], [0, -372, 60, 54], [0, -286, 98, 56], [0, -200, 80, 48],
  [0, -138, 72, 40], [58, -62, 40, 64], [-58, -62, 40, 64]];
const GI_REMOV = 11;   /* 다리 두 개는 마지막까지 남음 */
function GI_partImg(i) {
  if (!window.CR7) return null;
  const p = GI_PART[i], P = []; for (let k = 0; k < 11; k++) { const a = k * 6.2832 / 11 + GI_H(i) * 2, q = .9 + .22 * GI_H(i * 13 + k); P.push([p[0] + Math.cos(a) * p[2] * q, p[1] + Math.sin(a) * p[3] * q]); }
  return CR7.block('gi' + i, CR7.jag(P, 5, i + 50, 20), i % 3 === 0 ? 'gray' : 'granite', 50 + i, 1.4, { facet: 30 });
}
const GING = { gate: true, id: 'giant', n: 7, title: '바위 거인 흙 만들기', link: '7차시 풍화와 토양',
  how: '반 전체가 바위 거인 하나를 함께 흙으로 만들어요. 알맞은 카드를 손가락으로 끌어 거인에게 던져요(카드를 누른 뒤 거인을 눌러도 돼요). 맞히면 거인이 부서져 흙이 쌓이고, 틀리면 조금 되살아나요. 거의 다 부서지면 흙이 생기는 순서를 던지는 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방은 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 모래가 강물에 실려 가는 것을 풍화로 골랐는데, 옮기는 것은 풍화가 아니었어요. 다음엔 그 자리에서 부서지는지부터 볼래요.',
  /* 시작 전 화면: 거인을 보여 주고 하는 방법을 크게 */
  cover() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    this.t = 0; this.shown = 0; this.gone = []; this.shake = 0; this.drag = null; this.sel = null; this.fb = null; this.prac = true;
    this.arena({ hp: 14, max: 14, fin: 3, live: false });
    text('바위 거인 흙 만들기', 811, 150, '#fff', 42, 'center');
    ['① 질문을 읽어요', '② 알맞은 카드를 끌어요', '③ 거인에게 던져요'].forEach((s, i) => { cx.fillStyle = 'rgba(255,255,255,.09)'; GI_RR(576, 196 + i * 88, 470, 72, 16); cx.fill(); text(s, 600, 243 + i * 88, '#fff', 30, 'left'); });
    text('시작하기를 누르면 시간이 흘러요', 811, 510, '#ffd60a', 28, 'center');
    cx.restore(); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !GING._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false; this.drag = null; this.sel = null; this.fly = null; this.gone = []; this.shake = 0; this.shown = 0;
    if (B && !GING._hooked) { GING._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== GING._lastHp) { GING._lastHp = h; GING._fresh = true; } }); }
    GING._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    { const b = this.boss(); this.shown = this.removed(b); for (let i = 0; i < this.shown; i++) this.gone[i] = -9; }
    msg(this.prac ? '연습이에요(기록 없음). 카드를 끌어 거인에게 던져요.' : (B ? '반 보스전 시작! 내 모둠은 ' + GI_TEAM[this.team] + ' ' + GI_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt; if (this.shake > 0) this.shake -= dt;
      if (GING._fresh) { GING._fresh = false; this.pend = 0; }
      if (this.fly) { this.fly.t += dt / .32; if (this.fly.t >= 1) { const f = this.fly; this.fly = null; this.hit(f.k); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 바위 거인을 흙으로 만들었어요!' : '바위 거인 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok && !this.fb.more) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (GING._pracDone) return; GING._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  removed(b) { if (b.hp <= 0) return GI_PART.length; const f = b.max ? b.hp / b.max : 1; return Math.min(GI_REMOV, Math.max(0, Math.round((1 - f) * (GI_REMOV + 1.6)))); },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : GI_KIND[(this.team + this.qn) % 3];
    this.q = GI_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = null; this.drag = null; this.used = []; },
  tile(i) { const n = this.q.opts.length; if (n === 2) return { x: 540 + i * 278, y: 392, w: 266, h: 176 }; return { x: 540 + (i % 2) * 278, y: 366 + Math.floor(i / 2) * 114, w: 266, h: 104 }; },
  xy(e) { const p = pt(e), k = W / 1100; return { x: p.x / k, y: p.y / k }; },
  down(e) { if (this.done || this.lock > 0 || this.fly || (this.fb && this.fb.ok && !this.fb.more)) return; const p = this.xy(e);
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.tile(i), k = this.q.opts[i]; if (this.used.indexOf(k) >= 0) continue; if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.drag = { k, x: p.x, y: p.y, x0: p.x, y0: p.y }; return; } }
    if (this.sel && p.x < 524) { this.throwAt(this.sel, p.x, p.y); } },
  move(e) { if (!this.drag) return; const p = this.xy(e); this.drag.x = p.x; this.drag.y = p.y; },
  up() { const d = this.drag; if (!d) return; this.drag = null;
    if (d.x < 524) this.throwAt(d.k, d.x, d.y);
    else if (Math.hypot(d.x - d.x0, d.y - d.y0) < 14) { this.sel = this.sel === d.k ? null : d.k; if (this.sel) msg('「' + GI_TOOL[d.k] + '」 카드를 골랐어요. 이제 거인을 눌러 던져요.', ''); } },
  throwAt(k, x, y) { this.sel = null; this.fly = { k, x, y, t: 0 }; },
  hit(k) { const q = this.q, fin = q.kind === 'fin', good = fin ? k === GI_ORDER[q.step] : k === q.ans, st = GI_ST[q.kind]; this.shake = .35;
    if (good && fin && q.step < 3) { q.step++; this.used.push(k); this.fb = { ok: true, more: true, k }; msg('좋아요! 다음에 생기는 것은?', 'ok'); return; }
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1; if (fin) this.used.push(k);
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true, k }; this.fbT = 1.5; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('바위 거인이 흙이 되었어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1100); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      if (fin) { q.step = 0; this.used = []; }
      this.fb = { ok: false, k }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; s.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (cx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; },
  /* 왼쪽: 하늘·땅·바위 거인·흙더미 */
  arena(b) {
    const g = cx.createLinearGradient(0, 40, 0, 600); g.addColorStop(0, '#2f6ea8'); g.addColorStop(1, '#bfe0ee'); cx.fillStyle = g; GI_RR(12, 46, 508, 560, 18); cx.fill();
    cx.save(); GI_RR(12, 46, 508, 560, 18); cx.clip();
    cx.fillStyle = '#6f97ad'; cx.beginPath(); cx.moveTo(12, 500); [[90, 400], [170, 468], [270, 380], [360, 462], [450, 396], [520, 450]].forEach((p) => cx.lineTo(p[0], p[1])); cx.lineTo(520, 560); cx.lineTo(12, 560); cx.fill();
    const X = 266, Y = 560, n = this.removed(b), S = .9;
    while (this.shown < n) { this.gone[this.shown] = this.t; this.shown++; }
    if (this.shown > n) { this.shown = n; this.gone.length = n; }
    if (window.CR7) CR7.ground(cx, 'gi', 12, 540, 508, 70); else { cx.fillStyle = '#70543a'; cx.fillRect(12, 540, 508, 70); }
    const sx = this.shake > 0 ? Math.sin(this.shake * 70) * 6 : 0, f = n / GI_PART.length, breathe = Math.sin(this.t * 1.8) * 2.5;
    /* 남은 몸 (아래부터 그림) */
    cx.save(); cx.translate(X + sx, Y); cx.scale(S, S);
    for (let i = GI_PART.length - 1; i >= n; i--) { const im = GI_partImg(i); if (!im) continue; CR7.put(cx, im, 0, i < 11 ? breathe : 0); }
    /* 얼굴: 머리(7번)가 있으면 */
    const face = n <= 7 ? [0, -372] : n <= 8 ? [0, -296] : null;
    if (face) { const fx = face[0], fy = face[1] + breathe; [-20, 20].forEach((dx) => { cx.fillStyle = '#20130c'; cx.beginPath(); cx.ellipse(fx + dx, fy, 12, 9, 0, 0, 6.2832); cx.fill(); cx.fillStyle = this.fb && !this.fb.ok ? '#ff453a' : '#ffd60a'; cx.beginPath(); cx.arc(fx + dx, fy + 1, 5.5, 0, 6.2832); cx.fill(); cx.strokeStyle = '#20130c'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(fx + dx - 14 * Math.sign(dx), fy - 11); cx.lineTo(fx + dx + 12 * Math.sign(dx), fy - 18); cx.stroke(); });
      cx.strokeStyle = '#20130c'; cx.lineWidth = 5; cx.beginPath(); if (this.shake > 0 && this.fb && this.fb.ok) { cx.arc(fx, fy + 30, 9, 0, 6.2832); } else { cx.moveTo(fx - 16, fy + 28); cx.quadraticCurveTo(fx, fy + 22, fx + 16, fy + 28); } cx.stroke(); }
    cx.restore();
    /* 떨어지는 조각 */
    for (let i = 0; i < n; i++) { const q = GI_PART[i], p = [q[0] * S, q[1] * S, q[2], q[3]], el = this.t - this.gone[i]; if (el < 0 || el > 1.1) continue; for (let k = 0; k < 16; k++) { const vx = (GI_H(i * 31 + k) - .5) * 260, vy = -120 * GI_H(i * 17 + k) - 20, x = X + p[0] + (GI_H(k + i) - .5) * p[2] + vx * el, y = Math.min(552 + GI_H(k * 3) * 16, Y + p[1] + (GI_H(k * 7 + i) - .5) * p[3] + vy * el + 620 * el * el); if (window.CR7) CR7.pebble(cx, x, y, 4 + 11 * GI_H(k * 5 + i), k + i); } }
    /* 쌓이는 흙 */
    if (n > 0) { const h = 16 + 70 * f, w = 120 + 130 * f; cx.beginPath(); cx.moveTo(X - w, 578); cx.bezierCurveTo(X - w * .55, 578 - h * .3, X - w * .35, 578 - h, X, 578 - h); cx.bezierCurveTo(X + w * .4, 578 - h, X + w * .6, 578 - h * .2, X + w, 578); cx.closePath(); const sg = cx.createLinearGradient(0, 578 - h, 0, 578); sg.addColorStop(0, '#6b4a2c'); sg.addColorStop(1, '#3f2a18'); cx.fillStyle = sg; cx.fill();
      for (let i = 0; i < 60 * f + 8; i++) { const u = GI_H(i * 3) * 2 - 1, x = X + u * w * .85, y = 578 - GI_H(i * 7) * h * (1 - u * u) * .9; if (window.CR7) CR7.pebble(cx, x, y - 2, 2.5 + 4 * GI_H(i), i, ['#8a6a4c', '#a8896a', '#5f452e']); }
      for (let i = 0; i < 26; i++) { if (i / 26 > f * 1.1 - .12) continue; const u = GI_H(i * 11 + 2) * 2 - 1, x = X + u * w * .8, y = 578 - h * (1 - u * u) * .92; if (window.CR7) CR7.tuft(cx, x, y + 4, 16 + 22 * f, i, this.t); }
      if (b.hp <= 0 && window.CR7) { CR7.tree(cx, X - 60, 578 - h * .9, 1.0, this.t, 3); CR7.tree(cx, X + 110, 578 - h * .6, .7, this.t, 9);
        ['#ff7aa8', '#ffd60a', '#fff'].forEach((col, j) => { for (let i = 0; i < 4; i++) { const x = X - 170 + j * 130 + i * 24, y = 556 - GI_H(i + j * 5) * 20; cx.fillStyle = col; for (let p = 0; p < 6; p++) { cx.beginPath(); cx.arc(x + Math.cos(p * 1.047) * 6, y + Math.sin(p * 1.047) * 6, 4.2, 0, 6.2832); cx.fill(); } cx.fillStyle = '#e59a10'; cx.beginPath(); cx.arc(x, y, 3.4, 0, 6.2832); cx.fill(); } }); } }
    if (this.fb && this.fb.ok && this.shake > 0) { cx.strokeStyle = 'rgba(255,255,255,' + this.shake * 2.6 + ')'; cx.lineWidth = 5; for (let i = 0; i < 10; i++) { const a = i * .628 + 1, r0 = 50 + (0.35 - this.shake) * 280; cx.beginPath(); cx.moveTo(X + Math.cos(a) * r0, 320 + Math.sin(a) * r0); cx.lineTo(X + Math.cos(a) * (r0 + 34), 320 + Math.sin(a) * (r0 + 34)); cx.stroke(); } }
    /* 끌고 있을 때 과녁 표시 */
    if (this.drag || this.sel) { cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.setLineDash([12, 10]); GI_RR(22, 128, 488, 468, 16); cx.stroke(); cx.setLineDash([]); }
    cx.restore();
    /* 체력 */
    const fr = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = 'rgba(10,14,22,.82)'; GI_RR(22, 56, 488, 66, 14); cx.fill();
    text(b.hp <= 0 ? '흙이 되었어요!' : '바위 거인' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 40, 84, b.hp <= 0 ? '#30d158' : '#fff', 24, 'left');
    text(fin ? '마지막 한 방!' : b.live ? GI_TEAM[this.team] + ' ' + GI_SH[this.team] + ' 모둠' : '', 492, 84, fin ? '#ff9f0a' : '#c9d3df', 20, 'right');
    cx.fillStyle = '#3a3a3c'; GI_RR(40, 96, 390, 18, 9); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (fr > 0) { GI_RR(40, 96, Math.max(12, 390 * fr), 18, 9); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.8)'; cx.fillRect(40 + 390 * (b.fin / b.max) - 1, 92, 2, 26);
    text(b.hp + ' / ' + b.max, 492, 112, '#e5e5ea', 18, 'right');
  },
  chip(k, x, y, w, h, o) {
    o = o || {}; let bg = '#24344c', bd = '#ffd60a';
    if (o.good) { bg = '#14532d'; bd = '#30d158'; } if (o.bad) { bg = '#5a1d1d'; bd = '#ff453a'; }
    cx.fillStyle = 'rgba(0,0,0,.4)'; GI_RR(x + 4, y + (o.held ? 12 : 5), w, h, 18); cx.fill();
    cx.globalAlpha = o.dim ? .35 : 1; cx.fillStyle = bg; GI_RR(x, y, w, h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = o.sel || o.held ? 6 : 2.5; cx.stroke();
    const lab = GI_TOOL[k];
    if (h > 140) { GI_icon(k, x + w / 2, y + h * .36, 1.9); text(lab, x + w / 2, y + h * .82, '#fff', lab.length > 6 ? 26 : 30, 'center'); }
    else { GI_icon(k, x + 40, y + h / 2, 1.15); const px = lab.length <= 5 ? 30 : lab.length <= 7 ? 26 : 22; text(lab, x + 78 + (w - 78) / 2 - 6, y + h / 2 + px * .36, '#fff', px, 'center'); }
    cx.globalAlpha = 1;
  },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(); this.arena(b);
    /* 물음 카드 */
    const ok = this.fb && this.fb.ok && !this.fb.more;   /* 맞히면 고른 카드가 초록 */
    cx.fillStyle = 'rgba(255,255,255,.07)'; GI_RR(534, 46, 554, 306, 18); cx.fill();
    const head = q.kind === 'cause' ? '까닭 ▲' : q.kind === 'judge' ? '가리기 ●' : q.kind === 'soil' ? '흙 ■' : '★ 마지막 한 방';
    text(head, 552, 82, q.kind === 'fin' ? '#ff9f0a' : '#ffd60a', 24, 'left');
    if (q.kind === 'cause') { text(q.q, 1070, 82, '#fff', 26, 'right');
      if (q.view && window.CR7) { cx.save(); GI_RR(596, 98, 430, 244, 12); cx.clip(); cx.translate(596, 98 - 22); cx.scale(430 / 540, 430 / 540); CR7[q.view](cx, 540, 360, this.t, 1); cx.restore(); }
      else { const L = this.wrap(q.text, 500, 36); L.slice(0, 4).forEach((ln, i) => text(ln, 811, 224 + (i - (L.length - 1) / 2) * 52, '#fff', 36, 'center')); } }
    else if (q.kind === 'judge') { const L = this.wrap(q.text, 500, 38); L.slice(0, 4).forEach((ln, i) => text(ln, 811, 208 + (i - (L.length - 1) / 2) * 54, '#fff', 38, 'center')); text(q.q, 811, 332, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'soil') { if (q.lay != null && window.CR7) { text(q.q, 1070, 82, '#fff', 26, 'right'); cx.save(); GI_RR(546, 98, 530, 244, 12); cx.clip(); cx.translate(546, 98 - 24); cx.scale(530 / 1120, 530 / 1120); const P = CR7.soilColumn(cx, 1, this.t, { h: 560, lit: q.lay, dim: .28, still: true }); cx.restore();
        const ly = 98 - 24 + [P.rock, P.frag, P.top, P.sub][q.lay] * 530 / 1120; cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(1040, ly, 20, 0, 6.2832); cx.fill(); text('?', 1040, ly + 9, '#1c1600', 26, 'center'); }
      else { const L = this.wrap(q.q, 500, 36); L.slice(0, 4).forEach((ln, i) => text(ln, 811, 224 + (i - (L.length - 1) / 2) * 52, '#fff', 36, 'center')); } }
    else { text('흙이 생긴 순서대로', 811, 152, '#fff', 36, 'center'); text('네 장을 던져요', 811, 200, '#fff', 36, 'center');
      for (let i = 0; i < 4; i++) { const x = 562 + i * 130, done = i < this.used.length; cx.fillStyle = done ? '#14532d' : 'rgba(255,255,255,.08)'; GI_RR(x, 232, 112, 96, 14); cx.fill(); cx.strokeStyle = done ? '#30d158' : 'rgba(255,255,255,.35)'; cx.lineWidth = 2.5; cx.stroke(); if (done) { GI_icon(this.used[i], x + 56, 272, 1.2); text(GI_TOOL[this.used[i]].replace('바위 ', ''), x + 56, 318, '#fff', 18, 'center'); } else text('①②③④'.charAt(i), x + 56, 290, '#8a96a3', 34, 'center'); } }
    /* 카드 */
    for (let i = 0; i < q.opts.length; i++) { const t = this.tile(i), kk = q.opts[i], u = this.used.indexOf(kk) >= 0;
      if (this.drag && this.drag.k === kk) { cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.setLineDash([8, 8]); cx.lineWidth = 2; GI_RR(t.x, t.y, t.w, t.h, 18); cx.stroke(); cx.setLineDash([]); continue; }
      const isLast = this.fb && this.fb.k === kk;
      this.chip(kk, t.x, t.y, t.w, t.h, { sel: this.sel === kk, dim: u || (this.lock > 0 && !isLast), good: ok && isLast, bad: this.fb && !this.fb.ok && isLast }); }
    if (this.drag) this.chip(this.drag.k, this.drag.x - 120, this.drag.y - 45, 240, 90, { held: true });
    if (this.fly) { const u = this.fly.t, x = this.fly.x + (266 - this.fly.x) * u, y = this.fly.y + (320 - this.fly.y) * u - Math.sin(u * Math.PI) * 60; cx.fillStyle = '#24344c'; cx.beginPath(); cx.arc(x, y, 42, 0, 6.2832); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.stroke(); GI_icon(this.fly.k, x, y, 1.3); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 610, 1068, 7); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 610, 1068 * this.left / 60, 7); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.giant = function () {
  const nm = { cause: '바위를 바꾼 까닭 찾기', judge: '풍화인지 가리기', soil: '흙의 층과 순서', fin: '흙이 생기는 순서' },
    tip = { cause: '틈이 벌어지면 얼음이나 뿌리, 붉게 변하면 산소, 석회암의 구멍과 동굴은 물이에요.',
      judge: '그 자리에서 부서지거나 성분이 변하면 풍화예요. 옮기기·눌려 굳기·식기·열과 압력은 아니에요.',
      soil: '속흙은 겉흙 아래에 있지만 겉흙에서 씻겨 내려와 가장 나중에 생겨요.',
      fin: '바위 → 바위 조각·모래 → 겉흙 → 속흙 순서예요.' };
  let worst = null, wr = 0; Object.keys(GI_ST).forEach((k) => { const s = GI_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '풍화의 까닭(얼음·뿌리·산소·물)과 흙이 생기는 순서를 떠올려요.' };
};

/* ---------- 지권의 변화 8차시 · 사라진 대륙 맞추기 (손맛 조준: 대륙 조각을 끌고 돌려 옛 자리 맞히기) ----------
   바다 위에 놓인 대륙 옆으로, 떨어져 나온 조각 하나를 끌어 옮기고 노란 손잡이로 돌린 뒤 [여기야!].
   자리와 방향의 차이가 작을수록 점수(3·2·1·0점). 3점이 아니면 한 번 더 고칠 수 있음(−1점). 60초, 첫 판은 연습.
   단서: 해안선 모양 · 화석(식물 잎, 작은 파충류) · 산맥. 정답 자리(노란 점선)는 누른 뒤에만 보임.
   7차시(반 협동 보스전)와 다른 방식. 대륙 모양·옛 자리는 cr8-core.js(CR8). */
const PANG_STAT = { pos: 0, rot: 0, n: 0 };
/* v = [경도, 위도, 확대] 보는 곳. 조각은 가운데에서 너무 멀면 찌그러져 보이므로 가까운 곳에서 시작 */
/* v = [경도, 위도, 확대] 보는 곳, sp = 조각이 처음 놓이는 화면 자리(정답 자리와 먼 빈 곳, 가운데에서 너무 멀면 찌그러져 보임) */
const PANG_R = {
  sam: { k: 'sam', fix: ['afr'], v: [0, -12, 340], sp: [320, 390] },
  sam2: { k: 'sam', fix: ['afr', 'ant'], v: [10, -24, 310], sp: [330, 430] },
  afr: { k: 'afr', fix: ['sam'], v: [-2, -10, 320], sp: [320, 440] },
  ant: { k: 'ant', fix: ['afr', 'sam'], v: [16, -26, 305], sp: [880, 190] },
  ant2: { k: 'ant', fix: ['ind', 'aus'], v: [70, -28, 330], sp: [330, 430] },
  aus: { k: 'aus', fix: ['afr', 'ant'], v: [52, -27, 315], sp: [330, 440] },
  ind: { k: 'ind', fix: ['afr', 'ant', 'aus'], v: [52, -26, 320], sp: [880, 180] },
  nam: { k: 'nam', fix: ['eur', 'afr'], v: [-24, 30, 270], sp: [270, 420] }
};
const PANG_BTN = { go: { x: 868, y: 536, w: 214, h: 68 }, again: { x: 596, y: 536, w: 250, h: 68 }, next: { x: 868, y: 536, w: 214, h: 68 } };
const PANG_D = Math.PI / 180;
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="pangea"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="pangea"] .ghud,.gm[data-game="pangea"] .ghud *{font-size:30px!important}.gm[data-game="pangea"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="pangea"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="pangea"] .gnote{font-size:24px}.gm[data-game="pangea"] .gside .small{font-size:23px}' +
    '.gm[data-game="pangea"] .gb{min-height:68px;font-size:26px}.gm[data-game="pangea"].playing .ghow{display:none}' +
    '#sc-game[data-game="pangea"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="pangea"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PANG = { gate: true, id: 'pangea', title: '사라진 대륙 맞추기', link: '8차시 대륙의 옛 모습',
  how: '① 왼쪽 아래 조각을 끌어 옛 자리에 놓아요. ② 노란 손잡이로 돌려 방향을 맞춰요. ③ [여기야!]를 눌러요. 해안선 모양·화석·산맥이 이어지면 잘 맞은 거예요. 첫 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 자리와 방향이 가까울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 방향을 안 돌려서 틀렸어요. 다음에는 화석이 이어지는지 먼저 보고 손잡이를 돌릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, s, fill, col) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.stroke(); this.fit(s, b.x + b.w / 2, b.y + 45, b.w - 16, 32, col || '#fff', 900); },
  cover() {
    this.score = 0; this.cur = null; this.prac = false; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('사라진 대륙 맞추기', 550, 298, 660, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PANG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; PANG_STAT.pos = 0; PANG_STAT.rot = 0; PANG_STAT.n = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 조각을 끌고 손잡이로 돌려 봐요.' : '해안선과 화석이 이어지게 맞춰요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0 && !this.res.retry) { if (this.prac) { this.endPrac(); return false; } this.next(); } } }
      else if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 조각 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PANG._pracDone) return; PANG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    const C = window.CR8; this.round++; this.res = null; this.tries = 0; this.got = 0; this.drag = null; if (!C) return;
    if (this.prac) this.cur = PANG_R.sam;
    else {
      if (!this.bag.length) this.bag = ['ant', 'aus', 'nam', 'ind', 'afr', 'sam2', 'ant2', 'sam'].map((k, i) => [i < 4 ? Math.random() : 1 + Math.random(), k]).sort((a, b) => b[0] - a[0]).map((v) => v[1]);
      this.cur = PANG_R[this.bag.pop()];
      if (this.round > 1) msg('');
    }
    const c = this.cur; this.pr = C.laea(c.v[0], c.v[1], c.v[2], 620, 318);
    const t = C.pose(this.pr, c.k, C.fitQ(c.k)); this.tg = t;
    const off = (70 + Math.random() * 90) * (Math.random() < .5 ? -1 : 1) * PANG_D;
    this.pos = this.pr.inv(c.sp[0], c.sp[1]); this.th = t.th + off; this.setq();
  },
  setq() { this.q = window.CR8.place(this.pr, this.cur.k, this.pos, this.th); },
  knob() { return window.CR8.knobPos(this.pr, this.cur.k, this.q, this.th, 104, 1100, 619); },
  judge() {
    const C = window.CR8, dp = C.ang(this.pos, this.tg.p), da = C.dth(this.th, this.tg.th);
    let pts = dp <= 4 && da <= 12 ? 3 : dp <= 8 && da <= 22 ? 2 : dp <= 14 && da <= 36 ? 1 : 0;
    this.tries++;
    const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got);
    this.got += add; this.score += add;
    const retry = !this.prac && this.tries < 2 && pts < 3;
    if (!this.prac && !retry) { if (this.got > 0) this.hit++; if (pts < 3) { PANG_STAT.n++; if (dp > 8) PANG_STAT.pos++; else PANG_STAT.rot++; } }
    this.res = { pts, add, dp, da, retry };
    const why = dp > 8 ? (da > 22 ? '자리와 방향이 모두 달라요' : '방향은 좋아요. 자리를 더 가까이') : da > 22 ? '자리는 좋아요. 방향을 더 돌려요' : '거의 다 왔어요';
    if (pts === 3) msg('딱 맞았어요! +' + add + '점', 'ok'); else msg(why + (add ? ' (+' + add + '점)' : ''), pts ? 'ok' : 'no');
    this.pause = pts === 3 ? 1.8 : 3.2;
  },
  down(e) {
    if (this.done || !this.cur) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) {
      if (this.res.retry) { if (hit(PANG_BTN.again)) { this.res = null; msg('고쳐서 다시 눌러요.', ''); } else if (hit(PANG_BTN.next)) { if (this.got > 0) this.hit++; PANG_STAT.n++; if (this.res.dp > 8) PANG_STAT.pos++; else PANG_STAT.rot++; this.next(); msg(''); } }
      return;
    }
    if (hit(PANG_BTN.go)) { this.judge(); return; }
    const K = this.knob(); if (Math.hypot(p.x - K.x, p.y - K.y) < 46) { this.drag = { m: 'rot', cx: K.cx, cy: K.cy }; return; }
    const C = window.CR8, xy = this.pr.p(this.pos);
    if (C.hit(this.cur.k, this.q, this.pr, p.x, p.y) || Math.hypot(p.x - xy[0], p.y - xy[1]) < 60) this.drag = { m: 'move', dx: p.x - xy[0], dy: p.y - xy[1] };
  },
  move(e) {
    const d = this.drag; if (!d || this.res) return; const p = this.p(e);
    if (d.m === 'rot') this.th = Math.atan2(-(p.y - d.cy), p.x - d.cx) - Math.PI / 2;
    else this.pos = this.pr.inv(Math.max(30, Math.min(1070, p.x - d.dx)), Math.max(70, Math.min(600, p.y - d.dy)));
    this.setq();
  },
  up() { this.drag = null; },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    const C = window.CR8;
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '조각 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    if (!C) { cx.restore(); return; }
    C.sea(cx, 1100, 619);
    if (!this.cur) { const pr = C.gview(300, 560, 300); C.graticule(cx, pr); C.piece(cx, 'afr', C.fitQ('afr'), pr); C.piece(cx, 'sam', C.slerp(C.I, C.fitQ('sam'), .35), pr); C.piece(cx, 'aus', C.slerp(C.I, C.fitQ('aus'), .4), pr); cx.restore(); return; }
    const pr = this.pr, c = this.cur; C.graticule(cx, pr);
    const marks = (kk, q) => { C.fossils(cx, kk, q, pr, { size: 24 }); if (kk === 'nam' || kk === 'eur') C.mountains(cx, kk, q, pr, 15); };
    c.fix.forEach((f) => { C.piece(cx, f, C.fitQ(f), pr); });
    c.fix.forEach((f) => { marks(f, C.fitQ(f)); const xy = pr.p(C.qrot(C.fitQ(f), C.P[f].c)); if (xy[0] > 60 && xy[0] < 1040 && xy[1] > 70 && xy[1] < 520) C.name(cx, C.NAME[f], xy[0], xy[1] + 8, 26); });
    C.piece(cx, c.k, this.q, pr, { lift: !this.res, glow: '#ffd60a' }); marks(c.k, this.q);
    const xy = pr.p(this.pos); C.name(cx, C.NAME[c.k], xy[0], xy[1] + 8, 27);
    if (this.res && !this.res.retry) { cx.save(); cx.setLineDash([12, 9]); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); C.P[c.k].land.forEach((r) => { r.forEach((v, i) => { const a = pr.p(C.qrot(C.fitQ(c.k), v)); if (i) cx.lineTo(a[0], a[1]); else cx.moveTo(a[0], a[1]); }); cx.closePath(); }); cx.stroke(); cx.restore(); C.pill(cx, '노란 점선 = 옛 자리', 170, 596, '#ffd60a', 24); }
    if (!this.res) { C.knob(cx, this.knob()); this.box(PANG_BTN.go, '여기야!', '#0a84ff'); }
    else if (this.res.retry) { this.box(PANG_BTN.again, '한 번 더 (−1점)', '#0a84ff'); this.box(PANG_BTN.next, '다음 조각', '#2c2c2e'); }
    if (this.res) C.pill(cx, this.res.pts === 3 ? '딱 맞았어요! +' + this.res.add + '점' : this.res.pts ? '가까워요! +' + this.res.add + '점' : '조금 더!', 190, 96, this.res.pts ? '#7cf29a' : '#ffb4a8', 34);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pangea = function () {
  const S = PANG_STAT;
  if (S.rot && S.rot >= S.pos) return { weak: '방향 맞추기', hint: '해안선이 마주 보는 쪽을 먼저 정하고, 손잡이로 화석이 이어지게 돌려요.' };
  if (S.pos) return { weak: '자리 맞추기', hint: '같은 화석이 있는 곳, 이어지는 산맥이 만나는 곳을 먼저 찾아요.' };
  return { hint: '옛 자리를 모두 잘 찾았어요.' };
};

/* ---------- 지권의 변화 9차시 · 지진 감시단 (확신 걸기) ----------
   지도에 표시한 자리를 보고 먼저 1·2·3칸을 걸고 답을 누름. 두 가지 문제:
   ㉮ 판의 경계(선)만 보임 → 이 둘레에서 큰 지진이 잦았을까?  ㉯ 지진·화산(점)만 보임 → 판의 경계가 지나갈까?
   답하면 가려져 있던 실제 기록이 나타남. 맞으면 건 만큼 오르고, 틀리면 (건 수 − 1)칸 내려감(0 아래로는 안 감).
   60초, 처음 두 문제는 연습. 8차시(손맛 조준)와 다른 방식. 지도·자료는 cr9-core.js(CR9).
   과학 약속: 둘레 500 km, 2007~2016년 규모 5.5 이상. 애매한 자리(경계에서 조금 떨어진 곳)는 문제로 내지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
const RING_STAT = { a: 0, ax: 0, b: 0, bx: 0 };
/* t: 'a' 선 보고 지진 맞히기 / 'b' 점 보고 선 맞히기. p: [경도, 위도], y: 첫 번째 답(예)이 맞는가 */
const RING_Q = [
  { t: 'a', p: [140, 37], y: true, why: '일본은 여러 판이 만나는 경계에 있어요.' },
  { t: 'a', p: [-71, -30], y: true, why: '칠레 앞바다에 판의 경계가 지나가요.' },
  { t: 'a', p: [97, 1], y: true, why: '인도네시아 수마트라 옆은 판의 경계예요.' },
  { t: 'a', p: [-172, 52], y: true, why: '알류샨 열도를 따라 판의 경계가 있어요.' },
  { t: 'a', p: [-100, 17], y: true, why: '멕시코 남쪽 바닷가에 판의 경계가 있어요.' },
  { t: 'a', p: [125, 12], y: true, why: '필리핀 둘레는 판의 경계예요.' },
  { t: 'a', p: [-50, -12], y: false, why: '브라질 안쪽은 판의 경계에서 아주 멀어요.' },
  { t: 'a', p: [122, -26], y: false, why: '오스트레일리아 서쪽은 판의 안쪽이에요.' },
  { t: 'a', p: [-100, 55], y: false, why: '캐나다 가운데는 판의 안쪽이에요.' },
  { t: 'a', p: [95, 62], y: false, why: '시베리아 안쪽은 판의 경계에서 멀어요.' },
  { t: 'a', p: [45, 57], y: false, why: '러시아 서쪽 평원은 판의 안쪽이에요.' },
  { t: 'b', p: [142, 38], y: true, why: '점이 띠처럼 이어지는 곳에 경계가 있어요.' },
  { t: 'b', p: [-71, -22], y: true, why: '남아메리카 서쪽 바닷가를 따라 경계가 있어요.' },
  { t: 'b', p: [-178, -22], y: true, why: '지진이 아주 잦은 띠, 판의 경계예요.' },
  { t: 'b', p: [-14, -20], y: true, why: '점이 드문 편이지만 대서양 가운데로 이어져요.' },
  { t: 'b', p: [100, -2], y: true, why: '점과 화산이 줄지어 있는 곳이 경계예요.' },
  { t: 'b', p: [-50, -12], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' },
  { t: 'b', p: [95, 62], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' },
  { t: 'b', p: [-100, 55], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' },
  { t: 'b', p: [122, -26], y: false, why: '둘레에 점이 없는 판의 안쪽이에요.' }
];
const RING_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const RING_V = { x: 14, y: 58, w: 760, h: 548 }, RING_SPAN = 34;   /* 보이는 범위: 가운데에서 좌우 34° */
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="ring"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="ring"] .ghud,.gm[data-game="ring"] .ghud *{font-size:30px!important}.gm[data-game="ring"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="ring"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="ring"] .gnote{font-size:24px}.gm[data-game="ring"] .gside .small{font-size:23px}' +
    '.gm[data-game="ring"] .gb{min-height:68px;font-size:26px}.gm[data-game="ring"].playing .ghow{display:none}' +
    '#sc-game[data-game="ring"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="ring"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RINGG = { gate: true, id: 'ring', title: '지진 감시단', link: '9차시 흔들리는 땅의 지도',
  how: '① 오른쪽에서 몇 칸을 걸지 먼저 정해요. ② 답을 눌러요. 맞으면 건 만큼 오르고, 틀리면 1칸 걸기는 그대로, 2칸은 1칸, 3칸은 2칸 내려가요. 처음 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 올라간 칸이에요. 지진은 2007~2016년 규모 5.5 이상, 둘레는 500 km예요.',
  better: 'high', fmt: (v) => v + '칸',
  ph: '예) 선이 먼 곳인데 지진이 잦다고 3칸을 걸었어요. 다음에는 경계선까지의 거리를 먼저 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  bets() { return [0, 1, 2].map((i) => ({ x: 792 + i * 100, y: 228, w: 92, h: 76, n: i + 1 })); },
  ans() { return [0, 1].map((i) => ({ x: 792, y: 326 + i * 90, w: 292, h: 78, i })); },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 13 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  lines(s, mw, px, wt) { cx.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; if (cx.measureText(s).width <= mw) return [s]; const w = s.split(' '); let a = '', out = []; w.forEach((t) => { if (cx.measureText(a + (a ? ' ' : '') + t).width > mw && a) { out.push(a); a = t; } else a += (a ? ' ' : '') + t; }); out.push(a); return out; },
  cover() {
    this.cur = null; this.h = 0; this.bet = 0; this.res = null; this.left = 60; this.round = 0; this.st = 0; this.prac = false;
    const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    cx.fillStyle = 'rgba(18,28,46,.95)'; RING_RR(190, 190, 720, 220, 24); cx.fill(); cx.strokeStyle = '#7df9ff'; cx.lineWidth = 3; cx.stroke();
    this.fit('지진 감시단', 550, 290, 660, 64, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 366, 660, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RINGG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(RING_STAT).forEach((k) => { RING_STAT[k] = 0; }); }
    this.h = 0; this.left = 60; this.round = 0; this.hit = 0; this.pause = 0; this.bet = 0; this.res = null; this.bag = []; this.last = -1; this.st = 0; this.rt = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 몇 칸을 걸지 먼저 눌러요.' : '확신이 클수록 많이 걸어요. 틀리면 내려가요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.res) this.rt += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.h, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RINGG._pracDone) return; RINGG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = RING_Q.map((s, i) => i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let k = this.bag.pop(); if (this.prac) k = this.round === 0 ? 0 : 16;
    this.cur = RING_Q[k]; this.last = k; this.res = null; this.bet = 0; this.rt = 0; this.round++; this.base = null;
  },
  down(e) {
    if (this.done || this.res || this.pause > 0) return; const p = this.p(e);
    for (const b of this.bets()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.bet = b.n; msg(b.n + '칸을 걸었어요. 이제 답을 눌러요.', ''); return; }
    for (const b of this.ans()) if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h) { this.answer(b.i); return; }
  },
  answer(i) {
    if (!this.bet) { msg('먼저 몇 칸을 걸지 눌러요.', 'no'); return; }
    const S = this.cur, good = (i === 0) === S.y, c = this.bet, gain = good ? c : -Math.min(this.h, c - 1);
    this.res = { good, gain, pick: i }; this.h += gain;
    if (!this.prac) { if (good) this.hit++; RING_STAT[S.t]++; if (!good) RING_STAT[S.t + 'x']++; }
    msg((good ? '정답! ' : '아쉬워요. ') + (gain > 0 ? gain + '칸 올라가요' : gain < 0 ? (-gain) + '칸 내려가요' : '제자리예요'), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 4.2;
  },
  /* 가운데가 S.p 인 지역 지도 */
  view() {
    const S = this.cur, V = RING_V, lo0 = S.p[0], la0 = S.p[1], s = V.w / (2 * RING_SPAN), cs = Math.max(.55, Math.cos(la0 * Math.PI / 180));
    const sx = s, sy = s / cs, cxm = V.x + V.w / 2, cym = V.y + V.h / 2;
    const d = (lo) => { let a = lo - lo0; while (a >= 180) a -= 360; while (a < -180) a += 360; return a; };
    return { sx, sy, d, cxm, cym, la0, cs, p: (lo, la) => [cxm + d(lo) * sx, cym - (la - la0) * sy] };
  },
  drawMap() {
    const C = window.CR9, S = this.cur, V = RING_V, v = this.view(), show = !!this.res;
    cx.save(); RING_RR(V.x, V.y, V.w, V.h, 16); cx.clip(); cx.fillStyle = '#123a60'; cx.fillRect(V.x, V.y, V.w, V.h);
    cx.fillStyle = '#5b6f57'; cx.strokeStyle = '#c3d3b4'; cx.lineWidth = 1.6; cx.lineJoin = 'round';
    window.CRW.LAND.forEach((ring) => {
      let prev = null; const pts = []; let near = false;
      for (let i = 0; i < ring.length; i++) { let a = v.d(ring[i][0]); if (prev != null) { while (a - prev > 180) a -= 360; while (prev - a > 180) a += 360; } prev = a; pts.push([v.cxm + a * v.sx, v.cym - (ring[i][1] - v.la0) * v.sy]); if (Math.abs(a) < 60 && Math.abs(ring[i][1] - v.la0) < 45) near = true; }
      if (!near) return; cx.beginPath(); pts.forEach((q, i) => (i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]))); cx.closePath(); cx.fill(); cx.stroke();
    });
    const lines = () => { cx.lineCap = 'round'; [[8, '#04101f'], [4.5, '#7df9ff']].forEach((w) => { cx.strokeStyle = w[1]; cx.lineWidth = w[0]; cx.beginPath(); C.B.forEach((l) => { let pv = null; l.forEach((q) => { const p = v.p(q[0], q[1]); if (pv && Math.abs(p[0] - pv[0]) < V.w) cx.lineTo(p[0], p[1]); else cx.moveTo(p[0], p[1]); pv = p; }); }); cx.stroke(); }); };
    const dots = (frac) => {
      cx.fillStyle = C.QC; cx.globalAlpha = .85; cx.beginPath(); const n = Math.round(C.Q.length * frac);
      for (let i = 0; i < n; i++) { const q = C.Q[i]; if (Math.abs(q[1] - v.la0) > 40) continue; const p = v.p(q[0], q[1]); if (p[0] < V.x || p[0] > V.x + V.w || p[1] < V.y || p[1] > V.y + V.h) continue; cx.moveTo(p[0] + 4, p[1]); cx.arc(p[0], p[1], 4, 0, 6.2832); } cx.fill(); cx.globalAlpha = 1;
      cx.fillStyle = C.VC; cx.strokeStyle = '#3a2600'; cx.lineWidth = 1; cx.beginPath(); C.V.forEach((q, i) => { if (i > C.V.length * frac || Math.abs(q[1] - v.la0) > 40) return; const p = v.p(q[0], q[1]); if (p[0] < V.x || p[0] > V.x + V.w) return; C.tri(cx, p[0], p[1], 6); }); cx.fill(); cx.stroke();
    };
    const reveal = Math.min(1, this.rt / 1.1);
    if (S.t === 'a') { lines(); if (show) dots(reveal); }
    else { dots(1); if (show) { cx.save(); cx.globalAlpha = reveal; lines(); cx.restore(); } }
    /* 표시한 자리: 둘레 500 km */
    const rx = 500 / (111.2 * v.cs) * v.sx, ry = 500 / 111.2 * v.sy, pu = 1 + .04 * Math.sin(this.st * 5);
    cx.strokeStyle = '#04101f'; cx.lineWidth = 9; cx.beginPath(); cx.ellipse(v.cxm, v.cym, rx * pu, ry * pu, 0, 0, 6.2832); cx.stroke(); cx.strokeStyle = '#fff'; cx.lineWidth = 4.5; cx.stroke();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(v.cxm, v.cym, 6, 0, 6.2832); cx.fill();
    cx.restore();
    const tagw = (s, y, col) => { cx.font = '900 25px "Pretendard Variable",Pretendard,sans-serif'; const w = cx.measureText(s).width + 28; cx.fillStyle = 'rgba(8,12,20,.9)'; RING_RR(V.x + 12, y, w, 42, 12); cx.fill(); cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(s, V.x + 26, y + 30); };
    tagw(S.t === 'a' ? (show ? '선 = 판의 경계 · 점 = 지진·화산' : '선 = 판의 경계') : (show ? '점 = 지진·화산 · 선 = 판의 경계' : '● 지진 · ▲ 화산'), V.y + 12, '#fff');
    if (show) { const k = C.count(S.p[0], S.p[1], 500); tagw('동그라미 안: 지진 ' + k.q + '번 · 화산 ' + k.v + '곳', V.y + V.h - 56, '#ffd60a'); }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · <b>' + this.h + '</b>칸', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = this.cur, res = this.res;
    if (S && window.CR9 && window.CRW) {
      this.drawMap();
      const qs = S.t === 'a' ? ['동그라미 안에서', '큰 지진이 잦았을까?'] : ['동그라미 안으로', '판의 경계가 지나갈까?'];
      cx.fillStyle = '#1c1c1f'; RING_RR(792, 58, 292, 116, 14); cx.fill(); qs.forEach((s, i) => this.fit(s, 938, 106 + i * 44, 272, 30, '#ffd60a', 900));
      this.fit('몇 칸을 걸까?', 938, 210, 280, 26, '#c9d6e4', 800);
      this.bets().forEach((b) => { const on = this.bet === b.n; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; RING_RR(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = on ? '#fff' : '#64aaff'; cx.lineWidth = 3; cx.stroke(); this.fit(b.n + '칸', b.x + b.w / 2, b.y + 49, b.w - 10, 32, on ? '#1b1404' : '#fff', 900); });
      const opt = S.t === 'a' ? ['잦았다', '거의 없었다'] : ['지나간다', '안 지나간다'];
      this.ans().forEach((b) => {
        const right = res && (b.i === 0) === S.y, wrong = res && res.pick === b.i && !res.good;
        cx.fillStyle = right ? '#1f7a44' : wrong ? '#8a2f35' : '#2c2c2e'; RING_RR(b.x, b.y, b.w, b.h, 18); cx.fill(); cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ffb4a8' : this.bet ? '#64aaff' : '#48484a'; cx.lineWidth = 3; cx.stroke();
        this.fit(opt[b.i], b.x + b.w / 2, b.y + 50, b.w - 30, 32, '#fff', 900);
      });
      if (res) { cx.fillStyle = res.good ? '#123c24' : '#481c20'; RING_RR(792, 506, 292, 100, 14); cx.fill(); const L = this.lines(S.why, 268, 24, 800).slice(0, 3); L.forEach((s, i) => this.fit(s, 938, 556 - (L.length - 1) * 15 + i * 31, 272, 24, '#fff', 800)); }
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.ring = function () {
  const a = RING_STAT.ax, b = RING_STAT.bx;
  if (!a && !b) return null;
  return a >= b ? { weak: '선을 보고 지진이 잦은 곳 찾기', hint: '판의 경계선에서 가까우면 잦고, 멀면 드물어요.' } : { weak: '점을 보고 판의 경계 찾기', hint: '지진과 화산 점이 띠처럼 이어지는 곳을 따라가 봐요.' };
};

const GAMES = { opn: OPG, mineral: MNG, igneous: IGG, climb: CLG, press: PRG, history: AHG, giant: GING, pangea: PANG, ring: RINGG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
