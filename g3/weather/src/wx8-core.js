/* 날씨와 기후 변화 8차시 「공기의 상승과 구름 생성」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX8)
   - createBottle : 페트병 구름 만들기 (간이 가압 장치를 끌어 누르고, 뚜껑을 옆으로 끌어 열기 · 향 연기 넣기)
   - createParcel : 공기 덩어리를 끌어 올리기 (기온·이슬점·포화 수증기압·상대 습도·부피가 함께 변함)
                    opt.mountain: 도전 · 산을 넘는 공기 (산을 따라 끌어 넘기기)
   - createShape  : 상승 기류 화살표를 끌어 세기를 바꾸면 구름 모양이 층운형 ↔ 적운형으로 이어서 변함
   과학 약속 (지도서 참고 자료):
     구름이 생기기 전 공기 덩어리는 100 m 올라갈 때마다 기온 약 1 ℃, 이슬점 약 0.2 ℃ 낮아짐 (10 ℃/km, 2 ℃/km)
     이슬점에 도달한 뒤(구름 속)는 약 0.5 ℃/100 m (5 ℃/km) · 구름 밑면 높이 ≈ 125 m × (기온 − 이슬점)
     포화 수증기압: Magnus 식(hPa) · 기압 P(z) ≈ 1013 × e^(−z/8.4 km) · 부피 비 = (T/T0) × (P0/P) (실제 계산값)
     비는 내리지 않는다고 봄(물방울은 공기 덩어리 안에 남음) → 다시 내려오면 같은 높이에서 물방울이 사라짐
   과장: 공기 덩어리 크기, 물방울 크기·떨어지는 속력, 산의 가로 거리 (화면에 밝힘)
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reveal(n) · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function btn(c, b, s, on, s2) { rr(c, b.x, b.y, b.w, b.h, 14, on ? '#0a84ff' : 'rgba(10,132,255,.22)'); c.strokeStyle = '#0a84ff'; c.lineWidth = 2; c.stroke();
  if (s2) { txt(c, s, b.x + b.w / 2, b.y + b.h / 2 - 2, '#fff', 20, 'center', 900); txt(c, s2, b.x + b.w / 2, b.y + b.h / 2 + 22, 'rgba(255,255,255,.85)', 15, 'center', 700); }
  else txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', 21, 'center', 800); }
function hit(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
/* 여러 줄 정보 상자 (글자 크기에 맞춰 너비를 잼) */
function infoBox(c, x, y, rows, px, al) {
  px = px || 18; c.font = '800 ' + px + 'px ' + F; var w = 0; rows.forEach(function (r) { w = Math.max(w, c.measureText(r[0] + '  ' + r[1]).width); }); w += 34;
  var lh = px * 1.5, h = rows.length * lh + 18, x0 = al === 'right' ? x - w : x;
  rr(c, x0, y, w, h, 12, 'rgba(8,12,20,.86)'); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1.5; c.stroke();
  rows.forEach(function (r, i) { var yy = y + 12 + lh * (i + .78); txt(c, r[0], x0 + 14, yy, 'rgba(255,255,255,.78)', px, 'left', 700); txt(c, r[1], x0 + w - 14, yy, r[2] || '#fff', px, 'right', 900); });
  return { x: x0, y: y, w: w, h: h };
}
/* 구름 덩이 (부드러운 흰 원) */
function puff(c, x, y, r, a, shade) {
  var g = c.createRadialGradient(x - r * .25, y - r * .35, r * .1, x, y, r);
  g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(.7, 'rgba(236,240,246,' + a * .92 + ')'); g.addColorStop(1, 'rgba(' + (shade ? '190,198,210' : '225,230,238') + ',0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
}
/* 늘 같은 자리의 무작위 점 (시드) */
function seeded(n, seed) { var a = [], s = seed || 7; function r() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; } for (var i = 0; i < n; i++) a.push([r(), r(), r()]); return a; }

var CBL = seeded(46, 21);
/* 구름 그리기 : s 0(층운형) ~ 1(적운형) 이어서 변함, k = 크기 배율 */
function cloudShape(c, x0, yb, s, a, k) {
  if (a < .02) return; k = k || 1;
  var w = (900 - 620 * Math.pow(s, .8)) * k, ht = (30 + 290 * s) * k;
  CBL.forEach(function (p) { var u = p[0] * 2 - 1, v = p[1], dome = 1 - u * u * (.25 + .75 * s);
    var x = x0 + u * w / 2, y = yb - (14 * k) - v * ht * dome, r = (26 + 44 * s) * k * (.7 + .5 * p[2]) * (1 - .35 * v * (1 - s));
    if (y > yb - 10 * k) y = yb - 10 * k; puff(c, x, y, r, a * .95, v < .3); });
  c.fillStyle = 'rgba(170,180,195,' + .5 * a + ')'; c.beginPath(); c.ellipse(x0, yb - 6 * k, w * .45, 10 * k, 0, 0, 6.2832); c.fill();
}
/* ---------- 물리 ---------- */
function es(T) { return 6.112 * Math.exp(17.67 * T / (T + 243.5)); }          /* 포화 수증기압 hPa */
function Pz(z) { return 1013 * Math.exp(-z / 8.4); }                          /* 기압 hPa, z km */
function wmix(e, p) { return 622 * e / (p - e); }                              /* 혼합비 g/kg */
function lcl(T0, Td0) { return Math.max(0, (T0 - Td0) / 8); }                 /* 구름 밑면 km = 125 m × (기온 − 이슬점) */
function state(T0, Td0, z) {
  var zc = lcl(T0, Td0), cloud = z > zc + 1e-6, T, Td;
  if (!cloud) { T = T0 - 10 * z; Td = Td0 - 2 * z; } else { T = T0 - 10 * zc - 5 * (z - zc); Td = T; }
  var p = Pz(z), liq = cloud ? Math.max(0, wmix(es(Td0), 1013) - wmix(es(T), p)) : 0;
  return { z: z, T: T, Td: Td, es: es(T), rh: Math.min(100, 100 * es(Td) / es(T)), V: (T + 273.15) / (T0 + 273.15) * 1013 / p, liq: liq, cloud: cloud, zc: zc };
}

