// 학생 기기에서 직접 조작하는 시뮬레이션 모음
// 각 함수는 (문항, 그릴 곳, 지난번 답)을 받아서 화면을 그리고, 「제출」 때 보낼 값을 돌려주는 함수를 돌려줍니다.
import { esc } from './live-common.js?v=20261231z1';
import { GAS_SIMS } from './g1/gas/gas-sims.js?v=20261231z3';

const SVGW = 600;
function mission(it) { return '<div class="mission">미션 : ' + esc(it.target.text) + '</div>'; }
function slider(id, label, min, max, step) {
  return '<div class="ro"><span>' + label + '</span><span id="' + id + 'O"></span></div><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '">';
}
function grid(w, h, c, ox, oy) {
  let g = '';
  for (let x = (ox || 0) % c; x <= w; x += c) g += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + h + '" stroke="#000" stroke-opacity=".07"/>';
  for (let y = (oy || 0) % c; y <= h; y += c) g += '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '" stroke="#000" stroke-opacity=".07"/>';
  return g;
}
function arrow(x1, y1, x2, y2, c, w) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return '';
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(18, L * .6), bx = x2 - ux * h, by = y2 - uy * h;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + c + '" stroke-width="' + (w || 7) + '" stroke-linecap="round"/>' +
    '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * 11) + ',' + (by + ux * 11) + ' ' + (bx + uy * 11) + ',' + (by - ux * 11) + '" fill="' + c + '"/>';
}
function text(x, y, t, c, s, a) { return '<text x="' + x + '" y="' + y + '" fill="' + (c || '#1d1d1f') + '" font-size="' + (s || 22) + '" font-weight="700" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
function seg(name, opts, cur) {
  return '<div class="row" style="display:flex;gap:8px;margin-top:10px">' + opts.map((o) => '<button class="chip' + (o === cur ? ' sel' : '') + '" data-g="' + name + '" data-o="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
}
const R = '#d93025', B = '#1a73e8', G = '#1e8e3e';

/* 힘 1~7차시 · 교사용 화면과 같은 어두운 그림판 · 값은 조작한 뒤에 나옵니다 */
const FR = '#FF5A4E', FB = '#4DA3FF', FG2 = '#34C759', FW = '#F5F5F7', FM = '#A1A1A6';
const HAND = new URL('./assets/img/hand-pull.png', import.meta.url).href;
function stage(h, extra) {
  return '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 ' + h + '" style="display:block;width:100%;height:auto;border-radius:14px;background:#1c1c1e;' + (extra || '') + '"></svg></div>';
}
function wood(id) {
  return '<defs><linearGradient id="' + id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3D2A0"/><stop offset="1" stop-color="#D99F5C"/></linearGradient></defs>';
}
function coilPath(x, y1, y2, w, n) {
  let p = 'M' + x + ' ' + y1;
  for (let i = 0; i < n; i++) p += ' L' + (x + (i % 2 ? w : -w)) + ' ' + (y1 + (i + .5) * (y2 - y1) / n);
  return p + ' L' + x + ' ' + y2;
}

/* 1차시 · 힘을 화살표로 */
function simArrow(it, el, prev) {
  const st = prev ? { ...prev } : { mag: 3, dir: 90 };
  el.innerHTML = mission(it) + stage(440, 'touch-action:none;cursor:pointer') +
    slider('sM', '힘의 크기', 1, 10, 1) + slider('sD', '힘의 방향', 0, 345, 15) + '<p class="mute small">모눈 1칸 = 1 N · 화살표 시작점 = 작용점 · 화살표 끝을 끌어도 돼요</p>';
  const sv = el.querySelector('#sv'), sM = el.querySelector('#sM'), sD = el.querySelector('#sD');
  sM.value = st.mag; sD.value = st.dir;
  const dirName = (d) => ({ 0: '오른쪽', 90: '위쪽', 180: '왼쪽', 270: '아래쪽' }[d] || d + '°');
  const CX = 300, CY = 220, U = 20;
  function draw() {
    st.mag = +sM.value; st.dir = +sD.value;
    const L = st.mag * U, r = st.dir * Math.PI / 180, x2 = CX + L * Math.cos(r), y2 = CY - L * Math.sin(r);
    let g = '';
    for (let x = CX % U; x <= 600; x += U) g += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="440" stroke="#fff" stroke-opacity=".08"/>';
    for (let y = CY % U; y <= 440; y += U) g += '<line x1="0" y1="' + y + '" x2="600" y2="' + y + '" stroke="#fff" stroke-opacity=".08"/>';
    g += '<circle cx="' + CX + '" cy="' + CY + '" r="40" fill="#fff"/><path d="M' + (CX - 26) + ' ' + (CY - 27) + ' q22 27 0 54 M' + (CX + 26) + ' ' + (CY - 27) + ' q-22 27 0 54" stroke="#C4391B" stroke-width="3" fill="none"/>';
    g += arrow(CX, CY, x2, y2, FR, 8) + '<circle cx="' + CX + '" cy="' + CY + '" r="8" fill="' + FG2 + '"/>';
    g += text(CX, st.dir > 225 && st.dir < 315 ? CY - 52 : CY + 66, '작용점', FG2, 22);
    g += text(Math.max(34, Math.min(566, x2 + 36 * Math.cos(r))), Math.max(28, Math.min(428, y2 - 30 * Math.sin(r) + 9)), st.mag + ' N', FR, 28);
    sv.innerHTML = g;
    el.querySelector('#sMO').textContent = st.mag + ' N'; el.querySelector('#sDO').textContent = dirName(st.dir);
  }
  let down = false;
  function drag(e) {
    const b = sv.getBoundingClientRect(), x = (e.clientX - b.left) * 600 / b.width - CX, y = CY - (e.clientY - b.top) * 440 / b.height;
    if (Math.hypot(x, y) < 12) return;
    sM.value = Math.max(1, Math.min(10, Math.round(Math.hypot(x, y) / U)));
    sD.value = (Math.round(Math.atan2(y, x) * 180 / Math.PI / 15) * 15 + 360) % 360;
    draw();
  }
  sv.addEventListener('pointerdown', (e) => { down = true; try { sv.setPointerCapture(e.pointerId); } catch (x) {} drag(e); });
  sv.addEventListener('pointermove', (e) => { if (down) drag(e); });
  sv.addEventListener('pointerup', () => { down = false; }); sv.addEventListener('pointercancel', () => { down = false; });
  sM.oninput = draw; sD.oninput = draw; draw();
  return () => ({ mag: st.mag, dir: st.dir });
}

/* 2차시 · 두 힘의 알짜힘과 평형 */
function simNet(it, el, prev) {
  const f1 = it.target.f1, st = { f2: prev ? prev.f2 : 3 };
  let seen = !!prev;
  el.innerHTML = mission(it) + stage(360) +
    '<div class="ro" style="margin-top:12px"><span style="color:' + R + '">힘 ① (고정)</span><span>' + Math.abs(f1) + ' N ' + (f1 > 0 ? '오른쪽' : '왼쪽') + '</span></div>' +
    slider('s2', '<span style="color:' + B + '">힘 ②</span>', -10, 10, 1) + '<div class="card" style="padding:12px 16px;margin-top:4px;background:#f5f5f7"><b id="res"></b></div>' +
    '<p class="mute small" style="margin-top:8px">오른쪽 +, 왼쪽 −</p>';
  const sv = el.querySelector('#sv'), s2 = el.querySelector('#s2'); s2.value = st.f2;
  const dir = (v) => (v > 0 ? '오른쪽' : v < 0 ? '왼쪽' : '');
  function force(v, y, c) {
    if (!v) return '';
    const x = v > 0 ? 356 : 244;
    return arrow(x, y, x + v * 18, y, c, 8) + text(x + v * 18 + (v > 0 ? 8 : -8), y + 8, Math.abs(v) + ' N', c, 24, v > 0 ? 'start' : 'end');
  }
  function draw() {
    st.f2 = +s2.value;
    const net = f1 + st.f2;
    let g = wood('wdn') + text(24, 40, '힘 ①', FR, 24, 'start') + text(104, 40, '힘 ②', FB, 24, 'start') + text(184, 40, '알짜힘', FG2, 24, 'start') +
      '<rect x="0" y="220" width="600" height="14" fill="#48484A"/>' +
      '<rect x="244" y="108" width="112" height="112" rx="10" fill="url(#wdn)" stroke="#8a5a26" stroke-width="3"/>' + text(300, 173, '상자', '#6a3f10', 26);
    g += force(f1, 142, FR) + force(st.f2, 186, FB);
    if (!seen) g += text(300, 306, '힘 ②를 움직여 보세요', FM, 26);
    else if (net) g += arrow(300, 290, 300 + net * 17, 290, FG2, 11) + text(300 + net * 8.5, 334, '알짜힘 ' + Math.abs(net) + ' N', FG2, 26);
    else g += text(300, 306, '알짜힘 0 N · 힘의 평형', FG2, 30);
    sv.innerHTML = g;
    el.querySelector('#s2O').textContent = st.f2 ? Math.abs(st.f2) + ' N ' + dir(st.f2) : '0 N';
    el.querySelector('#res').textContent = !seen ? '힘 ②를 바꾸면 알짜힘이 나타나요' : net ? '알짜힘 = ' + Math.abs(net) + ' N, ' + dir(net) + ' → 상자가 ' + dir(net) + '으로 움직여요' : '알짜힘 = 0 N → 힘의 평형, 상자는 그대로';
  }
  s2.oninput = () => { seen = true; draw(); }; draw();
  return () => ({ f2: st.f2 });
}

/* 3차시 · 지구와 달에서의 무게 */
function simMoon(it, el, prev) {
  const st = { mass: prev ? prev.mass : 3 };
  let seen = !!prev;
  el.innerHTML = mission(it) + stage(440) +
    slider('sm', '질량', 1, 60, 1) + '<div class="ro"><span>지구에서 무게</span><span id="wE" style="color:' + B + '"></span></div><div class="ro" style="margin-top:6px"><span>달에서 무게</span><span id="wM" style="color:#6e6e73"></span></div>';
  const sv = el.querySelector('#sv'), sm = el.querySelector('#sm'); sm.value = st.mass;
  const EARTH = new URL('./assets/img/earth-globe.png', import.meta.url).href, MOON = new URL('./assets/img/moon-surface.png', import.meta.url).href;
  function scale(x, label, img, w, c) {
    const ext = seen ? Math.min(160, 6 + w * .27) : 0, end = 164 + ext;
    let g = '<line x1="' + x + '" y1="10" x2="' + x + '" y2="30" stroke="' + FW + '" stroke-width="5"/>' +
      '<rect x="' + (x - 30) + '" y="30" width="60" height="70" rx="10" fill="#C7C7CC"/><rect x="' + (x - 18) + '" y="42" width="36" height="46" rx="6" fill="#fff"/>';
    for (let i = 0; i < 6; i++) g += '<line x1="' + (x - 12) + '" y1="' + (48 + i * 7) + '" x2="' + (x + (i % 5 ? 2 : 10)) + '" y2="' + (48 + i * 7) + '" stroke="#555" stroke-width="2"/>';
    g += '<path d="' + coilPath(x, 100, end, 16, 10) + '" fill="none" stroke="#9a9aa0" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M' + x + ' ' + end + ' v8 a7 7 0 1 1 -7 7" fill="none" stroke="#C7C7CC" stroke-width="4"/>';
    if (seen) g += '<rect x="' + (x - 46) + '" y="' + (end + 20) + '" width="92" height="56" rx="8" fill="#6E7B88"/>' + text(x, end + 56, st.mass + ' kg', '#fff', 24) +
      text(x + 44, 72, (label === '달' ? '약 ' : '') + w.toFixed(1) + ' N', c, 30, 'start');
    const clip = label === '달' ? 'cm' : 'ce';
    g += '<clipPath id="' + clip + '"><circle cx="' + (x - 26) + '" cy="414" r="18"/></clipPath><image href="' + img + '" x="' + (x - 44) + '" y="396" width="36" height="36" clip-path="url(#' + clip + ')" preserveAspectRatio="xMidYMid slice"/>';
    return g + text(x, 423, label, c, 28, 'start');
  }
  function draw() {
    st.mass = +sm.value;
    const wE = st.mass * 9.8, wM = wE / 6;
    sv.innerHTML = scale(150, '지구', EARTH, wE, FB) + scale(420, '달', MOON, wM, '#D1D1D6') + (seen ? '' : text(300, 250, '질량을 정해 추를 매달아요', FM, 26));
    el.querySelector('#smO').textContent = st.mass + ' kg';
    el.querySelector('#wE').textContent = seen ? wE.toFixed(1) + ' N' : '—';
    el.querySelector('#wM').textContent = seen ? '약 ' + wM.toFixed(1) + ' N' : '—';
  }
  sm.oninput = () => { seen = true; draw(); }; draw();
  return () => ({ mass: st.mass });
}

/* 4차시 · 용수철의 탄성력 */
function simSpring(it, el, prev) {
  const st = { f: prev ? prev.f : 0 }, cm = it.target.cmPerN;
  let seen = !!prev;
  el.innerHTML = mission(it) + stage(300) +
    slider('sf', '손이 당기는 힘', 0, 10, 1) + '<div class="ro"><span>늘어난 길이</span><span id="len" style="color:' + B + '"></span></div><p class="mute small" id="rule" style="margin-top:6px"></p>';
  const sv = el.querySelector('#sv'), sf = el.querySelector('#sf'); sf.value = st.f;
  function draw() {
    st.f = +sf.value;
    const x0 = 40, L0 = 200, px = 7, end = x0 + L0 + st.f * cm * px, y = 118, n = 20;
    let p = 'M' + x0 + ' ' + y;
    for (let i = 0; i < n; i++) p += ' L' + (x0 + (i + .5) * (end - x0) / n) + ' ' + (y + (i % 2 ? 24 : -24));
    p += ' L' + end + ' ' + y;
    let g = '<rect x="20" y="62" width="20" height="112" fill="#8e8e93"/>';
    g += '<line x1="' + (x0 + L0) + '" y1="48" x2="' + (x0 + L0) + '" y2="226" stroke="' + FG2 + '" stroke-width="2.5" stroke-dasharray="8 6"/>' + text(x0 + L0, 34, '원래 위치', FG2, 20);
    g += '<path d="' + p + '" fill="none" stroke="#C9A227" stroke-width="5" stroke-linejoin="round"/>';
    g += '<circle cx="' + (end + 9) + '" cy="' + y + '" r="9" fill="none" stroke="#C7C7CC" stroke-width="4"/>';
    g += '<image href="' + HAND + '" x="' + (end + 14) + '" y="' + (y - 29) + '" width="107" height="60"/>';
    g += '<rect x="' + (x0 + L0 - 8) + '" y="226" width="' + (20 * px + 16) + '" height="34" rx="4" fill="#F6E7B0"/>';
    for (let c = 0; c <= 20; c += 2) { const x = x0 + L0 + c * px; g += '<line x1="' + x + '" y1="226" x2="' + x + '" y2="' + (c % 4 ? 234 : 240) + '" stroke="#5a4300" stroke-width="2"/>' + (c % 4 ? '' : text(x, 256, c, '#5a4300', 17)); }
    g += text(x0 + L0 + 20 * px + 30, 250, 'cm', FM, 20);
    if (seen && st.f) {
      const k = 14;
      g += arrow(end, 66, end + st.f * k, 66, FR, 7) + text(end + st.f * k / 2 + 8, 52, '당기는 힘', FR, 21);
      g += arrow(end, 178, end - st.f * k, 178, FB, 7) + text(end - st.f * k / 2 - 8, 208, '탄성력', FB, 21);
    }
    if (!seen) g += text(300, 290, '당기는 힘을 바꿔 보세요', FM, 22);
    sv.innerHTML = g;
    el.querySelector('#sfO').textContent = st.f + ' N';
    el.querySelector('#len').textContent = seen ? st.f * cm + ' cm' + (st.f ? ' · 탄성력 ' + st.f + ' N (왼쪽)' : '') : '—';
    el.querySelector('#rule').textContent = seen ? '이 용수철은 1 N에 ' + cm + ' cm씩 늘어나요' : '';
  }
  sf.oninput = () => { seen = true; draw(); }; draw();
  return () => ({ f: st.f });
}

/* 5차시 · 마찰력의 크기 */
function simFriction(it, el, prev) {
  const st = prev ? { ...prev } : { surface: '매끈한 면', weight: 1, area: '넓은 면' };
  el.innerHTML = mission(it) + stage(240) +
    '<button class="btn ghost" id="pull" style="margin-top:10px;padding:12px">천천히 당기기</button>' +
    '<p class="small mute" style="margin-top:10px">접촉면</p>' + seg('surface', ['매끈한 면', '거친 면'], st.surface) +
    '<p class="small mute" style="margin-top:10px">무게</p>' + seg('weight', ['도막 1개', '도막 2개'], '도막 ' + st.weight + '개') +
    '<p class="small mute" style="margin-top:10px">바닥에 닿는 면</p>' + seg('area', ['넓은 면', '좁은 면'], st.area) +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7">움직이기 시작한 힘 <b id="res" style="float:right"></b></div>';
  const sv = el.querySelector('#sv');
  let P = 0, dx = 0, done = false, rf = 0;
  function force() { return Math.round((st.surface === '거친 면' ? 2 : 1) * st.weight * 10) / 10; }
  function draw() {
    const rough = st.surface === '거친 면', h = st.area === '넓은 면' ? 42 : 76, w = st.area === '넓은 면' ? 134 : 76;
    const x = 96 + dx, gy = 180, rx = x + w, mid = gy - h / 2, sx = rx + 34 + P * 6, K = 30;
    let g = wood('wdf') + '<pattern id="grit" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#7A6248"/><circle cx="3" cy="4" r="2" fill="#4E3D2B"/><circle cx="10" cy="9" r="2.4" fill="#A88A66"/></pattern>';
    g += '<rect x="0" y="' + gy + '" width="600" height="22" fill="' + (rough ? 'url(#grit)' : '#B9C2CA') + '"/>' + (rough ? '' : '<rect x="0" y="' + gy + '" width="600" height="4" fill="#E6ECF0"/>');
    for (let k = 0; k < st.weight; k++) g += '<rect x="' + x + '" y="' + (gy - h * (k + 1)) + '" width="' + w + '" height="' + h + '" rx="4" fill="url(#wdf)" stroke="#8a5a26" stroke-width="3"/>';
    g += '<line x1="' + rx + '" y1="' + mid + '" x2="' + sx + '" y2="' + mid + '" stroke="#d2d2d7" stroke-width="3"/>';
    g += '<rect x="' + sx + '" y="' + (mid - 18) + '" width="150" height="36" rx="9" fill="#E5E5EA"/>';
    for (let t = 0; t <= 5; t++) g += '<line x1="' + (sx + 16 + t * 24) + '" y1="' + (mid - 14) + '" x2="' + (sx + 16 + t * 24) + '" y2="' + (mid - 4) + '" stroke="#555" stroke-width="2"/>';
    g += '<rect x="' + (sx + 16 + P * 24 - 3) + '" y="' + (mid - 16) + '" width="6" height="32" fill="#E5483C"/>';
    g += '<rect x="' + (sx + 146) + '" y="' + (mid - 14) + '" width="10" height="11" rx="3" fill="#c7c7cc" stroke="#8e8e93" stroke-width="2"/>';
    g += '<image href="' + HAND + '" x="' + (sx + 150) + '" y="' + (mid - 23) + '" width="86" height="48"/>';
    g += text(sx + 75, mid - 27, '저울 ' + P.toFixed(1) + ' N', FW, 21);
    if (P > 0) {
      const top = gy - h * st.weight, cx = x + w / 2;
      g += arrow(cx, top - 16, cx + P * K, top - 16, FR, 7) + text(cx - 8, top - 10, '당기는 힘', FR, 19, 'end');
      g += arrow(cx, gy - 8, cx - P * K, gy - 8, FB, 7) + text(Math.max(52, cx - P * K / 2), 228, '마찰력' + (done ? ' ' + force().toFixed(1) + ' N' : ''), FB, 21);
    }
    if (done) g += text(590, 30, '움직이기 시작했어요', '#FFD60A', 22, 'end');
    else if (!rf) g += text(590, 30, '「천천히 당기기」를 눌러요', FM, 22, 'end');
    sv.innerHTML = g;
    el.querySelector('#res').textContent = done ? force().toFixed(1) + ' N' : '—';
  }
  function stop() { cancelAnimationFrame(rf); rf = 0; }
  function pull() {
    stop(); P = 0; dx = 0; done = false;
    let t0 = 0;
    const loop = (t) => {
      t0 = t0 || t; const s = (t - t0) / 1000, F = force();
      if (s < 1.2) P = F * s / 1.2;
      else { P = F; done = true; dx = Math.min(36, (s - 1.2) * 45); }
      if (s < 2 && sv.isConnected) { rf = requestAnimationFrame(loop); draw(); } else { rf = 0; draw(); }
    };
    rf = requestAnimationFrame(loop); draw();
  }
  el.querySelector('#pull').addEventListener('click', pull);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    const g = b.dataset.g, o = b.dataset.o;
    if (g === 'weight') st.weight = o === '도막 2개' ? 2 : 1; else st[g] = o;
    el.querySelectorAll('[data-g="' + g + '"]').forEach((x) => x.classList.toggle('sel', x === b));
    stop(); P = 0; dx = 0; done = false; draw();
  });
  draw();
  return () => ({ surface: st.surface, weight: st.weight, area: st.area });
}

/* 6차시 · 물속에서 부력 측정 */
function simBuoy(it, el, prev) {
  const st = { p: prev ? prev.p : 0 }, W = it.target.w, full = it.target.full;
  let seen = !!prev;
  el.innerHTML = mission(it) + stage(430) +
    slider('sp', '물에 잠긴 정도', 0, 100, 25) + '<div class="ro"><span>저울 눈금</span><span id="rd" style="color:' + B + '"></span></div><div class="ro" style="margin-top:6px"><span>부력 = 공기 중 눈금 − 지금 눈금</span><span id="bf" style="color:' + G + '"></span></div>';
  const sv = el.querySelector('#sv'), sp = el.querySelector('#sp'); sp.value = st.p;
  function draw() {
    st.p = +sp.value;
    const f = st.p / 100, buoy = full * f, rd = W - buoy, cx = 340, SURF = 300 - f * 8, bot = st.p ? SURF + f * 70 : 270, off = bot - 270, top = 200 + off;
    let g = '<defs><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stop-color="#6B6E73"/><stop offset=".4" stop-color="#D5D8DC"/><stop offset="1" stop-color="#5C5F63"/></linearGradient>' +
      '<linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#A95F12"/><stop offset=".45" stop-color="#E9A23B"/><stop offset="1" stop-color="#8A4E10"/></linearGradient></defs>';
    g += '<rect x="520" y="0" width="16" height="410" fill="url(#mt)"/><rect x="484" y="404" width="96" height="16" rx="5" fill="#48484A"/>';
    g += '<rect x="' + (cx - 5) + '" y="' + (10 + off) + '" width="' + (525 - cx) + '" height="10" rx="3" fill="url(#mt)"/><rect x="514" y="' + (4 + off) + '" width="28" height="22" rx="5" fill="#636366"/>';
    g += '<line x1="' + cx + '" y1="' + (20 + off) + '" x2="' + cx + '" y2="' + (32 + off) + '" stroke="#a1a1a6" stroke-width="5"/>';
    g += '<rect x="' + (cx - 20) + '" y="' + (32 + off) + '" width="40" height="132" rx="10" fill="#E5E5EA" stroke="#8e8e93"/>';
    for (let n = 0; n <= 6; n++) { const y = 48 + off + n * 17; g += '<line x1="' + (cx + 4) + '" y1="' + y + '" x2="' + (cx + 17) + '" y2="' + y + '" stroke="#333" stroke-width="2"/>' + text(cx - 6, y + 5, n, '#333', 13); }
    const py = 48 + off + (seen ? rd : 0) * 17;
    g += '<path d="' + coilPath(cx + 9, 38 + off, py, 6, 8) + '" fill="none" stroke="#8e8e93" stroke-width="2.5"/>';
    g += '<polygon points="' + (cx - 1) + ',' + py + ' ' + (cx + 24) + ',' + (py - 6) + ' ' + (cx + 24) + ',' + (py + 6) + '" fill="#E5483C"/>';
    g += '<line x1="' + cx + '" y1="' + (164 + off) + '" x2="' + cx + '" y2="' + top + '" stroke="#C7C7CC" stroke-width="4"/>';
    g += '<rect x="' + (cx - 30) + '" y="' + top + '" width="60" height="70" rx="9" fill="url(#br)"/><ellipse cx="' + cx + '" cy="' + top + '" rx="30" ry="6" fill="#F0B85A"/>' + text(cx, top + 44, '추', '#3b2404', 22);
    g += '<rect x="232" y="' + SURF + '" width="216" height="' + (406 - SURF) + '" fill="#3A9BD9" fill-opacity=".42"/><line x1="232" y1="' + SURF + '" x2="448" y2="' + SURF + '" stroke="#9FDBF7" stroke-width="3"/>';
    g += '<path d="M228 240 V406 Q228 414 236 414 H444 Q452 414 452 406 V240" fill="none" stroke="#D1E8F5" stroke-width="4" stroke-opacity=".75"/>';
    if (seen) {
      g += arrow(cx - 88, py, cx - 28, py, FR, 5) + text(cx - 96, py + 9, rd.toFixed(2) + ' N', FR, 28, 'end') + text(cx - 96, py - 26, '저울 눈금', FM, 20, 'end');
      if (buoy > 0) g += arrow(cx - 52, bot, cx - 52, bot - 24 - buoy * 80, FB, 7) + text(cx - 66, bot - 24 - buoy * 40, '부력', FB, 24, 'end');
    } else g += text(110, 130, '추를 담가 보세요', FM, 24);
    sv.innerHTML = g;
    el.querySelector('#spO').textContent = st.p === 0 ? '잠기기 전' : st.p === 100 ? '완전히 잠김' : st.p + '%';
    el.querySelector('#rd').textContent = seen ? rd.toFixed(2) + ' N' : '—';
    el.querySelector('#bf').textContent = seen ? buoy.toFixed(2) + ' N' : '—';
  }
  sp.oninput = () => { seen = true; draw(); }; draw();
  return () => ({ p: st.p });
}

