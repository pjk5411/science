/* 물질의 상태 변화 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 물질의 상태 변화 1차시 · 증발일까? (확신 걸기) ----------
   생활 장면이 하나씩 나옴. 먼저 확신 카드(1 · 2 · 3)를 고르고, 증발인지 아닌지 답함.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감).
   가끔 비교 장면(햇빛과 그늘에 넌 수건)이 나와 어느 쪽이 먼저 마를지 고름. 답하기 전에는 마르는 모습을 보여 주지 않음.
   틀리거나 맞히면 왜 그런지 한 줄 설명. 「아닌 것」 장면의 설명에는 4차시 이름(융해·액화 등)을 쓰지 않음.
   60초. 맨 처음 세 장면은 연습(기록 없음).
   확신 카드는 공통 틀(games-head.js) 반영 전이라 이 게임 안에서만 만듦 → 공통 틀이 생기면 옮길 것. */
const EV_STAT = { y: 0, yx: 0, n: 0, nx: 0, c: 0, cx: 0, b3: 0, b3x: 0 };
const EV_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const EV_PW = 608, EV_PH = 400;   /* 그림 칸 크기 (왼쪽 위 16, 58) */
const EV_CL = (v) => Math.max(0, Math.min(1, v));
function evSky(top, bot) { const g = cx.createLinearGradient(0, 0, 0, EV_PH); g.addColorStop(0, top); g.addColorStop(1, bot); cx.fillStyle = g; cx.fillRect(0, 0, EV_PW, EV_PH); }
function evSun(x, y, r) { const g = cx.createRadialGradient(x, y, 4, x, y, r * 3); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.25, 'rgba(255,224,120,.9)'); g.addColorStop(1, 'rgba(255,224,120,0)'); cx.fillStyle = g; cx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
function evDrop(x, y, r, a) { if (r < .5) return; cx.save(); cx.globalAlpha = a == null ? 1 : a; const g = cx.createRadialGradient(x - r * .3, y - r * .4, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.5, 'rgba(190,225,255,.7)'); g.addColorStop(1, 'rgba(120,170,220,.55)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 6.283); cx.fill(); cx.restore(); }
/* 빨래: 젖은 티셔츠와 수건이 마름 (마른 정도 u) */
function evShirt(x, y, s, wet, col) {
  cx.save(); cx.translate(x, y); cx.scale(s, s);
  cx.beginPath(); cx.moveTo(-40, 0); cx.quadraticCurveTo(-20, 10, 0, 10); cx.quadraticCurveTo(20, 10, 40, 0); cx.lineTo(84, 22); cx.lineTo(70, 58); cx.lineTo(48, 48); cx.lineTo(50, 150); cx.quadraticCurveTo(0, 158, -50, 150); cx.lineTo(-48, 48); cx.lineTo(-70, 58); cx.lineTo(-84, 22); cx.closePath();
  const g = cx.createLinearGradient(-60, 0, 60, 150); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); cx.fillStyle = g; cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.18)'; cx.lineWidth = 2; cx.stroke();
  cx.strokeStyle = 'rgba(0,0,0,.10)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(-20, 60); cx.quadraticCurveTo(-26, 100, -16, 140); cx.moveTo(18, 70); cx.quadraticCurveTo(24, 110, 14, 146); cx.stroke();
  if (wet > .01) { cx.save(); cx.beginPath(); cx.moveTo(-40, 0); cx.quadraticCurveTo(0, 10, 40, 0); cx.lineTo(84, 22); cx.lineTo(70, 58); cx.lineTo(48, 48); cx.lineTo(50, 150); cx.quadraticCurveTo(0, 158, -50, 150); cx.lineTo(-48, 48); cx.lineTo(-70, 58); cx.lineTo(-84, 22); cx.closePath(); cx.clip();
    cx.globalAlpha = .4 * wet; cx.fillStyle = '#1b2a3a'; cx.beginPath(); cx.moveTo(-90, 40); for (let i = 0; i <= 6; i++) cx.lineTo(-90 + i * 30, 34 + (i % 2) * 10); cx.lineTo(90, 170); cx.lineTo(-90, 170); cx.closePath(); cx.fill(); cx.restore();
    for (let i = 0; i < 3; i++) evDrop(-30 + i * 30, 156 + ((i * 7) % 5), 4 * wet, wet); }
  cx.restore();
}
function evTowel(x, y, w, h, wet, col) {
  cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + w, y); cx.lineTo(x + w + 2, y + h); for (let i = 0; i <= 6; i++) cx.lineTo(x + w - i * w / 6, y + h + (i % 2 ? 4 : 0)); cx.closePath();
  const g = cx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); cx.fillStyle = g; cx.fill();
  cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fillRect(x, y + h - 22, w, 6);
  if (wet > .01) { cx.globalAlpha = .42 * wet; cx.fillStyle = '#1b2a3a'; cx.fillRect(x, y + h * .35, w, h * .65); cx.globalAlpha = 1; for (let i = 0; i < 3; i++) evDrop(x + 14 + i * (w - 28) / 2, y + h + 10, 4.5 * wet, wet); }
}
function evPin(x, y) { cx.fillStyle = '#d9b380'; EV_RR(x - 4, y - 10, 8, 22, 3); cx.fill(); cx.fillStyle = '#9b7a52'; cx.fillRect(x - 4, y - 2, 8, 2); }
function evLine(y) { cx.strokeStyle = '#6d6d72'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(30, y); cx.quadraticCurveTo(EV_PW / 2, y + 16, EV_PW - 30, y); cx.stroke();
  cx.fillStyle = '#8a8f98'; cx.fillRect(22, y - 8, 10, EV_PH - y + 8); cx.fillRect(EV_PW - 32, y - 8, 10, EV_PH - y + 8); }