/* ===================== 1. 페트병 구름 ===================== */
function createBottle() {
  var W = 1120, H = 760, out = [], t = 0, S, TROOM = 22, TD = 21;   /* 따뜻한 물을 조금 넣은 병: 이슬점이 기온에 가까움 */
  var BX = 380, BT = 210, BB = 690, BW = 230;                        /* 병 몸통 */
  var PUMP = { x: BX - 26, y: 34, w: 52, h: 96 };                     /* 간이 가압 장치 */
  var KNOB = { x0: BX + 46, y: 138 };                                 /* 뚜껑 손잡이 (옆으로 끌면 열림) */
  var BSM = { x: 720, y: 560, w: 370, h: 64 }, BNEW = { x: 720, y: 640, w: 370, h: 64 };
  var FOGP = seeded(60, 11), SMK = seeded(26, 5);
  function reset() { S = { P: 1, Tg: TROOM, Tr: TROOM, fog: 0, smoke: false, sm: 0, n: 0, hy: 0, armed: true, drag: null, kx: 0, ev: null, msg: '', mt: 0, plain: false, smk: false, clear: false, cleared: false, reveal: 0 }; }
  reset();
  function say(s) { S.msg = s; S.mt = 3; }
  function stroke() {
    if (S.P >= 1.79) { say('더 눌러지지 않아요. 이제 뚜껑을 열어 봐요.'); return; }
    var P0 = S.P; S.P = Math.min(1.8, S.P + .035); S.n++;
    S.Tg += .15 * (S.Tg + 273.15) * (Math.pow(S.P / P0, .286) - 1);       /* 압축되며 조금 따뜻해짐 */
    if (S.fog > .25 && !S.cleared) { S.cleared = true; S.clear = true; out.push('흐린 동안 펌프를 누르니 병 속 <b>흐림이 사라졌어요</b>.'); }
  }
  function open() {
    if (S.P < 1.02) { say('펌프를 먼저 여러 번 눌러 공기를 채워요.'); return; }
    var cool = .35 * (S.Tg + 273.15) * (1 - Math.pow(1 / S.P, .286));      /* 갑자기 팽창 → 병 속 공기가 식음 (벽에서 열이 들어와 일부만) */
    S.ev = { P: S.P, n: S.n, smoke: S.smoke, t0: S.Tr, min: S.Tr, fog: 0, t: 0 };
    S.Tg -= cool; S.P = 1; S.n = 0; S.cleared = false;
  }
  function fogWord(f) { return f > .55 ? '<b>뿌옇게 흐려짐</b>' : f > .15 ? '<b>살짝 흐려짐</b>' : '거의 변화 없음'; }
  function bodyPath(c, k) {
    var b = (S.P - 1) * 10 * k, l = BX - BW / 2 - b, r = BX + BW / 2 + b;
    c.beginPath(); c.moveTo(BX - 40, 150); c.lineTo(BX + 40, 150); c.quadraticCurveTo(BX + 44, 190, r - 6, BT + 10); c.quadraticCurveTo(r + 6, BT + 30, r, BT + 70);
    c.lineTo(r, BB - 22); c.quadraticCurveTo(r, BB, r - 24, BB); c.lineTo(l + 24, BB); c.quadraticCurveTo(l, BB, l, BB - 22); c.lineTo(l, BT + 70);
    c.quadraticCurveTo(l - 6, BT + 30, l + 6, BT + 10); c.quadraticCurveTo(BX - 44, 190, BX - 40, 150); c.closePath();
  }
  function draw(c) {
    c.fillStyle = '#10161f'; c.fillRect(0, 0, W, H);
    rr(c, 40, 692, 680, 20, 8, '#3a3f48');                                  /* 책상 */
    /* 병 속 */
    c.save(); bodyPath(c, 1); c.fillStyle = 'rgba(140,200,255,.08)'; c.fill(); c.clip();
    c.fillStyle = 'rgba(80,160,230,.55)'; c.fillRect(0, BB - 40, W, 40); txt(c, '따뜻한 물 조금', BX + 40, BB - 12, '#dff1ff', 15, 'center', 800);
    if (S.sm > .01) SMK.forEach(function (p, i) { var x = BX - 90 + p[0] * 180 + Math.sin(t * .7 + i) * 10, y = BT + 30 + ((p[1] + t * .02 * (1 + p[2])) % 1) * 400; c.globalAlpha = .1 * S.sm; dot(c, x, y, 18 + p[2] * 20, '#c8c8c8'); }); c.globalAlpha = 1;
    if (S.fog > .005) { c.fillStyle = 'rgba(235,240,246,' + (.72 * S.fog) + ')'; c.fillRect(0, 140, W, BB - 180);
      FOGP.forEach(function (p, i) { c.globalAlpha = .35 * S.fog; dot(c, BX - 110 + p[0] * 220 + Math.sin(t + i) * 6, 170 + p[1] * 470, 16 + p[2] * 26, '#fff'); }); c.globalAlpha = 1; }
    c.restore();
    bodyPath(c, 1); c.strokeStyle = 'rgba(200,230,255,.85)'; c.lineWidth = 4; c.stroke();
    /* 액정 온도계 (병 안 띠) */
    rr(c, BX - 92, 300, 30, 250, 8, '#20262f'); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.5; c.stroke();
    for (var k = 0; k < 8; k++) { var tk = 16 + k, on = Math.abs(S.Tr - tk) < .6; rr(c, BX - 88, 528 - k * 30, 22, 24, 5, on ? 'hsl(' + (240 - k * 30) + ',90%,55%)' : 'rgba(255,255,255,.06)'); }
    txt(c, '액정 온도계', BX - 77, 576, 'rgba(255,255,255,.75)', 14, 'center', 700);
    /* 뚜껑 · 간이 가압 장치 */
    rr(c, BX - 46, 118, 92, 36, 8, '#2f6db0'); txt(c, '뚜껑', BX, 143, '#fff', 15, 'center', 800);
    var hy = PUMP.y + S.hy * 52;
    rr(c, PUMP.x + 8, PUMP.y + 30, PUMP.w - 16, 90, 8, '#8e8e93');
    c.fillStyle = '#c7c7cc'; c.fillRect(BX - 5, hy, 10, 60);
    rr(c, BX - 62, hy - 26, 124, 30, 12, S.drag && S.drag.k === 'p' ? '#ffd60a' : '#ff9f0a');
    txt(c, '간이 가압 장치', BX + 120, PUMP.y + 82, 'rgba(255,255,255,.85)', 16, 'left', 800);
    if (!S.n && S.P < 1.02 && !S.ev) { arrow(c, BX + 92, hy - 30, BX + 92, hy + 30, '#ffd60a', 5); txt(c, '아래로 끌어 누르기', BX + 112, hy + 6, '#ffd60a', 16, 'left', 800); }
    /* 뚜껑 손잡이 */
    var kx = KNOB.x0 + S.kx;
    c.strokeStyle = '#9fb7d6'; c.lineWidth = 6; c.beginPath(); c.moveTo(BX + 44, KNOB.y); c.lineTo(kx, KNOB.y); c.stroke();
    dot(c, kx + 14, KNOB.y, 18, S.drag && S.drag.k === 'k' ? '#ffd60a' : '#64d2ff');
    if (S.P > 1.1 && !S.drag) { arrow(c, kx + 40, KNOB.y, kx + 100, KNOB.y, '#64d2ff', 4); txt(c, '옆으로 끌어 뚜껑 열기', kx + 108, KNOB.y + 6, '#64d2ff', 16, 'left', 800); }
    if (S.P < 1.02 && S.ev && S.ev.t < .5) { for (var j = 0; j < 6; j++) { var a = -1.2 + j * .45; arrow(c, BX + 40 * Math.cos(a), 110 + 40 * Math.sin(a), BX + (60 + S.ev.t * 120) * Math.cos(a), 110 + (60 + S.ev.t * 120) * Math.sin(a), 'rgba(200,230,255,.7)', 3); } }
    /* 오른쪽 정보 */
    infoBox(c, 720, 200, [['온도계', f1(S.Tr) + ' ℃', '#ffd60a'], ['누른 횟수', S.n + '번'], ['병', S.P > 1.4 ? '아주 단단함' : S.P > 1.15 ? '단단함' : S.P > 1.02 ? '조금 단단함' : '말랑함'], ['향 연기', S.smoke ? '있음' : '없음']], 22);
    btn(c, BSM, '향 연기 넣기', false); btn(c, BNEW, '새 병 (향 연기 없음)', false);
    if (S.reveal) {
      rr(c, 720, 400, 370, 140, 12, 'rgba(48,209,88,.16)');
      txt(c, '뚜껑을 열면 공기가 갑자기 팽창', 735, 432, '#fff', 17, 'left', 800); txt(c, '→ 온도 ↓ → 이슬점 도달 → 응결', 735, 462, '#fff', 17, 'left', 800);
      txt(c, '향 연기 알갱이 = 응결핵', 735, 500, '#5be37d', 18, 'left', 900); txt(c, '(수증기가 달라붙어 물방울이 돼요)', 735, 527, 'rgba(255,255,255,.8)', 15, 'left', 700);
    }
    if (S.mt > 0) tagBox(c, S.msg, W / 2, 740, '#ffd60a', 19);
  }
  return {
    step: function (dt) {
      t += dt; S.mt -= dt;
      S.Tg += (TROOM - S.Tg) * Math.min(1, dt / 3); S.Tr += (S.Tg - S.Tr) * Math.min(1, dt / 4);
      var ft = S.Tg < TD ? clamp((TD - S.Tg) / 5, 0, 1) * (S.smoke ? 1 : .3) : 0;
      S.fog += (ft - S.fog) * Math.min(1, dt * (ft > S.fog ? 7 : 1.4));
      S.sm += ((S.smoke ? 1 : 0) - S.sm) * Math.min(1, dt * 2);
      if (!S.drag || S.drag.k !== 'p') S.hy *= Math.max(0, 1 - dt * 8);
      if (!S.drag || S.drag.k !== 'k') S.kx *= Math.max(0, 1 - dt * 8);
      var e = S.ev; if (e) { e.t += dt; e.min = Math.min(e.min, S.Tr); e.fog = Math.max(e.fog, S.fog);
        if (e.t > 3.2) { out.push('펌프 ' + e.n + '번 · 향 연기 ' + (e.smoke ? '있음' : '없음') + ' → 뚜껑 열기: 온도계 ' + f1(e.t0) + ' → ' + f1(e.min) + ' ℃ · 병 속 ' + fogWord(e.fog));
          if (e.n >= 7) { if (e.smoke) S.smk = true; else S.plain = true; } S.ev = null; } }
    },
    draw: draw,
    down: function (x, y) {
      if (hit(BSM, x, y)) { if (S.P > 1.02) say('병 속 공기가 눌려 있어요. 먼저 뚜껑을 열어요.'); else if (S.smoke) say('향 연기가 이미 들어 있어요.'); else { S.smoke = true; out.push('향에 불을 붙였다 끄고 <b>연기</b>만 병에 넣었어요.'); } return true; }
      if (hit(BNEW, x, y)) { var was = S.smoke; S.P = 1; S.Tg = TROOM; S.fog = 0; S.smoke = false; S.n = 0; S.ev = null; if (was) out.push('새 병으로 바꿨어요 (향 연기 없음).'); return true; }
      var hy = PUMP.y + S.hy * 52;
      if (Math.abs(x - BX) < 80 && y > hy - 50 && y < hy + 30) { S.drag = { k: 'p', y0: y - S.hy * 52 }; return true; }
      var kx = KNOB.x0 + S.kx; if (Math.hypot(x - kx - 14, y - KNOB.y) < 46) { S.drag = { k: 'k', x0: x - S.kx, done: false }; return true; }
      return false;
    },
    move: function (x, y) {
      var d = S.drag; if (!d) return;
      if (d.k === 'p') { S.hy = clamp((y - d.y0) / 52, 0, 1); if (S.hy > .85 && S.armed) { S.armed = false; stroke(); } if (S.hy < .25) S.armed = true; }
      else { S.kx = clamp(x - d.x0, 0, 90); if (S.kx > 45 && !d.done) { d.done = true; open(); } }
    },
    up: function () { S.drag = null; S.armed = true; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: (S.plain ? 1 : 0) + (S.smk ? 1 : 0), plain: S.plain, smoke: S.smk, clear: S.clear, reveal: S.reveal }; },
    reveal: function (on) { S.reveal = on ? 1 : 0; },
    reset: reset
  };
}

