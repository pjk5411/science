/* 전기 8차시 「전류가 흐르는 코일 주위의 자기장」 공통 코어 (교사 화면 · 학생 태블릿 · 게임이 함께 씀)
   - 정성 모형: 코일을 축 방향 쌍극자로 보고, 위치별 자기장 방향은 쌍극자식 방향만 사용한다.
     나침반 바늘은 지구 자기장(북쪽) 방향과 코일 자기장 방향을 전류 세기·거리 가중으로 합성한다.
   - 절대 수치 없음: 자기장 세기는 '조금 / 많이' 상대 크기로만 표현한다. 자기장 수치(T)·자기 센서 표시 금지.
   - 코일의 극(N/S)은 전류 방향으로 정해진다. revealed가 false이면 N/S 라벨·오른손 규칙 그림·결론 문장을 그리지 않는다.
   만든 사람: 주례중학교 박재국 */
(function (g) {
'use strict';
var W = 1120, H = 760, F = 'px Pretendard Variable, Pretendard, system-ui, sans-serif';
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#E6EDF5'; c.font = (wt || 700) + ' ' + (px || 24) + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function circ(c, x, y, r, fill, stroke, lw) { c.beginPath(); c.arc(x, y, r, 0, 6.2832); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function line(c, pts, col, w) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.strokeStyle = col; c.lineWidth = w || 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
function bg(c) { var gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0c1824'); gr.addColorStop(1, '#09111a'); c.fillStyle = gr; c.fillRect(0, 0, W, H); }
function angDiff(a, b) { var d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }

var COIL = { x: 560, y: 300, w: 280, h: 190 };
var INIT_COMPASS = [{ x: 560, y: 132 }, { x: 872, y: 300 }, { x: 560, y: 492 }, { x: 248, y: 300 }];
var TERM = [{ x: 150, y: 556 }, { x: 250, y: 556 }]; /* (+) 빨강, (−) 파랑 단자 */
var KNOB = { x: 330, y: 648, r: 42 };
var SW = { x: 92, y: 606, w: 84, h: 56 };

function createCoil() {
  var o = {
    dir: 1, I: 1.5, sw: false, revealed: false,
    compasses: INIT_COMPASS.map(function (p) { return { x: p.x, y: p.y, ang: -Math.PI / 2, tx: p.x, ty: p.y }; }),
    seen: { dir: false, levels: {}, moved: {} },
    _take: [], _drag: null, _t: 0
  };
  o.W = W; o.H = H; /* 7차시 bill7-core.js base(o) 패턴: 탐구 장면이 core.W/core.H로 캔버스 크기를 잡는다 */
  function log(s) { o._take.push(s); }
  function levelOf(I) { if (I < 0.5) return 0; if (I < 1.5) return 1; if (I < 2.5) return 2; return 3; }
  function markLevel() {
    var lv = levelOf(o.I);
    if (lv > 0 && !o.seen.levels[lv]) { o.seen.levels[lv] = true; log('전류 세기 ' + (lv === 1 ? '작게' : lv === 2 ? '중간' : '크게') + '로 바꿨어요.'); }
  }
  function fieldAt(px, py) {
    var dx = px - COIL.x, dy = py - COIL.y, d = Math.hypot(dx, dy) || 1;
    var rx = dx / d, ry = dy / d, m = o.dir, dot = m * rx;
    var bx = 3 * dot * rx - m, by = 3 * dot * ry;
    var bl = Math.hypot(bx, by) || 1; bx /= bl; by /= bl;
    var w = o.sw ? (o.I / 3) * 3.2 * cl(210 / d, 0.3, 1) : 0;
    var vx = bx * w, vy = -1 + by * w;
    return Math.atan2(vy, vx);
  }
  o.reset = function () {
    o.dir = 1; o.I = 1.5; o.sw = false; o.revealed = false;
    o.compasses = INIT_COMPASS.map(function (p) { return { x: p.x, y: p.y, ang: -Math.PI / 2, tx: p.x, ty: p.y }; });
    o.seen = { dir: false, levels: {}, moved: {} }; o._take = []; o._drag = null;
  };
  o.down = function (x, y) {
    if (x >= SW.x && x <= SW.x + SW.w && y >= SW.y && y <= SW.y + SW.h) {
      o.sw = !o.sw;
      log(o.sw ? '스위치를 닫았어요. 전류가 흘러요.' : '스위치를 열었어요. 전류가 멈췄어요.');
      return true;
    }
    var kd = Math.hypot(x - KNOB.x, y - KNOB.y);
    if (kd <= KNOB.r + 14) { o._drag = { k: 'knob', y0: y, I0: o.I }; return true; }
    for (var t = 0; t < 2; t++) {
      if (Math.hypot(x - TERM[t].x, y - TERM[t].y) <= 26) { o._drag = { k: 'plug', from: t, x: x, y: y }; return true; }
    }
    for (var i = 0; i < o.compasses.length; i++) {
      var cp = o.compasses[i];
      if (Math.hypot(x - cp.x, y - cp.y) <= 52) { o._drag = { k: 'comp', i: i, dx: cp.x - x, dy: cp.y - y }; return true; }
    }
    return false;
  };
  o.move = function (x, y) {
    var d = o._drag; if (!d) return;
    if (d.k === 'knob') { o.I = cl(d.I0 + (d.y0 - y) / 90, 0, 3); markLevel(); }
    else if (d.k === 'plug') { d.x = x; d.y = y; }
    else if (d.k === 'comp') { var cp = o.compasses[d.i]; cp.x = cl(x + d.dx, 70, W - 70); cp.y = cl(y + d.dy, 70, H - 70); }
  };
  o.up = function () {
    var d = o._drag; o._drag = null; if (!d) return;
    if (d.k === 'plug') {
      var other = 1 - d.from;
      if (Math.hypot(d.x - TERM[other].x, d.y - TERM[other].y) <= 44) {
        o.dir = -o.dir;
        if (!o.seen.dir) { o.seen.dir = true; log('전선을 바꿔 꽂아 전류 방향을 바꾸었어요.'); }
        else log('전류 방향을 다시 바꾸었어요.');
      }
    }
    if (d.k === 'comp') {
      var cp = o.compasses[d.i], ip = INIT_COMPASS[d.i];
      if (Math.hypot(cp.x - ip.x, cp.y - ip.y) >= 40 && !o.seen.moved[d.i]) {
        o.seen.moved[d.i] = true;
        log('나침반을 다른 위치로 옮겼어요. (' + Object.keys(o.seen.moved).length + '곳)');
      }
    }
    if (d.k === 'knob') markLevel();
  };
  o.step = function (dt) {
    o._t += dt;
    for (var i = 0; i < o.compasses.length; i++) {
      var cp = o.compasses[i], ta = fieldAt(cp.x, cp.y);
      cp.ang += angDiff(ta, cp.ang) * Math.min(1, dt * 6);
    }
  };
  o.info = function () {
    return { dir: o.seen.dir, lv: Object.keys(o.seen.levels).length, pos: Object.keys(o.seen.moved).length, n: (o.seen.dir ? 1 : 0) + Object.keys(o.seen.levels).length + Object.keys(o.seen.moved).length, sw: o.sw, I: o.I };
  };
  o.take = function () { var q = o._take; o._take = []; return q; };
  o.draw = function (c) {
    bg(c);
    var t = o._t;
    /* 전류계 */
    box(c, 880, 64, 180, 64, 14, '#101d2a', 'rgba(100,210,255,.4)', 3);
    txt(c, (o.sw ? o.I.toFixed(1) : '0.0') + ' A', 970, 108, '#64D2FF', 34);
    txt(c, '전류계', 970, 58, '#9fb0c2', 20);
    /* 전원 장치 */
    box(c, 60, 556, 360, 150, 18, '#162433', '#5d6f82', 3);
    txt(c, '전원 장치', 130, 592, '#E6EDF5', 24, 'left');
    txt(c, '(+) 빨강  (−) 파랑', 130, 622, '#9fb0c2', 19, 'left');
    /* 단자 + 전선 */
    for (var ti = 0; ti < 2; ti++) {
      circ(c, TERM[ti].x, TERM[ti].y, 18, ti === 0 ? '#C0261C' : '#1D4ED8', '#dfe8f2', 3);
      txt(c, ti === 0 ? '+' : '−', TERM[ti].x, TERM[ti].y + 9, '#fff', 26);
    }
    /* 전선: 단자 → 코일 아래쪽 양끝 (전류 점은 전류 방향으로 흐름) */
    var wEnds = [[TERM[0].x, TERM[0].y, COIL.x - 110, COIL.y + 95], [TERM[1].x, TERM[1].y, COIL.x + 110, COIL.y + 95]];
    for (var wi = 0; wi < 2; wi++) {
      var w = wEnds[wi];
      c.strokeStyle = wi === 0 ? '#FF6A3D' : '#3FA9FF'; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(w[0], w[1]); c.bezierCurveTo(w[0], w[1] + 60, w[2], w[3] - 60, w[2], w[3]); c.stroke();
      if (o.sw) {
        for (var k = 0; k < 3; k++) {
          var u = ((t * 0.45 + k / 3) % 1); if (o.dir < 0) u = 1 - u;
          var bx = (1 - u) * (1 - u) * (1 - u) * w[0] + 3 * (1 - u) * (1 - u) * u * w[0] + 3 * (1 - u) * u * u * w[2] + u * u * u * w[2];
          var by = (1 - u) * (1 - u) * (1 - u) * w[1] + 3 * (1 - u) * (1 - u) * u * (w[1] + 60) + 3 * (1 - u) * u * u * (w[3] - 60) + u * u * u * w[3];
          circ(c, bx, by, 7, '#FFD60A');
        }
      }
    }
    /* 스위치 */
    box(c, SW.x, SW.y, SW.w, SW.h, 12, o.sw ? '#2b3a1f' : '#1c2733', o.sw ? '#FFD60A' : '#5d6f82', 3);
    txt(c, o.sw ? '닫힘' : '열림', SW.x + SW.w / 2, SW.y + 36, o.sw ? '#FFD60A' : '#9fb0c2', 24);
    txt(c, '스위치 (눌러서 열고 닫기)', SW.x + SW.w / 2, SW.y + 82, '#9fb0c2', 18);
    /* 노브 */
    circ(c, KNOB.x, KNOB.y, KNOB.r, '#223449', '#8fa3b8', 3);
    var ka = -Math.PI * 0.75 + (o.I / 3) * Math.PI * 1.5;
    line(c, [KNOB.x, KNOB.y, KNOB.x + Math.cos(ka) * 30, KNOB.y + Math.sin(ka) * 30], '#FFD60A', 6);
    circ(c, KNOB.x, KNOB.y, 8, '#FFD60A');
    txt(c, '전류 세기 노브', KNOB.x, KNOB.y + 66, '#E6EDF5', 20);
    txt(c, o.sw ? o.I.toFixed(1) + ' A' : '전류 0', KNOB.x, KNOB.y + 92, '#64D2FF', 20);
    /* 코일 (가로 원통 + 감은 도선) */
    var cx0 = COIL.x - COIL.w / 2, cy0 = COIL.y - COIL.h / 2;
    var cg = c.createLinearGradient(cx0, cy0, cx0, cy0 + COIL.h);
    cg.addColorStop(0, '#8a6d3b'); cg.addColorStop(0.5, '#c9a86a'); cg.addColorStop(1, '#6d5426');
    box(c, cx0, cy0, COIL.w, COIL.h, 20, cg, '#e8d5a8', 3);
    for (var li = 0; li < 7; li++) {
      var lx = cx0 + 22 + li * 38;
      c.beginPath(); c.ellipse(lx, COIL.y, 12, COIL.h / 2, 0, 0, 6.2832);
      c.strokeStyle = '#5d4a1e'; c.lineWidth = 6; c.stroke();
      c.beginPath(); c.ellipse(lx, COIL.y, 12, COIL.h / 2, 0, -1.2, 1.2);
      c.strokeStyle = '#f5e6b8'; c.lineWidth = 4; c.stroke();
    }
    txt(c, '코일', COIL.x, COIL.y + COIL.h / 2 + 34, '#E6EDF5', 24);
    if (o.revealed) {
      var nSide = o.dir > 0 ? '오른쪽' : '왼쪽';
      txt(c, 'N극: ' + nSide, COIL.x, COIL.y - COIL.h / 2 - 16, '#FFD60A', 26);
      txt(c, 'S극: ' + (o.dir > 0 ? '왼쪽' : '오른쪽'), COIL.x, COIL.y + COIL.h / 2 + 62, '#64D2FF', 22);
      txt(c, '오른손: 네 손가락은 전류 방향, 엄지는 N극 방향', COIL.x, 736, '#FFD60A', 22);
    }
    /* 매달린 클립 (코일 오른쪽) */
    var swing = o.sw ? -34 * (o.I / 3) : 0;
    line(c, [920, 170, 920 + swing, 330], '#9fb0c2', 3);
    var clipAmt = o.sw ? (o.I < 1.5 ? '조금' : o.I < 2.5 ? '보통' : '많이') : '안 끌림';
    c.save(); c.translate(920 + swing, 350); c.rotate(swing * 0.008);
    c.strokeStyle = '#dfe8f2'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.ellipse(0, 0, 14, 34, 0, 0, 6.2832); c.stroke();
    c.beginPath(); c.ellipse(0, -6, 8, 18, 0, 0, 6.2832); c.stroke();
    c.restore();
    txt(c, '클립: ' + clipAmt + ' 끌려옴', 920, 420, '#E6EDF5', 20);
    txt(c, '전류가 흐르는 동안 코일·전선을 만지지 마세요', 560, 736, 'rgba(220,228,238,.6)', 18);
    /* 나침반 */
    for (var ci = 0; ci < o.compasses.length; ci++) {
      var cp = o.compasses[ci];
      circ(c, cp.x, cp.y, 44, 'rgba(233,238,244,.95)', '#8fa3b8', 3);
      circ(c, cp.x, cp.y, 34, null, 'rgba(90,110,130,.5)', 1.5);
      var nx = cp.x + Math.cos(cp.ang) * 26, ny = cp.y + Math.sin(cp.ang) * 26;
      var sx = cp.x - Math.cos(cp.ang) * 26, sy = cp.y - Math.sin(cp.ang) * 26;
      line(c, [sx, sy, nx, ny], '#C0261C', 6);
      circ(c, nx, ny, 6, '#C0261C');
      txt(c, 'N', nx + Math.cos(cp.ang) * 12, ny + Math.sin(cp.ang) * 12 + 6, '#C0261C', 18);
      circ(c, cp.x, cp.y, 5, '#17222f');
    }
    /* 드래그 중인 플러그 */
    if (o._drag && o._drag.k === 'plug') {
      circ(c, o._drag.x, o._drag.y, 20, o._drag.from === 0 ? '#C0261C' : '#1D4ED8', '#fff', 3);
      txt(c, o._drag.from === 0 ? '+' : '−', o._drag.x, o._drag.y + 8, '#fff', 24);
      txt(c, '반대쪽 단자에 갖다 대면 전류 방향이 바뀝니다', 560, 96, '#FFD60A', 22);
    }
  };
  return o;
}

g.EECoil8 = { W: W, H: H, createCoil: createCoil };
})(typeof window !== 'undefined' ? window : globalThis);