const EV_SCENES = {
  cloth: { yes: true, cap: '젖은 빨래를 햇볕에 널었더니 바짝 말랐어요.', why: '옷 속 물의 입자가 표면에서 떨어져 나와 기체가 되어 날아갔어요.',
    draw(t) { const u = EV_CL((t % 5) / 4); evSky('#5aa6ee', '#cfe8ff'); evSun(520, 60, 30); cx.fillStyle = '#6aa85a'; cx.fillRect(0, 330, EV_PW, 70); evLine(90);
      evShirt(200, 98, .95, 1 - u, ['#f2f2f4', '#c9ccd2']); evTowel(340, 100, 150, 180, 1 - u, ['#ffb59e', '#ef8a6c']); evPin(170, 98); evPin(232, 98); evPin(352, 101); evPin(478, 101); } },
  tank: { yes: true, cap: '뚜껑 없는 어항의 물이 며칠 사이에 조금씩 줄었어요.', why: '수면에서 물의 입자가 떨어져 나와 기체가 되었어요. 물을 퍼 간 사람은 없어요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#3a3f49'; cx.fillRect(0, 0, EV_PW, EV_PH); cx.fillStyle = '#6b5440'; cx.fillRect(0, 330, EV_PW, 70);
      const x = 120, y = 70, w = 370, h = 260, wl = y + 26 + 50 * u;
      const wg = cx.createLinearGradient(0, wl, 0, y + h); wg.addColorStop(0, 'rgba(110,190,240,.75)'); wg.addColorStop(1, 'rgba(40,110,170,.85)'); cx.fillStyle = wg; cx.fillRect(x, wl, w, y + h - wl);
      for (let i = 0; i < 40; i++) { cx.fillStyle = ['#c9b28c', '#a8916c', '#e2d3b4'][i % 3]; cx.beginPath(); cx.ellipse(x + 10 + (i * 37) % (w - 20), y + h - 10 - (i % 3) * 6, 9, 6, 0, 0, 6.283); cx.fill(); }
      cx.strokeStyle = '#3f9a4a'; cx.lineWidth = 7; cx.lineCap = 'round'; [[180, 0], [200, 1], [420, 0], [440, 1]].forEach((p) => { cx.beginPath(); cx.moveTo(p[0], y + h - 14); cx.bezierCurveTo(p[0] - 20 + 40 * p[1], y + h - 80, p[0] + 20 - 40 * p[1], y + h - 120, p[0] + 6, y + h - 170); cx.stroke(); });
      cx.strokeStyle = 'rgba(230,245,255,.9)'; cx.lineWidth = 5; cx.strokeRect(x, y, w, h); cx.fillStyle = 'rgba(255,255,255,.18)'; cx.fillRect(x + 10, y + 10, 12, h - 20);
      cx.setLineDash([10, 8]); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x - 4, y + 26); cx.lineTo(x + w + 14, y + 26); cx.stroke(); cx.setLineDash([]);
      text('처음', x - 10, y + 16, '#ffd60a', 18, 'right'); text('물 높이', x - 10, y + 38, '#ffd60a', 18, 'right'); } },
  dew: { yes: true, cap: '아침 풀잎에 맺힌 이슬이 한낮이 되자 사라졌어요.', why: '이슬(물)의 입자가 표면에서 떨어져 나와 기체가 되었어요.',
    draw(t) { const u = EV_CL((t % 5) / 4); evSky(u < .5 ? '#f3c79a' : '#5aa6ee', '#dff0ff'); evSun(80 + 380 * u, 220 - 160 * u, 26);
      for (let k = 0; k < 6; k++) { const bx = 60 + k * 95, top = 120 + (k * 41) % 70, sg = k % 2 ? 1 : -1; cx.fillStyle = k % 2 ? '#3f8f3c' : '#4ba446';
        cx.beginPath(); cx.moveTo(bx - 16, EV_PH); cx.quadraticCurveTo(bx + sg * 50, top + 140, bx + sg * 26, top); cx.quadraticCurveTo(bx + sg * 30, top + 140, bx + 16, EV_PH); cx.fill();
        for (let j = 0; j < 3; j++) evDrop(bx + sg * (22 - j * 6), top + 60 + j * 70, (7 + (k + j) % 3 * 2) * (1 - u), 1 - u * .6); } } },
  salt: { yes: true, cap: '바닷물을 넓은 염전에 가두어 두니 물이 줄고 소금이 남았어요.', why: '바닷물 속 물이 증발해서 기체가 되어 날아가고, 소금만 남았어요.',
    draw(t) { const u = EV_CL((t % 5) / 4); evSky('#4f9fe6', '#d8ecff'); evSun(500, 56, 30); cx.fillStyle = '#4f6f9a'; cx.fillRect(0, 130, EV_PW, 24);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const y0 = 160 + r * 80, h = 70, sk = 26 * (2 - r) / 2, x0 = 30 + c * 190 - sk * (1 - c), w = 180 + sk;
        cx.fillStyle = '#7d6f62'; cx.fillRect(x0 - 4, y0 - 4, w + 8, h + 8); cx.fillStyle = '#a49686'; cx.fillRect(x0, y0, w, h);
        cx.fillStyle = 'rgba(120,180,230,' + (.8 * (1 - u)) + ')'; cx.fillRect(x0, y0, w, h);
        if (u > .3) { cx.fillStyle = 'rgba(255,255,255,' + EV_CL((u - .3) / .6) + ')'; for (let i = 0; i < 9; i++) { cx.beginPath(); cx.ellipse(x0 + 12 + i * (w - 24) / 8, y0 + 18 + (i % 3) * 18, 7, 4, 0, 0, 6.283); cx.fill(); } }
        cx.fillStyle = 'rgba(255,255,255,.4)'; cx.fillRect(x0 + 8, y0 + 6, w * .4, 3); } } },
  paint: { yes: true, cap: '종이에 칠한 수채 물감이 시간이 지나자 말랐어요.', why: '물감 속 물이 증발해서 기체가 되었어요. 물감 알갱이는 종이에 남아요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#7a5c40'; cx.fillRect(0, 0, EV_PW, EV_PH); cx.fillStyle = 'rgba(0,0,0,.25)'; cx.fillRect(68, 48, 480, 330);
      cx.fillStyle = '#fbf8f0'; cx.fillRect(60, 40, 480, 330);
      cx.save(); cx.beginPath(); cx.moveTo(110, 200); cx.bezierCurveTo(200, 120, 330, 280, 490, 170); cx.lineTo(490, 240); cx.bezierCurveTo(330, 350, 200, 190, 110, 270); cx.closePath(); cx.clip();
      const g = cx.createLinearGradient(110, 0, 490, 0); g.addColorStop(0, '#3c7fd0'); g.addColorStop(.5, '#58a7e6'); g.addColorStop(1, '#2d6fc0'); cx.fillStyle = g; cx.fillRect(100, 110, 400, 250);
      cx.fillStyle = 'rgba(255,255,255,' + (.42 * (1 - u)) + ')'; for (let i = 0; i < 6; i++) { cx.beginPath(); cx.ellipse(150 + i * 60, 210 + Math.sin(i) * 20, 30, 6, -.2, 0, 6.283); cx.fill(); }
      cx.restore();
      cx.save(); cx.translate(440, 330); cx.rotate(-.5); cx.fillStyle = '#c8402e'; EV_RR(0, -7, 150, 14, 6); cx.fill(); cx.fillStyle = '#c0c4ca'; cx.fillRect(-26, -8, 28, 16); cx.fillStyle = '#3c7fd0'; cx.beginPath(); cx.moveTo(-26, -8); cx.quadraticCurveTo(-54, 0, -26, 8); cx.fill(); cx.restore(); } },
  gotgam: { yes: true, cap: '처마에 매달아 둔 감이 쪼글쪼글한 곶감이 되었어요.', why: '감 속 물이 증발해서 기체가 되어 날아갔어요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#e9dcc4'; cx.fillRect(0, 0, EV_PW, EV_PH); cx.fillStyle = '#5e4632'; cx.fillRect(0, 0, EV_PW, 36); for (let i = 0; i < 12; i++) { cx.fillStyle = 'rgba(0,0,0,.15)'; cx.fillRect(i * 52, 0, 4, 36); }
      for (let s = 0; s < 4; s++) { const x = 110 + s * 130; cx.strokeStyle = '#8a6a45'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, 36); cx.lineTo(x, 380); cx.stroke();
        for (let j = 0; j < 4; j++) { const y = 80 + j * 78, k = 1 - .28 * u; cx.save(); cx.translate(x, y); cx.scale(k, k);
          const g = cx.createRadialGradient(-8, -8, 4, 0, 0, 30); g.addColorStop(0, u > .5 ? '#d07a3a' : '#ffb04a'); g.addColorStop(1, u > .5 ? '#8a3f1c' : '#e0701e'); cx.fillStyle = g;
          cx.beginPath(); cx.moveTo(0, -26); cx.bezierCurveTo(28, -26, 32, 10, 18, 24); cx.quadraticCurveTo(0, 34, -18, 24); cx.bezierCurveTo(-32, 10, -28, -26, 0, -26); cx.fill();
          if (u > .4) { cx.strokeStyle = 'rgba(70,30,10,' + EV_CL(u - .4) + ')'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(-12, -6); cx.quadraticCurveTo(-4, 6, -10, 18); cx.moveTo(8, -10); cx.quadraticCurveTo(14, 4, 6, 18); cx.stroke(); }
          cx.fillStyle = '#5a6a2c'; cx.beginPath(); cx.ellipse(-8, -28, 10, 4, -.4, 0, 6.283); cx.ellipse(8, -28, 10, 4, .4, 0, 6.283); cx.fill(); cx.restore(); } } } },
  ice: { yes: false, cap: '접시에 꺼내 둔 얼음이 녹아 물이 되었어요.', why: '얼음(고체)이 물(액체)로 변했어요. 액체가 기체로 변한 게 아니라서 증발이 아니에요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#d9c7a8'; cx.fillRect(0, 0, EV_PW, EV_PH); cx.fillStyle = 'rgba(0,0,0,.2)'; cx.beginPath(); cx.ellipse(310, 300, 230, 60, 0, 0, 6.283); cx.fill();
      cx.fillStyle = '#f4f6f8'; cx.beginPath(); cx.ellipse(304, 290, 220, 58, 0, 0, 6.283); cx.fill(); cx.fillStyle = '#e1e6ec'; cx.beginPath(); cx.ellipse(304, 288, 180, 44, 0, 0, 6.283); cx.fill();
      cx.fillStyle = 'rgba(150,200,245,.6)'; cx.beginPath(); cx.ellipse(304, 290, 40 + 130 * u, 10 + 30 * u, 0, 0, 6.283); cx.fill();
      [[250, 250], [330, 238], [300, 268]].forEach((p, i) => { const s = 54 * (1 - .75 * u); if (s < 4) return; cx.save(); cx.translate(p[0], p[1] + (54 - s) * .5); cx.rotate(.2 * (i - 1));
        const g = cx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(240,250,255,.95)'); g.addColorStop(1, 'rgba(170,210,240,.85)'); cx.fillStyle = g; EV_RR(-s / 2, -s / 2, s, s, s * .18); cx.fill();
        cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 2; cx.stroke(); cx.restore(); }); } },
  cup: { yes: false, cap: '냉장고에서 꺼낸 찬 컵 겉면에 물방울이 맺혔어요.', why: '공기 중의 수증기(기체)가 찬 컵에 닿아 물방울(액체)이 되었어요. 증발과 반대 방향이에요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#2f3a48'; cx.fillRect(0, 0, EV_PW, EV_PH); cx.fillStyle = '#7a5a3c'; cx.fillRect(0, 330, EV_PW, 70);
      cx.save(); cx.translate(304, 330); cx.fillStyle = 'rgba(200,225,255,.16)'; cx.beginPath(); cx.moveTo(-90, -250); cx.lineTo(90, -250); cx.lineTo(74, 0); cx.lineTo(-74, 0); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(255,150,70,.6)'; cx.beginPath(); cx.moveTo(-84, -190); cx.lineTo(84, -190); cx.lineTo(74, 0); cx.lineTo(-74, 0); cx.closePath(); cx.fill();
      cx.strokeStyle = 'rgba(230,240,255,.85)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-90, -250); cx.lineTo(-74, 0); cx.lineTo(74, 0); cx.lineTo(90, -250); cx.stroke();
      const n = Math.floor(70 * u); for (let i = 0; i < n; i++) { const a = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1), b = (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1), yy = -235 + b * 225, half = 88 - 14 * (yy + 250) / 250; evDrop(-half + 10 + a * (2 * half - 20), yy, 2.5 + (i % 4)); }
      cx.restore(); } },
  mirror: { yes: false, cap: '따뜻한 물로 샤워하자 욕실 거울이 뿌옇게 흐려졌어요.', why: '공기 중의 수증기(기체)가 차가운 거울에 닿아 작은 물방울(액체)이 되었어요. 증발이 아니에요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#cfd6dc'; cx.fillRect(0, 0, EV_PW, EV_PH); for (let x = 0; x < EV_PW; x += 60) for (let y = 0; y < EV_PH; y += 60) { cx.strokeStyle = 'rgba(0,0,0,.08)'; cx.strokeRect(x, y, 60, 60); }
      cx.fillStyle = '#8f969e'; EV_RR(124, 34, 360, 270, 14); cx.fill(); const g = cx.createLinearGradient(140, 50, 470, 290); g.addColorStop(0, '#a9c3d6'); g.addColorStop(1, '#6f8da5'); cx.fillStyle = g; cx.fillRect(140, 50, 328, 238);
      cx.fillStyle = 'rgba(255,255,255,.35)'; cx.beginPath(); cx.moveTo(170, 60); cx.lineTo(220, 60); cx.lineTo(160, 280); cx.lineTo(150, 280); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(236,240,244,' + (.85 * u) + ')'; cx.fillRect(140, 50, 328, 238);
      if (u > .5) for (let i = 0; i < 14; i++) evDrop(150 + (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1) * 310, 70 + (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1) * 200, 2.5 + i % 3, EV_CL((u - .5) * 2));
      cx.fillStyle = '#eef1f4'; EV_RR(150, 320, 310, 70, 20); cx.fill(); cx.fillStyle = '#b8bfc7'; cx.fillRect(296, 300, 16, 24); } },
  sugar: { yes: false, cap: '물에 넣은 각설탕이 점점 작아지더니 보이지 않게 되었어요.', why: '설탕이 물에 녹아 골고루 섞였어요. 액체가 기체로 변한 게 아니라서 증발이 아니에요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#2f3a48'; cx.fillRect(0, 0, EV_PW, EV_PH); cx.fillStyle = '#7a5a3c'; cx.fillRect(0, 340, EV_PW, 60);
      const x = 190, y = 70, w = 230, h = 270; cx.fillStyle = 'rgba(130,190,240,.35)'; cx.fillRect(x, y + 60, w, h - 60);
      const s = 70 * (1 - u); if (s > 3) { cx.fillStyle = '#fbfbfb'; EV_RR(x + w / 2 - s / 2, y + h - s - 4, s, s, 4); cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.12)'; cx.stroke(); }
      cx.strokeStyle = 'rgba(255,255,255,' + (.35 * Math.sin(u * 3.14)) + ')'; cx.lineWidth = 3; for (let i = 0; i < 5; i++) { cx.beginPath(); cx.moveTo(x + w / 2 - 30 + i * 15, y + h - 10); cx.bezierCurveTo(x + w / 2 - 60 + i * 30, y + h - 80, x + w / 2 + 20 - i * 10, y + h - 140, x + w / 2 - 10 + i * 8, y + h - 200); cx.stroke(); }
      cx.strokeStyle = 'rgba(230,240,255,.85)'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x, y + h); cx.lineTo(x + w, y + h); cx.lineTo(x + w, y); cx.stroke(); } },
  cmp: { cmp: true, cap: '똑같이 젖은 수건 두 장을 햇빛과 그늘에 널었어요. 어느 쪽이 먼저 마를까요?', why: '햇빛을 받는 쪽은 입자의 운동이 더 활발해져서 증발이 더 빨리 일어나요.',
    draw(t, after) { const u = after ? EV_CL(t / 2.5) : 0; evSky('#5aa6ee', '#d4ecff'); cx.fillStyle = '#6aa85a'; cx.fillRect(0, 330, EV_PW, 70);
      evSun(90, 56, 30); cx.fillStyle = 'rgba(255,236,170,.25)'; cx.beginPath(); cx.moveTo(60, 70); cx.lineTo(300, 70); cx.lineTo(300, 400); cx.lineTo(0, 400); cx.closePath(); cx.fill();
      cx.fillStyle = '#6c4d36'; cx.beginPath(); cx.moveTo(300, 30); cx.lineTo(EV_PW, 10); cx.lineTo(EV_PW, 44); cx.lineTo(300, 60); cx.closePath(); cx.fill(); cx.fillStyle = 'rgba(20,30,40,.35)'; cx.fillRect(300, 60, EV_PW - 300, EV_PH - 60);
      evLine(110); evTowel(80, 120, 150, 180, 1 - u, ['#8fc8ff', '#4f8fd6']); evTowel(380, 120, 150, 180, 1 - u * .35, ['#8fc8ff', '#4f8fd6']); evPin(92, 120); evPin(218, 120); evPin(392, 120); evPin(518, 120);
      text('햇빛', 155, 380, '#3a2a00', 24, 'center'); text('그늘', 455, 380, '#fff', 24, 'center'); } }
};
const EV_YES = ['cloth', 'tank', 'dew', 'salt', 'paint', 'gotgam'], EV_NO = ['ice', 'cup', 'mirror', 'sugar'];
const EVG = { gate: true, id: 'evap', n: 1, title: '증발일까?', link: '1차시 증발',
  how: '장면을 보고 먼저 확신 카드를 골라요. 그다음 증발인지 아닌지 답해요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 세 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 장면의 시간은 빠르게 보여 줘요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 김 서림도 물이 생기는 거라 헷갈렸는데, 액체가 기체로 변하는지만 확인해야 했다. 다음엔 확실할 때만 3을 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { const c = this.cur && EV_SCENES[this.cur].cmp; return [{ x: 650, y: 290, w: 426, h: 100, v: true, t: c ? '햇빛 쪽이 먼저' : '증발이에요' }, { x: 650, y: 408, w: 426, h: 100, v: false, t: c ? '그늘 쪽이 먼저' : '증발이 아니에요' }]; },
  init() {
    this.prac = !EVG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(EV_STAT).forEach((k) => { EV_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = null; this.since = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '액체가 기체로 변하는지 확인해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '장면'); return false; } }
      this.draw(); });
  },
  endPrac() { if (EVG._pracDone) return; EVG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    /* 세 장면에 한 번쯤 비교 장면 · 같은 장면이 이어지지 않게 */
    let k;
    if (this.round >= 2 && this.since >= 3 && Math.random() < .5) { k = 'cmp'; this.since = 0; }
    else { if (!this.bag.length) { this.bag = EV_YES.concat(EV_NO).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); } k = this.bag.pop(); this.since++; }
    if (this.prac && this.round === 0) k = 'cloth'; if (this.prac && this.round === 1) k = 'cup';
    this.cur = k; this.last = k; this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const S = EV_SCENES[this.cur], right = S.cmp ? true : S.yes, good = v === right, c = this.conf;
    const gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++;
      if (S.cmp) { EV_STAT.c++; if (!good) EV_STAT.cx++; } else if (S.yes) { EV_STAT.y++; if (!good) EV_STAT.yx++; } else { EV_STAT.n++; if (!good) EV_STAT.nx++; }
      if (c === 3) { EV_STAT.b3++; if (!good) EV_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.6;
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
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = EV_SCENES[this.cur];
    /* 그림 */
    cx.save(); EV_RR(16, 58, EV_PW, EV_PH, 14); cx.clip(); cx.translate(16, 58); S.draw(this.st, !!this.res); cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; EV_RR(16, 468, EV_PW, 136, 14); cx.fill();
    if (!this.res) this.wrap(S.cap, 36, 512, 572, 26, '#fff', 36);
    else { const g = this.res.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; EV_RR(16, 468, EV_PW, 136, 14); cx.fill();
      const head = S.cmp ? '햇빛 쪽이 먼저 말라요.' : (S.yes ? '증발이에요.' : '증발이 아니에요.');
      text((g ? '○ ' : '✕ ') + head, 36, 504, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(S.why, 36, 542, 572, 22, '#e5e5ea', 30); }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; EV_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    text(S.cmp ? '② 어느 쪽이 먼저 마를까?' : '② 증발일까?', 650, 270, '#c7c7cc', 22, 'left');
    this.btns().forEach((b) => { const dim = !this.conf || this.res; cx.fillStyle = dim ? '#3a3a3c' : (b.v ? '#0A84FF' : '#5e5ce6'); EV_RR(b.x, b.y, b.w, b.h, 18); cx.fill();
      text(b.t, b.x + b.w / 2, b.y + 62, dim ? '#aeaeb2' : '#fff', 34, 'center'); });
    if (!this.res) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 552, '#8e8e93', 20, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), 863, 560, this.res.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
/* 결과 카드: 어떤 장면에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.evap = function () {
  const ry = EV_STAT.y ? EV_STAT.yx / EV_STAT.y : 0, rn = EV_STAT.n ? EV_STAT.nx / EV_STAT.n : 0, rc = EV_STAT.c ? EV_STAT.cx / EV_STAT.c : 0;
  if (!EV_STAT.yx && !EV_STAT.nx && !EV_STAT.cx) return { hint: EV_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const m = Math.max(ry, rn, rc);
  if (m === rn) return { weak: '증발이 아닌 장면', hint: '물이 생기거나 녹는 것은 증발이 아니에요. 액체가 기체로 변하는지만 확인해요.' };
  if (m === ry) return { weak: '증발인 장면', hint: '물이 「없어진」 것처럼 보이면, 표면의 입자가 기체가 되어 날아간 거예요.' };
  return { weak: '햇빛과 그늘 비교', hint: '햇빛을 받으면 입자의 운동이 더 활발해져서 더 빨리 증발해요.' };
};

/* ---------- 물질의 상태 변화 2차시 · 냄새 출발점 찾기 (사건 추리) ----------
   위에서 본 교실(팝콘 냄새) 또는 수조(잉크)가 나옴. 냄새·잉크가 출발한 곳은 숨겨져 있음.
   오른쪽 증거 카드 4장(먼저 맡은 학생 · 다음 학생들 · … · 아직 못 맡은 학생)을 필요한 만큼 열고,
   판에서 출발점을 눌러 [여기가 출발점]으로 정함. 맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트.
   과학 약속: 바람이 없으므로 출발점에서 모든 방향으로 퍼지고, 가까운 곳에 먼저 닿음.
   닿는 차례는 거리의 제곱에 비례하는 시간 + 작은 흔들림(입자가 아무 방향으로나 움직이므로 딱 맞게 원 모양이 아님).
   출발점·퍼짐 그림은 답한 뒤에만 보임. 60초. 맨 처음 한 판은 연습(기록 없음). 증거는 꾸민 예시. */
const SC_STAT = { cl: 0, clx: 0, tk: 0, tkx: 0, open: 0, hit: 0 };
const SC_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const SC_B = { x: 16, y: 58, w: 640, h: 546 };            /* 판 (게임 좌표 1100×619) */
const SC_G = () => { const u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
const SC_TOL = 56;
function scStudent(x, y, k, mark) {
  /* 위에서 본 학생 (st2-core.js 의 학생 그림과 같은 모양을 0.85배로) */
  const hair = ['#2b211b', '#3b2a1f', '#1d1a18', '#4a3224'][k % 4], sh = [['#e9eef5', '#b7c2d1'], ['#2d4f7c', '#1d3557'], ['#e9eef5', '#b7c2d1'], ['#3c5a3a', '#25402a']][(k * 7) % 4], SK = '#f0c4a0', SK2 = '#d99e76';
  cx.save(); cx.translate(x, y); cx.scale(.85, .85);
  cx.fillStyle = '#6d6f76'; SC_RR(-24, 14, 48, 16, 6); cx.fill();
  const dg = cx.createLinearGradient(0, -64, 0, -28); dg.addColorStop(0, '#c99b66'); dg.addColorStop(1, '#a87848'); cx.fillStyle = dg; SC_RR(-44, -64, 88, 36, 6); cx.fill();
  const g = cx.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, sh[1]); g.addColorStop(.5, sh[0]); g.addColorStop(1, sh[1]); cx.fillStyle = g;
  cx.beginPath(); cx.moveTo(-30, 4); cx.bezierCurveTo(-32, -14, -20, -20, 0, -20); cx.bezierCurveTo(20, -20, 32, -14, 30, 4); cx.bezierCurveTo(22, 14, -22, 14, -30, 4); cx.fill();
  const arm = (sd) => { cx.strokeStyle = sh[1]; cx.lineWidth = 11; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(sd * 24, -10); cx.quadraticCurveTo(sd * 30, -28, sd * 12, -40); cx.stroke(); cx.fillStyle = SK; cx.beginPath(); cx.ellipse(sd * 10, -44, 7, 8, sd * .3, 0, 6.283); cx.fill(); };
  arm(-1); if (!(mark && mark.hand)) arm(1);
  cx.fillStyle = SK2; cx.beginPath(); cx.ellipse(-14, -8, 4, 6, 0, 0, 6.283); cx.ellipse(14, -8, 4, 6, 0, 0, 6.283); cx.fill();
  cx.fillStyle = hair; cx.beginPath(); cx.ellipse(0, -8, 14, 16, 0, 0, 6.283); cx.fill();
  if (mark && mark.hand) { cx.strokeStyle = sh[0]; cx.lineWidth = 13; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(24, -8); cx.lineTo(28, -20); cx.stroke();
    cx.fillStyle = SK; cx.strokeStyle = SK2; cx.lineWidth = 1.5; cx.beginPath(); cx.ellipse(30, -26, 10, 11, -.2, 0, 6.283); cx.fill(); cx.stroke();
    [[-8, -10], [-3, -14], [3, -15], [8, -12]].forEach((f) => { cx.beginPath(); cx.ellipse(30 + f[0], -26 + f[1], 3.2, 7, f[0] * .04, 0, 6.283); cx.fill(); cx.stroke(); }); }
  cx.restore();
  if (mark && mark.n) { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(x - 26, y - 30, 14, 0, 6.283); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.stroke(); text(String(mark.n), x - 26, y - 24, '#000', mark.n > 9 ? 14 : 17, 'center'); }
  if (mark && mark.no) { cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x - 34, y - 44); cx.lineTo(x - 18, y - 28); cx.moveTo(x - 18, y - 44); cx.lineTo(x - 34, y - 28); cx.stroke(); }
}
const SCG = { gate: true, id: 'scent', n: 2, title: '냄새 출발점 찾기', link: '2차시 확산',
  how: '교실이나 수조를 위에서 본 판이 나와요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 냄새나 잉크가 출발한 곳을 판에서 눌러요. [여기가 출발점]을 누르면 정답이 나와요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎이고 힌트가 나와요. 맨 처음 한 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 창문은 모두 닫혀 있고(바람 없음), 증거는 꾸민 예시예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 처음 손 든 학생 한 명만 보고 찍었더니 틀렸어요. 냄새는 모든 방향으로 퍼지니까 먼저 손 든 학생들의 한가운데를 찍어야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 96 + i * 92, w: 412, h: 82, i })); },
  okB() { return { x: 672, y: 500, w: 412, h: 96 }; },
  init() {
    this.prac = !SCG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(SC_STAT).forEach((k) => { SC_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.last = '';
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고, 판에서 출발점을 눌러요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (SCG._pracDone) return; SCG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const kind = this.prac ? 'class' : (this.last === 'class' ? (Math.random() < .65 ? 'tank' : 'class') : (Math.random() < .65 ? 'class' : 'tank'));
    this.last = kind; this.kind = kind; this.round++; this.open = [false, false, false, false]; this.guess = null; this.res = null; this.st = 0;
    const B = SC_B;
    if (kind === 'class') {
      this.items = [];
      for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) this.items.push({ x: B.x + 70 + i * 100, y: B.y + 118 + j * 96, k: j * 6 + i });
      /* 출발점: 학생 자리와 겹치지 않는 통로 쪽 (가장 가까운 학생과 40~70 떨어짐) */
      let sx, sy, ok = false;
      for (let g = 0; g < 200 && !ok; g++) { sx = B.x + 60 + Math.random() * (B.w - 120); sy = B.y + 90 + Math.random() * (B.h - 140); const d = Math.min(...this.items.map((s) => Math.hypot(s.x - sx, s.y - sy))); ok = d > 42 && d < 72; }
      this.src = { x: sx, y: sy };
    } else {
      this.items = [];
      const cw = B.w / 8, ch = (B.h - 40) / 5;
      for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) this.items.push({ x: B.x + cw * (i + .5), y: B.y + 40 + ch * (j + .5), w: cw, h: ch, k: j * 8 + i });
      this.src = { x: B.x + 60 + Math.random() * (B.w - 120), y: B.y + 90 + Math.random() * (B.h - 150) };
    }
    this.items.forEach((s) => { const d = Math.hypot(s.x - this.src.x, s.y - this.src.y); s.t = d * d * (1 + .14 * SC_G()); });
    const ord = this.items.slice().sort((a, b) => a.t - b.t); ord.forEach((s, i) => { s.o = i + 1; });
    /* 증거 묶음 */
    const n = this.items.length;
    this.ev = kind === 'class'
      ? [{ t: '처음 손 든 학생', set: ord.slice(0, 1) }, { t: '2~4번째로 손 든 학생', set: ord.slice(1, 4) }, { t: '5~10번째로 손 든 학생', set: ord.slice(4, 10) }, { t: '맨 나중까지 못 맡은 학생', set: ord.slice(n - 6), no: true }]
      : [{ t: '1초 뒤 색이 보인 칸', set: ord.slice(0, 2) }, { t: '3초 뒤 새로 색이 보인 칸', set: ord.slice(2, 6) }, { t: '6초 뒤 새로 색이 보인 칸', set: ord.slice(6, 13) }, { t: '10초 뒤에도 색이 안 보인 칸', set: ord.slice(n - 12), no: true }];
    this.ev.forEach((e, i) => e.set.forEach((s) => { s.ev = i; }));
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (!this.guess) { msg('판에서 출발점이라고 생각하는 곳을 먼저 눌러요.', 'no'); return; }
    const d = Math.hypot(this.guess.x - this.src.x, this.guess.y - this.src.y), good = d <= SC_TOL, gain = good ? 5 - nOpen : -1;
    this.res = { good, gain, d }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; }
      if (this.kind === 'class') { SC_STAT.cl++; if (!good) SC_STAT.clx++; } else { SC_STAT.tk++; if (!good) SC_STAT.tkx++; } SC_STAT.open += nOpen; SC_STAT.hit++; }
    const what = this.kind === 'class' ? '먼저 손 든 학생들' : '먼저 색이 보인 칸들';
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + what + '의 한가운데를 찾아봐요. 모든 방향으로 퍼지니까요.', good ? 'ok' : 'no');
    this.pause = good ? 2.8 : 4.2;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b) && !this.open[b.i]) { this.open[b.i] = true; } });
    if (hit(this.okB())) { this.confirm(); return; }
    const B = SC_B; if (p.x > B.x + 10 && p.x < B.x + B.w - 10 && p.y > B.y + 40 && p.y < B.y + B.h - 6) this.guess = { x: p.x, y: p.y };
  },
  move() {}, up() {},
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = SC_B;
    cx.save(); SC_RR(B.x, B.y, B.w, B.h, 14); cx.clip();
    if (this.kind === 'class') {
      const fg = cx.createLinearGradient(0, B.y, 0, B.y + B.h); fg.addColorStop(0, '#5a4734'); fg.addColorStop(1, '#46372a'); cx.fillStyle = fg; cx.fillRect(B.x, B.y, B.w, B.h);
      cx.fillStyle = '#1f4a36'; SC_RR(B.x + 200, B.y + 4, 240, 14, 4); cx.fill(); text('칠판', B.x + 320, B.y + 36, 'rgba(255,255,255,.5)', 16, 'center');
      for (let q = 0; q < 4; q++) { cx.fillStyle = '#6d8fae'; cx.fillRect(B.x, B.y + 70 + q * 120, 8, 80); }
      text('창문 닫힘', B.x + 16, B.y + 30, '#cfe8ff', 16, 'left');
      this.items.forEach((s) => { const e = s.ev != null && this.open[s.ev] ? this.ev[s.ev] : null; scStudent(s.x, s.y, s.k, e ? (e.no ? { no: 1 } : { hand: 1, n: s.o }) : (this.res && s.o <= 10 ? { hand: 1, n: s.o } : null)); });
    } else {
      cx.fillStyle = '#16324f'; cx.fillRect(B.x, B.y, B.w, B.h); cx.fillStyle = 'rgba(80,160,230,.45)'; cx.fillRect(B.x, B.y + 40, B.w, B.h - 40);
      text('위에서 본 넓은 수조 · 물', B.x + B.w / 2, B.y + 28, '#cfe8ff', 18, 'center');
      this.items.forEach((s) => { const sh = (s.ev != null && this.open[s.ev]) || this.res ? (s.ev != null ? this.ev[s.ev] : null) : null;
        cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.lineWidth = 1; cx.strokeRect(s.x - s.w / 2, s.y - s.h / 2, s.w, s.h);
        if (sh && !sh.no) { cx.fillStyle = ['rgba(150,60,210,.75)', 'rgba(150,60,210,.55)', 'rgba(150,60,210,.35)'][s.ev]; cx.fillRect(s.x - s.w / 2 + 2, s.y - s.h / 2 + 2, s.w - 4, s.h - 4);
          cx.save(); cx.beginPath(); cx.rect(s.x - s.w / 2 + 2, s.y - s.h / 2 + 2, s.w - 4, s.h - 4); cx.clip(); cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 2; for (let q = -s.h; q < s.w; q += 12 - s.ev * 2) { cx.beginPath(); cx.moveTo(s.x - s.w / 2 + q, s.y + s.h / 2); cx.lineTo(s.x - s.w / 2 + q + s.h, s.y - s.h / 2); cx.stroke(); } cx.restore();
          text(['1초', '3초', '6초'][s.ev], s.x, s.y + 7, '#fff', 18, 'center'); }
        if (sh && sh.no) text('✕', s.x, s.y + 8, 'rgba(255,255,255,.8)', 24, 'center'); });
    }
    /* 답한 뒤: 출발점과 퍼진 입자 (모든 방향) */
    if (this.res) {
      const u = Math.min(1, this.st / 1.6);
      for (let i = 0; i < 70; i++) { const a = i * 2.39996, r = Math.sqrt((i + 1) / 70) * 230 * u + 6 * Math.sin(this.st * 5 + i); const px = this.src.x + Math.cos(a) * r, py = this.src.y + Math.sin(a) * r;
        if (px < B.x || px > B.x + B.w || py < B.y || py > B.y + B.h) continue; cx.fillStyle = this.kind === 'class' ? 'rgba(255,192,98,.85)' : 'rgba(231,184,255,.9)'; cx.beginPath(); cx.arc(px, py, 4.5, 0, 6.283); cx.fill(); }
      if (this.kind === 'class') { cx.fillStyle = '#d8322f'; cx.beginPath(); cx.arc(this.src.x, this.src.y, 20, 0, 6.283); cx.fill(); cx.fillStyle = '#f7e7c4'; cx.beginPath(); cx.arc(this.src.x, this.src.y, 14, 0, 6.283); cx.fill(); }
      else { cx.fillStyle = '#7b2fc2'; cx.beginPath(); cx.arc(this.src.x, this.src.y, 12, 0, 6.283); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke(); }
      cx.strokeStyle = '#ffd60a'; cx.setLineDash([6, 5]); cx.lineWidth = 2; cx.beginPath(); cx.arc(this.src.x, this.src.y, SC_TOL, 0, 6.283); cx.stroke(); cx.setLineDash([]);
      { const lb = this.kind === 'class' ? '팝콘 통' : '잉크를 떨어뜨린 곳'; cx.font = '600 18px system-ui'; const tw = cx.measureText(lb).width + 18, ly = Math.min(this.src.y + SC_TOL + 22, B.y + B.h - 10); cx.fillStyle = 'rgba(10,12,18,.85)'; SC_RR(this.src.x - tw / 2, ly - 20, tw, 28, 8); cx.fill(); text(lb, this.src.x, ly, '#ffd60a', 18, 'center'); }
    }
    if (this.guess) { const g = this.guess; cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.arc(g.x, g.y, 16, 0, 6.283); cx.moveTo(g.x - 24, g.y); cx.lineTo(g.x + 24, g.y); cx.moveTo(g.x, g.y - 24); cx.lineTo(g.x, g.y + 24); cx.stroke(); cx.strokeStyle = '#ff375f'; cx.lineWidth = 2; cx.beginPath(); cx.arc(g.x, g.y, 16, 0, 6.283); cx.stroke(); }
    cx.restore();
    cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; SC_RR(B.x, B.y, B.w, B.h, 14); cx.stroke();
    /* 증거 카드 */
    text(this.kind === 'class' ? '증거 · 냄새를 맡으면 손을 들어요' : '증거 · 색이 보이기 시작한 칸', 672, 82, '#c7c7cc', 20, 'left');
    this.cards().forEach((b) => { const e = this.ev[b.i], on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; SC_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1), b.x + 18, b.y + 32, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? e.t : '눌러서 열기', b.x + 18, b.y + 66, on ? '#fff' : '#aeaeb2', 22, 'left');
      if (on) text('판에 표시', b.x + b.w - 16, b.y + 34, '#8e8e93', 16, 'right'); });
    const ob = this.okB(), ready = this.guess && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; SC_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('여기가 출발점!', ob.x + ob.w / 2, ob.y + 60, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (!this.res) text(this.guess ? '' : '판을 눌러 출발점을 표시해요', ob.x + ob.w / 2, ob.y - 14, '#8e8e93', 18, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w / 2, ob.y - 14, this.res.good ? '#7cf29a' : '#ff8a80', 26, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 판에서 더 많이 틀렸는지, 증거를 몇 장 열었는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.scent = function () {
  const rc = SC_STAT.cl ? SC_STAT.clx / SC_STAT.cl : 0, rt = SC_STAT.tk ? SC_STAT.tkx / SC_STAT.tk : 0, avg = SC_STAT.hit ? SC_STAT.open / SC_STAT.hit : 0;
  if (!SC_STAT.clx && !SC_STAT.tkx) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  if (rc >= rt) return { weak: '교실 판(냄새)', hint: '냄새는 출발점에서 모든 방향으로 퍼져요. 먼저 손 든 학생 여러 명의 한가운데를 찍어요.' };
  return { weak: '수조 판(잉크)', hint: '잉크도 물속에서 모든 방향으로 퍼져요. 1초 칸과 3초 칸이 둘러싼 한가운데가 출발점이에요.' };
};

/* ---------- 물질의 상태 변화 3차시 · 간격 맞추기 (손맛 조준) ----------
   단서 카드(모양·부피·입자 설명)를 읽고, 판 위에서 손가락(마우스)을 위아래로 끌어 입자 사이의 간격·배열을 맞춘다.
   위로 갈수록 입자가 멀고 불규칙·흩어짐, 아래로 갈수록 가깝고 규칙적. 손을 떼면 그 모습이 고정, 다시 끌어 고칠 수 있음.
   정답(상태 이름·알맞은 구간)은 [확인!]을 누른 뒤에만 보임. 맞으면 2점(중심 가까이 +1), 아슬아슬하게 벗어나면 1점.
   과학 약속: 같은 입자 25개, 같은 크기·색. 달라지는 것은 거리·배열·움직임뿐(같은 온도라 평균 빠르기는 같게 그림).
   60초. 맨 처음 한 판은 연습(기록 없음). 크기·기체의 듬성함은 과장. */
const GP_STAT = { s: 0, sx: 0, l: 0, lx: 0, g: 0, gx: 0, n: 0 };
const GP_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const GP_B = { x: 16, y: 58, w: 560, h: 546 };
const GP_BAND = { solid: [0, 30, 14, '고체'], liquid: [30, 62, 46, '액체'], gas: [62, 100, 86, '기체'] };
const GP_CLUE = {
  solid: ['모양도 부피도 일정해요. 컵에서 그릇으로 옮겨도 모양이 그대로예요.', '입자가 서로 매우 가깝고 줄지어 있어요. 제자리에서만 떨어요.', '알갱이 하나하나를 보면 소금 가루도 이 상태예요.', '얼음 조각 속 입자의 모습이에요.'],
  liquid: ['모양은 용기를 따라 바뀌지만 부피는 일정해요.', '입자가 가깝지만 고체보다 불규칙해요. 이웃과 자리를 바꾸며 미끄러져요.', '컵의 주스를 긴 병에 옮겼어요. 높이는 달라져도 양은 그대로예요.', '컵 속 탄산음료의 모습이에요.'],
  gas: ['용기에 담으면 용기 전체를 가득 채워요.', '입자 사이가 매우 멀고, 용기 안을 자유롭게 날아다녀요.', '풍선 속 공기는 풍선 모양을 따라 가득 퍼져 있어요.', '기포 속에 들어 있는 이산화 탄소의 모습이에요.']
};
const GP_HINT = { solid: '고체는 입자가 <b>매우 가깝고 규칙적</b>이에요(판의 아래쪽).', liquid: '액체는 입자가 <b>가깝지만 고체보다 불규칙</b>해요(판의 가운데쯤).', gas: '기체는 입자가 <b>매우 멀리 흩어져</b> 있어요(판의 위쪽).' };
const GPG = { gate: true, id: 'gap', n: 3, title: '간격 맞추기', link: '3차시 세 가지 상태',
  how: '단서 카드가 나와요. 설명을 읽고, 판 위에서 손가락이나 마우스를 위아래로 끌어 입자 사이의 간격과 배열을 맞춰요. 위로 갈수록 입자가 멀어지고 흩어져요. 손을 떼면 모습이 고정돼요. 알맞다고 생각하면 [확인!]을 눌러요. 알맞은 구간에 들어오면 2점, 가운데에 가까우면 +1점, 아쉽게 벗어나면 1점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 입자 크기는 과장했고, 같은 입자 25개로 비교해요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 단서를 읽고 바로 위로 끌었더니 기체였어요. 액체는 고체보다 조금만 느슨하고 불규칙하게 맞춰야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  okB() { return { x: 600, y: 480, w: 484, h: 110 }; },
  init() {
    this.prac = !GPG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(GP_STAT).forEach((k) => { GP_STAT[k] = 0; });
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.res = null; this.st = 0; this.last = '';
    this.rx = []; this.ry = []; this.ph = []; this.gx = []; this.gy = []; this.gv = [];
    for (let i = 0; i < 25; i++) { this.rx.push(Math.random() * 2 - 1); this.ry.push(Math.random() * 2 - 1); this.ph.push(Math.random() * 6.283); this.gx.push(Math.random()); this.gy.push(Math.random()); const a = Math.random() * 6.283; this.gv.push([Math.cos(a), Math.sin(a)]); }
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 위아래로 끌어 입자 간격을 맞춰요.' : '단서를 읽고 간격을 맞춰요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개 · 푼 문제 ' + GP_STAT.n + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GPG._pracDone) return; GPG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    const ks = ['solid', 'liquid', 'gas'].filter((k) => k !== this.last); this.kind = ks[Math.floor(Math.random() * ks.length)]; this.last = this.kind;
    const pool = GP_CLUE[this.kind]; this.clue = pool[Math.floor(Math.random() * pool.length)]; this.round++; this.res = null; this.st = 0;
    this.u = 38 + Math.random() * 24; this.touched = false; if (this.hit == null) this.hit = 0;
  },
  setU(p) { const B = GP_B; this.u = Math.max(0, Math.min(100, (B.y + B.h - 8 - p.y) / (B.h - 16) * 100)); this.touched = true; },
  confirm() {
    if (this.res || this.pause > 0) return;
    if (!this.touched) { msg('판 위에서 위아래로 끌어 입자 간격을 맞춘 뒤에 확인해요.', 'no'); return; }
    const b = GP_BAND[this.kind], u = this.u; let gain = 0, tag = 'no';
    if (u >= b[0] && u <= b[1]) { gain = Math.abs(u - b[2]) <= 10 ? 3 : 2; tag = 'ok'; } else { const e = u < b[0] ? b[0] - u : u - b[1]; gain = e <= 8 ? 1 : 0; }
    this.res = { gain, tag }; this.st = 0;
    if (!this.prac) { this.score += gain; GP_STAT.n++; const k = this.kind[0]; GP_STAT[k]++; if (tag !== 'ok') GP_STAT[k + 'x']++; if (tag === 'ok') this.hit++; }
    msg(tag === 'ok' ? '알맞아요! ' + (this.prac ? '' : '+' + gain + '점') : (gain ? '아슬아슬해요. ' : '아쉬워요. ') + (this.prac ? '' : '+' + gain + '점 · ') + GP_HINT[this.kind].replace(/<\/?b>/g, ''), tag);
    this.pause = tag === 'ok' ? 2.2 : 3.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const o = this.okB(); if (p.x > o.x && p.x < o.x + o.w && p.y > o.y && p.y < o.y + o.h) { this.confirm(); return; }
    if (p.x > GP_B.x && p.x < GP_B.x + GP_B.w + 10 && p.y > GP_B.y && p.y < GP_B.y + GP_B.h) { this.drag = true; this.setU(p); }
  },
  move(e) { if (this.drag && !this.res) this.setU(this.p(e)); },
  up() { this.drag = false; },
  /* 입자 25개 위치: u 에 따라 고체(규칙 · 제자리 떨림) → 액체(느슨 · 불규칙 · 미끄러짐) → 기체(흩어져 날아다님) */
  pos(i, t) {
    const u = this.u, B = GP_B, gi = i % 5 - 2, gj = Math.floor(i / 5) - 2;
    const sp = u <= 30 ? 36 + .3 * u : 45 + (u - 30) * .3, dis = Math.max(0, Math.min(1, (u - 22) / 23)), g = Math.max(0, Math.min(1, (u - 55) / 20));
    const amp = 2.5 + 9 * dis, ccx = B.x + B.w / 2, ccy = B.y + B.h - 26 - 2 * sp;
    const lx = ccx + gi * sp + this.rx[i] * 13 * dis + Math.sin(t * (1.6 + dis * .9) + this.ph[i]) * amp, ly = ccy + gj * sp + this.ry[i] * 13 * dis + Math.cos(t * (1.3 + dis * .9) + this.ph[i] * 1.3) * amp;
    const tri = (v) => { v = ((v % 2) + 2) % 2; return v < 1 ? v : 2 - v; };
    const gxp = B.x + 16 + tri(this.gx[i] * 2 + this.gv[i][0] * t * .32) * (B.w - 78), gyp = B.y + 16 + tri(this.gy[i] * 2 + this.gv[i][1] * t * .32) * (B.h - 32);
    return [lx + (gxp - lx) * g, ly + (gyp - ly) * g];
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = GP_B, t = this.st + this.round * 7;
    cx.fillStyle = 'rgba(150,170,190,.08)'; GP_RR(B.x, B.y, B.w, B.h, 14); cx.fill();
    cx.strokeStyle = 'rgba(220,235,255,.85)'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(B.x, B.y - 4); cx.lineTo(B.x, B.y + B.h); cx.lineTo(B.x + B.w, B.y + B.h); cx.lineTo(B.x + B.w, B.y - 4); cx.stroke();
    for (let i = 0; i < 25; i++) { const q = this.pos(i, t), g = cx.createRadialGradient(q[0] - 4, q[1] - 5, 2, q[0], q[1], 13); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#6fc0ff'); g.addColorStop(1, '#1f5fa8'); cx.fillStyle = g; cx.beginPath(); cx.arc(q[0], q[1], 13, 0, 6.283); cx.fill(); }
    /* 간격 손잡이 (오른쪽 눈금) */
    const gx = B.x + B.w - 22, gy0 = B.y + 14, gy1 = B.y + B.h - 14, hy = gy1 - (this.u / 100) * (gy1 - gy0);
    cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(gx, gy0); cx.lineTo(gx, gy1); cx.stroke();
    if (!this.touched && !this.res) { text('판을 위아래로 끌어요', B.x + B.w / 2, B.y + 38, 'rgba(255,255,255,.75)', 24, 'center'); }
    cx.fillStyle = this.drag ? '#ffd60a' : '#ffffff'; cx.beginPath(); cx.arc(gx, hy, 15, 0, 6.283); cx.fill(); cx.strokeStyle = '#000'; cx.lineWidth = 2; cx.stroke();
    text('멀게 ↑', gx - 22, B.y + 34, '#aeaeb2', 16, 'right'); text('가깝게 ↓', gx - 22, B.y + B.h - 14, '#aeaeb2', 16, 'right');
    /* 단서 카드 */
    text('단서 카드', 600, 84, '#ffd60a', 24, 'left');
    cx.fillStyle = '#1f2a3a'; GP_RR(600, 96, 484, 220, 16); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 2; cx.stroke();
    const words = this.clue.split(' '); let line = '', y = 148; cx.font = '700 28px Pretendard Variable, system-ui';
    words.forEach((w) => { const tt = line ? line + ' ' + w : w; if (cx.measureText(tt).width > 440 && line) { text(line, 622, y, '#fff', 28, 'left'); y += 42; line = w; } else line = tt; }); text(line, 622, y, '#fff', 28, 'left');
    text('입자의 거리와 배열을 단서에 맞춰요', 600, 346, '#aeaeb2', 20, 'left');
    if (this.res) {
      const b = GP_BAND[this.kind]; text('정답: ' + b[3], 600, 400, this.res.tag === 'ok' ? '#7cf29a' : '#ff8a80', 40, 'left');
      text(this.res.tag === 'ok' ? '알맞은 구간이에요!' : '이 구간이었어요', 600, 440, '#c7c7cc', 22, 'left');
      const bx = B.x + B.w - 6, y1 = B.y + B.h - 8 - (b[0] / 100) * (B.h - 16), y2 = B.y + B.h - 8 - (b[1] / 100) * (B.h - 16);
      cx.fillStyle = 'rgba(124,242,154,.22)'; cx.fillRect(B.x + 2, y2, B.w - 4, y1 - y2); cx.strokeStyle = '#7cf29a'; cx.lineWidth = 3; cx.setLineDash([8, 6]); cx.strokeRect(B.x + 2, y2, B.w - 4, y1 - y2); cx.setLineDash([]);
    }
    const ob = this.okB(), ready = this.touched && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; GP_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill(); text('확인!', ob.x + ob.w / 2, ob.y + 70, ready ? '#fff' : '#aeaeb2', 40, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w / 2, ob.y - 14, this.res.tag === 'ok' ? '#7cf29a' : '#ff8a80', 28, 'center');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gap = function () {
  const r = { solid: GP_STAT.s ? GP_STAT.sx / GP_STAT.s : 0, liquid: GP_STAT.l ? GP_STAT.lx / GP_STAT.l : 0, gas: GP_STAT.g ? GP_STAT.gx / GP_STAT.g : 0 };
  const w = Object.keys(r).sort((a, b) => r[b] - r[a])[0];
  if (!r[w]) return { hint: '모두 알맞게 맞혔어요. 입자의 거리와 배열을 잘 구별했어요.' };
  return { weak: GP_BAND[w][3] + ' 문제', hint: GP_HINT[w] };
};

/* ---------- 물질의 상태 변화 4차시 · 변신 슬라임 대작전 (반 협동 보스전) ----------
   반 전체가 「변신 슬라임」 한 마리와 싸운다. 한 문제 = 상태 변화 사례·입자 모형·이름 가운데 하나를 보고 알맞은 것을 고르기.
     가 ▲ 모둠: 사례를 보고 상태 변화 이름 고르기   나 ● 모둠: 입자 모형(처음 → 나중)을 보고 이름 고르기   다 ■ 모둠: 이름을 보고 알맞은 사례 고르기
   (한 문제마다 종류가 돌아가서 반 전체가 세 가지를 고루 푼다.)
   맞히면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 「입자 모형의 변화와 같은 변화인 사례는?」이 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 입자 모형은 처음·나중 모두 같은 입자 20개(수·크기·색 그대로), 고체=규칙적으로 늘어섬, 액체=바닥에 불규칙하게 모임, 기체=멀리 흩어짐.
   모형 그림에는 상태 이름이나 화살표 답을 쓰지 않는다. 열의 출입·온도·질량·부피는 이 게임에서 묻지 않는다(5~8차시). */
const SLM_NAMES = ['융해', '응고', '기화', '액화', '승화', '상태 변화 아님'], SLM_SH = ['▲', '●', '■'], SLM_TEAM = ['가', '나', '다'], SLM_KIND = ['case', 'model', 'mix'];
const SLM_ST = { case: [0, 0], model: [0, 0], mix: [0, 0], both: [0, 0] };
const SLM_SN = k => ({ solid: '고체', liquid: '액체', gas: '기체' })[k];
/* 사례 (fr·to = 처음·나중 상태, 상태 변화가 아니면 없음) */
const SLM_C = [
  { t: '버터가 프라이팬에서 녹는다', a: 0, fr: 'solid', to: 'liquid' }, { t: '아이스크림이 녹아 흐른다', a: 0, fr: 'solid', to: 'liquid' },
  { t: '초콜릿이 햇빛에 녹는다', a: 0, fr: 'solid', to: 'liquid' }, { t: '용광로에서 철을 녹인다', a: 0, fr: 'solid', to: 'liquid' },
  { t: '흘러내린 촛농이 굳는다', a: 1, fr: 'liquid', to: 'solid' }, { t: '처마 끝에 고드름이 생긴다', a: 1, fr: 'liquid', to: 'solid' },
  { t: '식은 고깃국에 기름이 굳는다', a: 1, fr: 'liquid', to: 'solid' }, { t: '마그마가 굳어 암석이 된다', a: 1, fr: 'liquid', to: 'solid' },
  { t: '운동 후 땀이 마른다', a: 2, fr: 'liquid', to: 'gas' }, { t: '젖은 머리를 드라이어로 말린다', a: 2, fr: 'liquid', to: 'gas' },
  { t: '어항의 물이 점점 줄어든다', a: 2, fr: 'liquid', to: 'gas' }, { t: '찌개를 끓이면 국물이 줄어든다', a: 2, fr: 'liquid', to: 'gas' },
  { t: '안경에 김이 서린다', a: 3, fr: 'gas', to: 'liquid' }, { t: '찬 컵 겉면에 물방울이 맺힌다', a: 3, fr: 'gas', to: 'liquid' },
  { t: '새벽에 안개가 생긴다', a: 3, fr: 'gas', to: 'liquid' }, { t: '추운 날 입김이 하얗게 보인다', a: 3, fr: 'gas', to: 'liquid' },
  { t: '드라이아이스가 점점 작아진다', a: 4, fr: 'solid', to: 'gas' }, { t: '냉동실 얼음이 점점 작아진다', a: 4, fr: 'solid', to: 'gas' },
  { t: '언 빨래가 마른다', a: 4, fr: 'solid', to: 'gas' }, { t: '겨울 유리창에 성에가 생긴다', a: 4, fr: 'gas', to: 'solid' },
  { t: '겨울철에 서리가 내린다', a: 4, fr: 'gas', to: 'solid' },
  { t: '설탕이 물에 녹아 퍼진다', a: 5 }, { t: '소금이 물에 녹아 퍼진다', a: 5 }
];
const SLM_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const SLM_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const SLM_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SLM_DIRS = [['solid', 'liquid', 0], ['liquid', 'solid', 1], ['liquid', 'gas', 2], ['gas', 'liquid', 3], ['solid', 'gas', 4], ['gas', 'solid', 4]];
function SLM_Q(kind, seed) {
  const R = SLM_RNG(seed * 7919 + 17), real = SLM_C.filter((c) => c.a < 5);
  const pickCase = (a) => { const L = SLM_C.filter((c) => c.a === a); return L[Math.floor(R() * L.length)]; };
  if (kind === 'case') {
    const c = SLM_C[Math.floor(R() * SLM_C.length)], others = SLM_SHUF(R, [0, 1, 2, 3, 4, 5].filter((i) => i !== c.a)).slice(0, 3), ord = SLM_SHUF(R, others.concat([c.a]));
    return { kind, q: '이 사례는 어떤 변화일까?', opts: ord.map((i) => SLM_NAMES[i]), ans: ord.indexOf(c.a), c,
      why: c.a === 5 ? '설탕이나 소금이 물에 녹는 것은 용해예요. 상태가 바뀌는 것이 아니에요.' : SLM_NAMES[c.a] + ' · ' + SLM_SN(c.fr) + ' → ' + SLM_SN(c.to),
      hint: c.a === 5 ? '물질의 상태가 바뀌었는지 먼저 살펴봐요.' : '물질의 상태가 ' + SLM_SN(c.fr) + '에서 ' + SLM_SN(c.to) + '로 바뀌어요.' };
  }
  if (kind === 'model' || kind === 'both') {
    const d = SLM_DIRS[Math.floor(R() * SLM_DIRS.length)], s2 = Math.floor(R() * 1e9);
    if (kind === 'model') {
      const others = SLM_SHUF(R, [0, 1, 2, 3, 4, 5].filter((i) => i !== d[2])).slice(0, 3), ord = SLM_SHUF(R, others.concat([d[2]]));
      return { kind, q: '입자 모형은 어떤 변화일까?', opts: ord.map((i) => SLM_NAMES[i]), ans: ord.indexOf(d[2]), d, s2,
        why: SLM_NAMES[d[2]] + ' · ' + SLM_SN(d[0]) + ' → ' + SLM_SN(d[1]),
        hint: '규칙적으로 늘어섬 = 고체 · 바닥에 모여 불규칙 = 액체 · 멀리 흩어짐 = 기체예요.' };
    }
    const good = real.filter((c) => c.fr === d[0] && c.to === d[1]), g = good[Math.floor(R() * good.length)];
    const bad = SLM_SHUF(R, SLM_C.filter((c) => !(c.fr === d[0] && c.to === d[1]) && (c.a === 5 || c.a !== g.a))), pick = [], used = {};
    bad.forEach((c) => { if (pick.length < 3 && !used[c.a + c.fr + c.to]) { used[c.a + c.fr + c.to] = 1; pick.push(c); } });
    const ord = SLM_SHUF(R, pick.concat([g]));
    return { kind: 'both', q: '모형과 같은 변화인 사례는?', opts: ord.map((c) => c.t), ans: ord.indexOf(g), d, s2,
      why: SLM_NAMES[d[2]] + ' · ' + SLM_SN(d[0]) + ' → ' + SLM_SN(d[1]) + ' → ' + g.t, hint: '모형에서 처음과 나중 상태를 먼저 찾아봐요.' };
  }
  /* mix: 이름 → 사례 */
  const a = Math.floor(R() * 5), g = pickCase(a), pick = [], used = {};
  SLM_SHUF(R, SLM_C.filter((c) => c.a !== a)).forEach((c) => { if (pick.length < 3 && !used[c.a]) { used[c.a] = 1; pick.push(c); } });
  const ord = SLM_SHUF(R, pick.concat([g]));
  const defs = ['고체가 액체로 변하는 것', '액체가 고체로 변하는 것', '액체가 기체로 변하는 것', '기체가 액체로 변하는 것', '액체를 거치지 않고 고체와 기체 사이를 바로 오가는 것'];
  return { kind, q: '「' + SLM_NAMES[a] + '」에 해당하는 사례는?', opts: ord.map((c) => c.t), ans: ord.indexOf(g), a, g,
    why: SLM_NAMES[a] + ' · ' + g.t, hint: '「' + SLM_NAMES[a] + '」는 ' + defs[a] + '이에요.' };
}
/* 입자 모형 한 칸 (처음·나중): 같은 입자 20개, 상태 이름은 쓰지 않음 */
function SLM_SNAP(x, y, w, h, st, seed) {
  const R = SLM_RNG(seed), r = 11, pts = [];
  cx.fillStyle = 'rgba(150,170,190,.08)'; SLM_RR(x, y, w, h, 12); cx.fill();
  if (st === 'solid') { const sp = 31, cols = 5, rows = 4, bx = x + w / 2 - (cols - 1) * sp / 2, by = y + h - 18 - r - (rows - 1) * sp; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) pts.push([bx + i * sp, by + j * sp]); }
  else { const top = st === 'liquid' ? y + h * .56 : y + 16, dmin = st === 'liquid' ? 2.15 * r : 3.5 * r; let tries = 0;
    while (pts.length < 20 && tries++ < 4000) { const px = x + r + 8 + R() * (w - 2 * r - 16), py = top + r + R() * (y + h - 10 - r - top - r); if (pts.every((p) => Math.hypot(p[0] - px, p[1] - py) >= dmin)) pts.push([px, py]); } }
  pts.forEach((p) => { const g = cx.createRadialGradient(p[0] - r * .35, p[1] - r * .4, r * .15, p[0], p[1], r); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#6fc0ff'); g.addColorStop(1, '#1f5fa8'); cx.fillStyle = g; cx.beginPath(); cx.arc(p[0], p[1], r, 0, 6.2832); cx.fill(); });
  cx.strokeStyle = 'rgba(220,235,255,.85)'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(x, y - 4); cx.lineTo(x, y + h); cx.lineTo(x + w, y + h); cx.lineTo(x + w, y - 4); cx.stroke();
}
const SLM = { gate: true, id: 'slime', n: 4, title: '변신 슬라임 대작전', link: '4차시 상태 변화의 종류',
  how: '반 전체가 변신 슬라임과 싸워요. 상태 변화 사례, 입자 모형, 이름 가운데 하나가 나와요. 질문에 맞는 것을 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 입자 모형과 같은 변화인 사례를 찾는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 입자 모형은 크기를 과장했어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 서리가 생기는 것을 액화로 골랐는데 액체를 거치지 않고 기체가 바로 고체가 되는 승화였어요. 다음엔 처음과 나중 상태부터 찾을래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SLM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SLM._hooked) { SLM._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SLM._lastHp) { SLM._lastHp = h; SLM._fresh = true; } }); }
    SLM._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + SLM_TEAM[this.team] + ' ' + SLM_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (SLM._fresh) { SLM._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 변신 슬라임을 물리쳤어요!' : '변신 슬라임 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SLM._pracDone) return; SLM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'both' : SLM_KIND[(this.team + this.qn) % 3];
    this.q = SLM_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'both', st = SLM_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('변신 슬라임을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  slime(x, y, s, f, t, dead) { const ph = Math.floor(t / 2.6) % 3, wob = Math.sin(t * 3) * 3 * s, col = f > .35 ? '#2fbf8f' : '#7fd8bd';
    cx.fillStyle = col; cx.strokeStyle = '#146b50'; cx.lineWidth = 3 * s;
    if (ph === 0) { SLM_RR(x - 32 * s, y - 28 * s + wob, 64 * s, 58 * s, 12 * s); cx.fill(); cx.stroke(); }
    else if (ph === 1) { cx.beginPath(); cx.moveTo(x - 40 * s, y + 30 * s); cx.quadraticCurveTo(x - 36 * s, y - 26 * s + wob, x, y - 26 * s + wob); cx.quadraticCurveTo(x + 36 * s, y - 26 * s + wob, x + 40 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke(); }
    else { [[0, 0, 28], [-26, 8, 22], [26, 8, 24], [-12, -14, 20], [14, -12, 19]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, p[2] * s, 0, 6.2832); cx.fill(); }); }
    cx.fillStyle = '#fff'; [[-11, 0], [11, 0]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 6.5 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#12301f'; [[-10, 2], [12, 2]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#12301f'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.arc(x, y + 14 * s + wob, 7 * s, .15 * Math.PI, .85 * Math.PI); cx.stroke(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; SLM_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'case') { const L = this.wrap(q.c.t, 560, 44); L.forEach((ln, i) => text(ln, 336, 270 + (i - (L.length - 1) / 2) * 62, '#fff', 44, 'center')); text('사례', 336, 110, '#ffd60a', 26, 'center'); }
    else if (q.kind === 'mix') { text('이름', 336, 140, '#ffd60a', 26, 'center'); text(SLM_NAMES[q.a], 336, 300, '#fff', 120, 'center'); text('이 이름에 해당하는 사례를 골라요', 336, 400, '#c9d3df', 26, 'center'); }
    else { text('처음', 150, 102, '#ffd60a', 26, 'center'); text('나중', 522, 102, '#ffd60a', 26, 'center');
      SLM_SNAP(30, 120, 240, 340, q.d[0], q.s2 + 1); SLM_SNAP(402, 120, 240, 340, q.d[1], q.s2 + 2);
      cx.strokeStyle = '#fff'; cx.fillStyle = '#fff'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(292, 290); cx.lineTo(372, 290); cx.stroke(); cx.beginPath(); cx.moveTo(386, 290); cx.lineTo(366, 278); cx.lineTo(366, 302); cx.fill();
      text('입자 20개 · 크기는 과장했어요', 336, 520, '#c9d3df', 22, 'center'); }
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; SLM_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.slime(730, 108, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '변신 슬라임을 물리쳤어요!' : '변신 슬라임' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; SLM_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { SLM_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? SLM_TEAM[this.team] + ' ' + SLM_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = (q.kind === 'both' ? '★ ' : '') + q.q, col = q.kind === 'both' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 25);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 210 + i * 34, col, 25, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; SLM_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      if (q.kind === 'case' || q.kind === 'model') text(lab, bt.x + bt.w / 2, bt.y + 47, '#fff', 30, 'center');
      else { const L = this.wrap(lab, 360, 22); if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + 44, '#fff', 22, 'center'); else L.slice(0, 2).forEach((ln, j) => text(ln, bt.x + bt.w / 2, bt.y + 31 + j * 29, '#fff', 22, 'center')); }
      if (ok && isA) text('✓', bt.x + bt.w - 26, bt.y + 47, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.slime = function () {
  const nm = { case: '사례 보고 이름 붙이기', model: '입자 모형 보고 이름 붙이기', mix: '이름 보고 사례 찾기', both: '모형과 사례 연결하기' },
    tip = { case: '사례에서 처음 상태와 나중 상태를 먼저 찾아요. 설탕이 녹는 것처럼 상태가 안 바뀌는 사례도 있어요.', model: '규칙적으로 늘어섬은 고체, 바닥에 모여 불규칙은 액체, 멀리 흩어짐은 기체예요. 처음과 나중을 비교해요.',
      mix: '이름의 뜻을 떠올려요. 융해는 고체→액체, 응고는 액체→고체, 기화는 액체→기체, 액화는 기체→액체예요. 승화는 액체를 거치지 않아요.', both: '모형에서 처음과 나중 상태를 찾은 뒤, 같은 변화인 사례를 골라요.' };
  let worst = null, wr = 0; Object.keys(SLM_ST).forEach((k) => { const s = SLM_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '다섯 가지 이름과 처음·나중 상태를 짝지어 떠올리며 풀어요. 승화는 액체를 거치지 않아요.' };
};

/* ---------- 물질의 상태 변화 5차시 · 질량? 부피? 확신 걸기 ----------
   상태 변화 장면이 하나씩 나옴(변하기 전 입자 모형과 설명). 먼저 확신 카드(1 · 2 · 3)를 고르고, 아래 문장이 맞는지 틀린지 답함.
   문장은 질량 또는 부피에 대한 것. 확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감).
   답하기 전에는 변한 뒤의 모형·부피 높이를 보여 주지 않음. 답한 뒤에 전·후 모형과 점선(물질이 차지한 높이), 한 줄 설명을 보여 줌.
   상태 이름·변화 이름은 그림에 쓰지 않음(설명 글에서만). 입자 20개로 그린 간단한 모형이며, 질량은 입자 수가 같다는 것으로 설명함.
   60초. 맨 처음 세 장면은 연습(기록 없음). 확신 카드는 공통 틀이 없어 이 게임 안에서만 만듦(1차시 증발 게임과 같은 방식) → 공통 틀이 생기면 옮길 것.
   이 차시에서 다루지 않음: 열 출입·온도, 밀도 계산. 물만 응고에서 부피가 커짐. */
const MV_STAT = { m: 0, mx: 0, v: 0, vx: 0, w: 0, wx: 0, b3: 0, b3x: 0 };
const MV_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const MV_PW = 608, MV_PH = 400;
/* 모형 높이 (물질이 차지하는 높이): 고체 118 · 액체 130 · 얼음(빈 곳 많음) 158 · 기체는 통 전체 */
const MV_BOXH = 300, MV_BOXW = 230;
function mvHeight(k, ice) { return k === 'gas' ? MV_BOXH : k === 'liquid' ? 130 : (ice ? 158 : 118); }
function mvRand(i, k) { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
/* 입자 20개 모형 (원점 = 통의 왼쪽 위) */
function mvBox(ox, oy, k, ice, seed) {
  cx.fillStyle = 'rgba(150,170,190,.08)'; MV_RR(ox, oy, MV_BOXW, MV_BOXH, 10); cx.fill();
  const h = mvHeight(k, ice), base = oy + MV_BOXH - 8, R = 10;
  for (let i = 0; i < 20; i++) {
    let x, y;
    if (k === 'solid') { const sp = ice ? 36 : 24, col = i % 4, row = Math.floor(i / 4); x = ox + MV_BOXW / 2 + (col - 1.5) * sp; y = base - R - row * sp; }
    else if (k === 'liquid') { const col = i % 4, row = Math.floor(i / 4), sp = 27; x = ox + MV_BOXW / 2 + (col - 1.5) * sp + (row % 2 ? 8 : -8) + (mvRand(i, seed) - .5) * 6; y = base - R - row * sp + (mvRand(i, seed + 3) - .5) * 5; }
    else { const g = [[.2, .12], [.55, .1], [.8, .3], [.35, .28], [.12, .5], [.62, .45], [.85, .65], [.3, .7], [.5, .88], [.15, .85], [.72, .15], [.42, .5], [.9, .92], [.65, .75], [.08, .22], [.28, .95], [.78, .5], [.52, .28], [.4, .62], [.93, .4]][i]; x = ox + 16 + g[0] * (MV_BOXW - 32); y = oy + 16 + g[1] * (MV_BOXH - 32); }
    const gr = cx.createRadialGradient(x - 3, y - 4, 2, x, y, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#6fc0ff'); gr.addColorStop(1, '#1f5fa8'); cx.fillStyle = gr; cx.beginPath(); cx.arc(x, y, R, 0, 6.283); cx.fill();
  }
  cx.strokeStyle = 'rgba(220,235,255,.85)'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(ox, oy - 4); cx.lineTo(ox, oy + MV_BOXH); cx.lineTo(ox + MV_BOXW, oy + MV_BOXH); cx.lineTo(ox + MV_BOXW, oy - 4); cx.stroke();
  return base - h;   /* 점선이 놓일 y */
}
/* 사례: fr / to 는 상태, water 는 얼음 구조 사용. cap 은 변하기 전 장면 설명 */
const MV_CASES = [
  { cap: '녹기 전의 버터 덩어리를 따뜻한 프라이팬에 올렸더니 녹아 흘렀어요.', fr: 'solid', to: 'liquid', why: '입자 사이의 거리가 멀어져 부피가 커져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '흘러내린 촛농이 식어서 딱딱하게 굳었어요.', fr: 'liquid', to: 'solid', why: '입자 사이의 거리가 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '바닥에 고인 물이 햇볕에 모두 말라 보이지 않게 되었어요.', fr: 'liquid', to: 'gas', why: '입자 사이의 거리가 크게 멀어져 부피가 커져요. 날아가도 입자 수는 같아서 질량은 그대로예요.' },
  { cap: '뜨거운 국물에서 올라온 수증기가 찬 안경알에 닿아 물방울이 되었어요.', fr: 'gas', to: 'liquid', why: '입자 사이의 거리가 크게 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '쟁반 위의 드라이아이스가 점점 작아져 보이지 않게 되었어요.', fr: 'solid', to: 'gas', why: '입자 사이의 거리가 크게 멀어져 부피가 커져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '추운 날 유리창 가까이의 수증기가 바로 성에가 되었어요.', fr: 'gas', to: 'solid', why: '입자 사이의 거리가 크게 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '쇠를 높은 온도로 녹여 쇳물로 만들었어요.', fr: 'solid', to: 'liquid', why: '입자 사이의 거리가 멀어져 부피가 커져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '녹인 초콜릿을 틀에 부었더니 식어서 굳었어요.', fr: 'liquid', to: 'solid', why: '입자 사이의 거리가 가까워져 부피가 작아져요. 입자의 수는 같아서 질량은 그대로예요.' },
  { cap: '컵에 담은 물을 냉동실에 넣었더니 얼었어요. (물은 예외예요)', fr: 'liquid', to: 'solid', water: true, why: '물은 예외! 얼면 입자가 빈 곳이 많은 구조로 늘어서서 부피가 커져요. 질량은 그대로예요.' },
  { cap: '컵 속 얼음이 녹아 물이 되었어요. (물은 예외예요)', fr: 'solid', to: 'liquid', water: true, why: '물은 예외! 얼음이 녹으면 빈 곳이 많던 배열이 무너져 부피가 작아져요. 질량은 그대로예요.' },
  { cap: '물을 가득 채운 병을 냉동실에 넣어 얼렸어요. (물은 예외예요)', fr: 'liquid', to: 'solid', water: true, why: '물은 예외! 얼면 부피가 커져서 병이 부풀거나 터질 수 있어요. 질량은 그대로예요.' }
];
const MV_MASS = [['질량은 변하지 않아요.', true], ['질량이 줄어들어요.', false], ['질량이 늘어나요.', false]];
function mvVolUp(C) { const o = { solid: 1, liquid: 2, gas: 3 }; if (C.water) return C.fr === 'liquid'; return o[C.to] > o[C.fr]; }
const MVG = { gate: true, id: 'mv', n: 5, title: '질량? 부피? 확신 걸기', link: '5차시 질량과 부피',
  how: '상태 변화 장면을 보고 먼저 확신 카드를 골라요. 그다음 아래 문장이 맞는지 틀린지 답해요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 맨 처음 세 장면은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 그림은 입자 20개로 줄여 그린 모형이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 질량은 입자 수가 같으니까 늘 그대로였고, 부피는 입자 사이의 거리를 보면 됐다. 물이 얼 때만 반대라는 걸 기억할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 96, w: 134, h: 112, c: i + 1 })); },
  btns() { return [{ x: 650, y: 290, w: 426, h: 100, v: true, t: '맞아요 ○' }, { x: 650, y: 408, w: 426, h: 100, v: false, t: '틀려요 ✕' }]; },
  init() {
    this.prac = !MVG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(MV_STAT).forEach((k) => { MV_STAT[k] = 0; });
    this.score = 0; this.left = 60; this.t = 0; this.round = 0; this.hit = 0; this.pause = 0; this.conf = 0; this.res = null; this.bag = []; this.last = -1; this.cl = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '질량은 입자 수, 부피는 입자 사이의 거리를 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.t += raw; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac && this.round >= 3) { this.endPrac(); return false; } this.next(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 장면 ' + this.hit + '개 / ' + (this.round - (this.res ? 0 : 1)) + '장면'); return false; } }
      this.draw(); });
  },
  endPrac() { if (MVG._pracDone) return; MVG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    if (!this.bag.length) { this.bag = MV_CASES.map((_, i) => i).sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.last) this.bag.unshift(this.bag.pop()); }
    let i = this.bag.pop(); if (this.prac && this.round === 0) i = 4; if (this.prac && this.round === 1) i = 0; if (this.prac && this.round === 2) i = 8;
    const C = MV_CASES[i]; this.ci = i; this.last = i; this.cl = this.makeClaim(C); this.res = null; this.conf = 0; this.st = 0; this.round++;
  },
  /* 문장: 질량(맞는 것 1 · 틀린 것 2) 또는 부피(맞는 것 · 틀린 것) · 맞는 문장과 틀린 문장이 반반 */
  makeClaim(C) {
    const wantTrue = Math.random() < .5, kind = Math.random() < .45 ? 'm' : 'v', up = mvVolUp(C);
    if (kind === 'm') { const t = wantTrue ? MV_MASS[0] : MV_MASS[1 + Math.floor(Math.random() * 2)]; return { kind: 'm', t: t[0], truth: t[1] }; }
    const claimUp = wantTrue ? up : !up; return { kind: C.water ? 'w' : 'v', t: claimUp ? '부피가 커져요.' : '부피가 작아져요.', truth: claimUp === up };
  },
  answer(v) {
    if (this.res || this.pause > 0) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const good = v === this.cl.truth, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good: good, gain: gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++;
      const k = this.cl.kind; MV_STAT[k]++; if (!good) MV_STAT[k + 'x']++; if (c === 3) { MV_STAT.b3++; if (!good) MV_STAT.b3x++; } }
    const pts = this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : gain < 0 ? ' ' + gain + '점' : ' 0점');
    msg((good ? '정답!' : '아쉬워요.') + pts, good ? 'ok' : 'no'); this.pause = good ? 3 : 4;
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
    hud(this.prac ? '연습 ' + this.round + ' / 3 · 기록 없음' : '장면 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const C = MV_CASES[this.ci];
    /* 그림 칸 */
    cx.save(); MV_RR(16, 58, MV_PW, MV_PH, 14); cx.clip(); cx.fillStyle = '#121c2b'; cx.fillRect(16, 58, MV_PW, MV_PH);
    const oy = 108, ox1 = this.res ? 40 : 190;
    const y1 = mvBox(ox1, oy, C.fr, C.water && C.fr === 'solid', 1);
    cx.font = '800 22px system-ui'; cx.textAlign = 'center'; cx.fillStyle = '#c7c7cc'; cx.fillText(this.res ? '변하기 전' : '변하기 전의 입자 모형', ox1 + MV_BOXW / 2, oy + MV_BOXH + 30);
    if (this.res) {
      const ox2 = 340, y2 = mvBox(ox2, oy, C.to, C.water && C.to === 'solid', 2);
      cx.fillText('변한 뒤', ox2 + MV_BOXW / 2, oy + MV_BOXH + 30);
      cx.setLineDash([9, 7]); cx.lineWidth = 3; cx.strokeStyle = '#ffd60a';
      cx.beginPath(); cx.moveTo(ox1 - 8, y1); cx.lineTo(ox2 + MV_BOXW + 8, y1); cx.stroke(); cx.strokeStyle = '#7cf29a'; cx.beginPath(); cx.moveTo(ox2 - 8, y2 + 0); cx.lineTo(ox2 + MV_BOXW + 8, y2); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = '#ffd60a'; cx.font = '700 18px system-ui'; cx.textAlign = 'center'; cx.fillText('입자 20개 → 20개 (같아요)', 16 + MV_PW / 2, 90);
    } else { cx.fillStyle = '#ffd60a'; cx.font = '700 20px system-ui'; cx.textAlign = 'center'; cx.fillText('입자 20개', 16 + MV_PW / 2, 90); }
    cx.restore();
    /* 설명 줄 */
    cx.fillStyle = '#1c1c1f'; MV_RR(16, 468, MV_PW, 136, 14); cx.fill();
    if (!this.res) this.wrap(C.cap, 36, 508, 572, 24, '#fff', 32);
    else { const g = this.res.good; cx.fillStyle = g ? 'rgba(52,199,89,.2)' : 'rgba(255,69,58,.18)'; MV_RR(16, 468, MV_PW, 136, 14); cx.fill();
      text((g ? '○ ' : '✕ ') + (this.cl.truth ? '맞는 문장이에요.' : '틀린 문장이에요.'), 36, 502, g ? '#7cf29a' : '#ff8a80', 26, 'left'); this.wrap(C.why, 36, 538, 572, 21, '#e5e5ea', 29); }
    /* 확신 카드 */
    text('① 얼마나 확신해요?', 650, 84, '#c7c7cc', 22, 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; cx.fillStyle = on ? '#ffd60a' : '#2c2c2e'; MV_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#fff' : '#48484a'; cx.lineWidth = on ? 4 : 2; cx.stroke();
      text('확신 ' + b.c, b.x + b.w / 2, b.y + 42, on ? '#000' : '#fff', 28, 'center'); text('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 82, on ? '#000' : '#aeaeb2', 22, 'center');
      if (on) text('✓', b.x + b.w - 18, b.y + 28, '#000', 22, 'center'); });
    /* 문장 */
    cx.fillStyle = '#2a2a2e'; MV_RR(650, 226, 426, 50, 12); cx.fill(); text('이 변화에서 ' + this.cl.t, 663, 260, '#ffffff', this.cl.t.length > 9 ? 22 : 25, 'left');
    text('② 이 문장이 맞을까?', 650, 306, '#c7c7cc', 22, 'left');
    this.btns().forEach((b, i) => { const dim = !this.conf || this.res; const y = b.y + 30; cx.fillStyle = dim ? '#3a3a3c' : (b.v ? '#0A84FF' : '#5e5ce6'); MV_RR(b.x, y, b.w, 88, 18); cx.fill();
      text(b.t, b.x + b.w / 2, y + 56, dim ? '#aeaeb2' : '#fff', 34, 'center'); });
    if (!this.res) text(this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 575, '#8e8e93', 20, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), 863, 580, this.res.good ? '#7cf29a' : '#ff8a80', 32, 'center');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '600 ' + size + 'px system-ui'; let line = '', yy = y; for (const ch of s) { if (cx.measureText(line + ch).width > w) { text(line, x, yy, col, size, 'left'); line = ch.trim() ? ch : ''; yy += lh; } else line += ch; } if (line) text(line, x, yy, col, size, 'left'); }
};
/* 결과 카드: 질량·부피·물 중 더 많이 틀린 유형 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mv = function () {
  const rm = MV_STAT.m ? MV_STAT.mx / MV_STAT.m : 0, rv = MV_STAT.v ? MV_STAT.vx / MV_STAT.v : 0, rw = MV_STAT.w ? MV_STAT.wx / MV_STAT.w : 0;
  if (!MV_STAT.mx && !MV_STAT.vx && !MV_STAT.wx) return { hint: MV_STAT.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const m = Math.max(rm, rv, rw);
  if (m === rm) return { weak: '질량 문장', hint: '상태가 변해도 입자의 수와 크기는 그대로예요. 질량은 변하지 않아요.' };
  if (m === rw) return { weak: '물의 예외', hint: '물이 얼 때만 부피가 커지고, 얼음이 녹을 때 부피가 작아져요.' };
  return { weak: '부피 문장', hint: '입자 사이의 거리가 멀어지면 부피가 커지고, 가까워지면 작아져요.' };
};

/* ---------- 물질의 상태 변화 6차시 · 온도 수사대 (사건 추리) ----------
   시료 X를 일정하게 가열하는 중. 지금이 가열 곡선의 어느 구간인지 모름(고체 가열 · 융해 · 액체 가열 · 기화 · 기체 가열).
   증거 카드 4장(온도 기록 · 그래프 · 입자 모형 · 받은 열의 쓰임)을 필요한 만큼 열고, 아래 다섯 칸에서 골라 [이렇게 추리해요!].
   맞히면 5 − 연 카드 수(1장 4점 … 4장 1점), 틀리면 −1점과 힌트. 정답 설명과 모든 증거는 답한 뒤에만 보임.
   과학 약속: 가열하는 동안 열은 계속 흡수. 온도가 오르는 구간은 입자가 한 가지 상태로만 있고(입자 36개 그대로),
   온도가 일정한 구간은 받은 열이 배열을 바꾸는 데 쓰임(융해: 고체+액체 섞임, 기화: 액체+기체 섞임). 녹는점·끓는점 이름은 쓰지 않고 수는 사건마다 다르게 꾸민 값.
   60초. 맨 처음 한 판은 연습(기록 없음). 증거는 꾸민 예시. */
const TR_STAT = { n: [0, 0, 0, 0, 0], x: [0, 0, 0, 0, 0], open: 0, hit: 0 };
const TR_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const TR_B = { x: 16, y: 58, w: 640, h: 546 };
const TR_NAME = [['고체를', '가열 중'], ['융해', '중'], ['액체를', '가열 중'], ['기화', '중'], ['기체를', '가열 중']];
const TR_FULL = ['고체 가열 중', '융해 중', '액체 가열 중', '기화 중', '기체 가열 중'];
const TR_WHY = ['입자가 모두 규칙적이고 온도가 올라요', '온도 일정, 배열이 반쯤 풀렸어요', '입자가 모두 불규칙하고 온도가 올라요', '온도 일정, 액체와 기체가 섞였어요', '입자가 모두 흩어졌고 온도가 올라요'];
const TR_TIMES = [3, 2.5, 4, 3, 3];
const TR_G = () => { const u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
/* 입자 자리 만들기: 겹치지 않게 무작위 (영역 {x0,x1,y0,y1}, 이미 놓인 점 ex, 최소 거리) */
function trPlace(n, area, ex, md) {
  const out = [];
  for (let i = 0; i < n; i++) {
    let best = null;
    for (let g = 0; g < 300; g++) {
      const x = area.x0 + Math.random() * (area.x1 - area.x0), y = area.y0 + Math.random() * (area.y1 - area.y0);
      if (ex.concat(out).every((q) => Math.hypot(q[0] - x, q[1] - y) >= md)) { best = [x, y]; break; }
    }
    if (!best) { const x = area.x0 + Math.random() * (area.x1 - area.x0), y = area.y0 + Math.random() * (area.y1 - area.y0); best = [x, y]; }
    out.push(best);
  }
  return out;
}
const TRG = { gate: true, id: 'trace', n: 6, title: '온도 수사대', link: '6차시 열 흡수',
  how: '시료를 일정하게 가열하는 중이에요. 오른쪽 증거 카드 중 필요한 것만 눌러 열고, 지금 어떤 일이 일어나는지 아래 다섯 칸에서 골라요. [이렇게 추리해요!]를 누르면 정답이 나와요. 증거를 적게 열고 맞힐수록 점수가 커요(1장 4점 … 4장 1점). 틀리면 1점이 깎여요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 시료의 온도 숫자는 사건마다 다르게 꾸민 값이고, 증거는 꾸민 예시예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 온도 기록만 보고 찍었더니 틀렸어요. 온도가 일정하면 열을 받아도 배열이 바뀌는 중이라서, 입자 모형으로 융해인지 기화인지 확인해야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 672, y: 96 + i * 92, w: 412, h: 82, i })); },
  panel(i) { return { x: 24 + (i % 2) * 316, y: 124 + Math.floor(i / 2) * 172, w: 308, h: 166 }; },
  ans(i) { return { x: 24 + i * 126, y: 504, w: 120, h: 94, i }; },
  okB() { return { x: 672, y: 500, w: 412, h: 96 }; },
  init() {
    this.prac = !TRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else { CTL.innerHTML = ''; TR_STAT.n = [0, 0, 0, 0, 0]; TR_STAT.x = [0, 0, 0, 0, 0]; TR_STAT.open = 0; TR_STAT.hit = 0; }
    this.score = 0; this.left = 60; this.round = 0; this.hit = 0; this.opened = 0; this.pause = 0; this.res = null; this.st = 0; this.seg = -1;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 증거 카드를 열고 지금 어떤 일이 일어나는지 골라요.' : '증거를 적게 열수록 점수가 커요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개' + (this.hit ? ' · 평균 연 증거 ' + (this.opened / this.hit).toFixed(1) + '장' : '')); return false; } }
      this.draw(); });
  },
  endPrac() { if (TRG._pracDone) return; TRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  temp(t) {
    const c = this.cv, T = TR_TIMES; let a = 0;
    const seg = [[c.T0, c.M, T[0]], [c.M, c.M, T[1]], [c.M, c.B, T[2]], [c.B, c.B, T[3]], [c.B, c.B + (c.B - c.M) * .6, T[4]]];
    for (let k = 0; k < 5; k++) { if (t <= a + seg[k][2] || k === 4) { const f = Math.max(0, Math.min(1, (t - a) / seg[k][2])); return seg[k][0] + (seg[k][1] - seg[k][0]) * f; } a += seg[k][2]; }
    return c.B;
  },
  newCase() {
    let s; do { s = Math.floor(Math.random() * 5); } while (s === this.seg);
    this.seg = s; this.round++; this.open = [false, false, false, false]; this.guess = -1; this.res = null; this.st = 0;
    const M = [23, 31, 44, 58][Math.floor(Math.random() * 4)], B = M + [55, 70, 85][Math.floor(Math.random() * 3)], T0 = M - [24, 30, 36][Math.floor(Math.random() * 3)];
    this.cv = { M, B, T0 };
    const before = TR_TIMES.slice(0, s).reduce((a, b) => a + b, 0), f = .4 + Math.random() * .45;
    this.f = f; this.tn = before + f * TR_TIMES[s];
    this.reads = [1.5, 1, .5, 0].map((d) => this.temp(Math.max(0, this.tn - d)));
    this.cvMax = B + (B - M) * .6 + 6; this.cvMin = T0 - 6;
    /* 입자 모형 한 장 (패널 안쪽 좌표 286×124) */
    const box = { x0: 8, x1: 278, y0: 8, y1: 116 }, pts = [];
    if (s === 0) { for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) pts.push([98 + i * 18, 24 + j * 18]); }
    else if (s === 2) trPlace(36, { x0: 12, x1: 274, y0: 62, y1: 112 }, [], 15.5).forEach((q) => pts.push(q));
    else if (s === 1) {
      const nf = Math.round(36 * f), lat = [];
      for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) lat.push([i, j]);
      lat.sort((a, b) => Math.hypot(a[0] - 2.5, a[1] - 2.5) - Math.hypot(b[0] - 2.5, b[1] - 2.5));
      const keep = lat.slice(0, 36 - nf).map((q) => [20 + q[0] * 18, 18 + q[1] * 18]);
      keep.forEach((q) => pts.push(q));
      trPlace(nf, { x0: 12, x1: 274, y0: 12, y1: 112 }, keep, 17).forEach((q) => pts.push(q));
    } else if (s === 3) {
      const ng = Math.round(36 * f), nl = 36 - ng;
      const liq = trPlace(nl, { x0: 12, x1: 274, y0: 82, y1: 112 }, [], 15.5);
      liq.forEach((q) => pts.push(q));
      trPlace(ng, { x0: 12, x1: 274, y0: 12, y1: 100 }, liq, 21).forEach((q) => pts.push(q));
    } else trPlace(36, { x0: 12, x1: 274, y0: 12, y1: 112 }, [], 23).forEach((q) => pts.push(q));
    this.pts = pts;
  },
  confirm() {
    if (this.res || this.pause > 0) return;
    const nOpen = this.open.filter(Boolean).length;
    if (!nOpen) { msg('증거 카드를 한 장 이상 열어요.', 'no'); return; }
    if (this.guess < 0) { msg('아래 다섯 칸 중에서 하나를 골라요.', 'no'); return; }
    const good = this.guess === this.seg, gain = good ? 5 - nOpen : -1;
    this.res = { good, gain }; this.st = 0;
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) { this.hit++; this.opened += nOpen; } TR_STAT.n[this.seg]++; if (!good) TR_STAT.x[this.seg]++; TR_STAT.open += nOpen; TR_STAT.hit++; }
    const flat = this.seg === 1 || this.seg === 3;
    msg(good ? '정답! ' + (this.prac ? '' : '+' + gain + '점') : '아쉬워요. ' + (this.prac ? '' : '−1점 · ') + (flat ? '온도가 일정한 구간은 받은 열이 배열을 바꾸는 중이에요. 입자 모형을 살펴봐요.' : '온도가 오르는 구간은 입자가 한 가지 상태로만 있어요. 평평한 구간을 몇 번 지났는지 봐요.'), good ? 'ok' : 'no');
    this.pause = good ? 3 : 4.6;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) this.open[b.i] = true; });
    for (let i = 0; i < 4; i++) if (hit(this.panel(i))) this.open[i] = true;
    for (let i = 0; i < 5; i++) if (hit(this.ans(i))) this.guess = i;
    if (hit(this.okB())) this.confirm();
  },
  move() {}, up() {},
  /* ----- 증거 그리기 ----- */
  drawPanel(i, on) {
    const P = this.panel(i), x = P.x, y = P.y, w = P.w, h = P.h, c = this.cv;
    cx.fillStyle = on ? '#162234' : '#1b1b1f'; TR_RR(x, y, w, h, 12); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#3a3a3c'; cx.lineWidth = 2; cx.stroke();
    const titles = ['증거 1 · 온도 기록', '증거 2 · 그래프', '증거 3 · 입자 모형', '증거 4 · 받은 열의 쓰임'];
    text(titles[i], x + 12, y + 24, on ? '#64aaff' : '#8e8e93', 17, 'left');
    if (!on) { text('?', x + w / 2, y + h / 2 + 22, '#48484a', 62, 'center'); return; }
    cx.save(); TR_RR(x, y, w, h, 12); cx.clip();
    if (i === 0) {
      const lb = ['1분 30초 전', '1분 전', '30초 전', '지금'];
      this.reads.forEach((v, k) => { const bx = x + 10 + k * 74, by = y + 44; cx.fillStyle = k === 3 ? '#1f3f2a' : '#0a0f16'; TR_RR(bx, by, 68, 74, 10); cx.fill(); cx.strokeStyle = k === 3 ? '#7cf29a' : '#48484a'; cx.lineWidth = 2; cx.stroke();
        text(v.toFixed(1), bx + 34, by + 38, '#7cf29a', 19, 'center'); text('°C', bx + 34, by + 60, '#aeb8c6', 14, 'center'); text(lb[k], bx + 34, by + 92, '#aeb8c6', 12, 'center'); });
      text('시료 X의 온도계 숫자', x + w / 2, y + h - 12, '#8e8e93', 14, 'center');
    } else if (i === 1) {
      const gx0 = x + 30, gx1 = x + w - 12, gy0 = y + 36, gy1 = y + h - 26, tt = 15.5;
      cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx0, gy0 - 6); cx.lineTo(gx0, gy1); cx.lineTo(gx1 + 4, gy1); cx.stroke();
      text('온도', gx0 + 6, gy0 + 4, '#aeb8c6', 13, 'left'); text('시간', gx1, gy1 + 18, '#aeb8c6', 13, 'right');
      cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 4; cx.lineJoin = 'round'; cx.beginPath();
      for (let t = 0; t <= this.tn + 1e-6; t += .1) { const px = gx0 + (gx1 - gx0) * t / tt, py = gy1 - (gy1 - gy0) * (this.temp(t) - this.cvMin) / (this.cvMax - this.cvMin); if (t === 0) cx.moveTo(px, py); else cx.lineTo(px, py); }
      cx.stroke();
      const ex = gx0 + (gx1 - gx0) * this.tn / tt, ey = gy1 - (gy1 - gy0) * (this.temp(this.tn) - this.cvMin) / (this.cvMax - this.cvMin);
      cx.fillStyle = '#fff'; cx.strokeStyle = '#ff9f0a'; cx.lineWidth = 3; cx.beginPath(); cx.arc(ex, ey, 6, 0, 6.283); cx.fill(); cx.stroke();
      text('지금', Math.min(ex + 8, x + w - 40), Math.max(ey - 12, y + 52), '#fff', 13, 'left');
    } else if (i === 2) {
      cx.strokeStyle = 'rgba(220,235,255,.8)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x + 10, y + 34); cx.lineTo(x + 10, y + h - 8); cx.lineTo(x + w - 10, y + h - 8); cx.lineTo(x + w - 10, y + 34); cx.stroke();
      const ox = x + 11, oy = y + 38, sx = (w - 24) / 286, sy = (h - 48) / 124;
      this.pts.forEach((q) => { const px = ox + q[0] * sx, py = oy + q[1] * sy, r = 7 * Math.min(sx, sy) * 1.05; const g = cx.createRadialGradient(px - r * .35, py - r * .4, r * .15, px, py, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#6fc0ff'); g.addColorStop(1, '#1f5fa8'); cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, r, 0, 6.283); cx.fill(); });
    } else {
      const flat = this.seg === 1 || this.seg === 3;
      text('열은 계속 받는 중 ▶', x + w / 2, y + 50, '#ff9f0a', 18, 'center');
      [['온도를 높이는 데', !flat, '#ff9f0a', 76], ['배열을 바꾸는 데', flat, '#bf5af2', 124]].forEach((b) => {
        text(b[0], x + 14, b[3] + y - 4, '#e8eef6', 16, 'left');
        cx.fillStyle = 'rgba(255,255,255,.1)'; TR_RR(x + 14, b[3] + y, w - 28, 16, 6); cx.fill();
        if (b[1]) { cx.fillStyle = b[2]; TR_RR(x + 14, b[3] + y, (w - 28) * .92, 16, 6); cx.fill(); } });
    }
    cx.restore();
  },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const B = TR_B;
    cx.fillStyle = '#141c2a'; TR_RR(B.x, B.y, B.w, B.h, 14); cx.fill(); cx.strokeStyle = '#2c2c2e'; cx.lineWidth = 2; cx.stroke();
    text('시료 X를 일정하게 가열하고 있어요', B.x + 14, B.y + 32, '#fff', 22, 'left');
    text('증거를 열어 지금 무슨 일이 일어나는지 추리해요', B.x + 14, B.y + 58, '#aeb8c6', 17, 'left');
    for (let i = 0; i < 4; i++) this.drawPanel(i, this.open[i] || !!this.res);
    /* 답 칸 */
    if (!this.res) text('지금 시료에서 일어나는 일은?', B.x + 14, 494, '#c7c7cc', 17, 'left');
    else text('정답: ' + TR_FULL[this.seg] + ' · ' + TR_WHY[this.seg], B.x + 14, 494, this.res.good ? '#7cf29a' : '#ffb4a8', 17, 'left');
    for (let i = 0; i < 5; i++) { const a = this.ans(i), sel = this.guess === i, right = this.res && i === this.seg, wrong = this.res && sel && i !== this.seg;
      cx.fillStyle = right ? '#1f4a30' : wrong ? '#4a2020' : sel ? '#1f3f6a' : '#2c2c2e'; TR_RR(a.x, a.y, a.w, a.h, 14); cx.fill();
      cx.strokeStyle = right ? '#7cf29a' : wrong ? '#ff8a80' : sel ? '#64aaff' : '#48484a'; cx.lineWidth = sel || right ? 4 : 2; cx.stroke();
      text(TR_NAME[i][0], a.x + a.w / 2, a.y + 40, '#fff', 20, 'center'); text(TR_NAME[i][1], a.x + a.w / 2, a.y + 70, '#fff', 20, 'center'); }
    /* 증거 카드 */
    text('증거 · 필요한 것만 열어요', 672, 82, '#c7c7cc', 20, 'left');
    const sub = ['최근 1분 30초 동안', '처음부터 지금까지', '지금 모습 한 장', '열이 어디에 쓰이는지'], nm = ['온도 기록', '그래프', '입자 모형', '받은 열의 쓰임'];
    this.cards().forEach((b) => { const on = this.open[b.i];
      cx.fillStyle = on ? '#1f2a3a' : '#2c2c2e'; TR_RR(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = on ? '#64aaff' : '#48484a'; cx.lineWidth = 2; cx.stroke();
      text('증거 ' + (b.i + 1) + ' · ' + nm[b.i], b.x + 18, b.y + 34, on ? '#64aaff' : '#ffd60a', 22, 'left');
      text(on ? '왼쪽 판에 열렸어요' : sub[b.i] + ' (눌러서 열기)', b.x + 18, b.y + 66, on ? '#8e8e93' : '#aeaeb2', 18, 'left'); });
    const ob = this.okB(), ready = this.guess >= 0 && this.open.some(Boolean) && !this.res;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; TR_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill();
    text('이렇게 추리해요!', ob.x + ob.w / 2, ob.y + 60, ready ? '#fff' : '#aeaeb2', 32, 'center');
    if (!this.res) text(this.guess >= 0 ? '' : '왼쪽 아래 다섯 칸에서 골라요', ob.x + ob.w / 2, ob.y - 14, '#8e8e93', 18, 'center');
    else text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w / 2, ob.y - 14, this.res.good ? '#7cf29a' : '#ff8a80', 26, 'center');
    cx.restore();
  }
};
/* 결과 카드: 어떤 구간에서 더 많이 틀렸는지 */
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.trace = function () {
  const miss = TR_STAT.x, tot = miss.reduce((a, b) => a + b, 0), avg = TR_STAT.hit ? TR_STAT.open / TR_STAT.hit : 0;
  if (!tot) return { hint: avg > 2.5 ? '모두 맞혔어요. 다음엔 증거를 한두 장만 열고 도전해 봐요.' : '모두 맞혔어요. 증거도 아껴 썼어요.' };
  let w = 0; miss.forEach((v, i) => { if (v > miss[w]) w = i; });
  const flat = w === 1 || w === 3;
  return { weak: TR_FULL[w] + ' 구간', hint: flat ? '온도가 일정할 때는 받은 열이 입자 배열을 바꾸는 중이에요. 입자 모형이 반쯤 풀려 있으면 융해, 액체와 기체가 섞여 있으면 기화예요.' : '온도가 오르는 구간은 입자가 한 가지 상태로만 있어요. 그래프에서 평평한 구간을 몇 번 지났는지 세어 봐요.' };
};