/* 7차시 · 힘의 방향과 운동 */
function simMotion(it, el, prev) {
  const opts = ['힘 없음', '운동 방향과 같은 방향', '운동 방향과 반대 방향', '운동 방향과 수직', '운동 방향과 비스듬히'];
  const st = { dir: prev ? prev.dir : '힘 없음' };
  el.innerHTML = mission(it) + stage(300) +
    '<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">' + opts.map((o) => '<button class="chip" data-o="' + o + '">' + o + '</button>').join('') + '</div>' +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv');
  // 힘을 계속 받는 공 · 같은/반대/비스듬히는 힘의 방향이 일정, 수직은 항상 운동 방향과 수직
  const A = { '힘 없음': 0, '운동 방향과 같은 방향': 60, '운동 방향과 반대 방향': 45, '운동 방향과 수직': 125, '운동 방향과 비스듬히': 70 };
  const V0 = 110, DT = 0.25;
  let P = null, rf = 0;
  function acc(b) {
    const a = A[st.dir]; if (!a) return [0, 0];
    if (st.dir === '운동 방향과 같은 방향') return [a, 0];
    if (st.dir === '운동 방향과 반대 방향') return [-a, 0];
    if (st.dir === '운동 방향과 비스듬히') return [a * Math.SQRT1_2, -a * Math.SQRT1_2];
    const sp = Math.hypot(b.vx, b.vy) || 1; return [a * b.vy / sp, -a * b.vx / sp];
  }
  function draw() {
    let g = '<defs><radialGradient id="ballg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFE0A8"/><stop offset=".6" stop-color="#FF9F0A"/><stop offset="1" stop-color="#B86A00"/></radialGradient></defs><line x1="20" y1="285" x2="580" y2="285" stroke="#48484A" stroke-width="3"/>';
    if (!P) g += '<circle cx="60" cy="230" r="15" fill="url(#ballg)"/>' + arrow(60, 230, 60 + V0 * .3 + 20, 230, FG2, 5) + text(60, 270, '→ 방향으로 움직이는 공', FM, 20, 'start');
    else {
      if (st.dir === '운동 방향과 수직') { const b0 = P.b, a0 = acc(b0), m0 = Math.hypot(a0[0], a0[1]), s0 = Math.hypot(b0.vx, b0.vy), r0 = s0 * s0 / m0, cx = b0.x + a0[0] / m0 * r0, cy = b0.y + a0[1] / m0 * r0;
        g += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#8e8e93"/><line x1="' + cx + '" y1="' + cy + '" x2="' + b0.x + '" y2="' + b0.y + '" stroke="#8e8e93" stroke-width="1.5" stroke-dasharray="4 4"/>'; }
      P.pts.forEach((p) => { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#FFCC80" fill-opacity=".55"/>'; });
      const b = P.b, a = acc(b), am = Math.hypot(a[0], a[1]), sp = Math.hypot(b.vx, b.vy);
      g += '<circle cx="' + b.x + '" cy="' + b.y + '" r="15" fill="url(#ballg)"/>';
      if (am > 0 && !P.stop) { const ux = a[0] / am, uy = a[1] / am; let fx = b.x, fy = b.y;
        if (sp > 1 && Math.abs(ux * b.vy / sp - uy * b.vx / sp) < .3) { fx += b.vy / sp * 18; fy -= b.vx / sp * 18; }
        g += arrow(fx, fy, fx + ux * 50, fy + uy * 50, FB) + (() => { let qx = -uy, qy = ux; if (qx * b.vx + qy * b.vy > 0) { qx = -qx; qy = -qy; } const sh = (fx !== b.x || fy !== b.y) ? 1.8 : 1; return text(fx + ux * 25 + qx * 16 * sh, fy + uy * 25 + qy * 16 * sh + 5, '힘', FB, 21); })(); }
      if (sp > 1) g += arrow(b.x, b.y, b.x + b.vx * .3, b.y + b.vy * .3, FG2, 4);
    }
    sv.innerHTML = g;
    el.querySelectorAll('.chip').forEach((b) => b.classList.toggle('sel', b.dataset.o === st.dir));
  }
  function result() {
    const sp = { '힘 없음': '그대로', '운동 방향과 같은 방향': '빨라짐', '운동 방향과 반대 방향': '느려짐', '운동 방향과 수직': '그대로', '운동 방향과 비스듬히': '변함' }[st.dir];
    const dr = ['운동 방향과 수직', '운동 방향과 비스듬히'].includes(st.dir) ? '변함' : '그대로';
    el.querySelector('#res').innerHTML = '속력 : <b>' + sp + '</b> &nbsp; 운동 방향 : <b>' + dr + '</b><br><span class="mute small">점은 0.25초마다 찍은 공의 위치 · <span style="color:#1e8e3e">초록 화살표</span> = 운동 방향(길이는 빠르기) · <span style="color:#1a73e8">파란 화살표</span> = 계속 받는 힘</span>';
  }
  function loop(t) {
    const dt = Math.min(.05, (t - (P.lt || t)) / 1000); P.lt = t; const b = P.b;
    for (let k = 0; k < 8 && !P.stop; k++) {
      const h = dt / 8, a = acc(b); b.vx += a[0] * h; b.vy += a[1] * h;
      if (st.dir === '운동 방향과 반대 방향' && b.vx <= 0) { b.vx = 0; b.vy = 0; P.stop = true; }
      b.x += b.vx * h; b.y += b.vy * h; b.t += h;
      if (st.dir === '운동 방향과 수직') { const th = Math.atan2(-b.vy, b.vx); P.turn = Math.max(P.turn, th < 0 ? th + 2 * Math.PI : th); }
      if (b.t - P.last >= DT - 1e-9) { P.last = b.t; P.pts.push([b.x, b.y]); }
    }
    draw();
    const end = P.stop || b.x + b.vx * .3 > 592 || b.y + b.vy * .3 < 6 || b.x < 10 || b.y < 12 || b.y > 280 || (st.dir === '운동 방향과 수직' && P.turn > 4.9) || b.t > 7 || !sv.isConnected;
    if (!end) rf = requestAnimationFrame(loop); else { rf = 0; result(); }
  }
  function run() {
    cancelAnimationFrame(rf);
    const x0 = st.dir === '운동 방향과 수직' ? 200 : 40;
    P = { b: { x: x0, y: 230, vx: V0, vy: 0, t: 0 }, pts: [[x0, 230]], last: 0, stop: false, turn: 0, lt: 0 };
    el.querySelector('#res').innerHTML = '<span class="mute">공이 움직이는 중…</span>'; rf = requestAnimationFrame(loop);
  }
  el.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; st.dir = b.dataset.o; run(); });
  draw(); el.querySelector('#res').innerHTML = '<span class="mute">단추를 눌러 공에 힘을 계속 줘 보세요.</span>';
  return () => ({ dir: st.dir });
}

/* 1차시 · 마찰 전기 · 빨대를 문질러 가까이 대 보기 (전기 단원 · 직접 드래그) */
function simStraw(it, el, prev) {
  const st = { red: prev && prev.rubbed ? 1 : 0, blue: 0, saw: ((prev && prev.saw) || []).slice(), theta: 0, om: 0 };
  const CX = 290, CY = 200, HL = 120, TH = 18;
  const fur = { x: 496, y: 300, drag: false }, blue = { x: 62, y: 236, drag: false };
  const last = { fx: 496, fy: 300 };
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px">' +
      '<svg id="sv" viewBox="0 0 600 400" style="display:block;width:100%;height:auto;border-radius:14px;background:#0e1620;touch-action:none">' +
        '<ellipse cx="' + CX + '" cy="' + CY + '" rx="84" ry="62" fill="rgba(150,205,255,.10)" stroke="rgba(190,225,255,.55)" stroke-width="3"/>' +
        '<ellipse cx="' + CX + '" cy="' + CY + '" rx="68" ry="48" fill="none" stroke="rgba(190,225,255,.22)" stroke-width="2"/>' +
        '<g id="gS"><rect x="-120" y="-11" width="240" height="22" rx="11" fill="#E5483C"/>' +
        '<rect x="-112" y="-6" width="224" height="5" rx="2.5" fill="rgba(255,255,255,.45)"/><g id="chgS"></g></g>' +
        '<circle cx="' + CX + '" cy="' + CY + '" r="5" fill="rgba(255,255,255,.6)"/>' +
        '<g id="gF"><circle cx="0" cy="0" r="34" fill="#9a6d3f"/><circle cx="-12" cy="-11" r="10" fill="#b08a58"/>' +
        '<circle cx="12" cy="-9" r="9" fill="#a87b4a"/><circle cx="-6" cy="13" r="11" fill="#87603a"/>' +
        '<circle cx="15" cy="12" r="8" fill="#b08a58"/><g id="chgF"></g></g>' +
        '<text id="tF" fill="#EDD3B4" font-size="15" font-weight="700" text-anchor="middle">털가죽</text>' +
        '<g id="gB"><rect x="-65" y="-9" width="130" height="18" rx="9" fill="#2E6BE6"/><g id="chgB"></g></g>' +
        '<text id="tB" fill="#9FC4FF" font-size="15" font-weight="700" text-anchor="middle">파란 빨대</text>' +
        '<g id="gA" opacity="0"><line id="arL" stroke="#FFD60A" stroke-width="5" stroke-linecap="round"/>' +
        '<polygon id="arH" fill="#FFD60A"/><text id="arT" fill="#FFD60A" font-size="15" font-weight="700" text-anchor="middle"></text></g>' +
      '</svg>' +
    '</div>' +
    '<div class="ro" style="margin-top:10px"><span>빨간 빨대 대전</span><span id="pct">0%</span></div>' +
    '<div style="height:8px;border-radius:6px;background:rgba(128,128,128,.25);overflow:hidden;margin-top:4px"><b id="bar" style="display:block;height:100%;width:0%;background:#3FA9FF;transition:width .12s"></b></div>' +
    '<p class="small mute" id="hint" style="margin-top:8px">털가죽을 끌어 빨간 빨대를 여러 번 문질러요.</p>' +
    '<div class="row" style="margin-top:8px"><button class="chip" id="rs">처음으로</button></div>';
  const q = (s) => el.querySelector(s);
  const sv = q('#sv'), gS = q('#gS'), gF = q('#gF'), gB = q('#gB'), gA = q('#gA');
  const tF = q('#tF'), tB = q('#tB'), pct = q('#pct'), bar = q('#bar'), hint = q('#hint');
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (par, txt, x, y, fill, size) => {
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('fill', fill);
    t.setAttribute('font-size', size); t.setAttribute('font-weight', '700'); t.setAttribute('text-anchor', 'middle');
    t.setAttribute('opacity', '0'); t.textContent = txt; par.appendChild(t); return t;
  };
  const sMarks = [], fMarks = [], bMarks = [];
  for (let i = 0; i < 5; i++) sMarks.push(mk(q('#chgS'), '−', -92 + i * 46, 7, '#9FD3FF', 21));
  for (let i = 0; i < 3; i++) fMarks.push(mk(q('#chgF'), '+', -18 + i * 18, 5, '#FFD0B8', 19));
  for (let i = 0; i < 3; i++) bMarks.push(mk(q('#chgB'), '−', -40 + i * 40, 6, '#9FD3FF', 19));
  if (st.red > 0) hint.textContent = '빨대가 (−)전기로 대전됐어요. 털가죽이나 파란 빨대를 빨대의 양 끝에 가까이 대 보세요.';
  function ends() { return [[CX + Math.cos(st.theta) * HL, CY + Math.sin(st.theta) * HL], [CX - Math.cos(st.theta) * HL, CY - Math.sin(st.theta) * HL]]; }
  function redDist(x, y) {
    const ux = Math.cos(st.theta), uy = Math.sin(st.theta), rx = x - CX, ry = y - CY;
    const proj = rx * ux + ry * uy, perp = Math.abs(-rx * uy + ry * ux);
    if (Math.abs(proj) > HL) { const sg = proj > 0 ? 1 : -1; return Math.hypot(x - (CX + ux * HL * sg), y - (CY + uy * HL * sg)); }
    return perp;
  }
  function hitFur(x, y) { return Math.hypot(x - fur.x, y - fur.y) < 46; }
  function hitBlue(x, y) { return Math.abs(x - blue.x) < 26 && Math.abs(y - blue.y) < 74; }
  function toSvg(e) { const r = sv.getBoundingClientRect(); return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 400 / r.height }; }
  let info = null;
  function physics(dt) {
    const ux0 = Math.cos(st.theta), uy0 = Math.sin(st.theta); let torque = 0, best = null, Tmax = 0;
    [{ x: fur.x, y: fur.y, q: Math.max(st.red, st.blue), attr: true },
     { x: blue.x, y: blue.y, q: st.blue, attr: false }].forEach((o) => {
      if (o.q <= 0.15 || st.red <= 0.06) return;
      const rx = o.x - CX, ry = o.y - CY;
      const proj = Math.max(-HL, Math.min(HL, rx * ux0 + ry * uy0));
      const px = CX + ux0 * proj, py = CY + uy0 * proj;
      const d = Math.hypot(o.x - px, o.y - py);
      if (d > 300) return;
      const dd = Math.max(34, d), F = 1.0e6 * st.red * o.q / (dd * dd);
      const gx = (o.x - px) / dd, gy = (o.y - py) / dd;
      const fx = o.attr ? gx : -gx, fy = o.attr ? gy : -gy;
      const tq = (px - CX) * fy - (py - CY) * fx;
      torque += tq * F;
      if (Math.abs(tq * F) > Tmax) { Tmax = Math.abs(tq * F); best = { px, py, fx, fy, F, attr: o.attr }; }
    });
    const I = HL * HL / 3;
    st.om += (torque / I) * 1.1 * dt;
    st.om -= st.om * 2.6 * dt;
    st.theta += st.om * dt;
    if (st.theta > 0.95) { st.theta = 0.95; if (st.om > 0) st.om = -st.om * 0.18; }
    if (st.theta < -0.95) { st.theta = -0.95; if (st.om < 0) st.om = -st.om * 0.18; }
    return best;
  }
  function draw() {
    const deg = (st.theta * 180 / Math.PI).toFixed(2);
    gS.setAttribute('transform', 'translate(' + CX + ' ' + CY + ') rotate(' + deg + ')');
    gF.setAttribute('transform', 'translate(' + fur.x.toFixed(1) + ' ' + fur.y.toFixed(1) + ')');
    gB.setAttribute('transform', 'translate(' + blue.x.toFixed(1) + ' ' + blue.y.toFixed(1) + ') rotate(90)');
    tF.setAttribute('x', fur.x.toFixed(1)); tF.setAttribute('y', (fur.y + 56).toFixed(1));
    tB.setAttribute('x', blue.x.toFixed(1)); tB.setAttribute('y', (blue.y + 92).toFixed(1));
    sMarks.forEach((m) => m.setAttribute('opacity', (st.red * 0.95).toFixed(2)));
    fMarks.forEach((m) => m.setAttribute('opacity', (Math.max(st.red, st.blue) * 0.95).toFixed(2)));
    bMarks.forEach((m) => m.setAttribute('opacity', (st.blue * 0.95).toFixed(2)));
    if (info) {
      const L = Math.max(26, Math.min(84, info.F / 470 * 70));
      const x1 = info.px + info.fx * 18, y1 = info.py + info.fy * 18;
      const x2 = info.px + info.fx * (18 + L), y2 = info.py + info.fy * (18 + L);
      const ln = q('#arL'), hd = q('#arH'), tx = q('#arT');
      ln.setAttribute('x1', x1); ln.setAttribute('y1', y1); ln.setAttribute('x2', x2); ln.setAttribute('y2', y2);
      const hx = x2 - info.fx * Math.min(14, L), hy = y2 - info.fy * Math.min(14, L);
      hd.setAttribute('points', x2 + ',' + y2 + ' ' + (hx - info.fy * 8) + ',' + (hy + info.fx * 8) + ' ' + (hx + info.fy * 8) + ',' + (hy - info.fx * 8));
      tx.setAttribute('x', (x1 + x2) / 2 + info.fx * 20);
      tx.setAttribute('y', (y1 + y2) / 2 + info.fy * 20 + 5);
      tx.textContent = info.attr ? '인력' : '척력';
      gA.setAttribute('opacity', '1');
    } else gA.setAttribute('opacity', '0');
    pct.textContent = Math.round(st.red * 100) + '%';
    bar.style.width = Math.round(st.red * 100) + '%';
  }
  let rf = 0, lt = 0;
  function loop(ts) {
    if (!sv.isConnected) { cancelAnimationFrame(rf); return; }
    const dt = Math.min(.05, (ts - (lt || ts)) / 1000); lt = ts;
    if (fur.drag) {
      const mv = Math.hypot(fur.x - last.fx, fur.y - last.fy);
      if (mv > 0.4) {
        if (redDist(fur.x, fur.y) < TH / 2 + 30 && st.red < 1) {
          st.red = Math.min(1, st.red + mv * 0.0075);
          hint.textContent = '문지르는 중… 문지를수록 전자가 털가죽에서 빨대로 옮겨 가요.';
        } else if (Math.abs(fur.x - blue.x) < 44 && Math.abs(fur.y - blue.y) < 90 && st.blue < 1) {
          st.blue = Math.min(1, st.blue + mv * 0.0075);
          hint.textContent = '파란 빨대도 문질러 대전시켜요.';
        }
      }
    }
    last.fx = fur.x; last.fy = fur.y;
    info = physics(dt);
    if (info && info.F > 120) {
      const key = info.attr ? '털가죽' : '파란 빨대';
      if (!st.saw.includes(key)) st.saw.push(key);
      hint.textContent = info.attr ? '빨대가 털가죽 쪽으로 끌려와요. 다른 전기 → 인력' : '빨대가 파란 빨대에서 밀려나요. 같은 전기 → 척력';
    } else if (st.red > 0.6 && st.blue < 0.2) hint.textContent = '파란 빨대도 털가죽으로 문질러 대전시킨 뒤 빨간 빨대 끝에 가까이 대 보세요.';
    else if (st.red > 0.6 && st.blue >= 0.6 && st.saw.length === 0) hint.textContent = '이제 털가죽과 파란 빨대를 빨대의 양 끝에 가까이 대 보세요.';
    draw();
    rf = requestAnimationFrame(loop);
  }
  sv.addEventListener('pointerdown', (e) => {
    const p = toSvg(e);
    if (hitFur(p.x, p.y)) fur.drag = true;
    else if (hitBlue(p.x, p.y)) blue.drag = true;
    else return;
    e.preventDefault(); sv.setPointerCapture(e.pointerId);
  });
  sv.addEventListener('pointermove', (e) => {
    if (!fur.drag && !blue.drag) return;
    const p = toSvg(e);
    if (fur.drag) { fur.x = Math.max(40, Math.min(560, p.x)); fur.y = Math.max(60, Math.min(360, p.y)); }
    if (blue.drag) { blue.x = Math.max(30, Math.min(560, p.x)); blue.y = Math.max(90, Math.min(300, p.y)); }
    e.preventDefault();
  });
  const up = () => { fur.drag = false; blue.drag = false; };
  sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  q('#rs').addEventListener('click', () => {
    st.red = 0; st.blue = 0; st.saw = []; st.theta = 0; st.om = 0; info = null;
    fur.x = last.fx = 496; fur.y = last.fy = 300; blue.x = 62; blue.y = 236;
    hint.textContent = '털가죽을 끌어 빨간 빨대를 여러 번 문질러요.'; draw();
  });
  draw();
  rf = requestAnimationFrame(loop);
  return () => ({ rubbed: st.red > 0.55, saw: st.saw.slice(), red: Math.round(st.red * 100), blue: Math.round(st.blue * 100) });
}


/* 2차시 · 정전기 유도(깡통) · 검전기(도전)
   교사용 수업 화면(g2/electricity/lesson2.html)과 같은 물리 파일(g2/electricity/induction-core.js)을 불러와서 쓴다.
   원자핵은 제자리 · 움직이는 것은 자유 전자뿐 · 전자 개수는 늘거나 줄지 않는다 (땅과 주고받는 것만 따로 센다) */