/* ===================== 2. 공기 덩어리 올리기 (· 도전: 산을 넘는 공기) ===================== */
function createParcel(opt) {
  opt = opt || {}; var MT = !!opt.mountain;
  var W = 1120, H = 760, out = [], t = 0, S;
  var GY = 700, KY = MT ? 230 : 152;                                  /* 높이 1 km 의 화면 길이 */
  function Y(z) { return GY - z * KY; }
  var SKYW = MT ? W : 660, PX = 260;
  var KIND = MT ? { M: { T0: 22, Td0: 14, name: '공기', col: '#ffd60a' } } : { A: { T0: 25, Td0: 21, name: '공기 A', col: '#ffd60a' }, B: { T0: 25, Td0: 13, name: '공기 B', col: '#ff9f0a' } };
  var BA = { x: 690, y: 12, w: 200, h: 62 }, BB = { x: 900, y: 12, w: 200, h: 62 };
  var GX0 = 712, GX1 = 1096; function GX(T) { return GX0 + (T + 10) * (GX1 - GX0) / 40; }
  var VAP = seeded(28, 3);
  /* 산 (도전): 높이 km, 가로 거리는 줄여 그림 */
  var PK = 560, HM = 2.2; function hill(x) { return HM * Math.exp(-Math.pow((x - PK) / 210, 2)); }
  function reset() { S = { k: MT ? 'M' : 'A', z: 0, x: 90, drag: null, tr: {}, base: {}, gone: {}, peak: false, lee: false, end: false, wx: 0, reveal: 0, done: 0 }; }
  reset();
  function K() { return KIND[S.k]; }
  function cur() { var k = K(); return state(k.T0, k.Td0, S.z); }
  function check() {
    var k = K(), s = cur(); S.tr[S.k] = Math.max(S.tr[S.k] || 0, S.z);
    if (s.cloud && !S.base[S.k]) { S.base[S.k] = s.zc; S.done++;
      out.push((MT ? '산을 오르다가' : '<b>' + k.name + '</b> (지표 기온 ' + k.T0 + ' ℃, 이슬점 ' + k.Td0 + ' ℃) →') + ' 높이 약 <b>' + f1(s.zc) + ' km</b>에서 구름이 생기기 시작했어요.'); }
    if (!MT && !s.cloud && S.base[S.k] && !S.gone[S.k] && S.tr[S.k] > S.base[S.k] + .2) { S.gone[S.k] = true; out.push(k.name + '를 다시 내리니 약 ' + f1(S.base[S.k]) + ' km 아래에서 물방울이 사라졌어요.'); }
    if (MT) {
      if (S.x > PK - 4 && !S.peak) { S.peak = true; out.push('산꼭대기 (높이 약 ' + f1(HM) + ' km) · 기온 ' + f1(s.T) + ' ℃'); }
      if (S.peak && S.x > PK && !s.cloud && S.base.M && !S.lee) { S.lee = true; S.done++; out.push('반대쪽으로 내려오다가 높이 약 <b>' + f1(s.zc) + ' km</b> 아래에서 <b>구름이 사라졌어요</b>.'); }
      if (S.lee && S.x > 1010 && !S.end) { S.end = true; S.done++; out.push('산 아래 도착 · 기온 ' + f1(s.T) + ' ℃ (이 실험에서는 비가 내리지 않았다고 봐요)'); }
    }
  }
  function parcelR(s) { return 44 * Math.cbrt(s.V); }
  function lift(z, r) { return r * .8 * (1 - sm(z / .4)); }          /* 땅 위에 놓인 모습 → 올라가면 가운데가 그 높이 */
  function drawParcel(c, x, y, s, col) {
    var r = parcelR(s), a = Math.min(1, s.liq / 3);
    if (s.cloud) for (var i = 0; i < 9; i++) { var an = i / 9 * 6.2832 + .3; puff(c, x + Math.cos(an) * r * .75, y + Math.sin(an) * r * .55, r * .62, .5 + .4 * a, true); }
    c.fillStyle = 'rgba(255,214,10,.10)'; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
    c.strokeStyle = col; c.lineWidth = 3; c.setLineDash([8, 6]); c.stroke(); c.setLineDash([]);
    var nd = Math.round(VAP.length * clamp(s.liq / 6, 0, 1));
    VAP.forEach(function (p, i) { var rr2 = Math.sqrt(p[0]) * r * .82, an = p[1] * 6.2832 + t * .3 * (p[2] - .5); var px = x + Math.cos(an) * rr2, py = y + Math.sin(an) * rr2;
      if (i < nd) { dot(c, px, py, 5.5, '#ffffff'); c.strokeStyle = 'rgba(120,170,220,.9)'; c.lineWidth = 1.5; c.beginPath(); c.arc(px, py, 5.5, 0, 6.2832); c.stroke(); }
      else dot(c, px, py, 3, 'rgba(120,200,255,.9)'); });
    if (S.drag) { c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r + 8, 0, 6.2832); c.stroke(); }
  }
  function readout(c, x, y, s, al) {
    return infoBox(c, x, y, [['높이', f1(s.z) + ' km'], ['기온', f1(s.T) + ' ℃', '#ff8a7a'], ['이슬점', f1(s.Td) + ' ℃', '#7fd6ff'], ['포화 수증기압', f1(s.es) + ' hPa'], ['상대 습도', Math.round(s.rh) + ' %'], ['부피', '×' + s.V.toFixed(2)]], 17, al);
  }
  function grid(c) {
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#0d2340'); g.addColorStop(1, '#2d6aa0'); c.fillStyle = g; c.fillRect(0, 0, SKYW, GY);
    c.setLineDash([6, 8]); c.lineWidth = 1.5; for (var z = 1; Y(z) > 20; z++) { c.strokeStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(0, Y(z)); c.lineTo(SKYW, Y(z)); c.stroke(); txt(c, z + ' km', 10, Y(z) - 8, 'rgba(255,255,255,.8)', 16, 'left', 800); } c.setLineDash([]);
  }
  function drawMain(c) {
    c.fillStyle = '#0b1622'; c.fillRect(0, 0, W, H); grid(c);
    /* 해와 데워진 땅 */
    dot(c, 600, 52, 26, '#ffd60a'); for (var i = 0; i < 8; i++) { var a = i / 8 * 6.2832; c.strokeStyle = 'rgba(255,214,10,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(600 + Math.cos(a) * 34, 52 + Math.sin(a) * 34); c.lineTo(600 + Math.cos(a) * 46, 52 + Math.sin(a) * 46); c.stroke(); }
    c.fillStyle = '#5b7a40'; c.fillRect(0, GY, SKYW, H - GY);
    var hg = c.createRadialGradient(PX, GY + 6, 10, PX, GY + 6, 140); hg.addColorStop(0, 'rgba(255,150,60,.85)'); hg.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = hg; c.fillRect(PX - 150, GY - 30, 300, 90);
    txt(c, '햇빛에 데워진 땅', PX, GY + 30, '#ffe0b0', 16, 'center', 800);
    txt(c, '공기 덩어리 크기는 과장 · 부피 비율은 계산값', SKYW - 10, H - 12, 'rgba(255,255,255,.75)', 14, 'right', 700);
    /* 구름 밑면 기록 (공기마다 쌓임) */
    Object.keys(S.base).forEach(function (k) { var yb = Y(S.base[k]); c.strokeStyle = KIND[k].col; c.lineWidth = 2.5; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(0, yb); c.lineTo(SKYW, yb); c.stroke(); c.setLineDash([]);
      tagBox(c, KIND[k].name + ' 구름 밑면', 8, yb + 26, KIND[k].col, 16, null, 'left'); });
    var s = cur(), py = Y(S.z) - lift(S.z, parcelR(s));
    drawParcel(c, PX, py, s, K().col); txt(c, K().name, PX, py + 6, '#fff', 18, 'center', 900);
    if (S.z < .02 && !S.drag && !S.tr[S.k]) { arrow(c, PX - 80, py + 10, PX - 80, py - 70, '#ffd60a', 5); txt(c, '위로 끌어 올리기', PX - 92, py - 80, '#ffd60a', 16, 'left', 800); }
    var bx = PX + 74; readout(c, bx, clamp(py - 110, 96, GY - 230), s);
    /* 오른쪽 그래프: 높이(왼쪽 하늘과 같은 눈금)에 따른 기온·이슬점 */
    rr(c, 676, 84, 436, GY - 84 + 56, 14, '#0f1a28');
    txt(c, '높이에 따른 기온·이슬점', 894, 108, 'rgba(255,255,255,.85)', 16, 'center', 800);
    for (var T = -10; T <= 30; T += 10) { var gx = GX(T); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1; c.beginPath(); c.moveTo(gx, 120); c.lineTo(gx, GY); c.stroke(); txt(c, String(T), gx, GY + 24, 'rgba(255,255,255,.8)', 15, 'center', 700); }
    txt(c, '℃', GX1 + 8, GY + 46, 'rgba(255,255,255,.8)', 15, 'right', 700);
    for (var z = 1; Y(z) > 120; z++) { c.strokeStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.moveTo(GX0, Y(z)); c.lineTo(GX1, Y(z)); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, GY); c.lineTo(GX1, GY); c.stroke();
    ['A', 'B'].forEach(function (k) { var zm = S.tr[k]; if (!zm) return; var kk = KIND[k], al = k === S.k ? 1 : .4;
      c.globalAlpha = al;
      [['T', '#ff8a7a', []], ['Td', '#7fd6ff', [9, 7]]].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = 4; c.setLineDash(q[2]); c.beginPath();
        for (var zz = 0; zz <= zm + 1e-6; zz += .02) { var st = state(kk.T0, kk.Td0, Math.min(zz, zm)), gx = GX(st[q[0]]), gy = Y(st.z); if (zz) c.lineTo(gx, gy); else c.moveTo(gx, gy); } c.stroke(); c.setLineDash([]); });
      var st0 = state(kk.T0, kk.Td0, 0); txt(c, k, GX(st0.T) + 16, GY - (k === 'B' ? 34 : 8), kk.col, 17, 'left', 900);
      c.globalAlpha = 1;
      if (S.reveal && S.base[k]) { var zb = S.base[k], sb = state(kk.T0, kk.Td0, zb); c.strokeStyle = kk.col; c.lineWidth = 3; c.beginPath(); c.arc(GX(sb.T), Y(zb), 10, 0, 6.2832); c.stroke(); } });
    if (S.tr[S.k] > .05) { txt(c, '기온', GX(s.T) + 12, Y(S.z) - 10, '#ff8a7a', 16, 'left', 900); txt(c, '이슬점', GX(s.Td) - 12, Y(S.z) - 10, '#7fd6ff', 16, 'right', 900);
      dot(c, GX(s.T), Y(S.z), 6, '#ff8a7a'); dot(c, GX(s.Td), Y(S.z), 6, '#7fd6ff'); }
    txt(c, '실선 기온 · 점선 이슬점', GX1, 138, 'rgba(255,255,255,.7)', 14, 'right', 700);
    if (S.reveal) { var bk = Object.keys(S.base); if (bk.length) { var k0 = bk[bk.length - 1], zb2 = S.base[k0]; tagBox(c, '두 선이 만나는 높이 = 구름 밑면', 900, Y(zb2) - 26, '#5be37d', 16); }
      txt(c, '구름 전: 기온 −10 ℃/km · 이슬점 −2 ℃/km', 894, 164, '#5be37d', 15, 'center', 800); txt(c, '구름 속: 기온 = 이슬점, −5 ℃/km', 894, 186, '#5be37d', 15, 'center', 800); }
    btn(c, BA, '공기 A', S.k === 'A', '눌러서 고르기'); btn(c, BB, '공기 B', S.k === 'B', '눌러서 고르기');
  }
  function drawMountain(c) {
    c.fillStyle = '#0b1622'; c.fillRect(0, 0, W, H); grid(c);
    /* 바람 */
    for (var i = 0; i < 3; i++) { var ph = ((t * .4 + i / 3) % 1) * 60; arrow(c, 20 + ph, 560 - i * 40, 90 + ph, 560 - i * 40, 'rgba(255,255,255,.55)', 3); }
    txt(c, '바람', 60, 590, 'rgba(255,255,255,.8)', 16, 'center', 800);
    /* 바람받이 쪽 구름 (공기가 지나간 자리 중 구름 밑면 위) */
    var zc = lcl(KIND.M.T0, KIND.M.Td0);
    if (S.base.M) for (var x = 100; x <= Math.min(S.wx, PK + 30); x += 26) { var zh = hill(x); if (zh > zc) for (var j = 0; j < 3; j++) puff(c, x + j * 9, Y(zh) - 30 - j * 18, 30 + j * 4, .7, true); }
    /* 산 */
    c.fillStyle = '#5b7a40'; c.beginPath(); c.moveTo(0, H); for (x = 0; x <= W; x += 8) c.lineTo(x, Y(hill(x))); c.lineTo(W, H); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(230,240,200,.5)'; c.lineWidth = 2; c.beginPath(); for (x = 0; x <= W; x += 8) { if (x) c.lineTo(x, Y(hill(x))); else c.moveTo(x, Y(hill(x))); } c.stroke();
    if (S.reveal && S.base.M) { c.strokeStyle = '#ffd60a'; c.lineWidth = 2.5; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(0, Y(zc)); c.lineTo(W, Y(zc)); c.stroke(); c.setLineDash([]); tagBox(c, '구름 밑면 높이', W - 12, Y(zc) - 10, '#ffd60a', 16, null, 'right');
      tagBox(c, '올라감 → 단열 팽창 → 구름', 290, Y(1.6), '#5be37d', 17); tagBox(c, '내려감 → 단열 압축 → 구름 사라짐', 840, Y(1.6), '#ff9f0a', 17); }
    txt(c, '산의 가로 거리는 줄여 그림 · 공기 덩어리 크기 과장', W - 12, H - 12, 'rgba(255,255,255,.8)', 14, 'right', 700);
    var s = cur(), r = parcelR(s), py = Y(S.z) - r - 4;
    drawParcel(c, S.x, py, s, '#ffd60a');
    if (!S.drag && S.x < 100) { arrow(c, S.x + 60, py, S.x + 140, py, '#ffd60a', 5); txt(c, '오른쪽으로 끌어 산 넘기', S.x + 150, py + 6, '#ffd60a', 16, 'left', 800); }
    var bx = S.x + r + 16, al = 'left'; if (bx > W - 310) { bx = S.x - r - 16; al = 'right'; } readout(c, bx, clamp(py - 210, 20, GY - 270), s, al);
  }
  return {
    step: function (dt) { t += dt; },
    draw: function (c) { if (MT) drawMountain(c); else drawMain(c); },
    down: function (x, y) {
      if (!MT && hit(BA, x, y)) { if (S.k !== 'A') { S.k = 'A'; S.z = 0; out.push('<b>공기 A</b>를 골랐어요: 지표 기온 25 ℃, 이슬점 21 ℃'); } return true; }
      if (!MT && hit(BB, x, y)) { if (S.k !== 'B') { S.k = 'B'; S.z = 0; out.push('<b>공기 B</b>를 골랐어요: 지표 기온 25 ℃, 이슬점 13 ℃'); } return true; }
      var s = cur(), r = parcelR(s), px = MT ? S.x : PX, py = MT ? Y(S.z) - r - 4 : Y(S.z) - lift(S.z, r);
      if (Math.hypot(x - px, y - py) < r + 36) { S.drag = { dx: px - x, dy: py - y }; if (!S.tr[S.k]) S.tr[S.k] = 0; return true; }
      return false;
    },
    move: function (x, y) {
      if (!S.drag) return;
      if (MT) { S.x = clamp(x + S.drag.dx, 90, 1040); S.z = hill(S.x); S.wx = Math.max(S.wx, S.x); }
      else { var yy = y + S.drag.dy, z = S.z; for (var it = 0; it < 4; it++) { var k = K(); z = clamp((GY - yy - lift(z, parcelR(state(k.T0, k.Td0, z)))) / KY, 0, 3.6); } S.z = z < .02 ? 0 : z; }
      check();
    },
    up: function () { S.drag = null; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.done, base: S.base, reveal: S.reveal }; },
    reveal: function (on) { S.reveal = on ? 1 : 0; },
    reset: reset
  };
}

