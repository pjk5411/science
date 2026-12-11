// 기체의 성질 단원 · 학생 기기에서 직접 조작하는 시뮬레이션
import './doll-core.js?v=20261211g6';
// 각 함수는 (문항, 그릴 곳, 지난번 답)을 받아서 화면을 그리고, 「제출」 때 보낼 값을 돌려주는 함수를 돌려줍니다.
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const R = '#d93025', B = '#1a73e8', G = '#1e8e3e', O = '#FF9F0A', GR = '#5f6368';
function mission(it) { return '<div class="mission">미션 : ' + esc(it.target.text) + '</div>'; }
function slider(id, label, min, max, step) {
  return '<div class="ro"><span>' + label + '</span><span id="' + id + 'O"></span></div><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '">';
}
function arrow(x1, y1, x2, y2, c, w) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return '';
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(16, L * .6), bx = x2 - ux * h, by = y2 - uy * h;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + c + '" stroke-width="' + (w || 6) + '" stroke-linecap="round"/>' +
    '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * 10) + ',' + (by + ux * 10) + ' ' + (bx + uy * 10) + ',' + (by - ux * 10) + '" fill="' + c + '"/>';
}
function text(x, y, t, c, s, a) { return '<text x="' + x + '" y="' + y + '" fill="' + (c || '#1d1d1f') + '" font-size="' + (s || 22) + '" font-weight="700" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
function chips(name, opts, cur) {
  return '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' + opts.map((o) => '<button class="chip' + (o === cur ? ' sel' : '') + '" data-g="' + name + '" data-o="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
}
/* 장면이 화면에 있는 동안만 도는 애니메이션 */
function anim(el, fn) { let rf = 0; const loop = (t) => { if (!el.isConnected) return; fn(t); rf = requestAnimationFrame(loop); }; rf = requestAnimationFrame(loop); }
/* 상자 속 입자 (그림용) */
function box(n, sp) { return Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 6.283, k: .7 + Math.random() * .6 })); }
function moveBox(ps, w, h, sp) { ps.forEach((p) => { p.x += Math.cos(p.a) * sp * p.k / w; p.y += Math.sin(p.a) * sp * p.k / h; if (p.x < 0 || p.x > 1) { p.x = Math.max(0, Math.min(1, p.x)); p.a = Math.PI - p.a; } if (p.y < 0 || p.y > 1) { p.y = Math.max(0, Math.min(1, p.y)); p.a = -p.a; } }); }

/* 입자 상자(그림 좌표 px) : 속도 벡터로 움직이고, 움직이는 벽(피스톤)과 탄성 충돌한다(v' = 2u - v).
   속력은 천천히 처음 값(온도)으로 되돌아가므로 부피를 줄이면 잠깐 빨라지고, 늘리면 느려진다 */
