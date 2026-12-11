/* 기체 5차시 오줌싸개 인형 : 수업 화면 · 학생 기기 · 게임이 함께 쓰는 계산과 그림
   상태 { n: 인형 속 공기의 양(처음 1), T: 공기 온도(K), w: 속 물이 차지한 비율 }
   바깥 압력이 일정하므로 공기의 부피(비율) = n × T / 293  (샤를 법칙)
   공기가 부피를 늘리면 → 먼저 물을 밀어내고, 남으면 공기가 구멍으로 빠져나감
   공기가 부피를 줄이면 → 구멍이 물속이면 물이, 아니면 공기가 들어옴 */
(function (G) {
const HOT = 353, COLD = 278, ROOM = 293;
function make() { return { n: 1, T: ROOM, w: 0, p: null, pt: 0 }; }
/* env { Tt: 주변(또는 부은 물) 온도, tau: 온도가 따라가는 시간(초), sub: 구멍이 물속인지 } */
function step(d, dt, env) {
  d.T += (env.Tt - d.T) * (1 - Math.exp(-dt / env.tau));
  const r = { outW: 0, outA: 0, inW: 0 }, vol = d.n * d.T / ROOM; let room = 1 - d.w;
  if (vol > room + 1e-9) {
    r.outW = Math.min(vol - room, d.w); d.w -= r.outW; room = 1 - d.w;
    if (vol > room + 1e-9) { const n = room * ROOM / d.T; r.outA = d.n - n; d.n = n; }
  } else if (vol < room - 1e-9) {
    if (env.sub) { r.inW = room - vol; d.w += r.inW; } else d.n = room * ROOM / d.T;
  }
  return r;
}
/* 물줄기가 날아가는 거리(m) : 데워지며 늘어나려는 정도 × 남은 물 (단순 모형) */
function reach(d, Tp) { if (d.w < .004) return 0; return Math.max(0, .04 * d.n * (Tp - d.T)) * Math.min(1, d.w / .12); }

/* 그림 : 원점 = 인형 바닥 가운데, 키 약 232, 구멍(대롱) = (88, -50) */
const HOLE = { x: 90, y: -50 };
const BODY = 'M-58 0C-90 -8 -92 -62 -72 -92C-60 -112 -40 -124 -22 -128L24 -128C46 -122 66 -106 74 -86C90 -54 86 -8 56 0C20 6 -22 6 -58 0Z';
const HEAD = 'M-54 -172C-56 -208 -30 -232 2 -232C36 -232 60 -208 58 -172C57 -142 34 -120 2 -120C-28 -120 -53 -142 -54 -172Z';
let uid = 0;
/* 공기 입자(모형) : 처음 N0개. 속 공기의 양(n)이 줄면 그만큼의 입자가 구멍으로 걸어 나가고, 늘면 구멍으로 들어와요 */
const N0 = 36, MOUTH = { x: 62, y: -50 };
const count = (d) => Math.round(N0 * d.n);
function particles(d, level, col) {
  const N = count(d), now = Date.now(), fresh = !d.p || now - d.pt > 400;
  if (fresh) { d.p = []; d.out = []; }
  const sec = fresh ? .016 : Math.min(.05, (now - d.pt) / 1000), dt = sec * 60; d.pt = now;
  while (d.p.length < N) { const a = Math.random() * 6.283; d.p.push(fresh ? { x: (Math.random() - .5) * 70, y: -60 - Math.random() * 130, a } : { x: MOUTH.x, y: MOUTH.y, a: Math.PI + Math.random() - .5 }); }
  while (d.p.length > N) { let k = 0, best = 1e9; d.p.forEach((q, i) => { const g = Math.hypot(q.x - MOUTH.x, q.y - MOUTH.y); if (g < best) { best = g; k = i; } }); const q = d.p.splice(k, 1)[0]; d.out.push({ x: q.x, y: q.y, t: 0 }); }
  d.out.forEach((q) => { q.t += sec; }); d.out = d.out.filter((q) => q.t < 2.3);
  const sp = 1.1 * Math.sqrt(d.T / ROOM) * dt, floor = Math.min(level - 6, -14);
  return d.p.map((q) => {
    q.x += Math.cos(q.a) * sp; q.y += Math.sin(q.a) * sp;
    const hw = q.y < -125 ? Math.sqrt(Math.max(0, 1 - Math.pow((q.y + 176) / 52, 2))) * 48 : 66 - Math.max(0, -q.y - 90) * .9;
    if (q.x > hw) { q.x = hw; q.a = Math.PI - q.a; } if (q.x < -hw) { q.x = -hw; q.a = Math.PI - q.a; }
    if (q.y < -222) { q.y = -222; q.a = -q.a; } if (q.y > floor) { q.y = floor; q.a = -q.a; }
    return '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) + '" r="5" fill="' + col + '"/>';
  }).join('');
}
/* 빠져나가는 입자 : 구멍 앞까지 → 대롱 밖 → 위로. 물속이면 방울에 담겨 올라가요 */
function leaving(d, col, sub) {
  return (d.out || []).map((q) => {
    let x, y;
    if (q.t < .55) { const u = q.t / .55; x = q.x + (MOUTH.x - q.x) * u; y = q.y + (MOUTH.y - q.y) * u; }
    else if (q.t < .85) { x = MOUTH.x + 44 * (q.t - .55) / .3; y = MOUTH.y; }
    else { x = MOUTH.x + 44 + 7 * Math.sin((q.t - .85) * 9); y = MOUTH.y - (q.t - .85) * 85; }
    const o = q.t > 1.9 ? Math.max(0, (2.3 - q.t) / .4) : 1;
    return '<g opacity="' + o.toFixed(2) + '">' + (sub && q.t > .8 ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="#fff" stroke="#6aa9d8" stroke-width="2"/>' : '') + '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="' + col + '"/></g>';
  }).join('');
}
function svg(d, x, y, sc, o) {
  o = o || {}; const cut = !!o.cut, id = 'dc' + (++uid);
  const glaze = cut ? 'rgba(244,236,224,.22)' : '#F4ECE0', line = '#8a6f56', cloth = cut ? 'rgba(61,122,176,.25)' : '#3d7ab0';
  let s = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">';
  s += '<path d="M62 -62 C76 -62 84 -57 92 -56 L92 -44 C84 -43 76 -38 62 -38Z" fill="#e9dcc9" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="91" cy="-50" rx="3" ry="5" fill="#4a3829"/>';
  s += '<path d="' + BODY + '" fill="' + glaze + '"/><path d="' + HEAD + '" fill="' + glaze + '"/>';
  if (!cut) s += '<path d="M-82 -52C-48 -40 44 -40 82 -54C88 -26 76 -4 56 0C20 6 -22 6 -58 0C-80 -6 -88 -28 -82 -52Z" fill="' + cloth + '"/><path d="M-82 -52C-48 -40 44 -40 82 -54" fill="none" stroke="#2b5a84" stroke-width="5"/>';
  if (cut) {
    const level = -190 * d.w;
    s += '<clipPath id="' + id + '"><path d="' + BODY + '"/><path d="' + HEAD + '"/></clipPath><g clip-path="url(#' + id + ')">';
    if (d.w > .003) s += '<rect x="-100" y="' + level.toFixed(1) + '" width="200" height="' + (12 - level).toFixed(1) + '" fill="#2f8fe0" opacity=".78"/><rect x="-100" y="' + level.toFixed(1) + '" width="200" height="4" fill="#bfe3ff"/>';
    s += particles(d, level, o.pc || '#ff9f43') + '</g>';
  }
  const ds = cut ? ' stroke-dasharray="9 6"' : '';
  s += '<path d="' + BODY + '" fill="none" stroke="' + line + '" stroke-width="3.5"' + ds + '/><path d="' + HEAD + '" fill="none" stroke="' + line + '" stroke-width="3.5"' + ds + '/>';
  if (!cut) {
    s += '<path d="M-34 -224C-20 -246 4 -246 10 -232C18 -246 40 -240 36 -222C20 -230 -8 -232 -34 -224Z" fill="#4a3829"/>';
    s += '<path d="M-6 -176q8 -9 17 0M26 -176q8 -9 16 -1" fill="none" stroke="#3b2b1f" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M12 -150q11 11 24 -1" fill="none" stroke="#a0452f" stroke-width="4" stroke-linecap="round"/><ellipse cx="-8" cy="-157" rx="9" ry="6" fill="#f2a58e" opacity=".7"/><ellipse cx="46" cy="-159" rx="7" ry="6" fill="#f2a58e" opacity=".7"/>';
    const arm = (sleeve, hand, nails) => '<path d="' + sleeve + '" fill="#5b97c9" stroke="#2b5a84" stroke-width="3" stroke-linejoin="round"/><path d="' + hand + '" fill="#F4ECE0" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/><path d="' + nails + '" fill="none" stroke="' + line + '" stroke-width="2" stroke-linecap="round"/>';
    s += arm('M-42 -120C-66 -116 -82 -96 -78 -74C-72 -66 -60 -66 -52 -72C-56 -86 -48 -100 -30 -108Z', 'M-76 -74C-76 -60 -64 -50 -50 -51C-40 -50 -30 -54 -31 -60C-32 -64 -37 -64 -42 -63C-34 -66 -35 -73 -43 -72C-45 -76 -49 -75 -52 -72C-60 -66 -70 -68 -76 -74Z', 'M-42 -63l-9 1M-43 -72l-8 4M-46 -53l-6 -4');
    s += arm('M36 -122C58 -118 74 -102 74 -80C68 -72 56 -72 50 -78C52 -92 42 -104 28 -110Z', 'M73 -80C74 -66 62 -57 50 -58C42 -57 32 -60 33 -66C34 -70 39 -70 44 -69C37 -73 39 -80 46 -78C48 -82 52 -81 55 -78C62 -73 68 -74 73 -80Z', 'M44 -69l9 1M46 -78l8 4M48 -59l6 -4');
    s += '<path d="M-26 -126C-10 -114 18 -114 30 -126" fill="none" stroke="#2b5a84" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M-44 -212C-30 -222 -14 -224 -4 -222" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>';
  }
  if (cut) s += leaving(d, o.pc || '#ff9f43', o.sub); else d.p = null;
  return s + '</g>';
}
/* 대야(물통) : cx 가운데, top 수면, bottom 바닥 */
function tub(cx, top, bottom, w, hot, front) {
  const l = cx - w / 2, r = cx + w / 2, c = hot ? '#ff7a4d' : '#4fb3f0';
  if (!front) return '<path d="M' + l + ' ' + (top - 14) + 'L' + (l + 12) + ' ' + bottom + 'H' + (r - 12) + 'L' + r + ' ' + (top - 14) + 'Z" fill="' + c + '" opacity=".14"/>';
  return '<path d="M' + (l + 3) + ' ' + top + 'q' + (w / 8) + ' -7 ' + (w / 4) + ' 0t' + (w / 4) + ' 0t' + (w / 4) + ' 0t' + (w / 4 - 6) + ' 0L' + (r - 12) + ' ' + bottom + 'H' + (l + 12) + 'Z" fill="' + c + '" opacity=".34"/><path d="M' + l + ' ' + (top - 14) + 'L' + (l + 12) + ' ' + bottom + 'H' + (r - 12) + 'L' + r + ' ' + (top - 14) + '" fill="none" stroke="#8e99a6" stroke-width="4" stroke-linejoin="round"/>';
}
/* 주전자 : 원점 = 몸통 가운데, 주둥이는 왼쪽. tilt 이면 왼쪽으로 기울임. 주둥이 끝 = (-58,-14) */
function kettle(x, y, tilt) {
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (tilt ? -28 : 0) + ')"><path d="M-24 -2C-40 -2 -46 -16 -60 -18L-60 -10C-50 -8 -44 14 -24 16Z" fill="#c0392b"/><path d="M-30 -20C-34 4 -30 30 -18 32H24C36 30 40 4 34 -20Z" fill="#e74c3c" stroke="#8e2a1f" stroke-width="3"/><path d="M-28 -22H32" stroke="#8e2a1f" stroke-width="6" stroke-linecap="round"/><circle cx="2" cy="-29" r="6" fill="#4a3829"/><path d="M34 -12C60 -14 58 22 32 20" fill="none" stroke="#4a3829" stroke-width="8" stroke-linecap="round"/></g>';
}
/* 물줄기 : (x0,y0)에서 수평으로 나가 바닥 yg 에 reachPx 앞에 떨어지는 포물선 */
function jet(x0, y0, yg, reachPx, t) {
  if (reachPx < 4) return '';
  const h = yg - y0, path = 'M' + x0 + ' ' + y0 + 'Q' + (x0 + reachPx / 2) + ' ' + y0 + ' ' + (x0 + reachPx) + ' ' + (y0 + h);
  return '<path d="' + path + '" fill="none" stroke="#4fb3f0" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="' + path + '" fill="none" stroke="#e6f6ff" stroke-width="3" stroke-dasharray="10 16" stroke-dashoffset="' + (-(t * 220) % 26) + '"/><ellipse cx="' + (x0 + reachPx) + '" cy="' + yg + '" rx="' + (12 + 3 * Math.sin(t * 20)) + '" ry="4" fill="#4fb3f0" opacity=".7"/>';
}
G.DollCore = { HOT, COLD, ROOM, HOLE, N0, count, make, step, reach, svg, tub, kettle, jet };
})(typeof window !== 'undefined' ? window : globalThis);