let EE_LOAD = null;
function loadEE() {
  if (window.EEInd) return Promise.resolve();
  if (!EE_LOAD) {
    EE_LOAD = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/induction-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EE_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EE_LOAD;
}
function eeSim(kind) {
  const isScope = kind === 'scope';
  return (it, el, prev) => {
    const past = (prev && prev.saw) ? prev.saw : {};
    const keys = isScope ? ['open', 'ground', 'charged'] : ['neg', 'pos', 'neu'];
    const seen = {}; keys.forEach((k) => { seen[k] = !!past[k]; });
    const HINT0 = isScope ? '막대를 금속판 가까이로 끌어 보세요. 손가락은 오른쪽 위의 손가락 그림을 끌어서 금속판에 대요.' : '막대를 끌어서 깡통에 가까이, 또 멀리 해 보세요.';
    el.innerHTML = mission(it) +
      '<div class="sim" style="margin-top:12px"><canvas id="eeCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
      '<div class="row" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">' +
        '<button class="chip sel" data-sig="-1" style="flex:1 1 40%">(−)대전체</button><button class="chip" data-sig="1" style="flex:1 1 40%">(+)대전체</button>' +
        (isScope ? '' : '<button class="chip" data-sig="0" style="flex:1 1 40%">대전 안 됨</button>') +
        '<button class="chip" id="eeRe" style="flex:1 1 40%">처음으로</button></div>' +
      '<p class="small mute" id="eeHint" style="margin-top:8px">' + HINT0 + '</p>';
    const cv = el.querySelector('#eeCv'), hint = el.querySelector('#eeHint');
    let core = null, rf = 0, lt = 0;
    const W = 1120, H = 760, d = Math.min(2, window.devicePixelRatio || 1) * 1.25;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    const toCv = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    function say(t) { if (hint.textContent !== t) hint.textContent = t; }
    function msg(i) {
      if (isScope) {
        if (i.grounded && i.pol > 0.3) return i.sig < 0 ? '손가락이 땅과 연결돼서 전자가 금속박에서 땅으로 빠져나가요.' : '손가락이 땅과 연결돼서 땅에서 전자가 들어와요.';
        if (!i.grounded && i.pol < 0.03 && Math.abs(i.Q) >= 1.6 && i.phi > 0.25) return '대전체를 치웠는데도 금속박이 벌어져 있어요. 검전기 전체가 ' + (i.Q > 0 ? '(+)' : '(−)') + '전기를 띠게 됐어요.';
        if (i.pol > 0.3) return '대전체가 가까워서 금속박이 벌어져요. 전자(−)가 이동했어요.';
        return HINT0;
      }
      if (i.pol < 0.04) return (seen.neg || seen.pos || seen.neu) ? '막대를 멀리 하면 전자가 모두 제자리로 돌아와요.' : HINT0;
      return i.sig < 0 ? '(−)대전체 → 전자가 대전체에서 밀려 먼 쪽으로 이동해요. 가까울수록 더 많이 이동해요.'
        : i.sig > 0 ? '(+)대전체 → 전자가 대전체 쪽으로 끌려와요. 가까울수록 더 많이 이동해요.' : '대전되지 않은 막대는 전자를 움직이지 못해요.';
    }
    function loop(ts) {
      if (!cv.isConnected) { cancelAnimationFrame(rf); return; }
      const dt = Math.min(0.05, (ts - (lt || ts)) / 1000); lt = ts;
      core.step(dt); core.draw(c);
      const i = core.info(); keys.forEach((k) => { if (i.saw[k]) seen[k] = true; });
      say(msg(i));
      rf = requestAnimationFrame(loop);
    }
    cv.addEventListener('pointerdown', (e) => { if (!core) return; const p = toCv(e); if (core.down(p.x, p.y)) { cv.setPointerCapture(e.pointerId); e.preventDefault(); } });
    cv.addEventListener('pointermove', (e) => { if (!core) return; const p = toCv(e); core.move(p.x, p.y); });
    const up = () => { if (core) core.up(); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    el.querySelectorAll('.chip[data-sig]').forEach((b) => b.addEventListener('click', () => {
      if (!core) return; core.setSig(+b.dataset.sig);
      el.querySelectorAll('.chip[data-sig]').forEach((x) => x.classList.toggle('sel', x === b));
    }));
    el.querySelector('#eeRe').addEventListener('click', () => { if (core) { core.reset(); el.querySelectorAll('.chip[data-sig]').forEach((x) => x.classList.toggle('sel', x.dataset.sig === '-1')); keys.forEach((k) => { seen[k] = false; }); say(HINT0); } });
    loadEE().then(() => {
      core = isScope ? window.EEInd.createScope() : window.EEInd.createCan();
      rf = requestAnimationFrame(loop);
    }).catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
    return () => {
      const i = core ? core.info() : null;
      const saw = {}; keys.forEach((k) => { saw[k] = seen[k] || !!(i && i.saw[k]); });
      return { saw, max: i ? (isScope ? Math.round((i.phi || 0) * 100) : Math.round((i.pol || 0) * 100)) : 0 };
    };
  };
}


/* 3차시 · 전류와 전압(전기 회로)
   교사용 수업 화면(g2/electricity/lesson3.html)과 같은 물리 파일(g2/electricity/circuit-core.js)을 불러와서 쓴다.
   원자핵은 제자리 · 움직이는 것은 자유 전자뿐 · 전자 개수는 늘거나 줄지 않는다 */
let EC_LOAD = null;
function loadEC() {
  if (window.EECirc) return Promise.resolve();
  if (!EC_LOAD) {
    EC_LOAD = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/circuit-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EC_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EC_LOAD;
}
function simCircuit(it, el, prev) {
  const past = (prev && prev.saw) ? prev.saw : {};
  const keys = ['open', 'closed', 'flipped'];
  const seen = {}; keys.forEach((k) => { seen[k] = !!past[k]; });
  const HINT0 = '스위치가 열려 있어요. 전선 속 전자를 잘 살펴보세요.';
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="ecCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:manipulation"></canvas></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' +
      '<button class="chip sel" id="ecSw">스위치 닫기</button><button class="chip" id="ecFlip">전지 방향 바꾸기</button><button class="chip" id="ecRe">처음으로</button></div>' +
    '<p class="small mute" id="ecHint" style="margin-top:8px">' + HINT0 + '</p>';
  const cv = el.querySelector('#ecCv'), hint = el.querySelector('#ecHint'), sw = el.querySelector('#ecSw');
  let core = null, rf = 0, lt = 0, everClosed = false;
  const W = 1120, H = 760, d = Math.min(2, window.devicePixelRatio || 1) * 1.25;
  cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  const toCv = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
  function say(t) { if (hint.textContent !== t) hint.textContent = t; }
  function loop(ts) {
    if (!cv.isConnected) { cancelAnimationFrame(rf); return; }
    const dt = Math.min(0.05, (ts - (lt || ts)) / 1000); lt = ts;
    core.step(dt); core.draw(c);
    const i = core.info(); keys.forEach((k) => { if (i.saw[k]) seen[k] = true; });
    sw.textContent = i.closed ? '스위치 열기' : '스위치 닫기';
    if (i.closed) everClosed = true;
    if (!i.closed) say(everClosed ? '스위치를 열면 전자가 다시 불규칙하게 움직이고 전구는 꺼져요.' : HINT0);
    else if (i.v < 0.9) say('스위치를 닫았어요. 전자가 움직이기 시작해요.');
    else if (i.flips > 0) say('전지 방향을 바꿨어요. 전자는 이제 바뀐 (+)극 쪽으로 이동해요.');
    else say('전자가 일정한 방향으로 이동해요. 전지의 (+)극 쪽으로 가요.');
    rf = requestAnimationFrame(loop);
  }
  cv.addEventListener('pointerdown', (e) => { if (core) { const p = toCv(e); if (core.down(p.x, p.y)) e.preventDefault(); } });
  sw.addEventListener('click', () => { if (core) core.toggle(); });
  el.querySelector('#ecFlip').addEventListener('click', () => { if (core) core.flip(); });
  el.querySelector('#ecRe').addEventListener('click', () => { if (core) { core.reset(); keys.forEach((k) => { seen[k] = false; }); everClosed = false; say(HINT0); } });
  loadEC().then(() => { core = window.EECirc.createCircuit(); rf = requestAnimationFrame(loop); })
    .catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
  return () => {
    const i = core ? core.info() : null;
    const saw = {}; keys.forEach((k) => { saw[k] = seen[k] || !!(i && i.saw[k]); });
    return { saw };
  };
}

/* 4차시 · 전압을 바꾸며 전류 측정 (전압-전류 그래프)
   교사용 수업 화면(g2/electricity/lesson4.html)과 같은 물리 파일(g2/electricity/ohm-core.js)을 불러와서 쓴다.
   저항 R = 길이에 비례(긴 선 10 Ω, 짧은 선 5 Ω) · I = V/R · [기록하기]를 눌러야 그래프에 점이 찍힌다 */
let EO_LOAD = null;
function loadEO() {
  if (window.EEOhm) return Promise.resolve();
  if (!EO_LOAD) {
    EO_LOAD = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/ohm-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EO_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EO_LOAD;
}
function simBench(it, el, prev) {
  const past = (prev && prev.saw) ? prev.saw : {};
  const seen = { long: !!past.long, short: !!past.short };
  const HINT0 = '전압이 0이라서 전류가 흐르지 않아요. 손잡이를 끌어 올려 보세요.';
  const NAME = { long: '긴 니크롬선', short: '짧은 니크롬선' };
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="ebCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:pan-y"></canvas></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' +
      '<button class="chip sel" data-w="long">긴 니크롬선</button><button class="chip" data-w="short">짧은 니크롬선</button></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' +
      '<button class="chip sel" id="ebRec">기록하기</button><button class="chip" id="ebZero">전압 0으로</button><button class="chip" id="ebRe">처음으로</button></div>' +
    '<p class="small mute" id="ebHint" style="margin-top:8px">' + HINT0 + '</p>' +
    '<div id="ebLog" style="margin-top:6px"></div>';
  const cv = el.querySelector('#ebCv'), hint = el.querySelector('#ebHint'), log = el.querySelector('#ebLog');
  let core = null, rf = 0, lt = 0, drag = false, rows = {};
  const W = 1120, H = 760, d = Math.min(2, window.devicePixelRatio || 1) * 1.25;
  cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  const toCv = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
  const say = (t) => { if (hint.innerHTML !== t) hint.innerHTML = t; };
  const syncBtns = () => { const w = core.info().wire; el.querySelectorAll('[data-w]').forEach((b) => b.classList.toggle('sel', b.dataset.w === w)); };
  function row(w) {
    if (rows[w]) return rows[w];
    const dv = document.createElement('div'); dv.style.marginTop = '6px';
    dv.innerHTML = '<div class="small" style="font-weight:700;color:' + (w === 'long' ? '#64D2FF' : '#FF6FA8') + '">' + NAME[w] + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:3px"></div>';
    log.appendChild(dv); rows[w] = dv.lastChild; return rows[w];
  }
  function chip(w, V, I) { const sp = document.createElement('span'); sp.className = 'small'; sp.style.cssText = 'padding:3px 9px;border-radius:9px;background:rgba(127,127,127,.18);white-space:nowrap'; sp.textContent = V.toFixed(1) + ' V → ' + I.toFixed(2) + ' A'; row(w).appendChild(sp); }
  function onMsg() { const i = core.info(); say('전압 <b>' + i.V.toFixed(1) + ' V</b> · 전류 <b>' + i.I.toFixed(2) + ' A</b> · 기록하기를 눌러 그래프에 점을 찍어요.'); }
  function loop(ts) {
    if (!cv.isConnected) { cancelAnimationFrame(rf); return; }
    const dt = Math.min(0.05, (ts - (lt || ts)) / 1000); lt = ts;
    core.step(dt); core.draw(c);
    const i = core.info(); if (i.saw.long) seen.long = true; if (i.saw.short) seen.short = true;
    rf = requestAnimationFrame(loop);
  }
  cv.addEventListener('pointerdown', (e) => { if (!core) return; const p = toCv(e); if (core.down(p.x, p.y)) { drag = true; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {} onMsg(); } });
  cv.addEventListener('pointermove', (e) => { if (!core || !drag) return; const p = toCv(e); core.move(p.x, p.y); onMsg(); });
  const end = () => { drag = false; if (core) core.up(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  el.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => {
    if (!core) return;
    if (core.setWire(b.dataset.w)) { syncBtns(); say(NAME[b.dataset.w] + '으로 바꿨어요. 전압을 올려 측정해 보세요.'); }
    else say('먼저 <b>전압을 0</b>으로 낮춘 뒤에 니크롬선을 바꿔요.');
  }));
  el.querySelector('#ebRec').addEventListener('click', () => {
    if (!core) return;
    const i = core.info(), r = core.record();
    if (r === 'ok') { chip(i.wire, i.V, i.I); say('<b>' + NAME[i.wire] + '</b> ' + i.V.toFixed(1) + ' V일 때 ' + i.I.toFixed(2) + ' A를 기록했어요.'); }
    else if (r === 'again') say('이미 기록한 전압이에요. 전압을 바꿔 다시 측정해 보세요.');
    else say('전압이 0이면 전류도 0이에요. 전압을 올려 보세요.');
  });
  el.querySelector('#ebZero').addEventListener('click', () => { if (core) { core.zero(); say('전압을 0으로 낮췄어요. 니크롬선을 바꿀 수 있어요.'); } });
  el.querySelector('#ebRe').addEventListener('click', () => { if (core) { core.reset(); log.innerHTML = ''; rows = {}; seen.long = false; seen.short = false; syncBtns(); say(HINT0); } });
  loadEO().then(() => { core = window.EEOhm.createBench(); rf = requestAnimationFrame(loop); })
    .catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
  return () => {
    const i = core ? core.info() : null;
    return { saw: { long: seen.long || !!(i && i.saw.long), short: seen.short || !!(i && i.saw.short) } };
  };
}

/* 5차시 · 옴의 법칙 · 물질의 저항
   교사용 수업 화면(g2/electricity/lesson5.html)과 같은 물리 파일(g2/electricity/ohm5-core.js)을 불러와서 쓴다.
   저항기를 끌어 끼우고(또는 버튼으로 고르고) 전압을 올려 기록한다 · I = V/R · 기록하기를 눌러야 그래프에 점이 찍힌다 */
let EO5_LOAD = null;
function loadEO5() {
  if (window.EEOhm5) return Promise.resolve();
  if (!EO5_LOAD) {
    EO5_LOAD = loadEO().then(() => new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/ohm5-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EO5_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    }));
  }
  return EO5_LOAD;
}
function canvasLoop(cv, W, H, getCore, onFrame) {
  const d = Math.min(2, window.devicePixelRatio || 1) * 1.25;
  cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  const toCv = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
  let rf = 0, lt = 0, drag = false;
  const loop = (ts) => {
    if (!cv.isConnected) { cancelAnimationFrame(rf); return; }
    const core = getCore(); const dt = Math.min(0.05, (ts - (lt || ts)) / 1000); lt = ts;
    if (core) { core.step(dt); core.draw(c); if (onFrame) onFrame(core); }
    rf = requestAnimationFrame(loop);
  };
  cv.addEventListener('pointerdown', (e) => { const core = getCore(); if (!core) return; const p = toCv(e); if (core.down(p.x, p.y)) { drag = true; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {} if (canvasLoop.onDown) canvasLoop.onDown(); } });
  cv.addEventListener('pointermove', (e) => { const core = getCore(); if (!core || !drag) return; const p = toCv(e); core.move(p.x, p.y); if (canvasLoop.onMove) canvasLoop.onMove(); });
  const end = () => { const core = getCore(); if (!drag) return; drag = false; if (core) core.up(); if (canvasLoop.onUp) canvasLoop.onUp(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  return { start() { rf = requestAnimationFrame(loop); } };
}
function simOhm(it, el, prev) {
  const past = (prev && prev.saw) ? prev.saw : {};
  const seen = { 5: !!past[5], 10: !!past[10], 20: !!past[20] };
  const HINT0 = '저항기를 끌어다 빈 자리에 끼워 보세요. (아래 버튼으로 골라도 돼요)';
  const COLS = { 5: '#FF6FA8', 10: '#64D2FF', 20: '#30D158' };
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="eoCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' +
      '<button class="chip" data-r="5">5 Ω</button><button class="chip" data-r="10">10 Ω</button><button class="chip" data-r="20">20 Ω</button></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' +
      '<button class="chip sel" id="eoRec">기록하기</button><button class="chip" id="eoZero">전압 0으로</button><button class="chip" id="eoRe">처음으로</button></div>' +
    '<p class="small mute" id="eoHint" style="margin-top:8px">' + HINT0 + '</p>' +
    '<div id="eoLog" style="margin-top:6px"></div>';
  const cv = el.querySelector('#eoCv'), hint = el.querySelector('#eoHint'), log = el.querySelector('#eoLog');
  let core = null, rows = {};
  const say = (t) => { if (hint.innerHTML !== t) hint.innerHTML = t; };
  function row(r) {
    if (rows[r]) return rows[r];
    const dv = document.createElement('div'); dv.style.marginTop = '6px';
    dv.innerHTML = '<div class="small" style="font-weight:700;color:' + COLS[r] + '">' + r + ' Ω 저항기</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:3px"></div>';
    log.appendChild(dv); rows[r] = dv.lastChild; return rows[r];
  }
  function chip(r, V, I) { const sp = document.createElement('span'); sp.className = 'small'; sp.style.cssText = 'padding:3px 9px;border-radius:9px;background:rgba(127,127,127,.18);white-space:nowrap'; sp.textContent = V.toFixed(1) + ' V → ' + I.toFixed(2) + ' A'; row(r).appendChild(sp); }
  const loopObj = canvasLoop(cv, 1120, 760, () => core, (k) => { const i = k.info(); [5, 10, 20].forEach((r) => { if (i.saw[r]) seen[r] = true; }); });
  canvasLoop.onMove = () => { const i = core.info(); if (i.r) say('전압 <b>' + i.V.toFixed(1) + ' V</b> · 저항 <b>' + i.r + ' Ω</b> · 전류 <b>' + i.I.toFixed(2) + ' A</b> · 기록하기를 눌러 점을 찍어요.'); };
  canvasLoop.onDown = canvasLoop.onMove;
  canvasLoop.onUp = () => { const i = core.info(); if (i.r) say('<b>' + i.r + ' Ω</b> 저항기를 끼웠어요. 전압을 올려 보세요.'); };
  el.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => {
    if (!core) return;
    if (core.place(+b.dataset.r)) say('<b>' + b.dataset.r + ' Ω</b> 저항기를 끼웠어요. 노란 손잡이를 끌어 전압을 올려 보세요.');
    else say('먼저 <b>전압을 0</b>으로 낮춘 뒤에 저항기를 바꿔요.');
  }));
  el.querySelector('#eoRec').addEventListener('click', () => {
    if (!core) return;
    const i = core.info(), r = core.record();
    if (r === 'ok') { chip(i.r, i.V, i.I); say('<b>' + i.r + ' Ω</b> · ' + i.V.toFixed(1) + ' V일 때 ' + i.I.toFixed(2) + ' A를 기록했어요.'); }
    else if (r === 'again') say('이미 기록한 전압이에요. 전압을 바꿔 다시 측정해 보세요.');
    else if (r === 'noR') say('먼저 저항기를 끼워요.');
    else say('전압이 0이면 전류도 0이에요. 전압을 올려 보세요.');
  });
  el.querySelector('#eoZero').addEventListener('click', () => { if (core) { core.zero(); say('전압을 0으로 낮췄어요. 저항기를 바꿀 수 있어요.'); } });
  el.querySelector('#eoRe').addEventListener('click', () => { if (core) { core.reset(); log.innerHTML = ''; rows = {}; seen[5] = seen[10] = seen[20] = false; say(HINT0); } });
  loadEO5().then(() => { core = window.EEOhm5.createLab(); loopObj.start(); })
    .catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
  return () => {
    const i = core ? core.info() : null;
    return { saw: { 5: seen[5] || !!(i && i.saw[5]), 10: seen[10] || !!(i && i.saw[10]), 20: seen[20] || !!(i && i.saw[20]) } };
  };
}
function simMat(it, el, prev) {
  const pg = (prev && prev.groups) ? prev.groups.slice() : [];
  const pn = (prev && prev.n) ? prev.n : 0;
  const HINT0 = '물질을 끌어다 회로의 빈 자리에 끼워 보세요. (아래 버튼으로 골라도 돼요)';
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="emCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<div class="row" id="emBtns" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:8px"><button class="chip" id="emRe">처음으로</button></div>' +
    '<p class="small mute" id="emHint" style="margin-top:8px">' + HINT0 + '</p>';
  const cv = el.querySelector('#emCv'), hint = el.querySelector('#emHint'), btns = el.querySelector('#emBtns');
  let core = null;
  const say = (t) => { if (hint.innerHTML !== t) hint.innerHTML = t; };
  const bulb = (I) => (I >= .45 ? '전구가 밝아요' : I >= .15 ? '전구가 어두워요' : I >= .02 ? '전구가 희미해요' : '전구가 켜지지 않아요');
  const report = () => { const i = core.info(); if (i.m) say('<b>' + i.name + '</b>을(를) 끼웠어요. 전류 <b>' + i.I.toFixed(2) + ' A</b> · ' + bulb(i.I) + '. (끼워 본 물질 ' + i.tried.length + '개)'); };
  const loopObj = canvasLoop(cv, 1120, 760, () => core);
  canvasLoop.onMove = () => {}; canvasLoop.onDown = () => {}; canvasLoop.onUp = () => { if (core) report(); };
  el.querySelector('#emRe').addEventListener('click', () => { if (core) { core.reset(); say(HINT0); } });
  loadEO5().then(() => {
    core = window.EEOhm5.createMat();
    window.EEOhm5.MATS.forEach((m) => {
      const b = document.createElement('button'); b.className = 'chip'; b.textContent = m.name;
      b.addEventListener('click', () => { core.place(m.id); report(); });
      btns.appendChild(b);
    });
    loopObj.start();
  }).catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
  return () => {
    const i = core ? core.info() : null;
    const g = pg.slice(); (i ? i.groups : []).forEach((x) => { if (g.indexOf(x) < 0) g.push(x); });
    return { n: Math.max(pn, i ? i.tried.length : 0), groups: g };
  };
}

/* 6차시 · 저항의 연결 · 계기 다루기, 회로 만들기
   교사용 수업 화면(g2/electricity/lesson6.html)과 같은 물리 파일(g2/electricity/conn6-core.js)을 불러와서 쓴다.
   전선 끝을 끌어서 단자에 잇고, 전압은 0부터 조금씩 올려요 · 기록하기를 눌러야 관찰 기록이 쌓여요 */
let EC6_LOAD = null;
function loadEC6() {
  if (window.EEConn6) return Promise.resolve();
  if (!EC6_LOAD) {
    EC6_LOAD = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/conn6-core.js?v=20261231q2';
      sc.onload = res; sc.onerror = () => { EC6_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EC6_LOAD;
}
function simConn(it, el, prev) {
  const flags = { single: !!(prev && prev.single), series: !!(prev && prev.series), parallel: !!(prev && prev.parallel) };
  const HINT0 = '전선의 끝(동그란 단자)을 끌어서 다른 단자에 연결해요. 전선을 누르면 빠져요.';
  const GOALS = { 1: '미션 ① 전구 1개 · 전류와 전압을 측정해요', 2: '미션 ② 전구 2개를 한 줄로 연결해 측정해요', 3: '미션 ③ 전구 2개를 나란히 연결해 측정해요' };
  const EM = { 'bad-same': '같은 부품의 두 단자는 바로 연결하지 않아요.', 'bad-dup': '이미 연결된 전선이에요.', 'bad-cap': '한 단자에 연결할 수 있는 전선은 3개까지예요.', 'bad-cycle': '전선이 고리를 만들어 이을 수 없어요.',
    'short-wire': '<b>단락!</b> 전원의 (+)와 (−)를 전선만으로 연결했어요. 전선을 눌러 빼요.', trip: '<b>전류가 너무 세서 스위치가 열렸어요.</b> 회로를 확인해요.',
    'sw+': '스위치를 닫았어요. 전압 손잡이를 <b>0부터 조금씩</b> 올려요.', 'sw-': '스위치를 열었어요.', 'bulb-': '전구를 뺐어요.', 'bulb+': '전구를 다시 끼웠어요.' };
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="ecCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' +
      '<button class="chip sel" data-m="1">① 전구 1개</button><button class="chip" data-m="2">② 직렬</button><button class="chip" data-m="3">③ 병렬</button></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' +
      '<button class="chip" id="ecMode">계기: 디지털</button><button class="chip" id="ecHint">힌트</button><button class="chip sel" id="ecRec">기록하기</button><button class="chip" id="ecCut">전선 모두 빼기</button><button class="chip" id="ecRe">처음으로</button></div>' +
    '<p class="small" id="ecGoal" style="margin-top:8px;font-weight:700">' + GOALS[1] + '</p>' +
    '<p class="small mute" id="ecMsg" style="margin-top:4px">' + HINT0 + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px"><b class="small">관찰 기록</b><button class="chip" id="ecLogClr" style="flex:none;width:auto;padding:8px 16px">기록 지우기</button></div>' +
    '<div id="ecLog" style="margin-top:6px;display:flex;flex-direction:column;gap:6px"></div>';
  const cv = el.querySelector('#ecCv'), msg = el.querySelector('#ecMsg'), log = el.querySelector('#ecLog'), goal = el.querySelector('#ecGoal');
  let core = null, analog = false, hint = false;
  const say = (t) => { if (msg.innerHTML !== t) msg.innerHTML = t; };
  const setM = (m) => { if (core.setMission(m)) say('미션을 바꿔 전선을 모두 뺐어요. 새로 연결해 보세요.'); hint = false; el.querySelector('#ecHint').textContent = '힌트'; el.querySelectorAll('[data-m]').forEach((b) => b.classList.toggle('sel', +b.dataset.m === m)); goal.textContent = GOALS[m]; };
  const addRow = (r) => {
    const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'padding:5px 10px;border-radius:10px;background:rgba(127,127,127,.18)';
    d.innerHTML = '<b>' + r.name + '</b> · ' + r.V.toFixed(1) + ' V · 전체 전류 <b>' + r.I.toFixed(2) + ' A</b><br>' + r.bulbs.map((b, i) => '전구 ' + 'AB'[i] + ' ' + (b === null ? '(뺌)' : b)).join(' · ');
    log.appendChild(d);
  };
  const loopObj = canvasLoop(cv, 1120, 760, () => core, (k) => {
    k.take().forEach((e) => { if (EM[e]) say(EM[e]); else if (e === 'knob') { const i = k.info(); if (i.closed && i.V > 0) say('값을 읽고 <b>기록하기</b>를 눌러요. 전구를 눌러 빼 볼 수도 있어요.'); } });
    const i = k.info();
    if (i.closed && !i.analog && (i.A < -.005 || i.Vm < -.01)) say('값이 <b>(−)</b>로 나왔어요. 계기의 (+)와 (−)를 바꿔 연결해요.');
  });
  canvasLoop.onMove = () => {}; canvasLoop.onDown = () => {}; canvasLoop.onUp = () => {};
  el.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { if (core) setM(+b.dataset.m); }));
  el.querySelector('#ecMode').addEventListener('click', () => { if (!core) return; analog = !analog; core.setAnalog(analog); el.querySelector('#ecMode').textContent = '계기: ' + (analog ? '아날로그' : '디지털'); say(analog ? '측정하려는 값의 범위에 맞는 (−)단자에 연결해요.' : '디지털 계기예요. 연결해 놓은 계기 전선은 지웠어요.'); });
  el.querySelector('#ecHint').addEventListener('click', () => { if (!core) return; hint = core.toggleHint(); el.querySelector('#ecHint').textContent = hint ? '힌트 끄기' : '힌트'; });
  el.querySelector('#ecRe').addEventListener('click', () => { if (!core) return; core.reset(); core.setAnalog(false); analog = false; el.querySelector('#ecMode').textContent = '계기: 디지털'; setM(1); say(HINT0); });
  el.querySelector('#ecCut').addEventListener('click', () => { if (core) { core.clearWires(); say('전선을 모두 뺐어요. 다시 연결해 보세요.'); } });
  el.querySelector('#ecLogClr').addEventListener('click', () => { log.innerHTML = ''; if (core) core.clearLog(); say('관찰 기록을 지웠어요.'); });
  el.querySelector('#ecRec').addEventListener('click', () => {
    if (!core) return;
    const r = core.record();
    if (r.ok) { addRow(r.row); if (flags[r.row.topo] !== undefined) flags[r.row.topo] = true; say('기록했어요. 전구를 빼거나 전압을 바꿔 또 기록해 보세요.'); }
    else if (r.reason === 'short') say('단락된 회로는 기록할 수 없어요.');
    else if (r.reason === 'off') say('스위치를 닫고 전압을 올려야 기록할 수 있어요.');
    else if (r.reason === 'again') say('이미 기록한 상태예요. 전압을 바꾸거나 전구를 빼 보세요.');
    else say('전구가 한 줄이나 나란히 연결된 회로를 먼저 만들어요.');
  });
  loadEC6().then(() => { core = window.EEConn6.createBuild({ analog: false }); loopObj.start(); })
    .catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
  return () => ({ single: flags.single, series: flags.series, parallel: flags.parallel });
}
function simMeter(it, el, prev) {
  const st = { zeroA: !!(prev && prev.zeroA), zeroV: !!(prev && prev.zeroV), read: (prev && prev.read) || 0 };
  const done = {};
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="mtCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="chip sel" id="mtZ">① 영점 맞추기</button><button class="chip" id="mtR">② 눈금 읽기</button></div>' +
    '<p class="small" id="mtQ" style="margin-top:8px;font-weight:700"></p>' +
    '<div class="row" id="mtChips" style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap"></div>' +
    '<p class="small mute" id="mtMsg" style="margin-top:8px">나사를 좌우로 끌어서 바늘을 0에 맞춰요.</p>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:6px"><button class="chip" id="mtNext" style="display:none">다음 문제</button></div>';
  const cv = el.querySelector('#mtCv'), msg = el.querySelector('#mtMsg'), qEl = el.querySelector('#mtQ'), chips = el.querySelector('#mtChips'), nx = el.querySelector('#mtNext');
  let Z = null, R = null, mode = 'zero';
  const say = (t) => { if (msg.innerHTML !== t) msg.innerHTML = t; };
  const nOK = () => Object.keys(done).length;
  function build() {
    chips.innerHTML = ''; nx.style.display = 'none'; qEl.textContent = '';
    if (mode !== 'read' || !R) return;
    const ch = R.choices(), i = R.info();
    if (ch.over) { qEl.innerHTML = i.nq ? (i.q + 1) + '번 · 연결한 단자로는 측정할 수 없어요.' : ''; say('바늘이 눈금 끝을 넘었어요. 더 큰 범위의 (−)단자를 눌러 바꿔 보세요.'); return; }
    qEl.innerHTML = (i.q + 1) + '번 · 연결한 단자는 (−) ' + ch.tag + '예요. 바늘이 가리키는 ' + (i.kind === 'A' ? '전류' : '전압') + '은?';
    ch.labels.forEach((l, j) => {
      const b = document.createElement('button'); b.className = 'chip'; b.textContent = l;
      b.addEventListener('click', () => {
        if (j === ch.correct) { done[i.q] = true; st.read = Math.max(st.read, nOK()); b.classList.add('sel'); say('<b>정답!</b> 연결한 단자 (−) ' + ch.tag + '의 눈금을 읽어야 해요.' + (nOK() >= 3 ? ' 세 문제를 모두 읽었어요.' : '')); if (i.q < i.nq - 1) nx.style.display = ''; }
        else { b.style.opacity = '.45'; say('아니에요. 연결한 단자와 <b>같은 눈금</b>을 읽어요.'); }
      });
      chips.appendChild(b);
    });
  }
  const loopObj = canvasLoop(cv, 1120, 760, () => (mode === 'zero' ? Z : R), (k) => {
    k.take().forEach((e) => {
      if (mode === 'zero') {
        const i = k.info(); st.zeroA = st.zeroA || i.A; st.zeroV = st.zeroV || i.V;
        if (i.A && i.V) say('<b>두 계기의 영점을 모두 맞췄어요.</b> 이제 ② 눈금 읽기를 해 보세요.');
        else if (e === 'zero-A') say('전류계의 영점을 맞췄어요. 전압계도 맞춰 보세요.');
        else if (e === 'zero-V') say('전압계의 영점을 맞췄어요. 전류계도 맞춰 보세요.');
      } else build();
    });
  });
  canvasLoop.onMove = () => {}; canvasLoop.onDown = () => {}; canvasLoop.onUp = () => {};
  function setMode(m) {
    mode = m; el.querySelector('#mtZ').classList.toggle('sel', m === 'zero'); el.querySelector('#mtR').classList.toggle('sel', m === 'read');
    if (m === 'zero') { say('나사를 좌우로 끌어서 바늘을 0에 맞춰요.'); chips.innerHTML = ''; qEl.textContent = ''; nx.style.display = 'none'; }
    else { say('연결한 단자의 눈금을 읽고 값을 골라요. 다른 (−)단자를 눌러 바꿔 볼 수도 있어요.'); build(); }
  }
  el.querySelector('#mtZ').addEventListener('click', () => { if (Z) setMode('zero'); });
  el.querySelector('#mtR').addEventListener('click', () => { if (R) setMode('read'); });
  nx.addEventListener('click', () => { R.setQ(R.info().q + 1); build(); });
  loadEC6().then(() => { Z = window.EEConn6.createZero(); Z.setTerms(true); R = window.EEConn6.createRead(); loopObj.start(); })
    .catch(() => { say('시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'); });
  return () => ({ zeroA: st.zeroA || !!(Z && Z.info().A), zeroV: st.zeroV || !!(Z && Z.info().V), read: Math.max(st.read, nOK()) });
}

/* 7차시 · 소비 전력 : 플러그 꽂기, 시계 돌리기, 전기요금 계산기
   교사용 수업 화면(g2/electricity/lesson7.html)과 같은 파일(g2/electricity/bill7-core.js)을 쓴다. 결과는 조작한 뒤에만 쌓인다 */
let EB7_LOAD = null;
function loadEB7() {
  if (window.EEBill7) return Promise.resolve();
  if (!EB7_LOAD) {
    EB7_LOAD = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/bill7-core.js?v=20261231q1';
      sc.onload = res; sc.onerror = () => { EB7_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EB7_LOAD;
}
const eeBill = (make, hint) => (it, el, prev) => {
  const past = (prev && prev.n) || 0;
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="ebCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<p class="small mute" id="ebMsg" style="margin-top:8px">' + hint + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><b class="small">관찰 기록</b><button class="chip" id="ebRe" style="flex:none;width:auto;padding:8px 16px">처음으로</button></div>' +
    '<div id="ebLog" style="margin-top:6px;display:flex;flex-direction:column;gap:6px"></div>';
  const cv = el.querySelector('#ebCv'), log = el.querySelector('#ebLog');
  let core = null, best = past;
  const loopObj = canvasLoop(cv, 1120, 760, () => core, (k) => {
    k.take().forEach((s) => { const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'padding:5px 10px;border-radius:10px;background:rgba(127,127,127,.18)'; d.innerHTML = s.replace(/style="color:[^"]*"/g, ''); log.appendChild(d); });
    best = Math.max(best, k.info().n);
  });
  canvasLoop.onMove = () => {}; canvasLoop.onDown = () => {}; canvasLoop.onUp = () => {};
  el.querySelector('#ebRe').addEventListener('click', () => { if (core) { core.reset(); log.innerHTML = ''; } });
  loadEB7().then(() => { core = window.EEBill7[make](); loopObj.start(); })
    .catch(() => { el.querySelector('#ebMsg').textContent = '시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'; });
  return () => ({ n: Math.max(best, core ? core.info().n : 0) });
};

/* 8차시 · 코일 주위의 자기장 : 철 가루 비교 · 코일 회로
   교사용 수업 화면(g2/electricity/lesson8.html)과 같은 파일(g2/electricity/coil8-core.js)을 쓴다.
   코일의 극은 전류 방향을 두 가지 모두 관찰한 뒤에 볼 수 있다 */
let EC8_LOAD = null;
function loadECoil8() {
  if (window.EECoil8) return Promise.resolve();
  if (!EC8_LOAD) {
    EC8_LOAD = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/coil8-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EC8_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EC8_LOAD;
}
const eeCoil8 = (make, hint, bar) => (it, el, prev) => {
  const past = (prev && prev.n) || 0;
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="ecCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    (bar ? '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip sel" id="ecCp">나침반 관찰</button><button class="chip" id="ecClip">클립 관찰</button><button class="chip" id="ecPole" disabled>코일의 극 보기</button></div>' : '') +
    '<p class="small mute" id="ecMsg" style="margin-top:8px">' + hint + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><b class="small">관찰 기록</b><button class="chip" id="ecRe" style="flex:none;width:auto;padding:8px 16px">처음으로</button></div>' +
    '<div id="ecLog" style="margin-top:6px;display:flex;flex-direction:column;gap:6px"></div>';
  const cv = el.querySelector('#ecCv'), log = el.querySelector('#ecLog');
  const cp = el.querySelector('#ecCp'), clip = el.querySelector('#ecClip'), pole = el.querySelector('#ecPole');
  let core = null, best = past;
  const paint = () => { if (!bar || !core) return; cp.classList.toggle('sel', core.mode() === 'compass'); clip.classList.toggle('sel', core.mode() === 'clip'); pole.textContent = core.pole() ? '코일의 극 숨기기' : '코일의 극 보기'; };
  const loopObj = canvasLoop(cv, 1120, 760, () => core, (k) => {
    k.take().forEach((s) => { const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'padding:5px 10px;border-radius:10px;background:rgba(127,127,127,.18)'; d.innerHTML = s; log.appendChild(d); });
    const i = k.info(); best = Math.max(best, i.n); if (bar && i.dirs > 1) pole.disabled = false;
  });
  canvasLoop.onMove = () => {}; canvasLoop.onDown = () => {}; canvasLoop.onUp = () => {};
  if (bar) {
    cp.addEventListener('click', () => { if (core) { core.setMode('compass'); paint(); } });
    clip.addEventListener('click', () => { if (core) { core.setMode('clip'); paint(); } });
    pole.addEventListener('click', () => { if (core) { core.pole(!core.pole()); paint(); } });
  }
  el.querySelector('#ecRe').addEventListener('click', () => { if (core) { core.reset(); log.innerHTML = ''; if (bar) pole.disabled = true; paint(); } });
  loadECoil8().then(() => { core = window.EECoil8[make](); loopObj.start(); })
    .catch(() => { el.querySelector('#ecMsg').textContent = '시뮬레이션을 불러오지 못했어요. 화면을 새로고침해 주세요.'; });
  return () => ({ n: Math.max(best, core ? core.info().n : 0) });
};

/* 9차시 · 자기장 속 코일이 받는 힘 : 그네 코일 · 밀릴까 끌릴까
   교사용 수업 화면(g2/electricity/lesson9.html)과 같은 파일(g2/electricity/force9-core.js)을 쓴다. */
let EF9_LOAD = null;
function loadEForce9() {
  if (window.EEForce9) return Promise.resolve();
  if (!EF9_LOAD) {
    EF9_LOAD = loadECoil8().then(() => new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/force9-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EF9_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    }));
  }
  return EF9_LOAD;
}
const eeForce9 = (make, hint, bar) => (it, el, prev) => {
  const past = (prev && prev.n) || 0;
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="efCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    (bar ? '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip" id="efFlip">자석 뒤집기</button><button class="chip" id="efPole">코일의 극 보기</button></div>' : '') +
    '<p class="small mute" id="efMsg" style="margin-top:8px">' + hint + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><b class="small">관찰 기록</b><button class="chip" id="efRe" style="flex:none;width:auto;padding:8px 16px">처음으로</button></div>' +
    '<div id="efLog" style="margin-top:6px;display:flex;flex-direction:column;gap:6px"></div>';
  const cv = el.querySelector('#efCv'), log = el.querySelector('#efLog');
  const flip = el.querySelector('#efFlip'), pole = el.querySelector('#efPole');
  let core = null, best = past;
  const paint = () => { if (pole && core) { const on = core.pole(); pole.textContent = on ? '코일의 극 숨기기' : '코일의 극 보기'; pole.classList.toggle('sel', on); } };
  loadEForce9().then(() => {
    if (!el.isConnected) return;
    core = window.EEForce9[make]();
    canvasLoop(cv, 1120, 760, () => core, () => {
      best = Math.max(best, core.info().n);
      core.take().forEach((s) => { const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'padding:6px 10px;border-radius:10px;background:rgba(127,127,127,.14)'; d.innerHTML = s; log.appendChild(d); });
    }).start();
    if (flip) flip.onclick = () => core.flip();
    if (pole) pole.onclick = () => { core.pole(!core.pole()); paint(); };
    el.querySelector('#efRe').onclick = () => { core.reset(); log.innerHTML = ''; paint(); };
  }).catch(() => { el.querySelector('#efMsg').textContent = '실험 도구를 불러오지 못했어요. 새로고침 해 주세요.'; });
  return () => ({ n: Math.max(best, core ? core.info().n : 0) });
};

/* 10차시 · 전동기와 활용 : 전동기 돌리기 · 스피커 속 코일 (g2/electricity/motor10-core.js 를 함께 씀) */
let EM10_LOAD = null;
function loadEMotor10() {
  if (window.EEMotor10) return Promise.resolve();
  if (!EM10_LOAD) {
    EM10_LOAD = loadECoil8().then(() => new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/electricity/motor10-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { EM10_LOAD = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    }));
  }
  return EM10_LOAD;
}
const eeMotor10 = (make, hint, tools) => (it, el, prev) => {
  const past = (prev && prev.n) || 0;
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="emCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' + tools.map((b) => '<button class="chip" data-t="' + b[0] + '">' + b[1] + '</button>').join('') + '</div>' +
    '<p class="small mute" id="emMsg" style="margin-top:8px">' + hint + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><b class="small">관찰 기록</b><button class="chip" id="emRe" style="flex:none;width:auto;padding:8px 16px">처음으로</button></div>' +
    '<div id="emLog" style="margin-top:6px;display:flex;flex-direction:column;gap:6px"></div>';
  const cv = el.querySelector('#emCv'), log = el.querySelector('#emLog');
  const btns = [...el.querySelectorAll('[data-t]')];
  let core = null, best = past;
  const paint = () => { if (core) btns.forEach((b) => { const k = b.dataset.t; if (k !== 'flipMagnet') b.classList.toggle('sel', !!core[k]()); }); };
  loadEMotor10().then(() => {
    if (!el.isConnected) return;
    core = window.EEMotor10[make]();
    canvasLoop(cv, 1120, 760, () => core, () => {
      best = Math.max(best, core.info().n);
      core.take().forEach((s) => { const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'padding:6px 10px;border-radius:10px;background:rgba(127,127,127,.14)'; d.innerHTML = s; log.appendChild(d); });
    }).start();
    btns.forEach((b) => { b.onclick = () => { const k = b.dataset.t; if (k === 'flipMagnet') core.flipMagnet(); else core[k](!core[k]()); paint(); }; });
    cv.addEventListener('pointerdown', paint);
    el.querySelector('#emRe').onclick = () => { core.reset(); log.innerHTML = ''; paint(); };
  }).catch(() => { el.querySelector('#emMsg').textContent = '실험 도구를 불러오지 못했어요. 새로고침 해 주세요.'; });
  return () => ({ n: Math.max(best, core ? core.info().n : 0) });
};

/* 3학년 화학 반응 : 1차시 마그네슘 리본 · 입자 돋보기 · 촛불 (react1-core.js → window.RX1)
   2차시 석회수 장치 · 입자 돋보기 · 지시약 (react2-core.js → window.RX2)
   3차시 반응 상자 · 반응식 만들기 · 다른 반응식 (react3-core.js → window.RX3)
   5차시 앙금 생성 · 닫힌 병/열린 병 기체 · 중화 색 변화 질량 (react5-core.js → window.RX5)
   6차시 원자로 본 메테인 연소 상자 · 강철 솜 연소 · 설탕 녹이기 (react6-core.js → window.RX6, RX3 을 먼저 불러옴)
   7차시 구리 가열 질량 재기 · 마그네슘 그래프 바꾸기 (react7-core.js → window.RX7)
   8차시 원자 저울 · 물 만들기 가상 실험 · 산화 구리(Ⅱ) 알갱이 · 소금물 (react8-core.js → window.RX8, RX3 을 먼저 불러옴)
   9차시 기체 반응 장치 · 같은 부피 상자 · 반응 바꾸기 (react9-core.js → window.RX9, RX3 을 먼저 불러옴)
   10차시 열의 출입 실험: 물질 4가지 · 넣기 · 흔들기 · 손 대기 (react10-core.js → window.RX10)
   4차시 암모니아 반응식(RX3) · 원자로 암모니아 모형 · 다른 반응의 분자 수 (react4-core.js → window.RX4, RX3 을 먼저 불러옴) · 교사 화면과 같은 core 를 씀 */
const RX_LOAD = {};
function loadRx(k) {
  if (window['RX' + k]) return Promise.resolve();
  if (!RX_LOAD[k]) {
    RX_LOAD[k] = ((k === 4 || k === 6 || k === 8 || k === 9) ? loadRx(3) : Promise.resolve()).then(() => new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g3/reaction/react' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { RX_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    })).catch((e) => { RX_LOAD[k] = null; throw e; });
  }
  return RX_LOAD[k];
}
const rxSim = (k, make, hint, lib) => (it, el, prev) => {
  const past = (prev && prev.n) || 0;
  el.innerHTML = mission(it) +
    '<div class="sim" style="margin-top:12px"><canvas id="rxCv" style="display:block;width:100%;height:auto;border-radius:14px;background:#0c1824;touch-action:none"></canvas></div>' +
    '<p class="small mute" id="rxMsg" style="margin-top:8px">' + hint + '</p>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><b class="small">관찰 기록</b><span style="display:flex;gap:8px"><button class="chip" id="rxRe" style="flex:none;width:auto;padding:8px 16px">처음으로</button><button class="chip" id="rxClr" style="flex:none;width:auto;padding:8px 16px">기록 지우기</button></span></div>' +
    '<div id="rxLog" style="margin-top:6px;display:flex;flex-direction:column;gap:6px"></div>';
  const cv = el.querySelector('#rxCv'), log = el.querySelector('#rxLog');
  let core = null, best = past;
  const loopObj = canvasLoop(cv, 1120, 760, () => core, (c) => {
    c.take().forEach((s) => { const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'padding:5px 10px;border-radius:10px;background:rgba(127,127,127,.18)'; d.innerHTML = s; log.appendChild(d); });
    best = Math.max(best, c.info().n);
  });
  canvasLoop.onMove = () => {}; canvasLoop.onDown = () => {}; canvasLoop.onUp = () => {};
  // 처음으로: 실험만 처음으로, 관찰 기록은 남겨서 비교한다. 지우기는 [기록 지우기]만
  el.querySelector('#rxRe').addEventListener('click', () => { if (!core) return; core.reset(); const l = log.lastElementChild; if (l && !l.classList.contains('lgsep')) { const d = document.createElement('div'); d.className = 'lgsep small'; d.style.cssText = 'text-align:center;opacity:.6;border-top:2px dashed currentColor;padding-top:4px'; d.textContent = '다시 시작'; log.appendChild(d); } });
  el.querySelector('#rxClr').addEventListener('click', () => { log.innerHTML = ''; });
  (lib ? lib() : loadRx(k).then(() => window['RX' + k])).then((L) => { core = L[make](); loopObj.start(); })
    .catch(() => { el.querySelector('#rxMsg').textContent = '실험 도구를 불러오지 못했어요. 새로고침 해 주세요.'; });
  return () => ({ n: Math.max(best, core ? core.info().n : 0) });
};
const rx1Sim = (make, hint) => rxSim(1, make, hint), rx2Sim = (make, hint) => rxSim(2, make, hint), rx3Sim = (make, hint) => rxSim(3, make, hint), rx4Sim = (make, hint) => rxSim(4, make, hint), rx5Sim = (make, hint) => rxSim(5, make, hint), rx6Sim = (make, hint) => rxSim(6, make, hint), rx7Sim = (make, hint) => rxSim(7, make, hint), rx8Sim = (make, hint) => rxSim(8, make, hint), rx10Sim = (make, hint) => rxSim(10, make, hint), rx9Sim = (make, hint) => rxSim(9, make, hint), rx11Sim = (make, hint) => rxSim(11, make, hint);

/* 3학년 날씨와 기후 변화 : 1차시 풍선·관측 로켓 기온 재기 · 현상 카드 놓기 (wx1-core.js → window.WX1)
   2차시 적외선등과 검은 컵 · 그래프에서 복사 평형 찾기 (wx2-core.js → window.WX2) · 교사 화면과 같은 core 를 씀
   rxSim 의 화면·기록 틀을 그대로 쓰고, 불러오는 core 만 다름(lib) */
const WX_LOAD = {};
function loadWx(k) {
  if (window['WX' + k]) return Promise.resolve();
  if (!WX_LOAD[k]) {
    WX_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g3/weather/wx' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { WX_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return WX_LOAD[k];
}
const wxSim = (k, make, hint) => rxSim(k, make, hint, () => loadWx(k).then(() => window['WX' + k]));

/* 1학년 물질의 상태 변화 : 1차시 거름종이 향수 증발 · 저울과 돋보기 (st1-core.js → window.ST1)
   2차시 위에서 본 교실 팝콘 냄새 · 물·공기·진공 통 (st2-core.js → window.ST2) · 교사 화면과 같은 core 를 씀 */
const ST_LOAD = {};
function loadSt(k) {
  if (window['ST' + k]) return Promise.resolve();
  if (!ST_LOAD[k]) {
    ST_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g1/state/st' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { ST_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return ST_LOAD[k];
}
// 5차시 core 는 4차시의 입자 그림(ST4)을 빌려 쓰므로 먼저 부름
const stSim = (k, make, hint) => rxSim(k, make, hint, () => (k === 5 ? loadSt(4) : Promise.resolve()).then(() => loadSt(k)).then(() => window['ST' + k]));

/* 3학년 수권과 해수의 순환 : 1차시 물 카드 나누기 · 지구의 물 1만 방울 · 땅속 돋보기 (oc1-core.js → window.OC1) · 2차시 물 쓰임 지도 · 마을 우물 · 오염 물질 (oc2-core.js → window.OC2) · 4차시 수조 두 개 · 동해 여름과 겨울 (oc4-core.js → window.OC4) · 5차시 증발 접시 · 바닷물 한 덩이 · 위도와 염분 (oc5-core.js → window.OC5) · 6차시 관측소 아홉 곳 · 강물과 염분 (oc6-core.js → window.OC6, 해안선 자료 내장) · 7차시 수조·북태평양 바람·수온 (oc7-core.js → window.OC7) · 8차시 해류가 나르는 열 · 바다 쓰레기 (oc8-core.js → window.OC8, OC7 을 먼저 부름) · 교사 화면과 같은 core 를 씀 */
const OC_LOAD = {};
function loadOc(k) {
  if (window['OC' + k]) return Promise.resolve();
  if (!OC_LOAD[k]) {
    OC_LOAD[k] = new Promise((res, rej) => {
      const add = (src, ok) => { const sc = document.createElement('script'); sc.src = src; sc.onload = ok; sc.onerror = () => { OC_LOAD[k] = null; rej(new Error('load')); }; document.head.appendChild(sc); };
      const core = () => add('./g3/ocean/oc' + k + '-core.js?v=20261231z5', res);
      /* 8차시 core 는 7차시 core(OC7: 지도·해류 길)를 함께 씀 */
      const pre = () => (k === 8 && !window.OC7) ? loadOc(7).then(core, rej) : core();
      /* 3차시부터 세계 해안선(OCW)을 쓰는 core 는 oc-world.js 를 먼저 */
      if (k >= 3 && !window.OCW) add('./g3/ocean/oc-world.js?v=20261231p1', pre); else pre();
    });
  }
  return OC_LOAD[k];
}
const ocSim = (k, make, hint) => rxSim(k, make, hint, () => loadOc(k).then(() => window['OC' + k]));

/* 2학년 물질의 특성 : 1차시 물의 양에 따른 성질 · 단위 부피당 질량 · 뜨고 가라앉기 (pr1-core.js → window.PR1) · 2차시 녹이고 저어 보기 · 고체가 생기기 시작하는 온도 · 용해도 곡선 (pr2-core.js → window.PR2) · 3차시 온도에 따른 기체의 용해도 · 주사기 압력 (pr3-core.js → window.PR3) · 4차시 녹는 온도 · 끓는 온도 · 산 위와 압력솥 · 온도에 따른 상태 (pr4-core.js → window.PR4) · 5차시 순물질·혼합물 분류 · 돋보기 · 소금물과 달걀 · 물과 소금물 끓이기 (pr5-core.js → window.PR5) · 교사 화면과 같은 core 를 씀 */
const PR_LOAD = {};
function loadPr(k) {
  if (window['PR' + k]) return Promise.resolve();
  if (!PR_LOAD[k]) {
    PR_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/property/pr' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { PR_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return PR_LOAD[k];
}
const prSim = (k, make, hint) => rxSim(k, make, hint, () => loadPr(k).then(() => window['PR' + k]));

/* 1학년 생물의 구성과 다양성 : 1차시 표본 만들기 · 현미경 관찰 · 왜 낱개로 보였을까 (lf1-core.js → window.LF1) · 교사 화면과 같은 core 를 씀 */
const LF_LOAD = {};
function loadLf(k) {
  if (window['LF' + k]) return Promise.resolve();
  if (!LF_LOAD[k]) {
    LF_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g1/life/lf' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { LF_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return LF_LOAD[k];
}
// 3차시 core 는 2차시의 세포 그림(LF2)을 빌려 쓰므로 먼저 부름
const lfSim = (k, make, hint) => rxSim(k, make, hint, () => (k === 3 ? loadLf(2) : k === 6 ? loadLf(5) : k === 7 ? loadLf(5).then(() => loadLf(6)) : k === 8 ? loadLf(5).then(() => loadLf(6)).then(() => loadLf(7)) : Promise.resolve()).then(() => loadLf(k)).then(() => window['LF' + k]));

/* 2학년 지권의 변화 : 1차시 지구계 나누기 · 서로 영향을 주고받아요 · 지구 속으로 (cr1-core.js → window.CR1) / 2차시 색과 조흔색 · 굳기 · 염산 반응과 자성 (cr2-core.js → window.CR2) / 3차시 식는 빠르기와 결정 · 마그마가 식는 곳 · 화성암 나누기 (cr3-core.js → window.CR3) / 4차시 퇴적암 (CR4) / 5차시 색점토 누르기 · 땅속 깊이 보내기 · 암석 나누기 · 물건의 재료 (cr5-core.js → window.CR5) / 6차시 돌의 여행 · 순환 고리 만들기 (CR6) / 7차시 얼음사탕 · 바위틈의 물 · 바위를 바꾸는 것 · 바위에서 흙까지 (cr7-core.js → window.CR7) / 8차시 대륙 조각 맞추기 · 빙하 흔적 · 시간 손잡이 (cr8-core.js → window.CR8) / 9차시 지진과 화산 지도 · 선 겹치기 · 동그라미 조사 · 지질공원 해설판 (cr9-core.js → window.CR9) · 교사 화면과 같은 core 를 씀 */
const CR_LOAD = {};
function loadCr(k) {
  if (window['CR' + k]) return Promise.resolve();
  if (!CR_LOAD[k]) {
    CR_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/crust/cr' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { CR_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return CR_LOAD[k];
}
// 6차시 core 는 5차시의 암석 그림(CR5)을, 9차시는 4·5차시의 지층·암석 그림(CR4·CR5)을 빌려 쓰므로 먼저 부름
const crSim = (k, make, hint) => rxSim(k, make, hint, () => (k === 6 ? loadCr(5) : k === 9 ? loadCr(4).then(() => loadCr(5)) : Promise.resolve()).then(() => loadCr(k)).then(() => window['CR' + k]));

/* 2학년 빛과 파동 : 1차시 거울에 빛 비추기 · 물에 빛 비추기 (lt1-core.js → window.LT1) / 2차시 가림판 · 빛의 길 그리기 (lt2-core.js → window.LT2) · 교사 화면과 같은 core 를 씀 */
const LT_LOAD = {};
function loadLt(k) {
  if (window['LT' + k]) return Promise.resolve();
  if (!LT_LOAD[k]) {
    LT_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/light/lt' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { LT_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return LT_LOAD[k];
}
const ltSim = (k, make, hint) => rxSim(k, make, hint, () => (k === 3 ? loadLt(2) : k === 4 ? loadLt(2).then(() => loadLt(3)) : k === 10 ? loadLt(9) : Promise.resolve()).then(() => loadLt(k)).then(() => window['LT' + k]));

/* 2학년 물질의 구성 : 1~4차시 (전류 흘리기 · 원소 기호 · 식 쓰기 · 원자 만들기와 심사대) (el1-core.js → window.EL1) · 교사 화면과 같은 core 를 씀 */
const EL_LOAD = {};
function loadEl(k) {
  if (window['EL' + k]) return Promise.resolve();
  if (!EL_LOAD[k]) {
    EL_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/element/el' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { EL_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return EL_LOAD[k];
}
const elSim = (k, make, hint) => rxSim(k, make, hint, () => (k > 1 ? loadEl(1) : Promise.resolve()).then(() => (k === 6 ? loadEl(5) : k === 7 ? loadEl(4) : k === 8 ? loadEl(4).then(() => loadEl(7)) : null)).then(() => loadEl(k)).then(() => window['EL' + k]));

/* 2학년 식물과 에너지 (pl<차시>-core.js → window.PL<차시>) · 교사 화면과 같은 core */
const PL_LOAD = {};
function loadPl(k) {
  if (window['PL' + k]) return Promise.resolve();
  if (!PL_LOAD[k]) {
    PL_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/plant/pl' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { PL_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return PL_LOAD[k];
}
const plSim = (k, make, hint) => rxSim(k, make, hint, () => (k > 1 ? loadPl(1) : Promise.resolve()).then(() => (k === 4 ? loadPl(3) : null)).then(() => loadPl(k)).then(() => window['PL' + k]));

/* 2학년 동물과 에너지 (an<차시>-core.js → window.AN<차시>) · 교사 화면과 같은 core */
const AN_LOAD = {};
function loadAn(k) {
  if (window['AN' + k]) return Promise.resolve();
  if (!AN_LOAD[k]) {
    AN_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/animal/an' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { AN_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return AN_LOAD[k];
}
const anSim = (k, make, hint) => rxSim(k, make, hint, () => (k > 1 ? loadAn(1) : Promise.resolve()).then(() => (k === 3 ? loadAn(2) : null)).then(() => (k === 6 ? loadAn(4).then(() => loadAn(5)) : k === 7 ? loadAn(2).then(() => loadAn(4)).then(() => loadAn(5)) : k === 8 ? loadAn(2).then(() => loadAn(4)) : k === 9 ? loadAn(5) : k === 10 ? loadAn(2).then(() => loadAn(4)).then(() => loadAn(5)).then(() => loadAn(7)).then(() => loadAn(9)) : null)).then(() => loadAn(k)).then(() => window['AN' + k]));

/* 2학년 별과 우주 (sr<차시>-core.js → window.SR<차시>) · 교사 화면과 같은 core */
const SR_LOAD = {};
function loadSr(k) {
  if (window['SR' + k]) return Promise.resolve();
  if (!SR_LOAD[k]) {
    SR_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g2/star/sr' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { SR_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return SR_LOAD[k];
}
const srSim = (k, make, hint) => rxSim(k, make, hint, () => (k > 1 ? loadSr(1) : Promise.resolve()).then(() => loadSr(k)).then(() => window['SR' + k]));

/* 3학년 운동과 에너지 (mv<차시>-core.js → window.MV<차시>) · 교사 화면과 같은 core */
const MV_LOAD = {};
function loadMv(k) {
  if (window['MV' + k]) return Promise.resolve();
  if (!MV_LOAD[k]) {
    MV_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g3/motion/mv' + k + '-core.js?v=20261231z5';
      sc.onload = res; sc.onerror = () => { MV_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return MV_LOAD[k];
}
const mvSim = (k, make, hint) => rxSim(k, make, hint, () => (k > 1 ? loadMv(1) : Promise.resolve()).then(() => loadMv(k)).then(() => window['MV' + k]));

/* 3학년 자극과 반응 (se<차시>-core.js → window.SE<차시>) · 교사 화면과 같은 core */
const SE_LOAD = {};
function loadSe(k) {
  if (window['SE' + k]) return Promise.resolve();
  if (!SE_LOAD[k]) {
    SE_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g3/sense/se' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { SE_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return SE_LOAD[k];
}
/* 3학년 생식과 유전 : 화면과 같은 core(rp<k>-core.js → window.RP<k>)를 씀 */
const RP_LOAD = {};
function loadRp(k) {
  if (window['RP' + k]) return Promise.resolve();
  if (!RP_LOAD[k]) {
    RP_LOAD[k] = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = './g3/repro/rp' + k + '-core.js?v=20261231p1';
      sc.onload = res; sc.onerror = () => { RP_LOAD[k] = null; rej(new Error('load')); };
      document.head.appendChild(sc);
    });
  }
  return RP_LOAD[k];
}
const rpSim = (k, make, hint) => rxSim(k, make, hint, () => loadRp(k).then(() => window['RP' + k]));
const rp5Sim = (make, hint) => rxSim(5, make, hint, () => loadRp(3).then(() => loadRp(5)).then(() => window.RP5));
const rp6Sim = (make, hint) => rxSim(6, make, hint, () => loadRp(3).then(() => loadRp(5)).then(() => loadRp(6)).then(() => window.RP6));
const rp8Sim = (make, hint) => rxSim(8, make, hint, () => loadRp(3).then(() => loadRp(8)).then(() => window.RP8));
const rp9Sim = (make, hint) => rxSim(9, make, hint, () => loadRp(3).then(() => loadRp(8)).then(() => loadRp(9)).then(() => window.RP9));
const rp10Sim = (make, hint) => rxSim(10, make, hint, () => loadRp(3).then(() => loadRp(8)).then(() => loadRp(10)).then(() => window.RP10));
const rp11Sim = (make, hint) => rxSim(11, make, hint, () => loadRp(3).then(() => loadRp(11)).then(() => window.RP11));
const rp12Sim = (make, hint) => rxSim(12, make, hint, () => loadRp(3).then(() => loadRp(11)).then(() => loadRp(12)).then(() => window.RP12));
const rp7Sim = (make, hint) => rxSim(7, make, hint, () => loadRp(3).then(() => loadRp(5)).then(() => loadRp(7)).then(() => window.RP7));
const seSim = (k, make, hint) => rxSim(k, make, hint, () => (k > 1 ? loadSe(1) : Promise.resolve()).then(() => loadSe(k)).then(() => window['SE' + k]));
const seSe9 = (make, hint) => rxSim(9, make, hint, () => loadSe(1).then(() => loadSe(7)).then(() => loadSe(9)).then(() => window.SE9));

const seSe10 = (make, hint) => rxSim(10, make, hint, () => loadSe(1).then(() => loadSe(7)).then(() => loadSe(9)).then(() => loadSe(10)).then(() => window.SE10));

export const SIMS = {
  'sim-se-sugar': seSe10('createSugar', '[밥 먹기]와 [오래 걷기] 카드를 사람에게 끌어다 놓고, 정상 범위로 돌아올 때까지 지켜봐요. 두 가지 모두 해요.'),
  'sim-se-temp': seSe10('createTemp', '위의 동그라미를 끌어 주위를 춥게, 덥게 바꾸고 [지금 모습 기록]을 눌러요. 두 곳 넘게 해요.'),
  'sim-se-loop': seSe10('createLoop', '카드를 끌어 체온이 높아졌을 때와 낮아졌을 때의 과정을 완성해요.'),
  'sim-rp-kids': rp12Sim('createKids', '부부를 고르고 [자녀 20명 보기]를 눌러요. 세 쌍 넘게 살펴봐요.'),
  'sim-rp-geno': rp12Sim('createGeno', '유전자형 카드를 가족에게 끌어 놓고 [확인하기]를 눌러요.'),
  'sim-rp-abo': rp12Sim('createAbo', '아버지와 어머니의 유전자형을 고르고 [자녀 조합 보기]를 눌러요. 네 가지 조합을 모두 살펴봐요.'),
  'sim-rp-years': rp11Sim('createYears', '노란 손잡이를 끌어 기간을 정하고 [기록하기]를 눌러요. 기간을 바꿔 두 번 적어요.'),
  'sim-rp-survey': rp11Sim('createSurvey', '형질을 고르고 조사 단추를 눌러요. 귀지 상태와 키를 모두 100명 넘게 조사해요.'),
  'sim-rp-family': rp11Sim('createFamily', '설명을 읽고 아래 기호를 빈자리에 끌어다 놓은 뒤 [확인하기]를 눌러요.'),
  'sim-rp-twin': rp11Sim('createTwin', '[25쌍씩 더 조사]를 눌러요. 형질 (가)와 (나)를 모두 100쌍까지 조사해요.'),
  'sim-rp-gen': rp5Sim('createGen', '단추를 눌러 생식세포에 담는 염색체 수를 정하고, 생식세포를 다른 생식세포에 끌어 자손을 만들어요. [다음 세대]도 눌러 네 가지를 모두 기록해요.'),
  'sim-rp-meio': rp5Sim('createMeio', '[DNA 복제]와 [분열 시작]을 누른 뒤, 염색체와 노란 동그라미를 끌어 두 번의 분열을 끝까지 해요.'),
  'sim-rp-side': rp6Sim('createSide', '노란 손잡이를 끌어 두 세포를 함께 진행해요. 원하는 곳에 멈추고 [지금 모습 적기]를 눌러 다섯 가지 넘게 적어요.'),
  'sim-rp-cmp': rp6Sim('createSort', '노란 카드를 읽고 체세포분열, 두 분열 모두, 감수분열 칸으로 끌어요. 특징 카드 10장을 나눠요.'),
  'sim-rp-pollen': rp8Sim('createPollen', '[그대로 두기]도 해 보고, [처음으로] 뒤 핀셋으로 가의 수술을 없애고 붓으로 나의 꽃가루를 가의 암술머리에 묻혀요.'),
  'sim-rp-pure': rp8Sim('createPure', '세 완두의 [기르고 자가수분]을 눌러 열린 씨의 색을 확인해요.'),
  'sim-rp-cross': rp8Sim('createCross', '붓을 한쪽 꽃의 수술에 댄 뒤 다른 쪽 암술머리로 끌어요. 자손 1대를 심어 자가수분시켜요.'),
  'sim-rp-split': rp9Sim('createSplit', '완두를 고르고 상동염색체를 하나씩 끌어 생식세포 ㉠, ㉡에 담아요. 세 완두를 모두 해요.'),
  'sim-rp-square': rp9Sim('createSquare', '자손의 유전자형 카드를 끌어 빈칸을 채워요. 두 가지 교배를 모두 해요.'),
  'sim-rp-chip': rp9Sim('createChip', '[칩 던지기]를 5회 누른 뒤 [학급 결과 100번 더 모으기]를 눌러 비교해요.'),
  'sim-rp-four': rp10Sim('createFour', '긴 염색체 쌍과 짧은 염색체 쌍에서 하나씩 끌어 생식세포에 담아요. 서로 다른 조합을 모두 만들어요.'),
  'sim-rp-table': rp10Sim('createTable', '빈칸을 눌러 자손을 만든 뒤, 모양만 · 색만 · 두 가지 함께 세어 봐요.'),
  'sim-rp-pet': rp10Sim('createPet', '[나무 막대 뽑기]를 누르고 자손의 털 길이와 털 색을 골라요. 4번 해요.'),
  'sim-rp-cleave': rp7Sim('createCleave', '노란 손잡이를 끌어 수정란과 몸을 구성하는 세포를 함께 분열시켜요. 1번, 2번, 3번에서 [지금 모습 적기]를 눌러요.'),
  'sim-rp-path': rp7Sim('createPath', '난소에서 나온 난자를 끌어 수란관을 따라 자궁 안쪽 벽까지 가요.'),
  'sim-rp-prep': rpSim(4, 'createPrep', '보안경과 장갑을 착용하고, 지금 필요한 것을 그림으로 끌어 현미경 표본을 만들어요.'),
  'sim-rp-skip': rpSim(4, 'createSkip', '단추를 눌러 한 과정을 빼면 어떻게 보이는지 네 가지 넘게 비교해요.'),
  'sim-rp-scope': rpSim(4, 'createScope', '표본을 끌어 옮기고 세포를 눌러 어느 단계인지 골라요. 다섯 가지를 모두 찾아요.'),
  'sim-rp-order': rpSim(4, 'createOrder', '사진 네 장을 분열 순서대로 끌어 놓고 [확인하기]를 눌러요.'),
  'sim-rp-mitosis': rpSim(3, 'createMitosis', '[DNA 복제]와 [분열 시작]을 누른 뒤, 염색체를 가운데 점선에 놓고, 옆으로 끌어 두 가닥을 나누고, 노란 동그라미를 가운데로 끌어요.'),
  'sim-rp-cyto': rpSim(3, 'createCyto', '동물 세포의 노란 동그라미는 안으로, 식물 세포의 노란 동그라미는 바깥으로 끌어요.'),
  'sim-rp-cut': rpSim(1, 'createCut', '칼끝을 ①②③ 동그라미에 끌어다 놓아 자르고 [표에 적기]를 눌러요. 조각 수를 바꿔 두 번 넘게 적어요.'),
  'sim-rp-dye': rpSim(1, 'createDye', '두 조각을 색소 용액에 끌어 넣고 10분 뒤 유리판에 꺼내, 칼로 가운데를 잘라요. 두 조각 모두 해요.'),
  'sim-rp-grow': rpSim(1, 'createGrow', '노란 손잡이를 위아래로 끌어 세포 모형의 크기를 바꾸고 [기록하기]를 눌러요. [세포분열]도 해 봐요. 세 가지 넘게 기록해요.'),
  'sim-rp-fly': rpSim(2, 'createFly', '돋보기를 위아래로 끌어 색 띠에 맞추고 [표에 적기]를 눌러요. 세 자리를 모두 적어요.'),
  'sim-rp-coil': rpSim(2, 'createCoil', '[DNA 복제]를 누른 뒤 오른쪽 손잡이를 아래로 끌어요. 다시 위로 끌어 풀어 봐요.'),
  'sim-rp-pair': rpSim(2, 'createPair', '크기와 모양이 같은 염색체끼리 짝 칸에 끌어 놓고 [확인하기]를 눌러요.'),
  'sim-se-blind': seSim(1, 'createBlind', '태블릿은 약 30 cm(폰은 가로로 하고 약 20 cm) 앞에 두고 오른쪽 눈을 가볍게 가려요. 왼쪽 눈으로 숫자를 1부터 보며 고양이가 보이는지 눌러요. 네 번 넘게 해요.'),
  'sim-se-path': seSim(1, 'createPath', '[전등 켜기]를 누르고 고양이를 위아래로 끌어요. 가리개도 눈 앞에 끌어다 놓아 봐요. 세 가지 넘게 해요.'),
  'sim-se-spot': seSim(1, 'createSpot', '눈은 ★만 보고 있어요. 고양이를 옆으로 끌어 여러 곳에 놓아요. 세 곳 넘게 해요.'),
  'sim-se-light': seSim(2, 'createLight', '[사진 찍기]로 켜기 전을 남기고, 손전등을 켜서 눈 옆에서 멀리·가까이 끌며 사진을 찍어요. 세 가지 넘게 해요.'),
  'sim-se-focus': seSim(2, 'createFocus', '꽃을 옮기고 아래 손잡이로 수정체 두께를 바꿔 또렷하게 만든 뒤 [기록하기]를 눌러요. 먼 곳과 가까운 곳에서 해요.'),
  'sim-se-juice': seSim(4, 'createJuice', '컵을 입으로 끌어 마시고 어느 주스인지 골라요. 코막개를 코에 끼우고 또 해요.'),
  'sim-se-tongue': seSim(4, 'createTongue', '각설탕과 주스를 혀 위로 끌어요. 거즈로 침을 닦은 뒤에도 올려 비교해요.'),
  'sim-se-smell': seSim(4, 'createSmell', '뚜껑을 열고 [숨 들이쉬기]를 눌러요. 통의 거리를 바꾸고, [오래 계속 맡기]도 해요.'),
  'sim-se-cell': seSim(6, 'createCell', '돋보기를 ㉠ ㉡ ㉢에 끌어 살펴보고, [신호 보내기]를 눌러 지나가는 차례를 봐요.'),
  'sim-se-chain': seSim(6, 'createChain', '뉴런 세 개를 자리에 끌어 놓고 [눈에 자극 주기]를 눌러요. 놓인 뉴런을 누르면 뒤집혀요.'),
  'sim-se-domino': seSim(6, 'createDomino', '[자극 주기]를 눌러요. 넘어진 채로 또 눌러 보고, 다시 세워 도미노를 빼거나 반대쪽을 건드려 봐요.'),
  'sim-se-nerve': seSim(7, 'createRoute', '자극을 고르고 [자극 주기]를 눌러요. 길의 한 곳을 막고 다시 해서 비교해요. 네 가지 넘게 해요.'),
  'sim-se-brain': seSim(7, 'createMatch', '반응 카드를 뇌·척수 그림의 알맞은 이름표에 끌어 놓아요.'),
  'sim-se-knee': seSim(8, 'createKnee', '고무망치를 (가)나 (나)에 끌어 대고 걸린 시간을 봐요. 두 곳 모두 세 번씩 해요.'),
  'sim-se-way': seSim(8, 'createWay', '위에서 반응을 고르고, 노란 신호를 다음으로 지나갈 곳에 끌어요. 세 가지 모두 해요.'),
  'sim-se-react': seSim(8, 'createSort', '반응 카드를 「의식적 반응」과 「무조건반사」 상자에 끌어 넣어요.'),
  'sim-se-flow': seSe9('createBlood', '[호르몬 분비]를 누르고, 돋보기를 혈관 세 곳과 세포 세 개에 끌어 놓아요. 다섯 곳 넘게 확인해요.'),
  'sim-se-effect': seSe9('createEffect', '몸에서 내분비샘을 누르고 [분비] 단추를 눌러요. 호르몬 네 가지를 모두 해 봐요.'),
  'sim-se-signal': seSe9('createSignal', '위와 아래의 [보내기]를 눌러 신경과 호르몬의 신호를 비교해요. 두 가지 모두 끝까지 봐요.'),
  'sim-se-stim': seSim(5, 'createStim', '위의 물건을 피부 위로 끌어다 놓고 어느 곳(가~마)이 밝아지는지 봐요. 세 가지 넘게 해요.'),
  'sim-se-two': seSim(5, 'createTwo', '자 위의 면봉을 끌어 1·2·3 cm로 맞추고, 손의 점선 동그라미를 눌러 대 봐요. 네 가지 넘게 해요.'),
  'sim-se-water': seSim(5, 'createWater', '손 ㉠은 20 ℃, 손 ㉡은 40 ℃ 물에 끌어 넣었다가 두 손을 30 ℃ 물로 옮겨요.'),
  'sim-se-drum': seSim(3, 'createDrum', '북채를 위로 끌었다 놓아 북을 쳐요. 북을 위아래로 끌어 거리도 바꿔요. 두 가지 넘게 해 봐요.'),
  'sim-se-hear': seSim(3, 'createHear', '[소리 내기]를 누르고, 귀마개를 바깥귀길에 끌어 끼운 뒤 다시 소리를 내 비교해요.'),
  'sim-se-spin': seSim(3, 'createSpin', '머리를 손가락으로 빙글 돌려요. 돌기 시작할 때, 한참 돌 때, [의자 멈추기]를 누른 바로 뒤에 [지금 모습 기록]을 눌러요.'),
  'sim-se-tilt': seSim(3, 'createTilt', '머리를 좌우로 끌어 기울이고 [지금 모습 기록]을 눌러요. 두 가지 넘게 해요.'),
  'sim-mv-belt': mvSim(1, 'createBelt', '시간 손잡이를 끌고 노란 선을 가방의 앞쪽 끝에 맞춘 뒤 [기록하기]를 눌러요. 네 번 넘게 해요.'),
  'sim-mv-plot': mvSim(1, 'createPlot', '표를 보고 노란 점을 위아래로 끈 뒤 [확인하기]를 눌러요. 그래프 두 개 넘게 맞혀요.'),
  'sim-mv-drive': mvSim(1, 'createDrive', '자동차를 잡고 오른쪽으로 끌면 5초 동안 그래프가 그려져요. 고르게, 멈춰 가며 해 봐요.'),
  'sim-mv-ramp': mvSim(2, 'createRamp', '시간 손잡이를 1초에 맞추고 노란 선을 수레의 앞쪽 끝에 맞춘 뒤 [기록하기]를 눌러요. 네 번 넘게 해요.'),
  'sim-mv-plot2': mvSim(2, 'createPlot', '표의 위치를 빼서 1초 동안 간 거리를 구하고, 노란 점을 끈 뒤 [확인하기]를 눌러요. 두 수레 모두 해요.'),
  'sim-mv-force': mvSim(2, 'createForce', '아래 손잡이로 알짜힘을 정하고 [출발]을 눌러요. 방향을 바꿔 가며 해 봐요.'),
  'sim-mv-tube': mvSim(3, 'createTube', '손잡이로 관 속 공기의 양을 정하고 [동시에 떨어뜨리기]를 눌러요. 100 %와 0 %를 모두 해 봐요.'),
  'sim-mv-drop': mvSim(3, 'createDrop', '시간 손잡이를 1초에 맞추고 노란 선을 공의 가운데에 맞춘 뒤 [기록하기]를 눌러요. 네 번 넘게 해요.'),
  'sim-mv-plot3': mvSim(3, 'createPlot', '표의 거리를 빼서 1초 동안 이동한 거리를 구하고, 노란 점을 끈 뒤 [확인하기]를 눌러요. 두 공 모두 해요.'),
  'sim-mv-push': mvSim(4, 'createPush', '상자 수를 고르고 밀차를 오른쪽으로 끈 뒤 [기록하기]를 눌러요. 세 번 넘게 해요.'),
  'sim-mv-claw': mvSim(4, 'createClaw', '집게를 위로, 옆으로 끌고 [10초 동안 가만히 들고 있기]도 눌러요.'),
  'sim-mv-pile': mvSim(4, 'createPile', '추를 위로 끌고 [추 놓기]를 눌러요. 무게와 높이를 바꿔 세 번 넘게 해요.'),
  'sim-mv-lift': mvSim(5, 'createSense', '물건을 저울에 올려 질량을 재고, 힘 센서에 걸어 위로 끈 뒤 [기록하기]를 눌러요. 세 번 넘게 해요.'),
  'sim-mv-stake': mvSim(5, 'createStake', '추를 위로 끌고 [추 놓기]를 눌러요. 질량과 높이를 바꿔 네 번 넘게 해요.'),
  'sim-mv-ref': mvSim(5, 'createRef', '책과 0 m 손잡이를 끌어 옮기고 [기록하기]를 눌러요. 세 번 넘게 해요.'),
  'sim-mv-hit': mvSim(6, 'createHit', '수레를 왼쪽으로 당겼다가 놓아요. 질량과 속력을 바꿔 네 번 넘게 해요.'),
  'sim-mv-gate': mvSim(6, 'createGate', '속력 측정기를 끌어 옮기고 [공 놓기]를 눌러요. 낙하 거리와 질량을 바꿔 네 번 넘게 해요.'),
  'sim-mv-toss': mvSim(7, 'createToss', '공을 잡고 끌어 올렸다가 내리며 [기록하기]를 눌러요. 세 순간 넘게 해요.'),
  'sim-mv-fall': mvSim(7, 'createFall', 'A를 끌어 놓고 [쇠구슬 놓기]를 눌러요. A의 높이를 바꿔 세 번 넘게 해요.'),
  'sim-mv-coaster': mvSim(7, 'createCoaster', '수레를 끌어 높이를 정하고 [수레 놓기]를 눌러요. 마찰 없음과 있음을 비교해요.'),
  'sim-mv-pend': mvSim(8, 'createPend', '추를 끌어 A를 정하고 깃발로 예측한 뒤 [추 놓기]를 눌러요. 세 번 넘게 해요.'),
  'sim-mv-fire': mvSim(8, 'createFire', '처음 속력 손잡이를 끌고 깃발로 예측한 뒤 [쏘아 올리기]를 눌러요. 세 번 넘게 해요.'),
  'sim-sr-balloon': srSim(7, 'createBalloon', '손잡이를 끌어 풍선 크기를 정하고 [거리 재기]를 눌러요. 기준 딱지 두 개를 두 크기에서 재요.'),
  'sim-sr-view': srSim(7, 'createView', '은하를 눌러 볼 곳을 정하고 시간 손잡이를 끈 뒤 [기록하기]를 눌러요. 세 곳 넘게 해요.'),
  'sim-sr-mission': srSim(8,'createMission','임무 카드를 끌어 알맞은 그림에 올리고 [보내기]를 눌러요.'),
  'sim-sr-life': srSim(8,'createLife','왼쪽 카드를 생활 장면에 끌어 놓고 [연결 확인]을 눌러요.'),
  'sim-sr-neb': srSim(6, 'createCloud', '구름과 별의 종류를 고르고 별을 끌어 옮긴 뒤 [관측하기]를 눌러요. 보이는 모습 세 가지를 찾아요.'),
  'sim-sr-cluster': srSim(6, 'createCluster', '노란 원을 별 무리에 끌어 놓고 [살펴보기]를 눌러요. 두 종류를 넣어 세 곳 넘게 조사해요.'),
  'sim-sr-tele': srSim(5, 'createTele', '노란 망원경 원을 점선 자리에 끌어 놓고 [망원경으로 보기]를 눌러요. 세 곳 넘게 조사해요.'),
  'sim-sr-galaxy': srSim(5, 'createGalaxy', '은하 모형을 위아래로 끌어 기울이고 [모습 기록하기]를 눌러요. 위와 옆 모습을 모두 찾아요.'),
  'sim-sr-home': srSim(5, 'createHome', '태양계를 끌어 놓고 [밤하늘 보기]를 눌러요. 실제 띠와 비교하며 두 자리 넘게 해요.'),
  'sim-sr-sky': srSim(4, 'createSky', '관측 원을 별에 끌어 놓고 [색 기록하기]를 눌러요. 별 네 개 넘게 조사해요.'),
  'sim-sr-iron': srSim(4, 'createIron', '손잡이를 옆으로 끌어 온도를 정하고 [가열하기]를 눌러요. 온도 세 가지 넘게 해요.'),
  'sim-sr-temp': srSim(4, 'createTemp', '손잡이를 옆으로 끌어 별의 온도를 정하고 [별빛 보기]를 눌러요. 색 네 가지를 찾아요.'),
  'sim-sr-ladder': srSim(3, 'createLadder', '별을 위아래로 끌어 등급을 정하고 [빛 모으기]를 눌러요. 6, 5, 4등급처럼 세 가지 넘게 해요.'),
  'sim-sr-shift': srSim(3, 'createShift', '별을 고르고 [밝기 재기], 별을 10 pc 자리로 끌어 다시 [밝기 재기]를 눌러요. 별 세 개 넘게 해요.'),
  'sim-sr-zone': srSim(3, 'createZone', '별 카드의 두 등급을 읽고 알맞은 거리에 끌어 놓은 뒤 [확인하기]를 눌러요. 네 개를 모두 맞혀요.'),
  'sim-sr-meter': srSim(2, 'createMeter', '센서를 좌우로 끌어 20 cm, 40 cm, 60 cm에 놓고 [재기]를 눌러요. 20 cm 때와 비교해요.'),
  'sim-sr-spread': srSim(2, 'createSpread', '흰 판을 1, 2, 3칸 거리로 끌어 놓고 [비추기]를 눌러요. 비추는 칸 수와 한 칸의 점을 세요.'),
  'sim-sr-stars': srSim(2, 'createStars', '별 B를 좌우로 끌고 B가 내는 빛을 고른 뒤 [관측하기]를 눌러요. 찾아보기 세 가지를 모두 해 봐요.'),
  'sim-sr-eyes': srSim(1, 'createEyes', '풍선을 위아래로, 사진기를 좌우로 끌고 [사진 찍기]를 눌러요. 거리나 간격을 바꿔 세 번 이상 찍어요.'),
  'sim-sr-orbit': srSim(1, 'createOrbit', '지구를 ㉠에 두고 [사진 찍기], ㉡으로 끌어 또 찍어요. 별을 위아래로 끌어 거리가 다른 별 세 개를 재요.'),
  'sim-sr-place': srSim(1, 'createPlace', '겹친 사진을 보고 별 가·나·다를 알맞은 칸에 끌어 놓고 [확인하기]를 눌러요.'),
  'sim-an-plate': anSim(1, 'createPlate', '[보안경·장갑 착용]을 누르고, 용액 병을 끌어 자기 줄의 홈에 떨어뜨려요. 증류수 칸과 색을 비교하며 여섯 칸 넘게 해요.'),
  'sim-an-air': anSim(7, 'createAir', '흰 공기 덩이를 흰 점을 따라 끌어, 가장 깊은 곳까지 가 보세요. 지나는 곳을 크게 살펴요.'),
  'sim-an-split': anSim(7, 'createSplit', '모양을 고르고 흰 손잡이를 → 로 끌어 테두리를 재요. 세 가지 모양 넘게 해요.'),
  'sim-an-gas': anSim(7, 'createGas', '노란 혈액을 왼쪽에서 오른쪽으로 천천히 끌어요. ① 폐에서와 ② 온몸에서를 모두 해요.'),
  'sim-an-loop': anSim(6, 'createLoop', '적혈구를 흰 점을 따라 끌어, 좌심실로 돌아올 때까지 가 보세요. 산소가 언제 달라지는지 봐요.'),
  'sim-an-probe': anSim(6, 'createProbe', '산소 센서를 끌어 네 혈관의 노란 동그라미에 하나씩 대 보세요.'),
  'sim-an-swap': anSim(5, 'createSwap', '벽 위의 카드를 혈액 쪽(위)이나 세포 쪽(아래)으로 끌어요. 네 가지를 모두 정해요.'),
  'sim-an-vein': anSim(5, 'createVein', '노란 누르개를 끌어내려 눌렀다 놓아요. [판막 없애 보기]를 누르고 다시 해 보세요.'),
  'sim-an-spin': anSim(5, 'createSpin', '시험관을 장치로 끌어 돌린 뒤, 돋보기를 위층 · 가운데 · 아래층에 끌어 놓아요.'),
  'sim-an-beat': anSim(4, 'createBeat', '[심방 조이기]와 [심실 조이기]를 꾹 눌러요. 그다음 [문 없애 보기]를 누르고 심실을 다시 조여요.'),
  'sim-an-thread': anSim(4, 'createThread', '빨간 실 끝을 끌어 혈액이 지나는 차례대로 이어요. 대정맥에서 시작하는 길과 폐정맥에서 시작하는 길을 모두 해요.'),
  'sim-an-path': anSim(3, 'createPath', '영양소를 고르고, 구슬을 끌어 입 → 위 → 작은창자에 차례로 놓아요. 녹말·단백질·지방을 모두 해요.'),
  'sim-an-lungmodel': anSim(8, 'createModel', '병 아래의 노란 고리를 아래로 당기고, 위로도 밀어 올려요. 손을 멈추면 공기가 어떻게 되는지도 봐요.'),
  'sim-an-chest': anSim(8, 'createChest', '노란 동그라미(가로막)와 초록 동그라미(갈비뼈)를 끌어, 공기가 들어오는 자세와 나가는 자세를 둘 다 만들어요.'),
  'sim-an-run': anSim(10, 'createRun', '아래 활동 카드를 끌어 사람 그림에 놓아요. 세 가지 활동을 모두 재고 값을 비교해요.'),
  'sim-an-cell': anSim(10, 'createCell', '영양소나 산소를 세포 속으로 끌어요. 하나씩만 넣어 보고(사이에 [세포 속 비우기]), 둘 다도 넣어 봐요.'),
  'sim-an-deliver': anSim(10, 'createMap', '아래에서 물질을 고르고, 다음에 갈 곳으로 한 칸씩 끌어요. 여섯 가지를 모두 날라요.'),
  'sim-an-sieve': anSim(9, 'createSieve', '혈액 속 알갱이를 하나씩 벽 아래(보먼주머니)로 끌어 보세요. 일곱 가지를 모두 해요.'),
  'sim-an-sample': anSim(9, 'createSample', '스포이트를 ⓐ 혈액, ⓑ 보먼주머니, ⓒ 오줌에 끌어 놓고 표의 값을 비교해요.'),
  'sim-an-urine': anSim(9, 'createRoute', '아래에서 물질을 고르고, 노란 점선 동그라미 중 갈 곳에 끌어 놓아요. 다섯 길을 모두 그려요.'),
  'sim-an-fold': anSim(3, 'createFold', '아래 손잡이로 벽을 접고 돌기를 세운 뒤 [영양소 흘려보내기]를 눌러요. 서로 다른 모양 세 가지를 비교해요.'),
  'sim-an-route': anSim(2, 'createRoute', '주먹밥을 끌어 입부터 길을 따라가고, 옆의 기관도 눌러 액이 가는 곳을 봐요. 여섯 곳 넘게 해요.'),
  'sim-an-saliva': anSim(2, 'createSaliva', '[보안경·장갑] → 가설 → 증류수·침 희석액 넣기 → 35~40 ℃ → 녹말 검출 → 당 검출 → 80~90 ℃ 순서로 끌어 실험해요.'),
  'sim-an-sugar': anSim(1, 'createSugar', '[보안경·장갑 착용] 뒤에 베네딕트 용액을 시험관에 끌어 넣고, 시험관을 뜨거운 물에 끌어 담가요. 네 개를 모두 해요.'),
  'sim-pl-willow': plSim(1, 'createWillow', '[무게 재기]를 누르고, 손잡이를 끌어 5년을 보낸 뒤 다시 재요. 나무와 흙의 무게가 얼마나 달라졌는지 비교해요.'),
  'sim-pl-co2': plSim(1, 'createCO2', '시금칫잎을 용기에 끌어 넣고, LED를 끄고 5분 재요. [환기하기] 뒤에 LED를 켜고 다시 재요.'),
  'sim-pl-starch': plSim(1, 'createLeaf', '한 시험관만 포일로 감싸 햇빛에 두어요. 잎을 에탄올 물중탕으로 끌고, 색이 빠지면 접시로 옮겨 용액을 떨어뜨려요.'),
  'sim-pl-light': plSim(2, 'createLight', 'LED 등을 끌어 빛의 세기를 정하고 [5분 재기]를 눌러요. [환기하기] 뒤에 세기를 바꿔 네 번 넘게 재요.'),
  'sim-pl-cdo': plSim(2, 'createCdo', '손잡이로 이산화 탄소 농도를 정하고 [5분 재기]를 눌러요. [환기하기] 뒤에 바꿔 네 번 넘게 재요.'),
  'sim-pl-temp': plSim(2, 'createTemp', '손잡이로 물의 온도를 정하고 [5분 재기]를 눌러요. [환기·새 잎] 뒤에 바꿔 40 ℃가 넘는 온도까지 재요.'),
  'sim-pl-dark': plSim(3, 'createDark', '시금칫잎을 용기에 끌어 넣고 [10분 재기]를 눌러요. 아래 그래프 손잡이로 이산화 탄소 변화를 예상하고 [확인]해요. [환기] 뒤에 빈 용기도 재요.'),
  'sim-pl-parts': plSim(3, 'createParts', '하나를 봉지에 끌어 넣고 [3시간 두기] → [석회수에 통과]를 눌러요. [새 봉지]로 바꿔 네 가지 넘게 해요.'),
  'sim-pl-heat': plSim(3, 'createHeat', '두 가지 콩을 보온병에 하나씩 끌어 넣고, 손잡이로 때를 바꿔 [온도 재기]를 세 번 넘게 해요. 밤에도 재요.'),
  'sim-pl-match': plSim(4, 'createModel', '아래의 모형을 광합성과 호흡의 빈칸에 끌어 올리고 [확인하기]를 눌러요. 틀린 모형은 돌아와요. 열 칸을 모두 맞혀요.'),
  'sim-pl-bright': plSim(4, 'createBright', '밝기 손잡이를 끌고 [10분 재기] → [속 들여다보기]를 눌러요. [환기] 뒤에 밝기를 바꿔 결과가 다른 세 가지를 찾아요.'),
  'sim-pl-day': plSim(5, 'createDay', '아래 손잡이로 시각을 바꾸고 [잎 따서 확인]을 눌러요. 네 번 넘게 해서 잎의 색을 비교해요.'),
  'sim-pl-route': plSim(5, 'createRoute', '카드를 끌어 빈칸에 올리고 [확인하기]를 눌러요. 일곱 칸을 모두 맞히면 양분이 움직여요.'),
  'sim-pl-store': plSim(5, 'createStore', '작물을 끌어, 양분을 저장한 부분(뿌리·줄기·잎·열매·씨)의 칸에 놓아요.'),
  'sim-el-split': elSim(1, 'createSplit', '[전원 켜기]를 눌러 기체를 모은 뒤, 성냥불과 향불을 꼭지 위로 끌어 확인해요. 수소는 \'퍽\' 하며 타고, 산소는 불씨를 다시 타오르게 해요.'),
  'sim-el-sort': elSim(1, 'createSort', '입자 모형 카드를 끌어 원소 상자와 화합물 상자에 넣어요. 원자의 개수가 아니라 종류를 세어 봐요.'),
  'sim-el-make': elSim(2, 'createMake', '이름의 글자를 칸에 끌어 놓고, 칸의 글자를 눌러 대·소문자를 맞춘 뒤 [이 기호로!]를 눌러요.'),
  'sim-el-match': elSim(2, 'createMatch', '원소 이름 카드를 끌어 알맞은 원소 기호 카드에 놓아요. 어려우면 이름 힌트를 켜고 철자를 비교해요.'),
  'sim-el-build': elSim(3, 'createBuild', '물질을 고르고 원자를 주머니로 끌어 담은 뒤 [붙이기!]를 눌러요. 산소와 오존, 물과 과산화 수소의 식을 비교해 봐요.'),
  'sim-el-write': elSim(3, 'createWrite', '모형의 원자를 세어 원소 기호와 숫자를 칸에 놓고 [확인하기]를 눌러요. 그다음 원소인지 화합물인지 골라요.'),
  'sim-el-atom': elSim(4, 'createBuild', '양성자는 가운데 원자핵 자리에, 전자는 그 바깥에 끌어 놓고 [확인하기]를 눌러요. 리튬·붕소·산소 원자를 만들고, 전자만 하나 빼면 어떻게 되는지 살펴봐요.'),
  'sim-el-gate': elSim(4, 'createGate', '입자 모형을 끌어 알맞은 원소의 방으로 보내요. 가운데 (+) 입자의 수를 세어 심사 기준표와 비교해요.'),
  'sim-el-place': elSim(5, 'createPlace', '원소 카드를 끌어 빈 표에 놓아요. 양성자 수 차례로 왼쪽에서 오른쪽으로, 줄이 끝나면 다음 줄이에요.'),
  'sim-el-find': elSim(5, 'createFind', '위의 임무를 읽고 노란 핀을 끌어 알맞은 원소 칸에 놓아요. 가로줄은 주기, 세로줄은 족이에요.'),
  'sim-el-kin': elSim(6, 'createKin', '카드의 성질을 읽고 비슷한 것끼리 (가)·(나)에 3장씩 넣은 뒤 [확인하기]를 눌러요. 그다음 새 원소를 표의 자리를 보고 어느 무리에 넣을지 예상해요.'),
  'sim-el-water': elSim(6, 'createWater', '금속 카드를 화면에 끌어 놓고 영상을 끝까지 봐요. 리튬·나트륨·칼륨은 위험해서 직접 실험하지 않아요.'),
  'sim-el-particle': elSim(7, 'createSort', '물질 모형 카드를 끌어 세 상자에 넣어요. 원자가 붙어 있는지, (+)·(−) 표시가 있는지 살펴요.'),
  'sim-el-shift': elSim(7, 'createShift', '원자를 고르고 전자를 끌어 원자에서 떼거나, 원자에 붙여요. 원자 4가지 이상 해 봐요.'),
  'sim-el-form': elSim(7, 'createForm', '모형의 양성자 수와 전자 수를 보고 원소 기호, 수, +·− 조각을 놓은 뒤 [확인하기]를 눌러요.'),
  'sim-el-probe': elSim(8, 'createProbe', '전기 검사기를 끌어 컵에 담가 봐요. 불이 켜지는 컵의 입자를 확대 창에서 비교해요.'),
  'sim-el-konjac': elSim(8, 'createKonjac', '물질을 곤약 가운데에 올리고 빨간 (+) 집게와 검은 (−) 집게를 양쪽 클립에 끌어 연결한 뒤 전원을 켜요. 두 물질을 모두 관찰해요.'),
  'sim-el-go': elSim(8, 'createGo', '입자 카드의 전하를 보고 (−)극 쪽, 쏠리지 않음, (+)극 쪽 칸에 끌어 넣어요.'),
  'sim-lt-mirror': ltSim(1, 'createMirror', '광원 장치를 끌어 거울 가운데에 빛을 비춰요. 손을 떼면 각이 기록돼요. 빛을 눈에 직접 비추지 않아요.'),
  'sim-lt-water': ltSim(1, 'createWater', '빈 접시에 먼저 비춰 보고, [물 붓기]를 누른 뒤 광원 장치를 끌어 여러 각도로 비춰요.'),
  'sim-lt-shade': ltSim(2, 'createShade', '[전등 켜기]를 누르고 가림판을 끌어 여러 곳에 놓아요. 공이 언제 안 보이는지 비교해요.'),
  'sim-lt-path': ltSim(2, 'createPath', '위에서 상황을 고르고, 노란 점에서 다음 노란 점까지 끌어 빛의 길을 그린 뒤 [확인하기]를 눌러요.'),
  'sim-lt-glass': ltSim(3, 'createGlass', '불 안 켠 초 (나)를 끌어 거울에 비친 (가)와 겹쳐요. (가)를 옮겨 여러 번 해 봐요.'),
  'sim-lt-rays': ltSim(3, 'createRays', '거울 위의 노란 점을 끌어 빛을 두 눈에 보낸 뒤 [거울 뒤로 늘여 보기]를 눌러요.'),
  'sim-lt-sort': ltSim(4, 'createSort', '카드의 모양을 보고 끌어서 알맞은 칸에 넣어요. 빗금은 거울의 뒷면이에요.'),
  'sim-lt-look': ltSim(4, 'createLook', '거울·렌즈를 고르고 양초를 가까이, 멀리, 아주 멀리 끌었다가 놓아요.'),
  'sim-lt-box': ltSim(5, 'createBox', '색종이를 끌어 상자 바닥에 놓고, 상자 안쪽 벽의 색을 비교해요.'),
  'sim-lt-stage': ltSim(5, 'createStage', '전구를 위로 끌어 끼우고, 조명 색에 따라 물체의 색이 어떻게 보이는지 비교해요.'),
  'sim-lt-mix': ltSim(6, 'createMix', '빛 동그라미를 끌어 겹치고, 단추로 켜고 끄며 색을 비교해요.'),
  'sim-lt-screen': ltSim(6, 'createScreen', '돋보기를 화면의 물체 위에 끌어 놓고 켜진 화소를 확인해요.'),
  'sim-lt-rope': ltSim(7, 'createRope', '단추를 누르거나 손을 끌어 흔들고, 리본의 움직임을 살펴봐요.'),
  'sim-lt-meas': ltSim(7, 'createMeasure', '점 가, 나를 끌어 놓아 파장과 진폭을 찾아요.'),
  'sim-lt-float': ltSim(8, 'createFloat', '손잡이를 흔들거나 단추를 눌러 멀리 있는 배를 살펴봐요.'),
  'sim-lt-echo': ltSim(8, 'createEcho', '배를 끌어 옮기며 신호를 보내 바다 바닥을 알아내요.'),
  'sim-lt-count': ltSim(9, 'createCount', '떨기 빠르기를 고르고 [1초 재기]를 눌러 횟수를 세어요.'),
  'sim-lt-scope': ltSim(9, 'createScope', '악기·세기·음 가운데 한 가지만 바꿔 소리를 내고 모양을 비교해요.'),
  'sim-lt-bars': ltSim(10, 'createBars', '길이가 다른 막대를 두드려 소리를 듣고 마루 사이 거리를 비교해요.'),
  'sim-lt-score': ltSim(10, 'createScore', '(나)를 보고 (가)와 (다)의 모양을 주황 점을 끌어 그려요.'),
  'sim-cr-sort': crSim(1, 'createSort', '풍경 속 카드를 끌어 지권·수권·기권·생물권·외권 상자에 넣어요. 틀리면 힌트를 보고 다시 해요.'),
  'sim-cr-link': crSim(1, 'createLink', '현상 카드를 끌어, 서로 영향을 주고받는 두 요소 사이의 선에 놓아요.'),
  'sim-cr-dive': crSim(1, 'createDive', '노란 탐사 장치를 끌어 지구 중심까지 내려가요. 대륙과 바다에서 각각 출발해 지각의 두께도 비교해요.'),
  'sim-cr-streak': crSim(2, 'createStreak', '광물 조각을 끌어 조흔판에 문지르며 긁어요. 겉색과 가루 색을 비교해요. 위의 단추로 색이 다른 석영도 긁어 봐요.'),
  'sim-cr-scratch': crSim(2, 'createScratch', '석영과 방해석을 번갈아 끌어 서로 문지르고, 묻은 가루를 닦아 표면을 살펴봐요.'),
  'sim-cr-test': crSim(2, 'createTest', '보안경과 장갑을 착용하고 스포이트를 광물 위로 끌어 놓아요. 광물을 클립에도 대어 봐요.'),
  'sim-cr-cool': crSim(3, 'createCool', '손잡이를 끌어 물 온도를 정하고, 녹인 스테아르산 접시를 물에 띄워요. 온도를 바꿔 여러 번 해 보고 결정 크기를 비교해요.'),
  'sim-cr-deep': crSim(3, 'createDeep', '마그마를 고르고, 덩어리를 위아래로 끌어 식을 곳을 정한 뒤 [식히기]를 눌러요. 얕은 곳과 깊은 곳을 비교해요.'),
  'sim-cr-class': crSim(3, 'createClass', '돋보기를 암석 위로 끌어 알갱이를 살펴보고, 암석을 색과 결정 크기에 맞는 칸에 놓아요.'),
  'sim-cr-flow': crSim(4, 'createFlow', '섞인 퇴적물 바가지를 강물 위로 끌어 부어요. 아래 손잡이로 강물 빠르기를 바꿔 여러 번 해 보고, 알갱이가 쌓이는 곳을 비교해요.'),
  'sim-cr-make': crSim(4, 'createMake', '퇴적물을 층층이 붓고, 손잡이를 위로 끌어 눌러 준 뒤 광물 성분이 녹은 물을 붓고 꺼내 봐요.'),
  'sim-cr-kind': crSim(4, 'createKind', '돋보기로 알갱이를 살펴보고, 보안경·장갑을 착용해 묽은 염산도 떨어뜨린 뒤 암석을 알맞은 상자에 넣어요.'),
  'sim-cr-press': crSim(5, 'createPress', '누름판을 끌어 색점토를 눌러요. 위아래와 양옆, 두 방향에서 눌러 알갱이 모양을 비교해요.'),
  'sim-cr-deep2': crSim(5, 'createDeep', '암석을 끌어 땅속에 놓고 오랜 시간이 지나길 기다려요. 깊이를 바꿔 어떻게 변하는지 비교해요.'),
  'sim-cr-sort3': crSim(5, 'createSort', '돋보기로 살펴보고 보안경·장갑을 착용해 묽은 염산도 떨어뜨린 뒤, 암석을 알맞은 상자에 넣어요.'),
  'sim-cr-use': crSim(5, 'createUse', '재료를 끌어 알맞은 물건에 놓아요. 틀리면 힌트를 보고 다시 해요.'),
  'sim-cr-journey': crSim(6, 'createJourney', '위에서 처음 돌을 고르고, 돌을 끌어 지표·바다 밑·땅속 깊은 곳·아주 뜨거운 곳에 놓아요. 바뀐 것을 또 다른 곳에 놓아 봐요.'),
  'sim-cr-ring': crSim(6, 'createRing', '시작할 암석을 누르고, 끌어 다음에 될 것 위에 놓은 뒤 과정을 골라요. 처음 암석으로 돌아오면 고리예요.'),
  'sim-cr-candy': crSim(7, 'createCandy', '막자를 끌어 얼음사탕을 살살 누르고 문질러요. 조각의 수와 전체 질량을 살펴봐요.'),
  'sim-cr-ice': crSim(7, 'createIce', '물병을 끌어 바위틈에 붓고, 온도 손잡이를 0 ℃ 아래와 위로 여러 번 끌어요.'),
  'sim-cr-agent': crSim(7, 'createAgent', '씨앗·공기·빗물을 끌어 바위에 놓고, 세월 손잡이를 오른쪽으로 밀어요. 짝을 바꿔 가며 해 봐요.'),
  'sim-cr-soil': crSim(7, 'createSoil', '세월 손잡이를 끝까지 민 뒤, 카드를 끌어 생긴 순서대로 놓아요.'),
  'sim-cr-puzzle': crSim(8, 'createPuzzle', '아래의 대륙을 끌어 아프리카 둘레에 놓고, 노란 손잡이로 돌려 해안선과 화석이 이어지게 맞춰요.'),
  'sim-cr-glacier': crSim(8, 'createGlacier', '얼음 표시를 끌어 빙하 흔적이 흘러나온 곳을 찾아요. 아래 손잡이로 「지금 자리」와 「모아 놓은 모습」을 비교해요.'),
  'sim-cr-drift': crSim(8, 'createDrift', '아래에서 대륙 이름을 누르고, 시간 손잡이를 옛날까지 끌었다가 지금으로 돌아와요.'),
  'sim-cr-quake': crSim(9, 'createQuake', '노란 손잡이를 끌어 큰 지진 기록을 쌓고, 화산 겹치기를 눌러요.'),
  'sim-cr-over': crSim(9, 'createOverlay', '노란 손잡이를 오른쪽 끝까지 끌어, 드러나는 선과 점을 비교해요.'),
  'sim-cr-probe': crSim(9, 'createProbe', '이름을 누르거나 동그라미를 지도에 끌어 놓고, 지진과 화산 수를 비교해요.'),
  'sim-cr-park': crSim(9, 'createPark', '카드를 끌어 알 수 있는 지난 일에 놓아요. 틀리면 힌트를 보고 다시 해요.'),
  'sim-lf-slide': lfSim(1, 'createSlide', '면봉·핀셋으로 시료를 올리고 염색액을 떨어뜨려요. 덮개 유리는 받침 유리에 대고 아래로 천천히 끌어 덮어요. 거름종이로 닦으면 완성이에요.'),
  'sim-lf-scope': lfSim(1, 'createScope', '표본을 재물대에 놓고 초점 나사를 돌려요. 대물렌즈를 바꾸고 받침 유리를 끌어 잘 보이는 곳을 찾아 사진을 찍어요.'),
  'sim-lf-peel': lfSim(1, 'createPeel', '면봉으로 볼 안쪽 표면을 문질러 받침 유리에 묻히고, 핀셋으로 양파 표피를 벗겨 옮겨요. 위와 아래를 비교해요.'),
  'sim-lf-explore': lfSim(2, 'createExplore', '돋보기를 끌어 두 세포 위에 잠시 대 봐요. 찾은 구조가 표에 쌓여요. 모형 그림이에요.'),
  'sim-lf-press': lfSim(2, 'createPress', '노란 손잡이를 아래로 끌어 두 세포를 같은 힘으로 눌러요. 손을 떼면 기록이 남아요.'),
  'sim-lf-job': lfSim(2, 'createJob', '아래 세포를 끌어 세 가지 일에 넣어 봐요. 일마다 알맞은 세포를 찾아요.'),
  'sim-lf-zoom': lfSim(3, 'createZoom', '노란 손잡이를 위로 끌어 점점 멀어져 봐요. 멈추는 곳마다 잠시 기다리면 표가 채워져요. 식물로도 바꿔 봐요.'),
  'sim-lf-build': lfSim(3, 'createBuild', '조직 조각을 끌어 위에 넣고, 음식을 넣어 봐요. 한 조직만 넣은 위와 비교해요.'),
  'sim-lf-stem': lfSim(3, 'createStem', '하는 일을 보고 조직계를 자른 면에 붙여요. 다 붙이면 노란 고리를 잎과 뿌리로 옮겨요.'),
  'sim-lf-clam': lfSim(4, 'createClam', '돋보기를 끌어 바지락 위에 잠시 대 봐요. 색과 무늬를 비교해요.'),
  'sim-lf-rabbit': lfSim(4, 'createRabbit', '강을 끌어 가운데에 놓고, 시간 손잡이를 끌었다가 놓아 두 곳의 털색 수를 비교해요.'),
  'sim-lf-banana': lfSim(4, 'createBanana', '보라색 병을 끌어 두 밭에 하나씩 놓고 남은 그루를 비교해요.'),
  'sim-lf-sort': lfSim(5, 'createSort', '생물 카드를 끌어 두 상자에 넣어요. 위의 단추로 기준을 바꿔 다시 나눠 봐요.'),
  'sim-lf-mate': lfSim(5, 'createMate', '동물을 끌어 짝에게 데려가고, 태어난 자손을 파란 칸으로 옮겨요. 세 짝을 모두 확인해요.'),
  'sim-lf-ladder': lfSim(5, 'createLadder', '노란 손잡이를 위로 끌어 종에서 계까지 올라가며 같은 무리의 생물을 살펴봐요.'),
  'sim-lf-gate': lfSim(6, 'createGate', '생물 카드를 고르고, 질문에 따라 예·아니요로 끌어 어느 계인지 찾아봐요.'),
  'sim-lf-box': lfSim(6, 'createBox', '카드를 눌러 관찰 기록을 읽고 알맞은 계 상자로 끌어요.'),
  'sim-lf-web': lfSim(7, 'createWeb', '생물 하나를 끌어 「빼기」 칸에 놓고 영향을 봐요. 두 곳 모두 해 봐요.'),
  'sim-lf-gift': lfSim(7, 'createGift', '생물 카드를 알맞은 도움 칸으로 끌어요.'),
  'sim-lf-save': lfSim(8, 'createSave', '노력 카드를 알맞은 곳에 끌어 놓고 달라지는 모습을 봐요.'),
  'sim-lf-level': lfSim(8, 'createLevel', '실천 카드를 개인, 사회·국가, 국제 칸으로 끌어요.'),
  'sim-arrow': simArrow, 'sim-net': simNet, 'sim-moon': simMoon, 'sim-spring': simSpring,
  'sim-friction': simFriction, 'sim-buoy': simBuoy, 'sim-motion': simMotion, 'sim-ee-straw': simStraw, 'sim-induction': eeSim('can'), 'sim-scope': eeSim('scope'), 'sim-circuit': simCircuit, 'sim-conn': simConn, 'sim-meter': simMeter, 'sim-bench': simBench, 'sim-ohm': simOhm, 'sim-mat': simMat,
  'sim-plug': eeBill('createPlug', '위에서 기구를 고르고 플러그를 끌어 콘센트에 꽂아요.'), 'sim-clock': eeBill('createClock', '시계 바늘을 끌어 돌려 켜 둔 시간을 바꿔요.'), 'sim-fee': eeBill('createBill', '노란 손잡이를 위아래로 끌어 한 달 사용량을 바꿔요.'),
  'sim-filing': eeCoil8('createFiling', '철 가루 통을 끌어 판 위에서 흔들어요. 코일의 스위치도 눌러 보세요.'), 'sim-coil': eeCoil8('createCoil', '스위치를 닫고, 아래 플러그를 눌러 바꿔 꽂고, 전류 손잡이를 움직여요.', true),
  'sim-swing': eeForce9('createSwing', '스위치를 누르고, 아래 플러그를 눌러 바꿔 꽂고, 전류 손잡이를 움직여요. 자석은 좌우로 끌 수 있어요.', true), 'sim-pole9': eeForce9('createPole', '자석과 전지를 눌러 바꾸고, 먼저 골라 보세요.'),
  'sim-motor': eeMotor10('createMotor', '스위치를 누르고, 코일이 멈추려는 때에 방향 바꾸기를 눌러요. 그다음 정류자를 연결해요.', [['auto', '정류자 연결'], ['strong', '센 자석'], ['flipMagnet', '자석 뒤집기']]), 'sim-speaker': eeMotor10('createSpeaker', '왼쪽 전류 손잡이를 위아래로 끌어요.', [['ac', '번갈아 흘리기'], ['fast', '빠르게'], ['big', '전류 세게']]),
  'sim-rx-mg': rx1Sim('createBench', '아래 도구를 끌어 접시로 가져가요. 휴대폰은 가로로 돌리면 더 크게 보여요.'), 'sim-rx-lens': rx1Sim('createLens', '가열 장치와 전원을 끌어 점선 자리에 놓아요.'), 'sim-rx-candle': rx1Sim('createCandle', '돋보기를 끌어 양초의 여러 곳에 대고 잠시 기다려요.'),
  'sim-rx-gas': rx2Sim('createGas', '병을 끌어 깔때기에 붓고, 파란 손잡이로 핀치 집게를 열어요. 고무관 끝은 석회수 속으로 끌어요.'), 'sim-rx-view': rx2Sim('createView', '돋보기를 끌어 기포, 고무관, 석회수에 대고 잠시 기다려요.'), 'sim-rx-ind': rx2Sim('createInd', '스포이트를 끌어 플라스크 위에 대고 있으면 한 방울씩 떨어져요.'),
  'sim-rx-box': rx3Sim('createBox', '수소와 산소 분자를 끌어 상자에 넣고 [반응시키기]를 눌러요.'), 'sim-rx-eq': rx3Sim('createEq', '말 카드를 칸에 끌어 넣고, 카드를 눌러 화학식으로 바꾼 뒤 계수를 맞춰요.'), 'sim-rx-more': rx3Sim('createMore', '위에서 반응을 고르고 계수를 맞춰요. 첨자는 바꿀 수 없어요.'),
  'sim-rx-amm': rx3Sim('createAmm', '말 카드를 칸에 끌어 넣고, 카드를 눌러 화학식으로 바꾼 뒤 계수를 맞춰요.'), 'sim-rx-model': rx4Sim('createModel', '질소·수소 분자를 판에 끌어 넣고 [결합 끊기]를 누른 뒤, 수소 원자를 질소 원자에 붙여요.'), 'sim-rx-ratio': rx4Sim('createRatio', '위에서 반응을 고르고, 반응물 분자를 판에 끌어 넣은 뒤 [반응시키기]를 눌러요.'),
  'sim-rx-ppt': rx5Sim('createPpt', '병 옆 ↕ 손잡이로 양을 고르고, 두 병을 저울에 올린 뒤 한 병을 들어 다른 병에 부어요. 빈 병도 다시 저울에 올려요.'), 'sim-rx-egg': rx5Sim('createEgg', '뚜껑을 끌어 병에 닫거나 저울 위에 두고, 병을 옆으로 끌어 기울여요. 닫고 한 번, 열고 한 번 해 봐요.'), 'sim-rx-neut': rx5Sim('createNeut', '병을 옆으로 끌어 기울여 두 용액을 섞고, 색과 저울 숫자를 봐요.'),
  'sim-rx-box6': rx6Sim('createBox', '메테인 1개와 산소 2개를 상자에 넣고 뚜껑을 닫아요. [결합 끊기]를 누르고 원자를 같은 원소 자리에 붙인 뒤 뚜껑을 열어 봐요.'), 'sim-rx-wool': rx6Sim('createWool', '위에서 「강철 솜만」과 「닫힌 병째」 중 골라요. 토치나 볼록 렌즈를 끌어 강철 솜에 대요. 두 가지 모두 해 봐요.'), 'sim-rx-sugar': rx6Sim('createSugar', '저울 위 각설탕을 끌어 비커 물에 넣고, 설탕 입자 수와 저울 숫자를 봐요.'),
  'sim-rx-heat10': rx10Sim('createLab', '위에서 물질을 골라요. 숟가락을 병에 넣었다 꺼내 입구에 대고, 플라스크를 좌우로 끌어 흔들어요. 손을 끌어 플라스크에 대 봐요.'),
  'sim-rx-pack11': rx11Sim('createPack', '숟가락을 병에 넣었다 꺼내 큰 지퍼 백 입구에 대요. 물이 든 작은 지퍼 백을 끌어 넣고, 큰 지퍼 백을 누르고 있어요. 팔을 끌어 대 봐요. 처음으로를 눌러 양을 바꿔 다시 해요.'),
  'sim-rx-life11': rx11Sim('createLife', '가스레인지: 손잡이를 끌어 불을 켜요. 빵 반죽: 가열 장치를 반죽 아래에 대고, 기포가 생기면 멀리 떼 봐요.'),
  'sim-rx-cu7': rx7Sim('createCu', '약숟가락을 병에 잠시 넣어 구리를 뜨고 접시에 담아요. 접시를 삼발이로, 가열 장치를 아래로 끌어요. 재고, 다시 가열해 또 재요. 표의 ?를 눌러요.'), 'sim-rx-mg7': rx7Sim('createMg', '왼쪽 점을 눌러 값을 읽고, 산소 질량만큼 오른쪽 ↕ 점을 끌어 올린 뒤 [확인하기]를 눌러요.'),
  'sim-rx-scale8': rx8Sim('createScale', '위에서 저울을 고르고, 원자 통의 원자를 끌어 오른쪽 접시에 하나씩 올려요. 세 가지 모두 해 봐요.'), 'sim-rx-water8': rx8Sim('createWater', '수소·산소 분자를 원하는 만큼 상자에 넣고 [반응시키기]를 눌러요. [비우고 다시]로 수를 바꿔 여러 번 해 봐요.'), 'sim-rx-crystal8': rx8Sim('createCrystal', '구리·산소 입자를 끌어 점선 자리에 채우고 [더 크게]를 눌러요. 산화 마그네슘과 [전하 보기]도 해 봐요.'), 'sim-rx-salt8': rx8Sim('createSalt', '숟가락을 끌어 비커에 소금을 한 숟가락씩 넣어요. 두 비를 비교해요.'),
  'sim-wx-probe': wxSim(1, 'createProbe', '그래프에 예상 선을 그려도 좋아요. 풍선을 위로 끌어 올리고, 터지면 로켓을 끌어 올려요. 다 재면 그래프가 꺾이는 곳 3곳을 눌러요.'), 'sim-wx-layer': wxSim(1, 'createLayers', '현상 카드를 끌어 알맞은 층에 놓아요. 틀리면 힌트가 나와요.'),
  'sim-wx-cup': wxSim(2, 'createCup', '등을 좌우로 끌어 거리를 정하고 [등 켜기]를 눌러요. 온도가 더 오르지 않을 때까지 지켜본 뒤 [새 실험]으로 거리를 바꿔 다시 해요.'), 'sim-wx-mark': wxSim(2, 'createMark', '노란 손잡이를 끌어 온도가 일정해지기 시작하는 때에 맞추고 [확인하기]를 눌러요.'),
  'sim-wx-trend': wxSim(4, 'createTrend', '위 단추로 자료를 고르고, 그래프 위에서 끌어 자로 추세선을 그어요. 세 자료 모두 해 봐요.'), 'sim-wx-gh': wxSim(4, 'createGreenhouse', '공장이나 자동차에서 온실 기체를 끌어 대기에 넣어요. 숲으로 끌면 빠져요. 들어옴·나감과 온도를 봐요.'), 'sim-wx-dis': wxSim(4, 'createDisaster', '가운데 「지구 평균 기온 상승」에서 끌어 재난 카드로 선을 이어요. 관계없는 카드도 있어요.'),
  'sim-wx-warm': wxSim(9, 'createWarm', '노란 테두리 내 물방울을 끌어 둘레의 작은 물방울과 부딪치게 해요. 손을 떼면 떨어지는지 봐요. 몇 개를 합쳐야 땅까지 떨어지는지 세어요.'), 'sim-wx-cold': wxSim(9, 'createCold', '보관함의 얼음 알갱이를 끌어 구름 속 세 층에 하나씩 놓아 봐요. 어느 층에서 커지는지, 커진 알갱이가 어떻게 되는지 봐요.'),
  'sim-wx-melt': wxSim(9, 'createMelt', '주황 손잡이로 0 ℃ 높이를 위아래로 끌어요. 떨어지는 얼음 알갱이가 어디서 녹는지, 마을 창밖에 무엇이 내리는지 봐요.'), 'sim-wx-order': wxSim(9, 'createOrder', '카드를 끌어 병합설과 빙정설 칸에 차례대로 놓아요. 틀리면 힌트가 나와요.'), 'sim-wx-hail': wxSim(9, 'createHail', '노란 손잡이로 상승 기류 세기를 정하고 얼음 알갱이를 지켜봐요. 몇 번 오르내리는지, 땅에 무엇이 떨어지는지 봐요.'),
  'sim-wx-stay': wxSim(11, 'createStay', '흰 공기 덩어리를 끌어 대륙이나 바다, 북쪽이나 남쪽에 놓고 잠시 머물게 해요. 공기의 기온과 습도가 어떻게 바뀌는지 봐요. 네 곳을 모두 해 봐요.'), 'sim-wx-season': wxSim(11, 'createSeason', '오른쪽 달 바퀴의 손잡이를 끌어 달을 바꿔요. 서울과 동해안 날씨, 가장 센 기단이 어떻게 바뀌는지 봐요. 네 계절을 모두 찾아요.'),
  'sim-wx-press': wxSim(13, 'createPress', '오른쪽 그래프 가운데의 주황 손잡이를 위아래로 끌어 가운데 기압을 바꿔요. 주위보다 낮게도, 높게도 해 보고 공기 움직임과 구름을 비교해요.'), 'sim-wx-sheet': wxSim(13, 'createSheet', '투명한 일기도를 끌어 위성 사진에 딱 맞게 겹쳐요. 그다음 A~D 동그라미를 눌러 기압과 하늘을 기록해요.'), 'sim-wx-pass': wxSim(13, 'createPass', '지도의 「저」를 끌어 동쪽으로 보내요. 우리 마을 하늘과 기온 기록이 어떻게 바뀌는지 봐요. 저기압이 마을을 다 지나갈 때까지 보내요.'),
  'sim-st-perfume': stSim(1, 'createPerfume', '향수 병을 끌어 거름종이에 뿌려요. 저울을 햇빛과 그늘로 끌어 옮기며 숫자가 줄어드는 빠르기를 비교해요. 돋보기를 종이 위에 놓고 입자를 살펴봐요.'),
  'sim-st-popcorn': stSim(2, 'createPopcorn', '팝콘 통을 끌어 교실에 놓고 [뚜껑 열기]를 눌러요. [처음으로] 뒤 통 자리를 바꾸거나 창문·문을 열어 다시 해 보고, 쌓인 기록을 비교해요.'),
  'sim-st-media': stSim(2, 'createMedia', '위에서 물·공기·진공을 고르고, 스포이트나 향 병을 끌어 통 안에 놓아요. 6초 동안 퍼진 폭을 세 통에서 비교해요.'),
  'sim-st-pour': stSim(3, 'createPour', '얼음·물·공기·소금 가루를 끌어 컵·긴 통·넓은 그릇에 놓아요. 놓은 뒤 모양과 부피가 어떻게 되었는지 기록을 비교해요.'),
  'sim-st-lens': stSim(3, 'createLens', '돋보기를 끌어 얼음·물·풍선 속 공기 위에 놓아요. 입자 모형에서 거리·배열·움직임을 비교해요.'),
  'sim-st-draw': stSim(3, 'createDraw', '빈 용기 세 칸에 같은 입자 12개씩을 놓아 입자 모형을 그리고 [확인하기]를 눌러요.'),
  'sim-st-map': stSim(4, 'createMap', '시료를 끌어 고체·액체·기체 칸으로 옮겨요. 놓은 뒤 변화 이름과 입자 모형이 어떻게 달라지는지 기록을 비교해요.'),
  'sim-st-sort': stSim(4, 'createSort', '생활 속 사례 카드를 끌어 알맞은 이름 상자에 놓아요. 놓은 뒤 맞는지 기록이 나와요.'),
  'sim-st-dry': stSim(5, 'createDry', '드라이아이스를 끌어 봉지에 넣어요. 저울의 숫자와 봉지, 입자 모형이 시간이 지나며 어떻게 되는지 기록이 나와요.'),
  'sim-st-heat': stSim(6, 'createHeat', '얼음 컵을 끌어 뜨거운 물에 넣어요. 온도 센서의 숫자와 그래프, 입자 모형, 받은 열의 쓰임이 시간에 따라 어떻게 달라지는지 기록이 나와요.'),
  'sim-st-curve': stSim(6, 'createCurve', '이름 카드를 끌어 가열 곡선의 알맞은 구간에 놓아요. 맞게 놓으면 기록이 쌓여요.'),
  'sim-st-cool': stSim(7, 'createCool', '시험관을 끌어 공기 중 스탠드에 걸어요. 온도 센서의 숫자와 그래프, 입자 모형, 밖으로 나간 열의 출처가 시간에 따라 어떻게 달라지는지 기록이 나와요.'),
  'sim-st-ccurve': stSim(7, 'createCurve', '이름 카드를 끌어 냉각 곡선의 알맞은 구간에 놓아요. 맞게 놓으면 기록이 쌓여요.'),
  'sim-st-hsort': stSim(7, 'createSort', '상태 변화 카드를 끌어 「열 흡수」「열 방출」 상자에 놓아요. 맞게 놓으면 기록이 쌓여요.'),
  'sim-st-use': stSim(8, 'createUse', '온도 센서를 끌어 도시락 가방·한여름 선로·이글루·찬 접시 가운데 한 곳에 놓아요. 놓은 뒤 주위 온도 그래프와 물 입자 모형, 열의 출입이 시간에 따라 어떻게 달라지는지 기록이 나와요.'),
  'sim-st-case': stSim(8, 'createCase', '생활 속 사례 카드를 끌어 「열을 흡수해요」「열을 방출해요」 상자에 놓아요. 맞게 놓으면 기록이 쌓여요.'),
  'sim-st-vol': stSim(5, 'createVol', '시료를 끌어 고체·액체·기체 칸으로 옮겨요. 놓은 뒤 부피와 질량 기록이 나와요.'),
  'sim-oc-sort': ocSim(1, 'createSort', '위에서 기준(상태·맛·있는 곳)을 고르고, 물 카드 다섯 장을 알맞은 상자에 끌어 넣은 뒤 [확인하기]를 눌러요. 기준을 바꿔 다시 해 봐요.'),
  'sim-oc-drops': ocSim(1, 'createDrops', '노란 손잡이 ①②③을 끌어 1만 방울을 네 가지로 나눠 예상하고 [정답 보기]를 눌러요. [담수만 크게 보기]도 눌러 봐요.'),
  'sim-oc-ground': ocSim(1, 'createGround', '돋보기를 끌어 단면 여러 곳에 놓고, 오른쪽 큰 원에서 무엇이 보이는지 봐요. 다섯 곳 이상 들여다봐요.'),
  'sim-oc-uses': ocSim(2, 'createUses', '아래 물 카드를 끌어 마을의 쓰는 곳에 놓아요. 놓으면 쓰이는지 바로 기록이 나와요. 해수도 꼭 놓아 봐요.'),
  'sim-oc-well': ocSim(2, 'createWell', '위에서 비와 땅 표면을 고르고, 노란 펌프 손잡이를 위로 끌어 퍼 올릴 양을 정한 뒤 [10년 흐르게 하기]를 눌러요. 조건을 바꿔 세 번 이상 해 봐요.'),
  'sim-oc-sst': ocSim(3, 'createSST', '노란 수온계를 끌어 바다 위에 놓아요. 저위도·중위도·고위도 바다를 모두 다섯 곳 넘게 재요.'),
  'sim-oc-beam': ocSim(3, 'createBeam', '손잡이를 위아래로 끌어 햇빛 다발을 옮기고 손을 떼요. 적도, 중위도, 고위도를 모두 비춰 봐요.'),
  'sim-oc-dive': ocSim(3, 'createDive', '수온계를 아래로 끌어 여러 깊이의 수온을 재고, [층 나누기]로 경계선 두 개를 놓아 [확인하기]를 눌러요.'),
  'sim-oc-spill': ocSim(2, 'createSpill', '오염 물질 통을 끌어 하천에 한 번, 땅 위에 한 번 놓아요. 퍼지는 빠르기와 남아 있는 시간을 비교해요.'),
  'sim-oc-tank': ocSim(4, 'createTank', '선풍기를 끌어 B 수조와의 거리를 정하고 [등 켜기]를 눌러요. 10분 실험이 끝나면 [처음으로]를 누르고 바람 세기를 바꿔 다시 해요.'),
  'sim-oc-season': ocSim(4, 'createSeason', '해와 바람 화살표 끝을 끌어 [기록하기]를 눌러요. 두 번 기록한 뒤 [동해 자료 보기]를 켜고 여름과 겨울 동해를 만들어 봐요.'),
  'sim-oc-dish': ocSim(5, 'createDish', '바닷물 병을 끌어 증발 접시에 붓고, 노란 불 손잡이를 밀어 물을 증발시켜요. 끝나면 [처음으로]를 누르고 다른 병으로 해 봐요.'),
  'sim-oc-box': ocSim(5, 'createBox', '해·비구름·강 수문·빙하를 끌어 보고 [기록하기]를 눌러요. 염분이 높은 바다, 평균 근처 바다, 낮은 바다를 모두 만들어 봐요.'),
  'sim-oc-lat': ocSim(5, 'createLat', '노란 위도 자를 위아래로 끌어 증발량과 강수량을 읽고 [이 위도 기록하기]를 눌러요. 적도 근처, 위도 20~30°, 50° 넘는 곳을 기록한 뒤 [염분 지도 보기]를 눌러요.'),
  'sim-oc-seas': ocSim(6, 'createSeas', '노란 측정기를 끌어 관측소에 놓으면 표에 수온과 염분이 적혀요. 아홉 곳을 모두 잰 뒤 [바다별로 비교하기], [주변 지형 보기]를 눌러요.'),
  'sim-oc-river': ocSim(6, 'createRiver', '오른쪽 수문 손잡이로 강물 양을 바꾸고, 측정기를 하구 근처와 먼바다에 놓아 [기록하기]를 눌러요. 세 번 넘게 기록하면 [염분 색 보기]를 눌러요.'),
  'sim-oc-fan': ocSim(7, 'createFan', '선풍기를 끌어 수조 둘레에 놓고 [바람 켜기]를 눌러요. 선풍기 자리를 바꾸고, 바람을 꺼 보고, 벽돌(육지)도 넣어 봐요.'),
  'sim-oc-gyre': ocSim(7, 'createGyre', '노란 손잡이 두 개를 옆으로 끌어 바람을 불어요. 바닷물이 돌기 시작하면 [기록하기]를 눌러요. 바람을 바꿔 세 번 넘게 기록한 뒤 [실제 바람과 해류 보기]를 눌러요.'),
  'sim-oc-warm': ocSim(7, 'createWarm', '수온계를 끌어 서쪽(일본 근처)과 동쪽(북아메리카 근처)을 같은 위도에서 재고 [기록하기]를 눌러요. [수온 지도 보기] 뒤에 「난류」「한류」 카드를 해류에 붙여요.'),
  'sim-oc-carry': ocSim(8, 'createCarry', '노란 바람 손잡이를 옆으로 끌어 바람(해류)의 세기를 바꿔요. 수온이 변하면 [기록하기]를 눌러요. 바람 없음과 센 바람을 포함해 세 번 넘게 기록한 뒤 [기록 비교하기]를 눌러요.'),
  'sim-oc-drift': ocSim(8, 'createDrift', '쓰레기를 끌어 바다 위 여러 곳에 띄우고 흘러가는 길을 봐요. 세 개 넘게 띄운 뒤 [관측 자료 보기]를 누르고, 수거 장치를 놓을 자리를 골라요.'),
  'sim-pr-water': prSim(1, 'createWater', '노란 손잡이로 물의 양을 정하고, 플라스크를 끌어 전자저울·눈금실린더·가열 장치에 놓아요. 물의 양을 바꿔 다시 재고 기록을 비교해요.'),
  'sim-pr-iron': prSim(1, 'createIron', '조각을 끌어 전자저울과 물이 든 눈금실린더에 넣어요. 질량과 부피를 모두 재면 1 cm³당 질량이 표와 그래프에 나와요.'),
  'sim-pr-float': prSim(1, 'createFloat', '물체를 끌어 수조의 물에 넣어요. 식용유 병도 끌어 부어 보고, 기록의 질량·부피와 결과를 비교해요.'),
  'sim-pr-stir': prSim(2, 'createStir', '황산 구리(Ⅱ)·흙 숟가락을 끌어 비커에 넣고, 유리 막대를 끌어 한 비커만 저어 봐요. 더 녹지 않을 때까지 넣고 돋보기 원도 봐요.'),
  'sim-pr-cool': prSim(2, 'createCool', '시험관을 끌어 물중탕에 넣어 모두 녹이고 식히는 곳으로 옮겨요. 흰색 고체가 보이면 그 시험관을 눌러요.'),
  'sim-pr-curve': prSim(2, 'createCurve', '물질 카드를 끌어 물 100 g 비커에 넣고, 온도 손잡이를 끌어 곡선을 그려요. 다른 물질도 그려 비교해요.'),
  'sim-pr-fizz': prSim(3, 'createFizz', '탄산수 시험관을 끌어 얼음물·실온 물·따뜻한 물에 넣고 10초 동안 생기는 기포를 비교해요. 돋보기 원의 입자도 봐요.'),
  'sim-pr-syringe': prSim(3, 'createSyringe', '끝을 막은 주사기의 손잡이를 위아래로 끌어 피스톤을 당기고 눌러 봐요. 압력과 물속 이산화 탄소 입자 수를 비교해요.'),
  'sim-pr-melt': prSim(4, 'createMelt', '시험관을 끌어 뜨거운 물중탕에 넣고 그래프의 평평한 구간을 찾아요. 다 녹으면 찬물로 옮겨 굳는 온도도 재요. 양이 다른 시험관과 비교해요.'),
  'sim-pr-boil': prSim(4, 'createBoil', '에탄올 플라스크를 끌어 물중탕에 넣어요. 끓기 시작하면 불 세기 손잡이를 끌어 바꿔 보고, 기포 수와 온도를 비교해요.'),
  'sim-pr-mount': prSim(4, 'createMount', '냄비를 눌러 불을 켜고 산비탈 위아래로 끌어요. 물이 끓으면 잠시 두어 기록하고, 압력솥 뚜껑도 덮어 봐요.'),
  'sim-pr-state': prSim(4, 'createState', '온도 손잡이를 위아래로 끌거나 실온·체온 단추를 눌러 여섯 물질의 상태를 봐요.'),
  'sim-pr-sort': prSim(5, 'createSort', '물질 카드를 눌러 특성 자료를 조사하고, 끌어서 순물질·혼합물 상자에 넣은 뒤 [확인하기]를 눌러요. 돌아온 카드는 자료를 다시 봐요.'),
  'sim-pr-lens': prSim(5, 'createLens', '돋보기를 끌어 소금물·흙탕물·공기·화강암의 여러 곳에 놓고, 곳마다 섞인 비율이 같은지 비교해요.'),
  'sim-pr-egg': prSim(5, 'createEgg', '소금 숟가락을 끌어 비커에 넣고 밀도와 달걀을 봐요. 달걀이 뜨면 물 비커를 끌어 부어도 봐요.'),
  'sim-pr-salt': prSim(5, 'createSalt', '물 비커와 소금물 비커를 끌어 가열 장치에 올리고, 끓는 동안의 온도를 크게 보기 그래프에서 비교해요.'),
  'sim-pr-funnel': prSim(6, 'createFunnel', '마개를 끌어 빼고 병을 끌어 깔때기에 부어요. 층이 생기면 꼭지를 옆으로 끌어 열고, 비커를 바꿔 가며 받아요. 물과 에탄올도 부어 봐요.'),
  'sim-pr-plastic': prSim(6, 'createPlastic', '조각 봉지를 끌어 비커에 넣고, 뜬 조각은 뜰채로 건져 그릇에 담아요. 소금 숟가락이나 에탄올 병을 끌어 넣어 액체의 밀도를 바꿔 봐요.'),
  'sim-pr-still': prSim(7, 'createStill', '플라스크를 끌어 가열 장치에 올리고 끓임쪽을 넣은 뒤 불 세기 손잡이를 끌어요. 시험관이 차면 빈 시험관을 찬물 비커로 끌어 바꿔요. 순물질 플라스크도 끓여 그래프를 비교해요.'),
  'sim-pr-liquate': prSim(7, 'createLiquate', '혼합물 봉지를 끌어 기울어진 판에 붓고, 가열 장치 손잡이로 온도를 바꿔요. 녹아 흐르는 것이 모이면 컵을 끌어 바꿔 받아요.'),
  'sim-pr-design': prSim(8, 'createDesign', '위 선반의 도구를 끌어 그릇에 놓고, 노란 기울이기 손잡이를 끌어 따라요. 증발 접시는 불 세기 손잡이로 데워요. 카놀라유·녹말·소금을 각각 모아 봐요.'),
  'sim-pr-recry': prSim(6, 'createRecry', '혼합물 접시를 비커로 끌어 넣고, 비커를 물중탕·얼음물로 옮겨 녹이고 식혀요. 결정이 생기면 거름 장치로 끌어 걸러요.'),
  'sim-wx-layers': wxSim(14, 'createLayers', '지도 가운데 노란 칸막이를 좌우로 끌어 일기도와 위성·레이더 영상을 겹쳐요. 위 단추로 오른쪽 자료를 바꿔요. 노란 관측 핀을 도시에 놓고 기압·구름·비를 모두 읽은 뒤 맑음·흐림·비를 골라요. 세 곳 이상!'),
  'sim-wx-ftank': wxSim(12, 'createTank', '주황 손잡이를 위아래로 끌어 두 물의 온도를 정하고, 가운데 칸막이를 위로 끌어 빼요. 파란 찬물이 어디로 가는지 봐요. 온도 차를 바꿔 다시 해 봐요.'), 'sim-wx-front': wxSim(12, 'createFront', '위 단추로 찬 공기나 따뜻한 공기가 밀고 들어올 때를 고르고, 손잡이를 끌어 공기를 밀어요. 마을 A·B를 모두 지나게 하고 비가 온 때와 넓이, 기온을 비교해요.'), 'sim-wx-occ': wxSim(12, 'createOcc', '따라잡기에서는 한랭 전선을 온난 전선까지 밀고, 힘겨루기에서는 두 화살표 끝을 끌어 미는 힘을 비슷하게 맞춰요. 폐색 전선과 정체 전선을 모두 만들어요.'),
  'sim-wx-hemi': wxSim(10, 'createHemi', '초록 손잡이를 끌어 주사기로 반구 안 공기를 빼요. 노란 손을 오른쪽으로 끌어 반구를 떼요. 보라 ↻를 끌어 장치를 돌린 뒤 다시 해 봐요.'), 'sim-wx-baro': wxSim(10, 'createBaro', '관 아래 손가락을 끌어 떼서 수은 기둥을 만들어요. 주황 위치 표시를 끌어 산을 오르내리며 수은 기둥 높이를 재요. 관 끝을 끌어 기울여도 봐요.'), 'sim-wx-tank': wxSim(10, 'createTank', '등 켜기를 누르고 모래와 물의 온도를 봐요. 10분쯤 지나면 바람막이를 위로 끌어 빼고 향 연기가 어디로 가는지 봐요.'), 'sim-wx-coast': wxSim(10, 'createCoast', '위쪽 해를 좌우로 끌어 시각을 바꿔요. 손을 떼면 지금 부는 바람의 이름을 골라요. 해풍과 육풍을 모두 찾아요.'),
  'sim-wx-beam': wxSim(6, 'createBeam', '노란 손잡이로 햇빛 다발을 위아래로 끌어요. 같은 햇빛이 비추는 땅 넓이와 땅 한 칸이 받는 에너지를 적도와 비교해요.'), 'sim-wx-lat': wxSim(6, 'createLat', '빨간 핀을 적도에서 북극까지 끌어 옮겨요. 점이 모이면 초록 경계선을 끌어 흡수 = 방출인 곳에 놓아요.'), 'sim-wx-carry': wxSim(6, 'createCarry', '왼쪽 위 대순환 스위치를 눌러 껐다 켜요. 저위도·고위도 온도와 온도 차가 어떻게 변하다 멈추는지 지켜봐요.'),
  'sim-wx-bottle': wxSim(8, 'createBottle', '주황 손잡이를 아래로 끌어 여러 번 눌러요. 뚜껑 손잡이를 옆으로 끌어 열고 온도계와 병 속을 봐요. 향 연기를 넣고 다시 해요.'), 'sim-wx-parcel': wxSim(8, 'createParcel', '공기 덩어리를 위로 끌어 올려요. 기온·이슬점·부피를 보고, 구름이 생기면 다시 내려도 봐요. 위 단추로 공기 B로 바꿔 비교해요.'), 'sim-wx-shape': wxSim(8, 'createShape', '오른쪽 주황 화살표 끝을 위아래로 끌어 상승 기류 세기를 바꿔요. 약할 때와 강할 때 구름 모양을 비교해요.'),
  'sim-wx-sail': wxSim(5, 'createSail', '배를 위아래(남북)로 끌어 위도를 골라요. 바람이 배를 동서로 밀어요. 아메리카에 갔다가 출발한 항구 쪽으로 돌아와요.'), 'sim-wx-cell': wxSim(5, 'createCell', '오른쪽 대기 속을 눌러 연기를 놓아요. 어디서 올라가고 내려오는지, 땅 가까이에서는 어느 쪽으로 가는지 봐요.'),
  'sim-wx-green': wxSim(3, 'createGreen', '보관함의 대기를 끌어 씌우고 지표 온도가 멈출 때까지 기다려요. 그다음 대기를 끌어 보관함으로 걷어요.'), 'sim-wx-budget': wxSim(3, 'createBudget', '숫자 카드 30·20·50·70을 끌어 알맞은 칸에 놓아요. 틀리면 힌트가 나와요.'),
  'sim-wx-flask': wxSim(7, 'createFlask', '[마개 닫기]를 누르고 기다린 뒤 [분자 보기]를 눌러요. 플라스크를 끌어 찬물에 넣었다가 드라이어 앞으로 옮겨요.'), 'sim-wx-dew': wxSim(7, 'createDew', '주황 공기 점을 왼쪽으로 끌어 식히고, 위로 끌어 수증기를 더해요. 물방울이 생기기 시작하는 온도를 두 번 이상 기록해요.'), 'sim-wx-day': wxSim(7, 'createDay', '해를 좌우로 끌어 0시부터 24시까지 옮겨요. [비 오는 날로]를 눌러 한 번 더 해요.'),
  'sim-rx-gas9': rx9Sim('createGas', '주사기 밀대를 끌어 수소·산소 부피를 정하고 [기체 넣기], [점화하기]. 피스톤 눈금을 읽고 표의 ?를 눌러요.'), 'sim-rx-box9': rx9Sim('createBox', '맨 앞 상자 위 ↕ 손잡이로 상자 크기를 바꾸고 [반응시키기]. 상자마다 분자 수를 비교해요.'), 'sim-rx-sw9': rx9Sim('createSw', '위에서 반응을 고르고, 노란 화살표를 끌어 반응 후 부피를 예상한 뒤 [점화하기]를 눌러요.'),
  ...GAS_SIMS,
};