/* ---------- 물질의 상태 변화 7차시 · 오렌지 지키기 (손맛 조준) ----------
   한파 예보(밤 최저 기온)를 보고, [꾹 눌러 물 뿌리기] 단추를 길게 눌러 뿌릴 물의 양을 정한다. 손을 떼면 그 양이 고정되고, 다시 누르면 처음부터 다시 정한다.
   [확인!]을 누르면 그날 밤 결과(오렌지 온도·얼었는지)가 나온다. 필요한 물의 양과 결과는 확인한 뒤에만 보인다.
   과학 약속: 뿌린 물이 얼 때 열을 방출하고, 그 열이 오렌지가 추위에 식는 것을 막는다. 물이 모자라면 방출하는 열이 모자라 온도가 내려가고,
   너무 많이 뿌리면 물만 낭비된다(필요한 양은 예보 기온이 낮을수록 늘어난다 — 모형값). 숫자는 예시이고 실제 과수원과 다를 수 있다.
   점수: 알맞게(1~1.3배) 3점 · 조금 많이(1.3~1.7배) 2점 · 너무 많이 1점(물 낭비) · 모자라도 얼지 않았으면 1점 · 얼면 0점.
   60초. 맨 처음 한 판은 연습(기록 없음). */
const FR_STAT = { under: 0, over: 0, ok: 0, n: 0 };
const FR_RR = (x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
const FR_SC = { x: 16, y: 58, w: 560, h: 546 };
const FR_HOLD = { x: 600, y: 286, w: 484, h: 84 };
const FR_OK = { x: 600, y: 488, w: 484, h: 96 };
const FR_ORA = [[-62, -92], [34, -120], [78, -60], [-20, -40], [-92, -30], [44, -18], [6, -150], [-52, -148]];
const FR_HINT = '뿌린 물이 얼 때 <b>열을 방출</b>해요. 기온이 낮을수록 막아 줄 열이 더 많이 필요해서 물도 더 많이 뿌려야 해요.';
const FRG = { gate: true, id: 'fruit', n: 7, title: '오렌지 지키기', link: '7차시 열 방출',
  how: '한파 예보가 나와요. [꾹 눌러 물 뿌리기]를 길게 눌러 물의 양을 정하고, 알맞다고 생각하면 [확인!]을 눌러요. 물이 얼며 방출하는 열이 오렌지를 지켜 줘요. 알맞게 뿌리면 3점, 조금 많으면 2점, 너무 많으면 물이 낭비돼 1점이에요. 모자라서 오렌지가 얼면 0점이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 높을수록 위예요. 숫자는 예시이고 실제 과수원과 다를 수 있어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기온이 −6 °C라서 물을 많이 뿌렸더니 얼지 않았어요. 물이 얼 때 열을 방출해서 오렌지가 지켜져요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  sc() { return W / 1100; },
  p(e) { const q = pt(e), k = this.sc(); return { x: q.x / k, y: q.y / k }; },
  init() {
    this.prac = !FRG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    else Object.keys(FR_STAT).forEach((k) => { FR_STAT[k] = 0; });
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.res = null; this.st = 0; this.lastT = 0; this.holding = false;
    this.newCase(); msg(this.prac ? '연습이에요(기록 없음). 단추를 길게 눌러 물의 양을 정해요.' : '예보를 보고 물의 양을 정해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), raw = Math.min(1, (now - last) / 1000); last = now; this.st += raw;
      if (this.holding && !this.res) this.amt = Math.min(100, this.amt + 38 * raw);
      if (this.pause > 0) { this.pause -= raw; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.newCase(); } }
      if (!this.prac) { this.left -= raw; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '알맞게 뿌린 밤 ' + this.hit + '번 · 푼 문제 ' + FR_STAT.n + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FRG._pracDone) return; FRG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  newCase() {
    let t; do { t = -(2 + Math.floor(Math.random() * 7)); } while (t === this.lastT); this.lastT = t; this.tout = t;
    this.round++; this.res = null; this.st = 0; this.amt = 0; this.touched = false; this.holding = false;
  },
  need() { return 10 * Math.abs(this.tout); },
  confirm() {
    if (this.res || this.pause > 0) return;
    if (!this.touched) { msg('단추를 길게 눌러 물의 양을 정한 뒤에 확인해요.', 'no'); return; }
    const need = this.need(), r = this.amt / need, ft = r >= 1 ? 0 : this.tout * (1 - r), dmg = ft <= -2; let gain = 0, tag = 'no', kind = 'ok';
    if (dmg) { gain = 0; kind = 'under'; } else if (r < 1) { gain = 1; kind = 'under'; tag = 'no'; } else if (r <= 1.3) { gain = 3; tag = 'ok'; } else if (r <= 1.7) { gain = 2; tag = 'ok'; kind = 'over'; } else { gain = 1; kind = 'over'; tag = 'no'; }
    this.res = { gain, tag, r, ft, dmg, kind, need }; this.st = 0;
    if (!this.prac) { this.score += gain; FR_STAT.n++; if (kind === 'under') FR_STAT.under++; else if (kind === 'over') FR_STAT.over++; else FR_STAT.ok++; if (gain === 3) this.hit++; }
    const g = this.prac ? '' : '+' + gain + '점 · ';
    msg(dmg ? '오렌지가 얼었어요. ' + g + '물이 모자라 방출하는 열이 모자랐어요.' : r < 1 ? '아슬아슬하게 얼지 않았어요. ' + g + '물을 조금 더 뿌리면 더 안전해요.' : r <= 1.3 ? '알맞아요! ' + g + '물이 얼며 방출한 열이 오렌지를 지켰어요.' : r <= 1.7 ? '지켰어요. ' + g + '조금 많이 뿌렸어요.' : '지켰지만 물이 너무 많아요. ' + g + '물 낭비예요.', tag);
    this.pause = tag === 'ok' ? 2.4 : 3.8;
  },
  down(e) {
    if (this.done) return; const p = this.p(e); if (this.res || this.pause > 0) return;
    const o = FR_OK; if (p.x > o.x && p.x < o.x + o.w && p.y > o.y && p.y < o.y + o.h) { this.confirm(); return; }
    const h = FR_HOLD; if (p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h) { this.holding = true; this.touched = true; this.amt = 0; }
  },
  move() {},
  up() { this.holding = false; },
  draw() {
    const k = this.sc(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 · 기록 없음' : '밤 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const S = FR_SC, t = this.st + this.round * 3, ice = this.amt / 100;
    const g = cx.createLinearGradient(0, S.y, 0, S.y + S.h); g.addColorStop(0, '#08111f'); g.addColorStop(1, '#13233a'); cx.fillStyle = g; FR_RR(S.x, S.y, S.w, S.h, 14); cx.fill();
    cx.save(); FR_RR(S.x, S.y, S.w, S.h, 14); cx.clip();
    cx.fillStyle = '#1c2c24'; cx.fillRect(S.x, S.y + S.h - 70, S.w, 70);
    for (let i = 0; i < 16; i++) { const x = S.x + (((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*100)) / 100 * S.w, y = S.y + (((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*40)) / 100 * S.h; cx.globalAlpha = .3 + .5 * Math.abs(Math.sin(t * 1.2 + i)); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, 1.8, 0, 6.283); cx.fill(); }
    cx.globalAlpha = 1;
    const tx = S.x + 250, ty = S.y + S.h - 60, sk = 1.5;
    cx.fillStyle = '#5a3d28'; cx.fillRect(tx - 9 * sk, ty - 90 * sk, 18 * sk, 90 * sk);
    cx.fillStyle = '#2f7d3e'; cx.beginPath(); cx.ellipse(tx, ty - 150 * sk, 118 * sk, 92 * sk, 0, 0, 6.283); cx.fill();
    cx.fillStyle = '#3d9650'; cx.beginPath(); cx.ellipse(tx - 24 * sk, ty - 168 * sk, 76 * sk, 56 * sk, 0, 0, 6.283); cx.fill();
    FR_ORA.forEach((o) => { const ox = tx + o[0] * sk, oy = ty - 150 * sk + o[1] * sk * .55 + 8 * sk, r = 17 * sk;
      if (ice > .02) { cx.fillStyle = 'rgba(205,235,255,' + (.3 + .5 * ice) + ')'; cx.beginPath(); cx.arc(ox, oy, r + 7 * sk * ice, 0, 6.283); cx.fill(); }
      const gr = cx.createRadialGradient(ox - r * .35, oy - r * .4, r * .15, ox, oy, r); gr.addColorStop(0, '#ffc766'); gr.addColorStop(1, this.res && this.res.dmg ? '#9fb0a0' : '#f08a0a'); cx.fillStyle = gr; cx.beginPath(); cx.arc(ox, oy, r, 0, 6.283); cx.fill();
      if (ice > .02) { cx.strokeStyle = 'rgba(235,248,255,.95)'; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(ox, oy, r + 7 * sk * ice, 0, 6.283); cx.stroke(); } });
    const sx = S.x + 470, sy = S.y + S.h - 62;
    cx.fillStyle = '#6b7380'; cx.fillRect(sx - 5, sy - 90, 10, 90); cx.fillStyle = '#8a929e'; FR_RR(sx - 16, sy - 104, 32, 18, 5); cx.fill();
    if (this.holding || (this.touched && !this.res && this.amt > 0 && this.holding)) for (let i = 0; i < 14; i++) { const a = -Math.PI * .72 + (i % 7) * .09, ph = ((t * 1.4 + i * .17) % 1), R = 250 * ph; cx.fillStyle = 'rgba(150,205,255,' + (.9 - ph * .5) + ')'; cx.beginPath(); cx.arc(sx + Math.cos(a) * R * 1.1, sy - 104 + Math.sin(a) * R + ph * ph * 160, 4, 0, 6.283); cx.fill(); }
    cx.restore();
    /* 결과 : 확인 뒤에만 */
    if (this.res) { const r = this.res; FR_RR(S.x + 20, S.y + 16, 300, 120, 14); cx.fillStyle = 'rgba(10,14,22,.92)'; cx.fill();
      text('오렌지 온도', S.x + 36, S.y + 52, '#cfe0f5', 22, 'left'); text((Math.round(r.ft * 10) / 10).toFixed(1) + ' °C', S.x + 36, S.y + 104, r.dmg ? '#ff8a80' : '#7cf29a', 46, 'left'); }
    /* 예보 카드 */
    text('오늘 밤 예보', 600, 84, '#ffd60a', 24, 'left');
    cx.fillStyle = '#1f2a3a'; FR_RR(600, 96, 484, 130, 16); cx.fill(); cx.strokeStyle = '#64aaff'; cx.lineWidth = 2; cx.stroke();
    text('한파 · 최저 기온', 622, 140, '#e8eef6', 26, 'left'); text(this.tout + ' °C', 622, 202, '#9fd3ff', 56, 'left');
    text('오렌지는 −2 °C 아래로 내려가면 얼어요', 600, 258, '#aeaeb2', 20, 'left');
    /* 물의 양 눈금 */
    const bx = 600, by = 416, bw = 484, bh = 30;
    cx.fillStyle = 'rgba(255,255,255,.12)'; FR_RR(bx, by, bw, bh, 12); cx.fill();
    if (this.amt > 1) { cx.fillStyle = '#5ab4ff'; FR_RR(bx, by, Math.max(18, bw * this.amt / 100), bh, 12); cx.fill(); }
    text('뿌린 물의 양', bx, by - 8, '#cfe0f5', 20, 'left');
    if (this.res) { const nx = bx + bw * Math.min(1, this.res.need / 100); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(nx, by - 8); cx.lineTo(nx, by + bh + 8); cx.stroke(); text('꼭 필요한 양', Math.min(nx, bx + bw - 80), by + bh + 28, '#ffd60a', 20, 'center'); }
    const hd = FR_HOLD, hot = this.holding && !this.res, locked = !!this.res || this.pause > 0;
    cx.fillStyle = locked ? '#3a3a3c' : hot ? '#2a8fd8' : '#1d6fb8'; FR_RR(hd.x, hd.y, hd.w, hd.h, 18); cx.fill();
    text(this.touched ? (hot ? '뿌리는 중…' : '다시 누르면 처음부터') : '꾹 눌러 물 뿌리기', hd.x + hd.w / 2, hd.y + 54, locked ? '#aeaeb2' : '#fff', 32, 'center');
    const ob = FR_OK, ready = this.touched && !this.res && !this.holding;
    cx.fillStyle = ready ? '#0A84FF' : '#3a3a3c'; FR_RR(ob.x, ob.y, ob.w, ob.h, 18); cx.fill(); text('확인!', ob.x + ob.w / 2, ob.y + 66, ready ? '#fff' : '#aeaeb2', 40, 'center');
    if (this.res) text((this.res.gain > 0 ? '+' : '') + (this.prac ? '연습' : this.res.gain + '점'), ob.x + ob.w - 18, ob.y + 62, this.res.tag === 'ok' ? '#7cf29a' : '#ff8a80', 28, 'right');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fruit = function () {
  if (!FR_STAT.n) return { hint: '물이 얼 때 열을 방출한다는 점을 떠올리며 물의 양을 정해 봐요.' };
  if (FR_STAT.under >= FR_STAT.over && FR_STAT.under > 0) return { weak: '물이 모자란 밤', hint: FR_HINT };
  if (FR_STAT.over > 0) return { weak: '물을 너무 많이 뿌린 밤', hint: '필요한 양보다 훨씬 많이 뿌리면 물만 낭비돼요. 예보 기온에 맞춰 알맞게 뿌려요.' };
  return { hint: '알맞은 양을 잘 맞췄어요. 물이 얼 때 방출하는 열이 오렌지를 지켜요.' };
};

/* ---------- 물질의 상태 변화 8차시 · 상태 변화 대왕 최종전 (반 협동 보스전) ----------
   단원의 마지막 차시: 반 전체가 「상태 변화 대왕」 한 마리와 싸운다. 한 문제 = 아래 네 종류 가운데 하나.
     가 ▲ 모둠: 생활 속 사례를 보고 「변화 이름 · 열 흡수/방출」 고르기
     나 ● 모둠: 「주위의 온도가 높아지는(낮아지는) 사례는?」 고르기
     다 ■ 모둠: 단원에서 배운 내용 가운데 옳은 설명 고르기
   (한 문제마다 종류가 돌아가서 반 전체가 세 가지를 고루 푼다.)
   맞히면 보스 체력이 1 줄고, 틀리면 반쯤 회복된다(틀림 2번 = 체력 +1).
   보스 체력이 「마지막 한 방」 아래로 내려가면 모두에게 가열·냉각 곡선에서 표시한 구간의 변화와 열 출입을 묻는 문제가 나온다(2점).
   반 보스 체력은 TV 가 모든 학생의 맞힘·틀림을 더해 센다(공통 틀: bossnet.js · live-tv.js · student.html).
   수업에 연결되지 않았을 때(TV 화면 시범, 혼자 열기)는 혼자 쓰는 작은 보스로 한다.
   개인 기록 = 60초 동안 맞힌 점수. 맨 처음 한 판은 연습(세 문제, 기록·반 보스에 들어가지 않음).
   과학 약속: 열을 흡수하는 변화는 융해·기화·고체→기체 승화로 주위의 온도를 낮추고, 방출하는 변화는 응고·액화·기체→고체 승화로 주위의 온도를 높인다.
   곡선은 모양만 나타낸 그림이고 눈금·숫자는 쓰지 않는다. 정답·정답 단서는 고른 뒤에만 보인다. 분자·비열·열량 계산은 묻지 않는다. */
const FIN_NAMES = ['융해', '응고', '기화', '액화', '승화'], FIN_SH = ['▲', '●', '■'], FIN_TEAM = ['가', '나', '다'], FIN_KIND = ['heat', 'warm', 'unit'];
const FIN_ST = { heat: [0, 0], warm: [0, 0], unit: [0, 0], curve: [0, 0] };
/* 사례 (a = 변화 이름 번호, h = abs 열 흡수 / rel 열 방출) */
const FIN_C = [
  { t: '도시락 가방 속 아이스팩이 녹는다', a: 0, h: 'abs' }, { t: '음료에 넣은 얼음이 녹는다', a: 0, h: 'abs' },
  { t: '운동 후 땀이 마른다', a: 2, h: 'abs' }, { t: '한여름 선로에 뿌린 물이 마른다', a: 2, h: 'abs' }, { t: '손등에 바른 소독용 알코올이 마른다', a: 2, h: 'abs' },
  { t: '포장 속 드라이아이스가 작아진다', a: 4, h: 'abs' },
  { t: '이글루 안쪽 벽에 뿌린 물이 언다', a: 1, h: 'rel' }, { t: '한파에 오렌지 나무에 뿌린 물이 언다', a: 1, h: 'rel' }, { t: '흘러내린 촛농이 굳는다', a: 1, h: 'rel' },
  { t: '찬 접시에 닿은 수증기가 물방울이 된다', a: 3, h: 'rel' }, { t: '찬 컵 겉면에 물방울이 맺힌다', a: 3, h: 'rel' },
  { t: '겨울 유리창에 성에가 생긴다', a: 4, h: 'rel' }
];
const FIN_HN = { abs: '열 흡수', rel: '열 방출' };
const FIN_OK = [
  ['상태가 변해도 입자의 수와 크기는 그대로이다.', '입자는 새로 생기거나 사라지지 않고, 거리와 배열만 달라져요.'],
  ['상태가 변해도 물질의 질량은 변하지 않는다.', '입자의 수가 그대로이니 질량도 그대로예요.'],
  ['냄새가 퍼지는 것은 입자가 스스로 움직이기 때문이다.', '냄새가 퍼지는 확산은 입자의 운동 때문이에요.'],
  ['액체가 기화할 때는 표면의 입자가 기체로 날아간다.', '증발은 액체의 표면에서 일어나요.'],
  ['기체의 입자는 움직일 수 있는 범위가 가장 넓다.', '고체는 제자리에서 떨리고, 기체는 용기 전체를 돌아다녀요.'],
  ['물은 얼면 부피가 늘어난다.', '대부분의 물질과 달리 물은 어는 동안 부피가 늘어나는 예외예요.'],
  ['상태가 변하는 동안 순수한 물질의 온도는 일정하다.', '냉각·가열 곡선에서 평평한 구간이에요.'],
  ['열을 흡수하는 상태 변화에서는 입자 배열이 불규칙해진다.', '불규칙해지려면 열이 필요해요.'],
  ['열을 방출하는 상태 변화는 주위의 온도를 높인다.', '방출한 열이 주위로 나가요.'],
  ['물이 기화할 때는 주위에서 열을 흡수한다.', '그래서 땀이 마르면 시원해요.'],
  ['고체에서 기체로 바로 변하는 승화도 상태 변화이다.', '드라이아이스가 작아지는 것이 예예요.']
];
const FIN_NO = [
  '상태가 변하면 입자의 수가 늘어난다.', '물질이 기체가 되면 질량이 줄어든다.', '냄새는 바람이 불 때만 퍼진다.', '고체의 입자는 제자리에 멈춰 있다.',
  '액체가 어는 동안 온도는 계속 내려간다.', '열을 방출하는 변화는 주위의 온도를 낮춘다.', '설탕이 물에 녹는 것은 융해이다.', '뿌린 물은 언제나 기화하며 열을 흡수한다.',
  '확산은 기체에서만 일어난다.', '물이 얼면 부피가 줄어든다.', '열을 흡수하는 동안에는 온도가 계속 올라간다.', '기화는 열을 방출하는 상태 변화이다.'
];
const FIN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const FIN_RNG = (s) => { let a = (s >>> 0) + 0x6D2B79F5; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const FIN_SHUF = (R, arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* 곡선 네 가지 : 가열(융해·기화) · 냉각(액화·응고). 점은 0~1 (아래 0, 위 1) */
const FIN_CV = [
  { title: '가열 곡선', sub: '열을 계속 줘요', pts: [[0, .1], [.2, .3], [.4, .3], [.58, .6], [.78, .6], [.95, .9]], hi: 1, a: 0, h: 'abs' },
  { title: '가열 곡선', sub: '열을 계속 줘요', pts: [[0, .1], [.2, .3], [.4, .3], [.58, .6], [.78, .6], [.95, .9]], hi: 3, a: 2, h: 'abs' },
  { title: '냉각 곡선', sub: '열이 계속 나가요', pts: [[0, .9], [.2, .62], [.4, .62], [.58, .34], [.78, .34], [.95, .08]], hi: 1, a: 3, h: 'rel' },
  { title: '냉각 곡선', sub: '열이 계속 나가요', pts: [[0, .9], [.2, .62], [.4, .62], [.58, .34], [.78, .34], [.95, .08]], hi: 3, a: 1, h: 'rel' }
];
function FIN_Q(kind, seed) {
  const R = FIN_RNG(seed * 7919 + 31);
  if (kind === 'heat') {
    const c = FIN_C[Math.floor(R() * FIN_C.length)], good = FIN_NAMES[c.a] + ' · ' + FIN_HN[c.h], combos = [];
    FIN_NAMES.forEach((n, i) => ['abs', 'rel'].forEach((h) => { const s = n + ' · ' + FIN_HN[h]; if (s !== good) combos.push(s); }));
    const ord = FIN_SHUF(R, FIN_SHUF(R, combos).slice(0, 3).concat([good]));
    return { kind, q: '이 사례의 상태 변화와 열의 출입은?', opts: ord, ans: ord.indexOf(good), c,
      why: FIN_NAMES[c.a] + ' · ' + FIN_HN[c.h] + (c.h === 'abs' ? ' · 주위의 온도가 낮아져요' : ' · 주위의 온도가 높아져요'),
      hint: c.h === 'abs' ? '입자 배열이 불규칙해지는 변화일까, 규칙적으로 바뀌는 변화일까 생각해 봐요.' : '입자 배열이 불규칙해지는 변화일까, 규칙적으로 바뀌는 변화일까 생각해 봐요.' };
  }
  if (kind === 'warm') {
    const up = R() < .5, hh = up ? 'rel' : 'abs', G = FIN_C.filter((c) => c.h === hh), B = FIN_C.filter((c) => c.h !== hh), g = G[Math.floor(R() * G.length)];
    const bad = []; FIN_SHUF(R, B).forEach((c) => { if (bad.length < 3 && !bad.some((b) => b.a === c.a && bad.length < 2 && R() < .5)) bad.push(c); });
    while (bad.length < 3) bad.push(B[bad.length]);
    const ord = FIN_SHUF(R, bad.slice(0, 3).concat([g]));
    return { kind, up, q: up ? '주위의 온도가 높아지는 사례는?' : '주위의 온도가 낮아지는 사례는?', opts: ord.map((c) => c.t), ans: ord.indexOf(g),
      why: g.t + ' · ' + FIN_NAMES[g.a] + ' → ' + FIN_HN[g.h],
      hint: up ? '열을 방출하는 변화가 주위의 온도를 높여요. 규칙적으로 바뀌는 변화를 찾아요.' : '열을 흡수하는 변화가 주위의 온도를 낮춰요. 불규칙해지는 변화를 찾아요.' };
  }
  if (kind === 'unit') {
    const g = FIN_OK[Math.floor(R() * FIN_OK.length)], bad = FIN_SHUF(R, FIN_NO).slice(0, 3), ord = FIN_SHUF(R, bad.concat([g[0]]));
    return { kind, q: '단원에서 배운 내용으로 옳은 것은?', opts: ord, ans: ord.indexOf(g[0]), why: g[0], hint: g[1] };
  }
  const cv = FIN_CV[Math.floor(R() * FIN_CV.length)], good = FIN_NAMES[cv.a] + ' · ' + FIN_HN[cv.h];
  const mirror = FIN_NAMES[({ 0: 1, 1: 0, 2: 3, 3: 2 })[cv.a]] + ' · ' + FIN_HN[cv.h === 'abs' ? 'rel' : 'abs'];
  const same = FIN_NAMES[cv.a] + ' · ' + FIN_HN[cv.h === 'abs' ? 'rel' : 'abs'];
  const other = FIN_NAMES[cv.a === 0 ? 2 : cv.a === 2 ? 0 : cv.a === 1 ? 3 : 1] + ' · ' + FIN_HN[cv.h];
  const ord = FIN_SHUF(R, [good, mirror, same, other]);
  return { kind: 'curve', cv, q: '노란색으로 표시한 구간에서 일어나는 변화와 열의 출입은?', opts: ord, ans: ord.indexOf(good),
    why: '온도가 일정한 구간은 ' + FIN_NAMES[cv.a] + ' · ' + FIN_HN[cv.h] + ' 중이에요. 상태가 변하는 동안 온도가 일정해요.',
    hint: cv.h === 'abs' ? '곡선 앞뒤의 상태를 보고, 고체→액체인지 액체→기체인지 찾아요. 열을 계속 주고 있어요.' : '곡선 앞뒤의 상태를 보고, 기체→액체인지 액체→고체인지 찾아요. 열이 계속 나가고 있어요.' };
}
const FIN = { gate: true, id: 'boss', n: 8, title: '상태 변화 대왕 최종전', link: '8차시 열의 이용과 단원 정리',
  how: '반 전체가 단원의 마지막 보스 「상태 변화 대왕」과 싸워요. 생활 속 사례, 주위의 온도, 단원 정리 문제가 나와요. 알맞은 것을 오른쪽에서 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 곡선을 읽는 「마지막 한 방」 문제가 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 문제는 2점). 높을수록 위예요. 곡선은 모양만 나타낸 그림이에요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 서리가 생기는 것을 열 흡수로 골랐는데 기체가 고체로 바로 변하는 승화는 열을 방출해요. 다음엔 입자 배열이 규칙적으로 바뀌는지부터 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !FIN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); }
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !FIN._hooked) { FIN._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== FIN._lastHp) { FIN._lastHp = h; FIN._fresh = true; } }); }
    FIN._fresh = false;
    this.round = (used | 0) + (this.prac ? 0 : 1);
    this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 질문을 읽고 알맞은 것을 눌러요.' : (B ? '반 보스전 시작! 내 모둠은 ' + FIN_TEAM[this.team] + ' ' + FIN_SH[this.team] + ' 모둠이에요.' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) this.lock -= dt; if (this.fbT > 0) this.fbT -= dt;
      if (FIN._fresh) { FIN._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 상태 변화 대왕을 물리쳤어요!' : '상태 변화 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fbT <= 0 && this.fb.ok) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (FIN._pracDone) return; FIN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 반 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; const hp = Math.max(0, h.hp - this.pend); return { hp: h.beat ? 0 : hp, max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'curve' : FIN_KIND[(this.team + this.qn) % 3];
    this.q = FIN_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { return { x: 676, y: 262 + i * 82, w: 408, h: 72 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < 4; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'curve', st = FIN_ST[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.2; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('상태 변화 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.fbT = 1.2; this.lock = 1.2; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  wrap(s, maxW, px) { cx.font = '700 ' + px + 'px system-ui'; const out = []; let cur = ''; for (const ch of s) { if (cx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; } if (cur) out.push(cur); return out; },
  king(x, y, s, f, t) { const wob = Math.sin(t * 3) * 3 * s, hot = f > .35;
    cx.fillStyle = hot ? '#ff7a45' : '#ffb27a'; cx.strokeStyle = '#8a2f12'; cx.lineWidth = 3 * s;
    cx.beginPath(); cx.moveTo(x - 38 * s, y + 30 * s); cx.quadraticCurveTo(x - 40 * s, y - 24 * s + wob, x, y - 26 * s + wob); cx.quadraticCurveTo(x + 40 * s, y - 24 * s + wob, x + 38 * s, y + 30 * s); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ffd60a'; cx.strokeStyle = '#a07a00'; cx.beginPath(); cx.moveTo(x - 22 * s, y - 22 * s + wob); cx.lineTo(x - 22 * s, y - 40 * s + wob); cx.lineTo(x - 10 * s, y - 30 * s + wob); cx.lineTo(x, y - 44 * s + wob); cx.lineTo(x + 10 * s, y - 30 * s + wob); cx.lineTo(x + 22 * s, y - 40 * s + wob); cx.lineTo(x + 22 * s, y - 22 * s + wob); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#fff'; [[-12, 0], [12, 0]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 6.5 * s, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#3a1608'; [[-11, 2], [13, 2]].forEach((p) => { cx.beginPath(); cx.arc(x + p[0] * s, y + p[1] * s + wob, 3 * s, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#3a1608'; cx.lineWidth = 2.5 * s; cx.beginPath(); cx.arc(x, y + 14 * s + wob, 7 * s, .15 * Math.PI, .85 * Math.PI); cx.stroke(); },
  curve(cv, x, y, w, h) {
    cx.fillStyle = 'rgba(255,255,255,.04)'; FIN_RR(x, y, w, h, 14); cx.fill();
    text(cv.title, x + w / 2, y + 40, '#fff', 30, 'center'); text(cv.sub, x + w / 2, y + 70, '#c9d3df', 22, 'center');
    const ax = x + 70, ay = y + 96, aw = w - 110, ah = h - 160, P = cv.pts.map((p) => [ax + aw * p[0], ay + ah * (1 - p[1])]);
    cx.strokeStyle = 'rgba(255,255,255,.5)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ax, ay - 8); cx.lineTo(ax, ay + ah + 8); cx.lineTo(ax + aw + 12, ay + ah + 8); cx.stroke();
    text('온도', ax - 12, ay + 6, '#aeb8c6', 20, 'right'); text('시간', ax + aw + 6, ay + ah + 36, '#aeb8c6', 20, 'right');
    cx.lineCap = 'round';
    for (let k = 0; k < 5; k++) { const hi = k === cv.hi; cx.strokeStyle = hi ? '#ffd60a' : 'rgba(255,255,255,.65)'; cx.lineWidth = hi ? 11 : 6; cx.beginPath(); cx.moveTo(P[k][0], P[k][1]); cx.lineTo(P[k + 1][0], P[k + 1][1]); cx.stroke(); }
    const m = [(P[cv.hi][0] + P[cv.hi + 1][0]) / 2, (P[cv.hi][1] + P[cv.hi + 1][1]) / 2];
    text('★ 표시한 구간', m[0], m[1] + (cv.pts[cv.hi][1] > .5 ? -26 : 44), '#ffd60a', 22, 'center');
    text('입자 모형 · 눈금 없는 그림', x + w / 2, y + h - 14, '#8e97a5', 17, 'center'); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const ok = this.fb && this.fb.ok;
    /* 왼쪽: 자료 */
    cx.fillStyle = 'rgba(255,255,255,.06)'; FIN_RR(16, 52, 640, 540, 18); cx.fill();
    if (q.kind === 'heat') { const L = this.wrap(q.c.t, 560, 44); L.forEach((ln, i) => text(ln, 336, 270 + (i - (L.length - 1) / 2) * 62, '#fff', 44, 'center')); text('생활 속 사례', 336, 110, '#ffd60a', 26, 'center'); text('이름과 열의 출입을 골라요', 336, 520, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'warm') { text(q.up ? '주위의 온도가' : '주위의 온도가', 336, 190, '#c9d3df', 30, 'center'); text(q.up ? '높아지는 것은?' : '낮아지는 것은?', 336, 290, q.up ? '#ff9f6a' : '#7ab8ff', 64, 'center');
      text(q.up ? '▲' : '▼', 336, 440, q.up ? '#ff9f6a' : '#7ab8ff', 110, 'center'); text('생활 속 사례를 골라요', 336, 530, '#c9d3df', 24, 'center'); }
    else if (q.kind === 'unit') { text('단원 정리', 336, 150, '#ffd60a', 28, 'center'); text('옳은 설명은?', 336, 270, '#fff', 64, 'center');
      ['고체', '액체', '기체'].forEach((n, i) => { cx.fillStyle = 'rgba(255,255,255,.1)'; FIN_RR(96 + i * 176, 340, 144, 80, 14); cx.fill(); text(n, 168 + i * 176, 392, '#fff', 30, 'center'); });
      cx.strokeStyle = '#7ab8ff'; cx.fillStyle = '#7ab8ff'; cx.lineWidth = 5; [0, 1].forEach((i) => { cx.beginPath(); cx.moveTo(244 + i * 176, 366); cx.lineTo(264 + i * 176, 366); cx.stroke(); });
      text('열을 흡수 ▶  ◀ 열을 방출', 336, 480, '#c9d3df', 24, 'center'); }
    else this.curve(q.cv, 24, 60, 624, 524);
    /* 오른쪽 위: 보스 */
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; FIN_RR(676, 50, 408, 120, 16); cx.fill();
    if (b.hp > 0) this.king(730, 108, 1, f, this.t); else { cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(730, 104, 30, 0, 6.2832); cx.fill(); }
    text(b.hp <= 0 ? '상태 변화 대왕을 물리쳤어요!' : '상태 변화 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 784, 84, b.hp <= 0 ? '#30d158' : '#fff', 22, 'left');
    cx.fillStyle = '#3a3a3c'; FIN_RR(784, 98, 284, 22, 11); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { FIN_RR(784, 98, Math.max(12, 284 * f), 22, 11); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.75)'; cx.fillRect(784 + 284 * (b.fin / b.max) - 1, 94, 2, 30);
    text('체력 ' + b.hp + ' / ' + b.max, 784, 148, '#e5e5ea', 18, 'left');
    text(fin ? '마지막 한 방!' : b.live ? FIN_TEAM[this.team] + ' ' + FIN_SH[this.team] + ' 모둠' : '', 1068, 148, fin ? '#ff9f0a' : '#a1a1a8', 18, 'right');
    /* 물음 */
    const qs = (q.kind === 'curve' ? '★ ' : '') + q.q, col = q.kind === 'curve' ? '#ff9f0a' : '#fff', QL = this.wrap(qs, 396, 24);
    QL.slice(0, 2).forEach((ln, i) => text(ln, 678, 208 + i * 32, col, 24, 'left'));
    /* 고르기 단추 */
    for (let i = 0; i < 4; i++) { const bt = this.btn(i), isA = i === q.ans, isS = i === this.sel, lab = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.lock > 0) { bg = isS ? bg : 'rgba(255,255,255,.05)'; }
      cx.fillStyle = bg; FIN_RR(bt.x, bt.y, bt.w, bt.h, 16); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 2; cx.stroke();
      let px = 24, L = this.wrap(lab, 372, px); if (L.length > 1 && q.kind !== 'heat' && q.kind !== 'curve') { px = 21; L = this.wrap(lab, 372, px); } if (L.length > 2) { px = 18; L = this.wrap(lab, 372, px); }
      if (L.length === 1) text(L[0], bt.x + bt.w / 2, bt.y + 36 + px * .4, '#fff', px, 'center'); else { const lh = px + 5, y0 = bt.y + bt.h / 2 - (L.length - 1) * lh / 2 + px * .35; L.slice(0, 3).forEach((ln, j) => text(ln, bt.x + bt.w / 2, y0 + j * lh, '#fff', px, 'center')); }
      if (ok && isA) text('✓', bt.x + bt.w - 24, bt.y + 46, '#30d158', 30, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.boss = function () {
  const nm = { heat: '사례 보고 변화 이름과 열의 출입 찾기', warm: '주위의 온도가 변하는 사례 찾기', unit: '단원 내용 설명 고르기', curve: '곡선에서 상태 변화 구간 읽기' },
    tip = { heat: '입자 배열이 불규칙해지는 변화(융해·기화·고체→기체 승화)는 열 흡수, 규칙적으로 바뀌는 변화(응고·액화·기체→고체 승화)는 열 방출이에요.',
      warm: '열을 방출하는 변화는 주위의 온도를 높이고, 열을 흡수하는 변화는 주위의 온도를 낮춰요.', unit: '입자의 수·크기·질량은 그대로이고, 거리·배열·움직일 수 있는 범위가 달라진다는 점부터 떠올려요.',
      curve: '온도가 일정한 구간은 상태가 변하는 중이에요. 앞뒤에 어떤 상태가 있는지 보고 이름을 정한 뒤, 열을 주는지 내보내는지 살펴요.' };
  let worst = null, wr = 0; Object.keys(FIN_ST).forEach((k) => { const s = FIN_ST[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '배열이 불규칙해지면 열 흡수, 규칙적으로 바뀌면 열 방출이에요. 상태가 변하는 동안은 온도가 일정해요.' };
};

const GAMES = { evap: EVG, scent: SCG, gap: GPG, slime: SLM, mv: MVG, trace: TRG, fruit: FRG, boss: FIN }; let G = GAMES[root.dataset.game]; if (!G) return;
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