/* ===================== 3. 상승 기류와 구름 모양 ===================== */
function createShape() {
  var W = 1120, H = 760, out = [], t = 0, S;
  var GY = 690, CB = 440, CX = 520, AX = 1040;                       /* 땅, 구름 밑면, 구름 가운데, 세기 화살표 자리 */
  var BL = seeded(46, 21), DR = seeded(40, 9), AIR = seeded(18, 4);
  function reset() { S = { s: 0, sc: 0, amt: 0, drag: false, rec: [], idle: 0, last: -1, weak: false, strong: false, off: false, drops: [], reveal: 0 }; }
  reset();
  function word(s) { return s < .08 ? '없음' : s < .4 ? '약함' : s < .7 ? '중간' : '강함'; }
  function shapeWord(s) { return s < .08 ? '물방울이 천천히 떨어지며 구름이 엷어져요' : s < .4 ? '옆으로 넓게 퍼진 <b>납작한</b> 구름' : s < .7 ? '조금 부풀어 오른 구름' : '위로 <b>높이 솟은</b> 구름'; }
  function cloud(c, x0, yb, s, a, k) { cloudShape(c, x0, yb, s, a, k); }
  function draw(c) {
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#0d2340'); g.addColorStop(1, '#3a78ad'); c.fillStyle = g; c.fillRect(0, 0, W, GY);
    c.fillStyle = '#5b7a40'; c.fillRect(0, GY, W, H - GY);
    /* 올라가는 공기 (흐름 선) */
    var sc = S.sc, wid = 900 - 620 * Math.pow(sc, .8);
    if (sc > .03) AIR.forEach(function (p, i) { var x = CX + (p[0] * 2 - 1) * wid * .42, ph = (t * (.15 + .9 * sc) + p[1]) % 1, y = GY - 20 - ph * (GY - CB + 10);
      c.globalAlpha = .55 * Math.sin(ph * Math.PI); arrow(c, x, y + 26 + 20 * sc, x, y, '#ffffff', 2 + 3 * sc); }); c.globalAlpha = 1;
    cloud(c, CX, CB, sc, S.amt);
    /* 떨어지는 물방울 (상승 기류가 없을 때, 크기·속력 과장) */
    S.drops.forEach(function (d) { c.globalAlpha = d.a; dot(c, d.x, d.y, 5, '#bfe6ff'); c.strokeStyle = '#64d2ff'; c.lineWidth = 1.5; c.beginPath(); c.arc(d.x, d.y, 5, 0, 6.2832); c.stroke(); }); c.globalAlpha = 1;
    if (S.drops.length) tagBox(c, '물방울은 공기보다 무거워 천천히 떨어져요', CX, CB + 120, '#bfe6ff', 17);
    /* 세기 화살표 (끌기) */
    var top = GY - 30 - 360 * S.s;
    rr(c, AX - 60, 110, 120, GY - 100, 16, 'rgba(8,12,20,.55)');
    txt(c, '상승 기류', AX, 140, '#fff', 18, 'center', 900); txt(c, '세기', AX, 166, '#fff', 18, 'center', 900);
    if (S.s > .02) arrow(c, AX, GY - 20, AX, top, '#ff9f0a', 10 + 10 * S.s); else { c.strokeStyle = '#ff9f0a'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(AX - 26, GY - 24); c.lineTo(AX + 26, GY - 24); c.stroke(); c.setLineDash([]); }
    dot(c, AX, top, 20, S.drag ? '#ffd60a' : '#ff9f0a'); dot(c, AX, top, 8, '#fff');
    txt(c, word(S.s), AX, GY + 40, '#ffd60a', 20, 'center', 900);
    if (!S.rec.length && !S.drag) { arrow(c, AX - 90, top + 10, AX - 90, top - 60, '#ffd60a', 4); txt(c, '끌어 올리기', AX - 100, top - 70, '#ffd60a', 16, 'right', 800); }
    if (S.reveal) { tagBox(c, S.sc < .5 ? '층운형 (옆으로 넓게 퍼짐)' : '적운형 (위로 솟음)', CX, CB + 60, S.sc < .5 ? '#7fd6ff' : '#ffb340', 19); }
    txt(c, '구름은 간단히 그린 그림 · 물방울 크기와 떨어지는 속력은 과장', W - 12, H - 12, 'rgba(255,255,255,.8)', 14, 'right', 700);
  }
  return {
    step: function (dt) {
      t += dt; S.sc += (S.s - S.sc) * Math.min(1, dt * 1.6);
      if (S.s > .08) { S.amt += (1 - S.amt) * Math.min(1, dt * 1.2); S.drops = []; }
      else { if (S.amt > .05 && Math.random() < dt * 14 * S.amt) S.drops.push({ x: CX + (Math.random() * 2 - 1) * 300, y: CB - 10, a: .9 }); S.amt = Math.max(0, S.amt - dt * .12); }
      S.drops.forEach(function (d) { d.y += 26 * dt; if (d.y > CB + 70) d.a -= dt * .6; }); S.drops = S.drops.filter(function (d) { return d.a > 0; });
      if (!S.drag) { S.idle += dt; if (S.idle > 1.8 && S.last >= 0) { var s = S.last; S.last = -1;
        if (s < .08 && S.amt < .02 && !S.rec.length) return;
        out.push('상승 기류 <b>' + word(s) + '</b> → ' + shapeWord(s)); S.rec.push(s); if (S.rec.length > 5) S.rec.shift();
        if (s >= .08 && s < .4) S.weak = true; if (s >= .7) S.strong = true; if (s < .08) S.off = true; } }
    },
    draw: draw,
    down: function (x, y) { var top = GY - 30 - 360 * S.s; if (Math.abs(x - AX) < 70 && y > top - 50 && y < GY + 30) { S.drag = true; return true; } return false; },
    move: function (x, y) { if (!S.drag) return; S.s = clamp((GY - 30 - y) / 360, 0, 1); },
    up: function () { if (!S.drag) return; S.drag = false; S.idle = 0; S.last = S.s; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: (S.weak ? 1 : 0) + (S.strong ? 1 : 0), weak: S.weak, strong: S.strong, off: S.off, reveal: S.reveal }; },
    reveal: function (on) { S.reveal = on ? 1 : 0; },
    reset: reset
  };
}

window.WX8 = { createBottle: createBottle, createParcel: createParcel, createMountain: function () { return createParcel({ mountain: true }); }, createShape: createShape,
  state: state, lcl: lcl, es: es, puff: puff, seeded: seeded, cloud: cloudShape };
})();
