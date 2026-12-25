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