function PG(b, n, v, r, rel) {
  const g = { b: b.slice(), pb: b.slice(), p: [], v, r, rel: rel == null ? .006 : rel };
  g.set = (m) => { while (g.p.length < m) { const a = Math.random() * 6.283, k = .8 + Math.random() * .4; g.p.push({ x: g.b[0] + r + Math.random() * (g.b[2] - g.b[0] - 2 * r), y: g.b[1] + r + Math.random() * (g.b[3] - g.b[1] - 2 * r), vx: Math.cos(a) * g.v * k, vy: Math.sin(a) * g.v * k, k }); } g.p.length = m; };
  g.step = () => {
    const B = g.b, P = g.pb, u = [0, 1, 2, 3].map((i) => cl(B[i] - P[i], -5, 5)); g.pb = B.slice();
    g.p.forEach((q) => {
      q.x += q.vx; q.y += q.vy;
      if (q.x < B[0] + r) { q.x = B[0] + r; if (q.vx < u[0]) q.vx = 2 * u[0] - q.vx; }
      if (q.x > B[2] - r) { q.x = B[2] - r; if (q.vx > u[2]) q.vx = 2 * u[2] - q.vx; }
      if (q.y < B[1] + r) { q.y = B[1] + r; if (q.vy < u[1]) q.vy = 2 * u[1] - q.vy; }
      if (q.y > B[3] - r) { q.y = B[3] - r; if (q.vy > u[3]) q.vy = 2 * u[3] - q.vy; }
      const tg = g.v * q.k; let sp = Math.hypot(q.vx, q.vy) || 1e-6; if (sp > tg * 2.6) { q.vx *= tg * 2.6 / sp; q.vy *= tg * 2.6 / sp; sp = tg * 2.6; }
      const f = 1 + (tg / sp - 1) * g.rel; q.vx *= f; q.vy *= f; });
  };
  g.svg = (col, op) => g.p.map((q) => '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) + '" r="' + r + '" fill="' + col + '"' + (op ? ' opacity="' + op + '"' : '') + '/>').join('');
  g.set(n); return g;
}
/* 용기 + 피스톤 한 몸(판·막대·손잡이) : dir 'v' = 위가 열린 세로 용기, 'h' = 오른쪽이 열린 가로 용기 */
function cylS(b, dir, o) {
  o = o || {}; const [x0, y0, x1, y1] = b, c = o.c || '#8e8e93', w = o.w || 3, fl = o.fill || '#f1f6fb', ex = o.ext == null ? 0 : o.ext;
  return dir === 'v'
    ? '<rect x="' + x0 + '" y="' + (y0 - ex) + '" width="' + (x1 - x0) + '" height="' + (y1 - y0 + ex) + '" fill="' + fl + '"/><path d="M' + x0 + ' ' + (y0 - ex) + ' V' + y1 + ' H' + x1 + ' V' + (y0 - ex) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"/>'
    : '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0 + ex) + '" height="' + (y1 - y0) + '" fill="' + fl + '"/><path d="M' + (x1 + ex) + ' ' + y0 + ' H' + x0 + ' V' + y1 + ' H' + (x1 + ex) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"/>';
}
function pistS(b, dir, p, o) {
  o = o || {}; const [x0, y0, x1, y1] = b, rod = o.rod == null ? 60 : o.rod, t = 14, hw = o.hw || 60, col = O;
  if (dir === 'v') { const cx = (x0 + x1) / 2;
    return '<rect x="' + (cx - 4) + '" y="' + (p - rod) + '" width="8" height="' + (rod - t + 2) + '" fill="#b9b9c0"/><rect x="' + (cx - hw / 2) + '" y="' + (p - rod - 12) + '" width="' + hw + '" height="12" rx="6" fill="#e5e5ea" stroke="#8e8e93" stroke-width="2"/><rect x="' + (x0 + 2) + '" y="' + (p - t) + '" width="' + (x1 - x0 - 4) + '" height="' + t + '" rx="2" fill="' + col + '"/><rect x="' + (x0 + 2) + '" y="' + (p - t) + '" width="' + (x1 - x0 - 4) + '" height="3" fill="rgba(255,255,255,.4)"/>'; }
  const cy = (y0 + y1) / 2;
  return '<rect x="' + (p + t - 2) + '" y="' + (cy - 4) + '" width="' + (rod - t + 2) + '" height="8" fill="#b9b9c0"/><rect x="' + (p + rod) + '" y="' + (cy - hw / 2) + '" width="12" height="' + hw + '" rx="6" fill="#e5e5ea" stroke="#8e8e93" stroke-width="2"/><rect x="' + p + '" y="' + (y0 + 2) + '" width="' + t + '" height="' + (y1 - y0 - 4) + '" rx="2" fill="' + col + '"/><rect x="' + p + '" y="' + (y0 + 2) + '" width="3" height="' + (y1 - y0 - 4) + '" fill="rgba(255,255,255,.4)"/>';
}

/* 끌어서 조작하는 그림 공통 도구 : (보이는 좌표 → 그림 좌표) */
function dragSv(sv, vw, vh, o) {
  const pt = (e) => { const r = sv.getBoundingClientRect(); return { x: (e.clientX - r.left) * vw / r.width, y: (e.clientY - r.top) * vh / r.height }; };
  let on = false; sv.style.touchAction = 'none';
  sv.addEventListener('pointerdown', (e) => { if (o.down(pt(e))) { on = true; try { sv.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); } });
  sv.addEventListener('pointermove', (e) => { if (on) o.move(pt(e)); });
  const up = (e) => { if (on) { on = false; o.up(pt(e)); } };
  sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
}
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
function resetBtn() { return '<div class="row" style="display:flex;gap:8px;margin-top:10px;align-items:center"><button class="chip" id="rs">처음으로</button><span class="mute small" id="hint"></span></div>'; }

/* 1차시 · 스펀지와 벽돌 : 벽돌을 끌어 스펀지 위에 올린다 */
function simPress(it, el, prev) {
  const st = { n: prev ? prev.n : 0, or: prev ? prev.or : '눕히기' }; let d = 0, held = null;
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 430"></svg></div>' +
    '<div class="ro" style="margin-top:8px"><span>놓는 방법</span></div>' + chips('or', ['눕히기', '세우기'], st.or) + resetBtn() +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), cx = 370;
  const dims = () => (st.or === '세우기' ? { w: 34, h: 104 } : { w: 104, h: 34 });
  const tgt = () => Math.min(80, 10 * st.n * (st.or === '세우기' ? 2.6 : 1));
  const tray = () => 3 - st.n - (held ? 1 : 0);
  dragSv(sv, 600, 430, {
    down: (p) => { const { w, h } = dims(), top = 330 + d;
      if (st.n > 0 && Math.abs(p.x - cx) < w / 2 && p.y < top && p.y > top - h * st.n) { st.n--; held = { x: p.x, y: p.y }; return true; }
      if (tray() > 0 && p.x < 130 && p.y > 190 && p.y < 330) { held = { x: p.x, y: p.y }; return true; } return false; },
    move: (p) => { held.x = p.x; held.y = p.y; },
    up: (p) => { const { w } = dims(); if (Math.abs(p.x - cx) < w / 2 + 70 && p.y > 40 && p.y < 380 && st.n < 3) st.n++; held = null; res(); } });
  anim(el, () => {
    d += (tgt() - d) * .12; const { w, h } = dims(), top = 330 + d; let s = '<rect x="150" y="330" width="440" height="90" rx="10" fill="#FFE27A"/>';
    s += '<path d="M' + (cx - w / 2 - 30) + ' 330 Q' + (cx - w / 2) + ' 330 ' + (cx - w / 2) + ' ' + top + ' H' + (cx + w / 2) + ' Q' + (cx + w / 2) + ' 250 ' + (cx + w / 2 + 30) + ' 330 V335 H' + (cx - w / 2 - 30) + 'z" fill="#f5f5f7"/>';
    for (let i = 0; i < st.n; i++) s += '<rect x="' + (cx - w / 2) + '" y="' + (top - h * (i + 1)) + '" width="' + w + '" height="' + h + '" rx="5" fill="#C8553D" stroke="#8c3a28" stroke-width="3"/>';
    if (st.n) s += '<rect x="' + (cx - w / 2) + '" y="' + (top - 3) + '" width="' + w + '" height="6" fill="#1a73e8"/>';
    s += '<rect x="10" y="190" width="120" height="140" rx="10" fill="#eef0f3" stroke="#c7c7cc" stroke-width="3"/>' + text(70, 212, '벽돌 상자', GR, 16);
    for (let i = 0; i < tray(); i++) s += '<rect x="18" y="' + (290 - i * 40) + '" width="104" height="34" rx="5" fill="#C8553D" stroke="#8c3a28" stroke-width="3"/>';
    if (held) s += '<rect x="' + (held.x - w / 2) + '" y="' + (held.y - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#C8553D" stroke="#8c3a28" stroke-width="3" opacity=".92"/>';
    s += text(590, 40, '깊이 ' + (d / 10).toFixed(1) + ' cm', R, 26, 'end') + text(590, 72, '누르는 힘 벽돌 ' + st.n + '개', B, 20, 'end');
    sv.innerHTML = s; });
  function res() { el.querySelector('#hint').textContent = '벽돌을 끌어서 스펀지 위에 올려 보세요';
    el.querySelector('#res').innerHTML = st.n ? '누르는 힘 : 벽돌 <b>' + st.n + '개</b>의 무게 · 닿는 면적 : <b>' + (st.or === '세우기' ? '좁다' : '넓다') + '</b><br><span class="mute small">파란 선 = 스펀지에 닿는 면</span>' : '<span class="mute">아직 벽돌을 올리지 않았어요.</span>'; }
  el.addEventListener('click', (e) => { const b = e.target.closest('.chip[data-g="or"]'); if (b) { st.or = b.dataset.o; el.querySelectorAll('.chip[data-g="or"]').forEach((x) => x.classList.toggle('sel', x === b)); res(); } });
  el.querySelector('#rs').onclick = () => { st.n = 0; st.or = '눕히기'; el.querySelectorAll('.chip[data-g="or"]').forEach((x) => x.classList.toggle('sel', x.dataset.o === '눕히기')); res(); };
  res();
  return () => ({ n: st.n, or: st.or });
}

function handPart(front){var SK='#F2C49B',ED='#B5835C',CR='#C48F66',s='';
  function fing(y,x0,x1,w){var h=w/2,tl=x1;return '<path d="M'+x0+' '+(y-h)+' Q'+((x0+tl)/2)+' '+(y-h-7)+' '+(tl+h*.8)+' '+(y-h+3)+' A'+(h*.92)+' '+h+' 0 0 0 '+(tl+h*.8)+' '+(y+h)+' Q'+((x0+tl)/2)+' '+(y+h+7)+' '+x0+' '+(y+h)+'Z" fill="'+SK+'" stroke="'+ED+'" stroke-width="3" stroke-linejoin="round"/>'
    +[.55,.2].map(function(f){var cx=tl+(x0-tl)*f;return '<path d="M'+cx+' '+(y-h+6)+' Q'+(cx+5)+' '+y+' '+cx+' '+(y+h-6)+'" fill="none" stroke="'+CR+'" stroke-width="2.6" stroke-linecap="round"/>'}).join('')
    +'<path d="M'+(tl+h*.9)+' '+(y-h*.52)+' Q'+(tl+h*.35)+' '+(y-h*.62)+' '+(tl+h*.28)+' '+y+' Q'+(tl+h*.35)+' '+(y+h*.62)+' '+(tl+h*.9)+' '+(y+h*.52)+'Z" fill="#FBE3D2" stroke="#C9966E" stroke-width="1.8"/>'}
  if(!front){/* 손등 + 팔(소매) : 오른쪽 아래로 이어짐 */
    s+='<path d="M60 -92 C140 -100 172 -20 170 60 C168 130 132 162 70 160Z" fill="'+SK+'"/>';
    s+='<path d="M104 116 L156 4 L456 144 L404 256Z" fill="'+SK+'"/><path d="M104 116 L404 256 M156 4 L456 144" stroke="'+ED+'" stroke-width="3" fill="none"/>';
    s+='<path d="M72 -90 C140 -98 172 -20 170 60 C168 130 132 162 70 160" fill="none" stroke="'+ED+'" stroke-width="3"/>';
    s+='<path d="M330 120 L382 8 L496 62 L444 174Z" fill="#48484a"/><path d="M330 120 L382 8" stroke="#636366" stroke-width="5"/>';return s}
  /* 앞쪽 : 엄지(위) + 검지·중지·약지·새끼 (오른쪽 손바닥에서 왼쪽으로 물체를 감싼다) */
  s+=fing(-70,128,-34,31)+fing(-26,134,-84,35)+fing(14,136,-92,36)+fing(54,132,-84,34)+fing(92,124,-52,30);
  return s}
function gripHand(cx, cy, sc, front, mir) { return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + (mir ? -sc : sc) + ' ' + sc + ') rotate(90)">' + handPart(front) + '</g>'; }
/* 2차시 · 가상 압력 센서 : 피스톤 판을 끌어 부피를 바꾼다. 손으로 쥐지 않은 그래프(파랑)와 쥔 그래프(빨강)를 따로 그려 비교 */
function simBoyle(it, el, prev) {
  const st = { V: 20, Vd: 20, recs: prev && prev.recs ? prev.recs.slice() : [], warm: false, T: 20 };
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 290"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="chip" id="bw">주사기 손으로 감싸 쥐기</button></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="chip sel" id="rec">이 값 기록하기</button><button class="chip" id="clr">기록 모두 지우기</button></div>' +
    '<div class="sim" style="margin-top:12px"><svg id="gr" viewBox="0 0 600 360"></svg></div><div id="tb" class="small" style="margin-top:8px"></div>';
  const sv = el.querySelector('#sv'), gr = el.querySelector('#gr'), tb = el.querySelector('#tb');
  /* 센서 값 : 보일 법칙 P = 20/V (온도 일정). 손으로 쥐면 기체 온도가 올라 같은 부피에서도 압력이 커짐 */
  const P = () => (20 / st.Vd) * ((st.T + 273) / 293);
  let shown = P();
  const gB = PG([62, 72, 60 + 20 * 12, 158], 16, 2, 6);
  function draw() {
    /* 몸통·눈금·날개는 고정, 피스톤(고무 헤드 + 막대 + 누름판)은 한 덩어리로 같은 만큼 움직임 */
    st.Vd += (st.V - st.Vd) * .2; if (Math.abs(st.V - st.Vd) < .01) st.Vd = st.V;
    const x0 = 60, mlpx = 12, BW = 21 * mlpx, RL = BW + 10, xp = x0 + st.Vd * mlpx, s = [];
    s.push(text(300, 28, '주사기 속 공기 ' + st.V + ' mL', B, 24) + text(400, 284, '주황색 피스톤 판을 끌어 보세요', GR, 16));
    if (st.warm) s.push(gripHand(x0 + BW / 2, 115, .5, false, true));
    s.push('<rect x="' + x0 + '" y="70" width="' + BW + '" height="90" rx="8" fill="#f1f6fb" stroke="#8e8e93" stroke-width="3"/>');
    for (let v = 0; v <= 20; v++) s.push('<line x1="' + (x0 + v * mlpx) + '" y1="70" x2="' + (x0 + v * mlpx) + '" y2="' + (v % 5 ? 80 : 88) + '" stroke="' + GR + '" stroke-width="2"/>' + (v % 5 || v === 0 ? '' : text(x0 + v * mlpx, 60, v, GR, 14)));
    gB.b = [x0 + 2, 72, xp, 158]; gB.v = 1.9 * Math.sqrt((st.T + 273) / 293); gB.step(); s.push(gB.svg(B, .8));
    s.push('<g><rect x="' + xp + '" y="72" width="10" height="86" rx="3" fill="' + O + '"/><rect x="' + (xp + 10) + '" y="108" width="' + RL + '" height="12" fill="#FFB340"/><rect x="' + (xp + 10 + RL) + '" y="64" width="12" height="100" rx="4" fill="' + O + '"/></g>');
    s.push('<rect x="' + (x0 + BW) + '" y="56" width="8" height="118" rx="3" fill="#8e8e93"/>');
    s.push('<line x1="' + xp + '" y1="44" x2="' + xp + '" y2="70" stroke="' + R + '" stroke-width="3"/>');
    s.push('<rect x="20" y="102" width="40" height="24" fill="' + GR + '"/><rect x="0" y="180" width="200" height="90" rx="12" fill="#1d1d1f"/>' + text(100, 208, '압력 센서', '#a1a1a6', 16) + '<line x1="40" y1="126" x2="40" y2="180" stroke="' + GR + '" stroke-width="5"/>');
    s.push(text(100, 252, shown.toFixed(2) + ' 기압', '#30d158', 30));
    if (st.warm) s.push(gripHand(x0 + BW / 2, 115, .5, true, true) + text(470, 215, '손으로 감싸 쥐는 중', R, 18));
    s.push(text(470, 252, '주사기 속 기체 온도 ' + st.T.toFixed(1) + ' °C', st.T > 21 ? R : GR, 18));
    sv.innerHTML = s.join('');
  }
  function graph() {
    const ox = 70, oy = 300, sx = 60, sy = 300, s = [];
    s.push('<path d="M' + ox + ' 40 V' + oy + ' H575" fill="none" stroke="' + GR + '" stroke-width="3"/>' + text(585, 352, '부피(mL)', GR, 16, 'end') + text(40, 26, '압력(기압)', GR, 16, 'start'));
    for (let v = 12; v <= 20; v++) s.push(text(ox + (v - 12) * sx, oy + 22, v, GR, 14));
    for (let p = 1; p <= 1.81; p += .2) s.push('<line x1="' + (ox - 6) + '" y1="' + (oy - (p - 1) * sy) + '" x2="' + ox + '" y2="' + (oy - (p - 1) * sy) + '" stroke="' + GR + '"/>' + text(ox - 10, oy - (p - 1) * sy + 5, p.toFixed(1), GR, 14, 'end'));
    [[0, B], [1, R]].forEach(([f, c]) => {
      const pts = st.recs.filter((r) => r[2] === f).sort((a, b) => a[0] - b[0]);
      const xy = (r) => (ox + (r[0] - 12) * sx) + ',' + (oy - (Math.min(1.85, r[1]) - 1) * sy);
      if (pts.length > 1) s.push('<polyline points="' + pts.map(xy).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="3"' + (f ? ' stroke-dasharray="8 5"' : '') + '/>');
      pts.forEach((r) => { const [x, y] = xy(r).split(','); s.push(f ? '<rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="14" height="14" fill="' + c + '"/>' : '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + c + '"/>'); });
    });
    s.push('<circle cx="380" cy="60" r="7" fill="' + B + '"/>' + text(394, 66, '손으로 쥐지 않음', B, 16, 'start') + '<rect x="373" y="80" width="14" height="14" fill="' + R + '"/>' + text(394, 93, '손으로 쥐고 잼', R, 16, 'start'));
    gr.innerHTML = s.join('');
    const row = (f) => st.recs.filter((r) => r[2] === f).sort((a, b) => b[0] - a[0]).map((r) => r[0] + ' → ' + r[1].toFixed(2)).join(' · ');
    const a = row(0), b = row(1);
    tb.innerHTML = a || b ? (a ? '<b style="color:' + B + '">쥐지 않음</b> ' + a + '<br>' : '') + (b ? '<b style="color:' + R + '">손으로 쥠</b> ' + b : '') : '<span class="mute">「이 값 기록하기」를 누르면 그래프에 점이 찍혀요. 손으로 쥐고 기록한 값은 빨간 그래프로 따로 그려져요.</span>';
  }
  anim(el, () => { const goal = st.warm ? 33 : 20; st.T += (goal - st.T) * (st.warm ? .012 : .03); shown += (P() + (Math.random() - .5) * .006 - shown) * .2; draw(); });
  { const x0 = 60, mlpx = 12; let gx = 0;
    dragSv(sv, 600, 290, { down: (p) => { const xp = x0 + st.Vd * mlpx; if (p.x > xp - 10 && p.x < xp + 21 * mlpx + 30 && p.y > 56 && p.y < 174) { gx = p.x - (x0 + st.V * mlpx); return true; } return false; },
      move: (p) => { st.V = cl(Math.round((p.x - gx - x0) / mlpx), 12, 20); }, up: () => {} }); }
  el.querySelector('#bw').onclick = (e) => { st.warm = !st.warm; e.target.classList.toggle('sel', st.warm); e.target.textContent = st.warm ? '손 떼기' : '주사기 손으로 감싸 쥐기'; };
  el.querySelector('#rec').onclick = () => { const f = st.T > 21 ? 1 : 0; st.recs = st.recs.filter((r) => !(r[0] === st.V && r[2] === f)); st.recs.push([st.V, Math.round(shown * 100) / 100, f]); graph(); };
  el.querySelector('#clr').onclick = () => { st.recs = []; graph(); };
  graph();
  return () => ({ recs: st.recs });
}

/* 3차시 · 추 올리기 : 추를 끌어서 피스톤 위에 올린다. 바깥 압력 = 1 + 추 수(기압), 부피 = 20 / 압력 */
function simWeights(it, el, prev) {
  const st = { w: prev ? prev.w : 0 }; let V = 20 / (1 + st.w), held = null;
  const gW = PG([132, 90, 308, 368], 14, 2.2, 7, .01);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 400"></svg></div>' + resetBtn() +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), x0 = 130, w = 180, yb = 370, pxml = 14, ww = w - 80, wh = 30;
  const shelf = () => 4 - st.w - (held ? 1 : 0), topY = () => yb - V * pxml;
  dragSv(sv, 600, 400, {
    down: (p) => { const top = topY();
      if (st.w > 0 && Math.abs(p.x - (x0 + w / 2)) < ww / 2 + 10 && p.y < top - 52 && p.y > top - 52 - wh * st.w) { st.w--; held = { x: p.x, y: p.y }; return true; }
      if (shelf() > 0 && p.x > 410 && p.y > 130 && p.y < 330) { held = { x: p.x, y: p.y }; return true; } return false; },
    move: (p) => { held.x = p.x; held.y = p.y; },
    up: (p) => { if (Math.abs(p.x - (x0 + w / 2)) < w / 2 + 50 && p.y < yb - 40 && st.w < 4) st.w++; held = null; res(); } });
  anim(el, () => {
    const tgt = 20 / (1 + st.w); V += (tgt - V) * .08; const top = yb - V * pxml, s = [];
    s.push(cylS([x0, yb - 20 * pxml - 20, x0 + w, yb], 'v'));
    for (let v = 0; v <= 20; v += 5) s.push('<line x1="' + (x0 + w) + '" y1="' + (yb - v * pxml) + '" x2="' + (x0 + w + 14) + '" y2="' + (yb - v * pxml) + '" stroke="' + GR + '" stroke-width="2"/>' + text(x0 + w + 20, yb - v * pxml + 6, v, GR, 15, 'start'));
    gW.b = [x0 + 2, top, x0 + w - 2, yb - 2]; gW.step(); s.push(gW.svg(B));
    s.push(pistS([x0, yb - 20 * pxml - 20, x0 + w, yb], 'v', top, { rod: 40, hw: w * .8 }));
    const wt = (x, y, a) => '<g opacity="' + (a || 1) + '"><rect x="' + (x - ww / 2) + '" y="' + y + '" width="' + ww + '" height="' + (wh - 2) + '" rx="5" fill="#8e8e93" stroke="#5f6368" stroke-width="2"/>' + text(x, y + 20, '추', '#fff', 15) + '</g>';
    for (let i = 0; i < st.w; i++) s.push(wt(x0 + w / 2, top - 52 - wh * (i + 1), 1));
    s.push('<rect x="410" y="130" width="170" height="200" rx="10" fill="#eef0f3" stroke="#c7c7cc" stroke-width="3"/>' + text(495, 154, '추 상자', GR, 16));
    for (let i = 0; i < shelf(); i++) s.push(wt(495, 295 - i * 36, 1));
    if (held) s.push(wt(held.x, held.y - wh / 2, .92));
    s.push(text(480, 50, '추 ' + st.w + '개 올림', '#1d1d1f', 24) + text(480, 86, '압력 ' + (1 + st.w) + ' 기압', R, 22) + text(20, 34, '부피 ' + V.toFixed(1) + ' mL', B, 22, 'start'));
    sv.innerHTML = s.join(''); });
  const res = () => { el.querySelector('#hint').textContent = '추를 끌어서 피스톤 위에 올리거나 내려 보세요';
    el.querySelector('#res').innerHTML = st.w ? '압력 <b>' + (1 + st.w) + '배</b> → 부피 <b>1/' + (1 + st.w) + '</b><br><span class="mute small">추 1개를 올릴 때마다 기체가 받는 압력이 1기압씩 커져요.</span>' : '<span class="mute">추를 올려 압력을 높여 보세요.</span>'; };
  el.querySelector('#rs').onclick = () => { st.w = 0; res(); };
  res();
  return () => ({ w: st.w });
}

/* 4차시 · 바닷속 공기 방울 : 잠수부를 끌어 깊이를 정하고 방울을 내보낸다. 수심 10 m마다 1기압 증가, 온도 일정 → 부피 ∝ 1/압력 */

/* 원 모양 껍질 속 입자(공기 방울) : 부피가 변하는 동안에도 계속 움직이며 껍질 안쪽 면까지 부딪친다 */
function bubParts(st, r, n, v) {
  if (!st.p) { st.p = []; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * .7, b = Math.random() * 6.283; st.p.push({ x: Math.cos(a) * d * r, y: Math.sin(a) * d * r, vx: Math.cos(b) * v, vy: Math.sin(b) * v }); } st.r = r; }
  const k = Math.max(.6, Math.min(1.6, 1 + 2.2 * (st.r - r) / r)); st.r = r; const pr = 3, lim = Math.max(1, r - pr - 1.5);
  return st.p.map((q) => {
    q.vx *= k; q.vy *= k; const sp = Math.hypot(q.vx, q.vy) || 1e-6, f = 1 + (v / sp - 1) * .05; q.vx *= f; q.vy *= f;
    q.x += q.vx; q.y += q.vy; const d = Math.hypot(q.x, q.y);
    if (d > lim) { const nx = q.x / d, ny = q.y / d, dot = q.vx * nx + q.vy * ny; if (dot > 0) { q.vx -= 2 * dot * nx; q.vy -= 2 * dot * ny; } q.x = nx * lim; q.y = ny * lim; }
    return q; });
}
function simBubble(it, el, prev) {
  const st = { d: prev ? prev.d : 5 }, bp = {}; let y = 1, run = false, best = null;
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 400"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px;align-items:center"><button class="chip sel" id="go">공기 방울 내보내기</button><button class="chip" id="rs">처음으로</button></div><div class="mute small" style="margin-top:6px">잠수부를 위아래로 끌어서 깊이를 정해 보세요</div>' +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), top = 60, bot = 370;
  dragSv(sv, 600, 400, {
    down: (p) => { const sy = top + (bot - top) * st.d / 30; if (!run && Math.abs(p.x - 470) < 90 && Math.abs(p.y - sy) < 50) return true; return false; },
    move: (p) => { st.d = cl(Math.round((p.y - top) / (bot - top) * 30 / 5) * 5, 0, 30); y = 1; best = null; res(); }, up: () => {} });
  anim(el, () => {
    if (run) { y = Math.max(0, y - .006); if (y === 0) { run = false; best = 1 + st.d / 10; res(); } }
    const s = ['<rect x="0" y="' + top + '" width="600" height="' + (bot - top + 20) + '" fill="#4fa3d9"/><rect x="0" y="0" width="600" height="' + top + '" fill="#e8f4fb"/>'];
    for (let m = 0; m <= 30; m += 10) { const yy = top + (bot - top) * m / 30; s.push('<line x1="0" y1="' + yy + '" x2="40" y2="' + yy + '" stroke="#fff" stroke-width="3"/>' + text(48, yy + (m ? 6 : -8), m + ' m', m ? '#fff' : '#1d1d1f', 16, 'start')); }
    const sy = top + (bot - top) * st.d / 30;
    s.push('<ellipse cx="480" cy="' + sy + '" rx="44" ry="20" fill="#1d1d1f"/><circle cx="436" cy="' + (sy - 6) + '" r="15" fill="#F2C49B"/><rect x="422" y="' + (sy - 16) + '" width="26" height="10" rx="3" fill="#64D2FF"/><path d="M505 ' + (sy - 6) + ' l30 -10 v20z" fill="#64D2FF"/>');
    s.push('<rect x="395" y="' + (sy - 36) + '" width="170" height="72" rx="14" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/>');
    const dd = st.d * y, P = 1 + dd / 10, V = (1 + st.d / 10) / P, r = 17 * Math.cbrt(V), by = top + (bot - top) * dd / 30;
    s.push('<circle cx="340" cy="' + by + '" r="' + r + '" fill="rgba(255,255,255,.4)" stroke="#fff" stroke-width="3"/>');
    bubParts(bp, r, 8, 1.3).forEach((q) => s.push('<circle cx="' + (340 + q.x).toFixed(1) + '" cy="' + (by + q.y).toFixed(1) + '" r="2.6" fill="#0a3d7a"/>'));
    s.push(text(300, 32, '깊이 ' + dd.toFixed(0) + ' m · 물의 압력 ' + P.toFixed(1) + ' 기압', '#1d1d1f', 20) + text(300, 52, '공기 방울 부피 ×' + V.toFixed(2), '#1d1d1f', 16));
    sv.innerHTML = s.join(''); });
  function res() { el.querySelector('#res').innerHTML = best ? '수면에 도착! 부피가 출발할 때의 <b>' + best.toFixed(1) + '배</b>가 되었어요.<br><span class="mute small">수심 10 m마다 물이 누르는 압력이 약 1기압씩 커져요. 온도는 같다고 보았어요.</span>' : '<span class="mute">출발 깊이 ' + st.d + ' m · 방울을 내보내 보세요.</span>'; }
  el.querySelector('#go').onclick = () => { y = 1; best = null; run = true; res(); };
  el.querySelector('#rs').onclick = () => { st.d = 5; y = 1; run = false; best = null; res(); };
  res();
  return () => ({ d: st.d, k: best });
}

/* 6차시 · 탐구 1 : 끝을 막은 주사기를 끌어서 뜨거운 물·얼음물에 담근다. 피스톤은 기체가 데워지거나 식는 만큼 천천히 움직임 */
function simHotCold(it, el, prev) {
  const st = { hot: prev ? prev.hot : null, ice: prev ? prev.ice : null, X: 300 };
  let T = 20, grab = null;
  const zone = () => (st.X < 190 ? 'hot' : st.X > 410 ? 'ice' : 'room'), TW = { room: 20, hot: 70, ice: 0 };
  const gH = PG([0, 0, 90, 300], 14, 1.4, 6, .03);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 420"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip sel" id="rec">지금 피스톤 위치 기록</button><button class="chip" id="rs">처음으로</button></div><div class="mute small" style="margin-top:6px">주사기를 끌어서 물에 담가 보세요</div>' +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), yb0 = 300, pxml = 18, w = 90;
  dragSv(sv, 600, 420, { down: (p) => { if (Math.abs(p.x - st.X) < w / 2 + 20 && p.y > 30 && p.y < 380) { grab = p.x - st.X; return true; } return false; }, move: (p) => { st.X = cl(p.x - grab, 60, 540); }, up: () => {} });
  anim(el, () => {
    const z = zone(), yb = z === 'room' ? yb0 : yb0 + 50; T += (TW[z] - T) * .012; const v = 10 * (T + 273) / 293, top = yb - v * pxml, x0 = st.X - w / 2, s = [];
    s.push('<rect x="0" y="352" width="600" height="68" fill="#d9d2c5"/>');
    [[20, 170, '#ff8a65', '뜨거운 물 70 °C', 'hot'], [410, 580, '#b3e5fc', '얼음물 0 °C', 'ice']].forEach(([a, b, c, nm, k]) => {
      s.push('<rect x="' + a + '" y="310" width="' + (b - a) + '" height="100" rx="12" fill="' + c + '" opacity=".85" stroke="#90a4ae" stroke-width="3"/>');
      if (k === 'ice') for (let i = 0; i < 4; i++) s.push('<rect x="' + (a + 14 + i * 38) + '" y="' + (322 + (i % 2) * 16) + '" width="28" height="24" rx="5" fill="#fff" opacity=".9"/>');
      else for (let i = 0; i < 4; i++) s.push('<path d="M' + (a + 24 + i * 38) + ' 304 q9 -18 0 -36" stroke="#ff7043" stroke-width="3" fill="none" opacity=".6"/>');
      s.push(text((a + b) / 2, 392, nm, '#1d1d1f', 16)); });
    s.push(cylS([x0, yb - 14 * pxml, x0 + w, yb], 'v', { fill: 'rgba(255,255,255,.55)' }) + '<rect x="' + (st.X - 7) + '" y="' + yb + '" width="14" height="16" fill="#5f6368"/>');
    for (let m = 8; m <= 13; m++) s.push('<line x1="' + (x0 + w) + '" y1="' + (yb - m * pxml) + '" x2="' + (x0 + w + 10) + '" y2="' + (yb - m * pxml) + '" stroke="' + GR + '" stroke-width="2"/>' + text(x0 + w + 14, yb - m * pxml + 5, m, GR, 13, 'start'));
    gH.b = [x0 + 2, top, x0 + w - 2, yb - 2]; gH.v = 1.2 + 1.8 * cl(T / 70, 0, 1); gH.step(); s.push(gH.svg(B));
    s.push(pistS([x0, yb - 14 * pxml, x0 + w, yb], 'v', top, { rod: 66, hw: 52 }));
    s.push(text(300, 40, '기체 온도 ' + T.toFixed(0) + ' °C · 부피 ' + v.toFixed(1) + ' mL', T > 25 ? R : T < 15 ? B : GR, 22));
    sv.innerHTML = s.join(''); });
  function res() { const f = (v) => (v == null ? '아직 안 함' : v.toFixed(1) + ' mL');
    el.querySelector('#res').innerHTML = '처음(실온) 10.0 mL · 뜨거운 물 <b style="color:' + R + '">' + f(st.hot) + '</b> · 얼음물 <b style="color:' + B + '">' + f(st.ice) + '</b><br><span class="mute small">물에 넣자마자 바로 움직이지 않아요. 피스톤이 멈출 때까지 기다린 뒤 기록해요.</span>'; }
  el.querySelector('#rec').onclick = () => { const z = zone(); if (z === 'room') return; if (Math.abs(T - TW[z]) > 3) { el.querySelector('#res').innerHTML = '<b style="color:' + R + '">아직 기체 온도가 변하는 중이에요. 피스톤이 멈출 때까지 기다려 주세요.</b>'; return; } st[z] = 10 * (T + 273) / 293; res(); };
  el.querySelector('#rs').onclick = () => { st.X = 300; T = 20; res(); };
  res();
  return () => ({ hot: st.hot, ice: st.ice });
}

/* 6차시 · 탐구 2 : 자료로 그래프 그리기 (압력 일정) */
const CH_T = [20, 30, 40, 50, 60, 70, 80], CH_V = [27.2, 28.1, 29.1, 30.0, 30.9, 31.8, 32.8];
function simCharles(it, el, prev) {
  const st = { pts: prev && prev.pts ? prev.pts.slice() : [] };
  el.innerHTML = mission(it) + '<div class="row" style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap" id="tbl"></div>' +
    '<div class="sim" style="margin-top:12px"><svg id="gr" viewBox="0 0 600 380"></svg></div><div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const gr = el.querySelector('#gr'), tbl = el.querySelector('#tbl');
  function draw() {
    tbl.innerHTML = CH_T.map((t, i) => '<button class="chip' + (st.pts.includes(i) ? ' sel' : '') + '" data-i="' + i + '">' + t + ' °C · ' + CH_V[i] + ' mL</button>').join('');
    const ox = 80, oy = 330, sx = 7, sy = 40, s = [];
    s.push('<path d="M' + ox + ' 30 V' + oy + ' H580" fill="none" stroke="' + GR + '" stroke-width="3"/>' + text(560, 366, '온도(°C)', GR, 16) + text(30, 22, '부피(mL)', GR, 16, 'start'));
    for (let t = 0; t <= 90; t += 10) s.push(text(ox + t * 5.5, oy + 22, t, GR, 14));
    for (let v = 26; v <= 33; v++) s.push('<line x1="' + (ox - 6) + '" y1="' + (oy - (v - 26) * sy) + '" x2="' + ox + '" y2="' + (oy - (v - 26) * sy) + '" stroke="' + GR + '"/>' + text(ox - 10, oy - (v - 26) * sy + 5, v, GR, 14, 'end'));
    s.push('<path d="M' + (ox - 12) + ' ' + (oy - 8) + ' l8 -6 l8 6" stroke="' + GR + '" fill="none" stroke-width="2"/>');
    const xy = (i) => [ox + CH_T[i] * 5.5, oy - (CH_V[i] - 26) * sy];
    if (st.pts.length >= 7) { const a = xy(0), b = xy(6); s.push('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + R + '" stroke-width="3"/>'); }
    st.pts.forEach((i) => { const p = xy(i); s.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + B + '"/>'); });
    gr.innerHTML = s.join('');
    el.querySelector('#res').innerHTML = st.pts.length >= 7 ? '점들이 거의 <b>한 직선</b> 위에 있어요. 온도가 10 °C 오를 때마다 부피가 약 <b>0.9 mL씩</b> 늘어나요.<br><span class="mute small">세로축은 26 mL부터 그렸어요(물결 표시).</span>' : '<span class="mute">표의 값을 눌러 점을 찍어 보세요. (' + st.pts.length + ' / 7)</span>';
  }
  tbl.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; const i = +b.dataset.i; if (!st.pts.includes(i)) st.pts.push(i); draw(); });
  draw();
  return () => ({ pts: st.pts });
}

/* 7차시 · 온도와 입자 운동 : 열 손잡이를 끌어 온도를 바꾼다. 압력 일정, 부피 ∝ 절대 온도, 빠르기 ∝ √절대 온도 */
function simTemp(it, el, prev) {
  const st = { T: prev ? prev.T : 20 }; let V = 1;
  const gT = PG([152, 160, 348, 380], 16, 1.6, 7, .02);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 400"></svg></div>' + resetBtn() +
    '<div class="card" style="padding:12px 16px;margin-top:12px;background:#f5f5f7" id="res"></div>';
  const sv = el.querySelector('#sv'), ly0 = 90, ly1 = 370, lx = 540;
  const setT = (p) => { st.T = cl(Math.round((1 - (p.y - ly0) / (ly1 - ly0)) * 100 / 10) * 10, 0, 100); res(); };
  dragSv(sv, 600, 400, { down: (p) => { const ky = ly1 - (ly1 - ly0) * st.T / 100; if (Math.abs(p.x - lx) < 50 && Math.abs(p.y - ky) < 40) return true; return false; }, move: setT, up: () => {} });
  anim(el, () => {
    const tgt = (st.T + 273) / 293; V += (tgt - V) * .06;
    const x0 = 150, w = 200, yb = 380, h = 220 * V, top = yb - h, sp = 2.6 * Math.sqrt((st.T + 273) / 293), s = [];
    s.push(cylS([x0, 70, x0 + w, yb], 'v'));
    const u = st.T / 100, col = 'rgb(' + Math.round(26 + 200 * u) + ',' + Math.round(115 - 60 * u) + ',' + Math.round(232 - 200 * u) + ')';
    gT.b = [x0 + 2, top, x0 + w - 2, yb - 2]; gT.v = 1.3 + 2 * u; gT.step(); s.push(gT.svg(col));
    s.push(pistS([x0, 70, x0 + w, yb], 'v', top, { rod: 34, hw: 120 }));
    s.push('<line x1="' + (x0 - 20) + '" y1="' + (yb - 220) + '" x2="' + (x0 + w + 20) + '" y2="' + (yb - 220) + '" stroke="' + GR + '" stroke-dasharray="6 5" stroke-width="2"/>' + text(x0 + w + 26, yb - 214, '처음 부피', GR, 14, 'start'));
    const ky = ly1 - (ly1 - ly0) * st.T / 100;
    s.push(text(lx, 60, '열 조절', GR, 18) + '<rect x="' + (lx - 8) + '" y="' + ly0 + '" width="16" height="' + (ly1 - ly0) + '" rx="8" fill="#d1d1d6"/><rect x="' + (lx - 8) + '" y="' + ky + '" width="16" height="' + (ly1 - ky) + '" rx="8" fill="' + col + '"/><rect x="' + (lx - 30) + '" y="' + (ky - 18) + '" width="60" height="36" rx="12" fill="#fff" stroke="' + col + '" stroke-width="5"/>');
    s.push(text(250, 40, st.T + ' °C', st.T > 20 ? R : B, 28) + text(420, 40, '부피 ×' + V.toFixed(2), '#1d1d1f', 20));
    sv.innerHTML = s.join(''); });
  const res = () => { el.querySelector('#hint').textContent = '오른쪽 손잡이를 위아래로 끌어 보세요'; el.querySelector('#res').innerHTML = '온도 <b>' + st.T + ' °C</b> · 입자 개수 <b>16개 그대로</b> · 입자가 붉고 빠를수록 온도가 높아요<br><span class="mute small">온도가 높을수록 입자가 빨라지고, 압력이 같으면 부피가 늘어나요. (빠르기 차이는 보기 쉽게 과장했어요)</span>'; };
  el.querySelector('#rs').onclick = () => { st.T = 20; res(); };
  res();
  return () => ({ T: st.T });
}

/* ===== 5차시 · 오줌싸개 인형 : 인형과 주전자를 직접 끌어요. 계산은 doll-core.js ===== */
function logBox(el) { return (list) => { el.innerHTML = list.length ? list.map((t, i) => '<div style="padding:5px 0;border-bottom:1px solid #e5e5ea"><b>' + (i + 1) + '</b> ' + t + '</div>').join('') : '<span class="mute">해 본 것이 여기에 차례로 쌓여요.</span>'; }; }
function simDoll(it, el, prev) {
  const C = globalThis.DollCore, SC = .65, SHELF = { x: 105, y: 200 }, HT = { x: 170, y: 432 }, CT = { x: 440, y: 432 }, KH = { x: 535, y: 105 };
  let d, pos, held, kt, kheld, pouring, cut, bubbles, log, ep, squirt = !!(prev && prev.squirt), t = 0, last = 0, maxR;
  function reset() { d = C.make(); pos = 'shelf'; held = null; kt = Object.assign({}, KH); kheld = false; pouring = false; cut = false; bubbles = []; log = []; ep = null; maxR = 0; sync(); }
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 450"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip" id="xr">속 들여다보기</button><button class="chip" id="rs">처음으로</button></div>' +
    '<div class="card small" style="padding:10px 16px;margin-top:10px;background:#f5f5f7;max-height:300px;overflow:auto" id="log"></div>';
  const sv = el.querySelector('#sv'), show = logBox(el.querySelector('#log'));
  function sync() { show(log); const b = el.querySelector('#xr'); b.classList.toggle('sel', cut); b.textContent = cut ? '겉모습 보기' : '속 들여다보기'; }
  const where = () => held ? held : pos === 'hot' ? HT : pos === 'cold' ? CT : SHELF;
  const overHead = (k) => { const p = where(); return pos === 'shelf' && !held && Math.abs(k.x - 55 - p.x) < 75 && k.y < p.y - 120 + 40; };
  function endEp() { if (!ep) return; if (ep.k === 'hot') log.push('<b>뜨거운 물</b>에 담금 → ' + (ep.air > .02 ? '구멍에서 공기 방울이 보글보글' : '방울이 거의 안 나옴'));
    else if (ep.k === 'cold') log.push('<b>찬물</b>에 담금 → 겉으로는 조용함 <span class="mute">(속을 들여다봐요)</span>');
    else log.push('<b>머리에 뜨거운 물</b> 붓기 → ' + (maxR > 1.5 ? '물줄기가 힘차게 ' + maxR.toFixed(1) + ' m' : maxR > .15 ? '물줄기가 약하게 ' + maxR.toFixed(1) + ' m' : '물줄기가 안 나옴'));
    ep = null; sync(); }
  dragSv(sv, 600, 450, {
    down: (p) => { if (Math.hypot(p.x - kt.x, p.y - kt.y) < 55) { kheld = true; endEp(); pouring = false; return true; }
      const w = where(); if (Math.abs(p.x - w.x) < 65 && p.y < w.y + 8 && p.y > w.y - 160) { endEp(); held = { x: p.x, y: p.y + 75 }; return true; } return false; },
    move: (p) => { if (kheld) { kt = { x: p.x, y: p.y }; pouring = overHead(kt); } else if (held) held = { x: cl(p.x, 50, 550), y: cl(p.y + 75, 150, 440) }; },
    up: (p) => { if (kheld) { kheld = false; if (overHead(kt)) { pouring = true; kt = { x: where().x + 55, y: where().y - 168 }; maxR = 0; ep = { k: 'pour', s: 0 }; } else { pouring = false; kt = Object.assign({}, KH); } }
      else if (held) { pos = held.y > 285 ? (held.x < 305 ? 'hot' : 'cold') : 'shelf'; held = null; if (pos !== 'shelf') ep = { k: pos, s: 0, air: 0 }; } } });
  el.querySelector('#xr').onclick = () => { cut = !cut; sync(); };
  el.querySelector('#rs').onclick = reset;
  reset();
  anim(el, (ms) => {
    const dt = Math.min(.05, last ? (ms - last) / 1000 : .016); last = ms; t += dt;
    const sub = !held && pos !== 'shelf';
    const env = sub ? { Tt: pos === 'hot' ? C.HOT : C.COLD, tau: 1.1, sub: true } : pouring ? { Tt: 363, tau: 1.8, sub: false } : { Tt: C.ROOM, tau: 60, sub: false };
    const rch = pouring && !sub ? C.reach(d, 363) : 0; if (rch > maxR) maxR = rch; if (maxR > 1.5) squirt = true;
    const r = C.step(d, dt, env), p = where();
    if (sub && r.outA + r.outW > 4e-4) { bubbles.push({ x: p.x + C.HOLE.x * SC + 4, y: p.y + C.HOLE.y * SC, s: 3 + Math.random() * 4 }); if (ep) ep.air += r.outA; }
    bubbles.forEach((b) => { b.y -= 75 * dt; b.x += Math.sin(b.y / 9) * .6; }); bubbles = bubbles.filter((b) => b.y > 305);
    if (ep) { ep.s += dt; if (ep.s > (ep.k === 'pour' ? 5 : 4.5)) { const k = ep.k; endEp(); if (k === 'pour') { pouring = false; kt = Object.assign({}, KH); } } }
    let s = '<rect width="600" height="450" rx="14" fill="#f7f3ec"/><rect x="0" y="262" width="600" height="7" fill="#b9a58c"/><rect x="40" y="200" width="130" height="62" rx="6" fill="#d8c7ae"/>';
    s += C.tub(HT.x, 322, 442, 230, true, false) + C.tub(CT.x, 322, 442, 230, false, false);
    s += C.svg(d, p.x, p.y, SC, { cut, sub }) + C.tub(HT.x, 322, 442, 230, true, true) + C.tub(CT.x, 322, 442, 230, false, true);
    if (!cut) s += bubbles.map((b) => '<circle cx="' + b.x.toFixed(1) + '" cy="' + b.y.toFixed(1) + '" r="' + b.s.toFixed(1) + '" fill="#fff" stroke="#6aa9d8" stroke-width="1.5"/>').join('');
    s += text(HT.x - 78, 290, '뜨거운 물', R, 17) + text(CT.x + 80, 290, '찬물', B, 17);
    if (pouring) { const sx = kt.x - 58, sy = kt.y + 14; s += '<path d="M' + sx + ' ' + sy + 'Q' + (p.x + 6) + ' ' + (sy + 6) + ' ' + p.x + ' ' + (p.y - 150) + '" fill="none" stroke="#ff9f7a" stroke-width="9" stroke-linecap="round" opacity=".85"/><path d="M' + p.x + ' ' + (p.y - 150) + 'q-42 18 -44 74M' + p.x + ' ' + (p.y - 150) + 'q40 16 42 60" fill="none" stroke="#ff9f7a" stroke-width="4" stroke-linecap="round" opacity=".6"/>'; }
    if (rch > .05) s += C.jet(p.x + C.HOLE.x * SC + 2, p.y + C.HOLE.y * SC, 262, rch * 115, t);
    s += C.kettle(kt.x, kt.y, pouring || kheld) + text(kt.x, kt.y + 52, pouring || kheld ? '' : '뜨거운 물 주전자', GR, 15);
    s += text(590, 22, '인형과 주전자를 끌어 보세요 · 시간은 빠르게 흘러요', GR, 15, 'end');
    if (cut) s += text(590, 44, '주황 점 = 공기 입자(모형) · 파랑 = 물', GR, 15, 'end') + text(14, 30, '인형 속 입자 ' + C.count(d) + '개' + (C.count(d) < C.N0 ? ' · 처음보다 ' + (C.N0 - C.count(d)) + '개 적어요' : ''), '#c2570c', 17, 'start');
    sv.innerHTML = s;
  });
  return () => ({ squirt });
}
/* ===== 5차시 · 빨대 속 공기 : 얼음과 뜨거운 물을 끌어 넣어 물의 온도를 바꿔요 ===== */
function simStraw(it, el, prev) {
  const st = { T: 50, Tt: 50, recs: prev && prev.recs ? prev.recs.slice() : [] }; let held = null, last = 0;
  const marks = (T) => 35.5 * (T + 273) / 298;
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 440"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip sel" id="rec">지금 값 기록하기</button><button class="chip" id="rs">처음으로</button></div>' +
    '<div class="card small" style="padding:10px 16px;margin-top:10px;background:#f5f5f7" id="tb"></div>';
  const sv = el.querySelector('#sv'), tb = el.querySelector('#tb');
  function table() { tb.innerHTML = st.recs.length ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 24px">' + st.recs.map((r) => '<div>' + r[0] + ' °C → <b>' + r[1].toFixed(1) + '칸</b></div>').join('') + '</div>' : '<span class="mute">온도를 바꿔 가며 기록해 보세요.</span>'; }
  dragSv(sv, 600, 440, {
    down: (p) => { if (p.x > 14 && p.x < 130 && p.y > 40 && p.y < 118) { held = { k: 'ice', x: p.x, y: p.y }; return true; } if (p.x > 150 && p.x < 290 && p.y > 30 && p.y < 120) { held = { k: 'hot', x: p.x, y: p.y }; return true; } return false; },
    move: (p) => { held.x = p.x; held.y = p.y; },
    up: (p) => { if (p.x > 30 && p.x < 290 && p.y > 130) st.Tt = cl(st.Tt + (held.k === 'ice' ? -5 : 5), 5, 60); held = null; } });
  el.querySelector('#rec').onclick = () => { const T = Math.round(st.T); if (st.recs.some((r) => Math.abs(r[0] - T) < 3)) { tb.insertAdjacentHTML('beforeend', '<div class="mute">거의 같은 온도는 이미 기록했어요.</div>'); return; } st.recs.push([T, Math.round(marks(st.T) * 2) / 2]); st.recs.sort((a, b) => b[0] - a[0]); if (st.recs.length > 8) st.recs.pop(); table(); };
  el.querySelector('#rs').onclick = () => { st.T = st.Tt = 50; st.recs = []; table(); };
  table();
  const ice = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-18 -12L-6 -20H20L18 12L6 20H-18Z" fill="#cdeeff" stroke="#4fa8d8" stroke-width="2.5" stroke-linejoin="round"/><path d="M-18 -12H6L20 -20M6 -12V20" fill="none" stroke="#4fa8d8" stroke-width="2"/></g>';
  anim(el, (ms) => {
    const dt = Math.min(.05, last ? (ms - last) / 1000 : .016); last = ms; st.T += (st.Tt - st.T) * (1 - Math.exp(-dt / 1.6));
    const C = globalThis.DollCore, n = marks(st.T), u = cl((st.T - 5) / 55, 0, 1), wc = 'rgb(' + Math.round(80 + 175 * u) + ',' + Math.round(170 - 40 * u) + ',' + Math.round(240 - 160 * u) + ')';
    let s = '<rect width="600" height="440" rx="14" fill="#f7f3ec"/>' + ice(48, 80) + ice(92, 70) + ice(70, 100) + text(70, 138, '얼음', B, 16) + C.kettle(225, 72, false) + text(225, 138, '뜨거운 물', R, 16);
    s += '<rect x="55" y="170" width="220" height="240" fill="' + wc + '" opacity=".35"/><path d="M45 152L55 168V410H275V168L285 152" fill="none" stroke="#8e99a6" stroke-width="5" stroke-linejoin="round"/>';
    const dy = 400 - n * 5;
    s += '<rect x="153" y="176" width="24" height="226" rx="3" fill="#fff" fill-opacity=".7" stroke="#6b7680" stroke-width="2"/><rect x="153" y="398" width="24" height="10" fill="#d93025"/><rect x="154" y="' + (dy - 9) + '" width="22" height="11" rx="4" fill="#1e8e3e"/><path d="M180 ' + (dy - 4) + 'L318 70M180 ' + (dy + 2) + 'L318 400" stroke="#b9a58c" stroke-width="1.5" stroke-dasharray="5 5"/>';
    /* 온도계 */
    s += '<rect x="235" y="180" width="12" height="190" rx="6" fill="#fff" stroke="#6b7680" stroke-width="2"/><rect x="238" y="' + (366 - st.T * 2.8) + '" width="6" height="' + (st.T * 2.8 + 8) + '" fill="#d93025"/><circle cx="241" cy="378" r="11" fill="#d93025"/>' + text(165, 434, '물 ' + st.T.toFixed(0) + ' °C', '#1d1d1f', 22);
    /* 확대 창 : 32 ~ 41칸 */
    const Y = (m) => 400 - (m - 32) * 36;
    s += '<rect x="318" y="46" width="270" height="376" rx="16" fill="#fff" stroke="#b9a58c" stroke-width="3"/>' + text(453, 36, '확대해서 본 방울', GR, 16);
    s += '<rect x="400" y="60" width="90" height="352" fill="#f1f6fb" stroke="#6b7680" stroke-width="3"/>';
    for (let m = 32; m <= 41; m++) s += '<line x1="400" y1="' + Y(m) + '" x2="428" y2="' + Y(m) + '" stroke="#5f6368" stroke-width="3"/><line x1="400" y1="' + (Y(m) - 18) + '" x2="416" y2="' + (Y(m) - 18) + '" stroke="#5f6368" stroke-width="1.5"/>' + text(388, Y(m) + 6, m, GR, 17, 'end');
    s += '<rect x="402" y="' + (Y(n) - 26) + '" width="86" height="26" rx="10" fill="#1e8e3e"/>' + text(498, Y(n) - 7, '방울', G, 16, 'start') + text(498, Y(n) + 20, '↓ 갇힌', GR, 14, 'start') + text(498, Y(n) + 38, '  공기', GR, 14, 'start');
    if (held) s += held.k === 'ice' ? ice(held.x, held.y) : C.kettle(held.x, held.y, true);
    s += text(300, 18, '', GR, 14);
    sv.innerHTML = s;
  });
  return () => ({ recs: st.recs });
}
/* ===== 5차시 도전(교육과정 밖) ① · 계속 식히면 부피는? : 273 mL(0 °C) 기체는 1 °C마다 1 mL씩 변해요 ===== */
function simKelvin(it, el, prev) {
  const st = { t: 20, pts: [], guess: null, line: !!(prev && prev.line) }; let drag = false;
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 440"></svg></div>' +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip sel" id="rec">점 찍기</button><button class="chip" id="rs">처음으로</button></div>' +
    '<div class="small" style="margin-top:12px;font-weight:700">선을 왼쪽으로 늘이면 부피가 0이 되는 온도는?</div>' + chips('g', ['약 −100 °C', '약 −273 °C', '약 −1000 °C'], null) +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip" id="ext">선 늘여 보기</button></div><div class="card small" style="padding:10px 16px;margin-top:10px;background:#fff4d6" id="res"></div>';
  const sv = el.querySelector('#sv'), res = el.querySelector('#res');
  const X = (t) => 70 + (t + 300) * 1.22, Y = (v) => 395 - v * .82, tx = (t) => 90 + (t + 150) * 1.7;
  function say(m) { res.innerHTML = st.line ? '1 °C 내릴 때마다 <b>0 °C 때 부피의 1/273</b>씩 줄어요.<br><b>V = V₀ × (1 + t/273)</b><br>−273 °C를 0으로 다시 센 온도가 <b>절대 온도 T = t + 273 (K)</b> · 부피는 T에 비례해요.<br><span class="mute">점선은 가상이에요. 실제 기체는 그 전에 액체·고체가 돼요.</span>' : (m || '<span class="mute">손잡이를 끌어 온도를 바꾸고, 서로 다른 온도 3곳에 점을 찍어 보세요.</span>'); }
  function draw() {
    const v = 273 + st.t; let s = '<rect width="600" height="440" rx="14" fill="#fff"/>';
    s += '<line x1="90" y1="34" x2="515" y2="34" stroke="#d2d2d7" stroke-width="10" stroke-linecap="round"/><circle cx="' + tx(st.t) + '" cy="34" r="19" fill="' + O + '" stroke="#fff" stroke-width="4"/>' + text(90, 70, '−150', GR, 14) + text(515, 70, '100 °C', GR, 14) + text(300, 74, st.t + ' °C · ' + v + ' mL', B, 22);
    s += '<path d="M' + X(0) + ' 395V92" stroke="#c7c7cc" stroke-width="2"/><path d="M50 395H580" stroke="#5f6368" stroke-width="3"/><path d="M' + X(0) + ' 92l-6 12h12z" fill="#5f6368"/><path d="M588 395l-12 -6v12z" fill="#5f6368"/>' + text(X(0) + 10, 102, '부피(mL)', GR, 15, 'start') + text(585, 436, '온도(°C)', GR, 15, 'end');
    [-200, -100, 0, 100].forEach((t) => { s += '<line x1="' + X(t) + '" y1="395" x2="' + X(t) + '" y2="402" stroke="#5f6368" stroke-width="2"/>' + text(X(t), 420, t, GR, 14); });
    [100, 200, 273].forEach((q) => { s += text(X(0) - 8, Y(q) + 5, q, GR, 13, 'end') + '<line x1="' + (X(0) - 4) + '" y1="' + Y(q) + '" x2="' + (X(0) + 4) + '" y2="' + Y(q) + '" stroke="#5f6368" stroke-width="2"/>'; });
    if (st.pts.length >= 3 || st.line) s += '<line x1="' + X(-150) + '" y1="' + Y(123) + '" x2="' + X(100) + '" y2="' + Y(373) + '" stroke="' + R + '" stroke-width="3"/>';
    if (st.line) s += '<line x1="' + X(-273) + '" y1="' + Y(0) + '" x2="' + X(-150) + '" y2="' + Y(123) + '" stroke="' + R + '" stroke-width="3" stroke-dasharray="9 7"/><circle cx="' + X(-273) + '" cy="395" r="8" fill="' + R + '"/>' + text(X(-273) - 14, 368, '−273 °C', R, 18);
    st.pts.forEach((t) => { s += '<circle cx="' + X(t) + '" cy="' + Y(273 + t) + '" r="7" fill="' + B + '"/>'; });
    sv.innerHTML = s;
  }
  dragSv(sv, 600, 440, { down: (p) => { if (p.y < 62) { drag = true; st.t = Math.round(cl((p.x - 90) / 1.7 - 150, -150, 100)); draw(); return true; } return false; }, move: (p) => { st.t = Math.round(cl((p.x - 90) / 1.7 - 150, -150, 100)); draw(); }, up: () => { drag = false; } });
  el.querySelector('#rec').onclick = () => { if (!st.pts.some((t) => Math.abs(t - st.t) < 15)) st.pts.push(st.t); say(st.pts.length < 3 ? '<span class="mute">점 ' + st.pts.length + '개 · 조금 떨어진 온도에 더 찍어요.</span>' : '점들이 한 직선 위에 있어요. 왼쪽으로 늘이면 어디에 닿을까요?'); draw(); };
  el.querySelectorAll('.chip[data-g="g"]').forEach((b) => { b.onclick = () => { st.guess = b.dataset.o; el.querySelectorAll('.chip[data-g="g"]').forEach((x) => x.classList.toggle('sel', x === b)); }; });
  el.querySelector('#ext').onclick = () => { if (st.pts.length < 3) { say('먼저 점을 3개 찍어요.'); return; } if (!st.guess) { say('먼저 예상을 골라요.'); return; } st.line = true; say(); draw(); };
  el.querySelector('#rs').onclick = () => { st.t = 20; st.pts = []; st.guess = null; st.line = false; el.querySelectorAll('.chip[data-g="g"]').forEach((x) => x.classList.remove('sel')); say(); draw(); };
  st.line = false; say(); draw();
  return () => ({ line: st.line, guess: st.guess, pts: st.pts });
}
/* ===== 5차시 도전(교육과정 밖) ② · 부피가 다 커진 뒤에도 더 자주 부딪칠까? (바깥 압력 일정) =====
   부피 ∝ T, 입자 빠르기 ∝ √T → 벽 같은 넓이에 부딪히는 횟수 ∝ 빠르기/부피 ∝ 1/√T, 한 번의 세기 ∝ √T, 곱(압력) 일정 */
function simCollide(it, el, prev) {
  const st = { C: 27, Vd: 1, guess: null, recs: [] }; let last = 0, acc = 0;
  const V = () => (st.C + 273) / 300, f = (x) => x.toFixed(2);
  const g = PG([42, 250, 262, 380], 18, 2, 7, .2);
  el.innerHTML = mission(it) + '<div class="sim" style="margin-top:12px"><svg id="sv" viewBox="0 0 600 440"></svg></div>' +
    '<div class="small" style="font-weight:700">부피가 다 커진 뒤, 벽의 같은 넓이에 부딪히는 횟수는 처음보다?</div>' + chips('g', ['많아진다', '같다', '적어진다'], null) +
    '<div class="row" style="display:flex;gap:8px;margin-top:10px"><button class="chip sel" id="rec">지금 상태 재기</button><button class="chip" id="rs">처음으로</button></div><div class="card small" style="padding:10px 16px;margin-top:10px;background:#f5f5f7" id="tb"></div>';
  const sv = el.querySelector('#sv'), tb = el.querySelector('#tb');
  function table(m) { tb.innerHTML = (st.recs.length ? '<table style="width:100%;border-collapse:collapse;text-align:center"><tr><th>온도</th><th>부피</th><th>횟수<br><span class="mute">(같은 넓이)</span></th><th>한 번의 세기</th><th>압력</th></tr>' + st.recs.map((c) => { const k = (c + 273) / 300; return '<tr><td>' + c + ' °C</td><td>' + f(k) + '배</td><td>' + f(1 / Math.sqrt(k)) + '배</td><td>' + f(Math.sqrt(k)) + '배</td><td>1.00배</td></tr>'; }).join('') + '</table>' : '<span class="mute">예상을 고른 뒤, 온도계를 끌어 데우고 「지금 상태 재기」를 눌러요.</span>') + (m ? '<div style="margin-top:6px;font-weight:700">' + m + '</div>' : ''); }
  const set = (y) => { st.C = Math.round(cl(27 + (380 - y) / 300 * 300, 27, 327)); };
  dragSv(sv, 600, 440, { down: (p) => { if (p.x > 330 && p.x < 440) { set(p.y); return true; } return false; }, move: (p) => set(p.y), up: () => {} });
  el.querySelectorAll('.chip[data-g="g"]').forEach((b) => { b.onclick = () => { st.guess = b.dataset.o; el.querySelectorAll('.chip[data-g="g"]').forEach((x) => x.classList.toggle('sel', x === b)); }; });
  el.querySelector('#rec').onclick = () => { if (!st.guess) { table('먼저 예상을 골라요.'); return; } if (Math.abs(st.Vd - V()) > .03) { table('피스톤이 멈춘 뒤에 재요.'); return; } if (!st.recs.includes(st.C)) st.recs.push(st.C); if (st.recs.length > 5) st.recs.shift(); table(st.C >= 150 ? '더 <b>드물게</b>, 하지만 더 <b>세게</b> 부딪혀서 압력은 처음과 같아요.' : ''); };
  el.querySelector('#rs').onclick = () => { st.C = 27; st.Vd = 1; st.recs = []; st.guess = null; el.querySelectorAll('.chip[data-g="g"]').forEach((x) => x.classList.remove('sel')); g.b = [42, 250, 262, 380]; g.pb = g.b.slice(); g.p = []; g.set(18); table(); };
  table();
  anim(el, (ms) => {
    const dt = Math.min(.05, last ? (ms - last) / 1000 : .016); last = ms; st.Vd += (V() - st.Vd) * (1 - Math.exp(-dt / .8));
    const top = 380 - 130 * st.Vd; g.b = [42, top, 262, 380]; g.v = 2 * Math.sqrt((st.C + 273) / 300); acc += dt * 60; let k = 0; while (acc >= 1 && k < 3) { g.step(); acc -= 1; k++; } acc = Math.min(acc, 1);
    let s = '<rect width="600" height="440" rx="14" fill="#fff"/>' + cylS([40, 60, 264, 382], 'v', {}) + g.svg(st.C > 150 ? '#ff7a45' : B) + pistS([40, 60, 264, 382], 'v', top, { rod: 30, hw: 90 });
    s += text(152, 412, '기체 입자 18개 (개수·크기 그대로)', GR, 15);
    s += '<rect x="372" y="70" width="22" height="320" rx="11" fill="#f1f2f4" stroke="#8e8e93" stroke-width="2"/><rect x="376" y="' + (380 - (st.C - 27)) + '" width="14" height="' + (st.C - 27 + 8) + '" fill="' + R + '"/><circle cx="383" cy="400" r="20" fill="' + R + '"/><circle cx="383" cy="' + (380 - (st.C - 27)) + '" r="17" fill="' + O + '" stroke="#fff" stroke-width="4"/>' + text(383, 50, st.C + ' °C', R, 22);
    s += text(515, 200, '↕ 온도 손잡이를', GR, 15) + text(515, 222, '끌어 보세요', GR, 15);
    sv.innerHTML = s;
  });
  return () => ({ guess: st.guess, recs: st.recs });
}

export const GAS_SIMS = {
  'sim-doll': simDoll, 'sim-straw': simStraw, 'sim-kelvin': simKelvin, 'sim-collide': simCollide,
  'sim-press': simPress, 'sim-boyle': simBoyle, 'sim-weights': simWeights, 'sim-bubble': simBubble,
  'sim-hotcold': simHotCold, 'sim-charles': simCharles, 'sim-temp': simTemp,
};
