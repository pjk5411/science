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
      const n = Math.floor(70 * u); for (let i = 0; i < n; i++) { const a = (i * .618) % 1, b = (i * .414) % 1, yy = -235 + b * 225, half = 88 - 14 * (yy + 250) / 250; evDrop(-half + 10 + a * (2 * half - 20), yy, 2.5 + (i % 4)); }
      cx.restore(); } },
  mirror: { yes: false, cap: '따뜻한 물로 샤워하자 욕실 거울이 뿌옇게 흐려졌어요.', why: '공기 중의 수증기(기체)가 차가운 거울에 닿아 작은 물방울(액체)이 되었어요. 증발이 아니에요.',
    draw(t) { const u = EV_CL((t % 5) / 4); cx.fillStyle = '#cfd6dc'; cx.fillRect(0, 0, EV_PW, EV_PH); for (let x = 0; x < EV_PW; x += 60) for (let y = 0; y < EV_PH; y += 60) { cx.strokeStyle = 'rgba(0,0,0,.08)'; cx.strokeRect(x, y, 60, 60); }
      cx.fillStyle = '#8f969e'; EV_RR(124, 34, 360, 270, 14); cx.fill(); const g = cx.createLinearGradient(140, 50, 470, 290); g.addColorStop(0, '#a9c3d6'); g.addColorStop(1, '#6f8da5'); cx.fillStyle = g; cx.fillRect(140, 50, 328, 238);
      cx.fillStyle = 'rgba(255,255,255,.35)'; cx.beginPath(); cx.moveTo(170, 60); cx.lineTo(220, 60); cx.lineTo(160, 280); cx.lineTo(150, 280); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(236,240,244,' + (.85 * u) + ')'; cx.fillRect(140, 50, 328, 238);
      if (u > .5) for (let i = 0; i < 14; i++) evDrop(150 + (i * 23) % 310, 70 + (i * 47) % 200, 2.5 + i % 3, EV_CL((u - .5) * 2));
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
  ph: '예) 김 서림도 물이 생기는 거라 헷갈렸는데, 액체가 기체로 변하는지만 따져야 했다. 다음엔 확실할 때만 3을 걸래요.',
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
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '액체가 기체로 변하는지 따져요.', '');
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
  if (m === rn) return { weak: '증발이 아닌 장면', hint: '물이 생기거나 녹는 것은 증발이 아니에요. 액체가 기체로 변하는지만 따져요.' };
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

const GAMES = { evap: EVG, scent: SCG, gap: GPG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
