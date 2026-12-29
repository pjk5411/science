/* 물질의 구성 6차시 「같은 족 원소의 성질」 · 금속·기체 그림과 실험 (전역 EL6, 글씨 도구는 EL1, 표는 EL5)
   과학 약속
   - 리튬·나트륨·칼륨은 무른 은백색 금속이고 자른 면은 공기 중에서 곧 흐려진다. 셋 다 물보다 밀도가 작아 뜨며, 반응해 수소 기체가 생긴다.
   - 물 반응은 학생이 하는 실험이 아니라 「영상(그림으로 다시 만든 것)」으로만 보여 준다. 반응의 세기는 비교하지 않는다(원리·주기성은 다루지 않음).
   - 칼륨은 생긴 수소에 불이 붙어 보라색 불꽃이 보일 수 있다. 구리는 비교용(1족 아님): 물보다 밀도가 커 가라앉고 눈에 띄는 변화가 없다.
   - 18족은 다른 물질과 「거의」 반응하지 않는다. 수소는 1족 칸에 있지만 성질이 다르다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  /* AI 일러스트 PNG (assets/img/mt-*.png): 리튬 · 나트륨 · 칼륨 · 구리 금속 조각 */
  var LUMP_IMG = {};
  ['Li', 'Na', 'K', 'Cu'].forEach(function (k) { var im = new Image(); im.src = '../../assets/img/mt-' + k.toLowerCase() + '.png'; LUMP_IMG[k] = im; });
  var E = window.EL1, T = E.T, box = E.box, TAU = 6.28318;
  var CARDS = {
    Li: { z: 3, ko: '리튬', g: 'a', l: ['무른 금속', '물에 넣으면', '수소가 생겨요'] },
    He: { z: 2, ko: '헬륨', g: 'b', l: ['가벼운 기체', '다른 물질과', '거의 반응 안 함'] },
    K: { z: 19, ko: '칼륨', g: 'a', l: ['은백색 금속', '물과 반응해', '수소가 생겨요'] },
    Ar: { z: 18, ko: '아르곤', g: 'b', l: ['색 없는 기체', '금속을 지키는', '보호 기체로 씀'] },
    Na: { z: 11, ko: '나트륨', g: 'a', l: ['칼로 잘려요', '물에 넣으면', '수소가 생겨요'] },
    Ne: { z: 10, ko: '네온', g: 'b', l: ['색 없는 기체', '거의 반응 안 함', '광고판에 씀'] }
  };
  var NEW = { Rb: { z: 37, ko: '루비듐', g: 'a' }, Kr: { z: 36, ko: '크립톤', g: 'b' }, Cs: { z: 55, ko: '세슘', g: 'a' }, Xe: { z: 54, ko: '제논', g: 'b' } };

  /* 금속 조각: 모서리가 둥근 불규칙한 덩어리. shine 1 = 새로 자른 광택, 0 = 흐려진 겉면 */
  function lump(c, x, y, r, kind, shine) {
    var iml = LUMP_IMG[kind];
    if (iml && iml.complete && iml.naturalWidth) {
      var lw = r * 2.35, lh = lw * iml.naturalHeight / iml.naturalWidth;
      c.save(); c.drawImage(iml, x - lw / 2, y - lh / 2, lw, lh); c.restore(); return;
    }
    var cu = kind === 'Cu', P = [[-1, .1], [-.72, -.55], [-.1, -.72], [.62, -.58], [1, -.02], [.72, .55], [.02, .7], [-.68, .52]];
    var g = c.createLinearGradient(x - r, y - r, x + r, y + r), s = shine === undefined ? 1 : shine;
    function mix(a, b) { return 'rgb(' + a.map(function (v, i) { return Math.round(b[i] + (v - b[i]) * s); }).join(',') + ')'; }
    if (cu) { g.addColorStop(0, '#ffd0ae'); g.addColorStop(.45, '#c8713f'); g.addColorStop(1, '#6e3519'); }
    else { g.addColorStop(0, mix([252, 253, 255], [150, 152, 158])); g.addColorStop(.45, mix([196, 204, 216], [122, 124, 130])); g.addColorStop(1, mix([108, 118, 134], [78, 80, 86])); }
    c.beginPath(); P.forEach(function (p, i) { var q = P[(i + 1) % P.length], mx = x + (p[0] + q[0]) * r / 2, my = y + (p[1] + q[1]) * r / 2; if (!i) { var z = P[P.length - 1]; c.moveTo(x + (z[0] + p[0]) * r / 2, y + (z[1] + p[1]) * r / 2); } c.quadraticCurveTo(x + p[0] * r, y + p[1] * r, mx, my); }); c.closePath();
    c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.stroke();
    /* 각진 면: 윗면 밝게, 옆면 어둡게 (조약돌이 아니라 잘라 낸 금속 덩어리) */
    function face(pts, col) { c.beginPath(); pts.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](x + p[0] * r, y + p[1] * r); }); c.closePath(); c.fillStyle = col; c.fill(); }
    face([[-.66, -.34], [-.08, -.56], [.56, -.42], [.2, -.06], [-.34, -.02]], 'rgba(255,255,255,' + (.12 + .28 * s) + ')');
    face([[.56, -.42], [.82, .02], [.56, .44], [.2, -.06]], 'rgba(0,0,0,.2)');
    face([[-.34, -.02], [.2, -.06], [.56, .44], [.02, .54], [-.5, .4]], 'rgba(0,0,0,.08)');
  }

  /* ---------- 활동 1: 원소 카드 성질로 두 무리 나누기 → 새 원소의 성질 예상 ---------- */
  function createKin() {
    var S, out = [];
    function reset() { S = { phase: 1, at: {}, drag: null, msg: '', good: false, n: 0, a: null, done: {} }; }
    reset();
    var BX = { a: null, b: null };
    function boxR(k) { var y = S.phase === 1 ? 66 : 452, h = S.phase === 1 ? 360 : 132; return { x: k === 'A' ? 20 : 570, y: y, w: 530, h: h }; }
    function inR(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }
    function keys() { return Object.keys(S.phase === 1 ? CARDS : NEW); }
    function home(k) { var i = keys().indexOf(k); return S.phase === 1 ? { x: 16 + i * 182, y: 520, w: 178, h: 224 } : { x: 60 + i * 256, y: 628, w: 232, h: 122 }; }
    function inBox(b) { return keys().filter(function (k) { return S.at[k] === b; }); }
    function rect(k) {
      if (S.drag && S.drag.k === k) { var h = home(k); return { x: S.drag.x - h.w / 2, y: S.drag.y - h.h / 2, w: h.w, h: h.h }; }
      if (!S.at[k]) return home(k);
      var b = boxR(S.at[k]), i = inBox(S.at[k]).indexOf(k);
      if (S.phase === 1) return { x: b.x + 6 + (i % 3) * 175, y: b.y + 52 + Math.floor(i / 3) * 150, w: 168, h: 146 };
      return { x: b.x + 10 + i * 128, y: b.y + 52, w: 122, h: 72 };
    }
    var OK = { x: 440, y: 452, w: 240, h: 62 };
    function check() {
      var A = inBox('A'), B = inBox('B');
      function same(l) { return l.every(function (k) { return CARDS[k].g === CARDS[l[0]].g; }); }
      if (A.length === 3 && B.length === 3 && same(A) && same(B)) {
        S.a = CARDS[A[0]].g === 'a' ? 'A' : 'B'; S.n = 6;
        out.push('✓ (' + (S.a === 'A' ? '가' : '나') + ') <b>리튬·나트륨·칼륨</b>: 금속, 물과 반응해 수소 발생 → 모두 1족');
        out.push('✓ (' + (S.a === 'A' ? '나' : '가') + ') <b>헬륨·네온·아르곤</b>: 기체, 거의 반응하지 않음 → 모두 18족');
        S.phase = 2; S.at = {}; S.good = true; S.msg = '잘 나눴어요! 이제 새 원소 차례예요.';
      } else { S.good = false; S.msg = '성질이 다른 카드가 섞였거나 3장씩이 아니에요.'; }
    }
    function card(c, k, r, held) {
      var d = S.phase === 1 ? CARDS[k] : NEW[k];
      box(c, r.x, r.y, r.w, r.h, 13, S.done[k] ? '#d8f5df' : '#f4f7fb', held ? '#ffd60a' : '#8aa0bd', held ? 5 : 3);
      if (S.phase === 1) {
        var small = r.h < 160;
        T(c, k + ' ' + d.ko, r.x + r.w / 2, r.y + 38, '#10233b', 28, 'center', 800, r.w - 8);
        d.l.forEach(function (s, i) { T(c, s, r.x + r.w / 2, r.y + (small ? 70 + i * 30 : 100 + i * 42), '#23324a', 21, 'center', 700, r.w - 8); });
      } else if (r.h > 90) {
        T(c, k + ' ' + d.ko, r.x + r.w / 2, r.y + 52, '#10233b', 32, 'center', 800, r.w - 10);
        T(c, '원자 번호 ' + d.z, r.x + r.w / 2, r.y + 98, '#a8321f', 24, 'center', 700, r.w - 10);
      } else { T(c, k, r.x + r.w / 2, r.y + 34, '#10233b', 30); T(c, d.ko, r.x + r.w / 2, r.y + 62, '#10233b', 21, 'center', 700, r.w - 6); }
    }
    return {
      reset: reset,
      info: function () { return { n: S.n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1 && inBox('A').length + inBox('B').length === 6 && inR(x, y, OK)) { check(); return false; }
        var l = keys();
        for (var i = l.length - 1; i >= 0; i--) { var k = l[i]; if (!S.done[k] && inR(x, y, rect(k))) { S.drag = { k: k, x: x, y: y, from: S.at[k] }; delete S.at[k]; S.msg = ''; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null;
        var to = inR(g.x, g.y, boxR('A')) ? 'A' : inR(g.x, g.y, boxR('B')) ? 'B' : null;
        if (!to) return;
        if (S.phase === 1) { if (inBox(to).length < 3) S.at[g.k] = to; else { if (g.from) S.at[g.k] = g.from; S.good = false; S.msg = '한 상자에는 3장까지 넣어요.'; } return; }
        var d = NEW[g.k], right = (d.g === 'a') === (to === S.a);
        if (right) { S.at[g.k] = to; S.done[g.k] = 1; S.n++; S.good = true; S.msg = d.ko + '은 ' + (d.g === 'a' ? '1족이라 물과 활발히 반응할 거예요.' : '18족이라 거의 반응하지 않을 거예요.'); out.push('✓ <b>' + d.ko + '(' + g.k + ')</b> ' + (d.g === 'a' ? '1족 → 물과 반응할 것으로 예상' : '18족 → 거의 반응하지 않을 것으로 예상')); }
        else { S.good = false; S.msg = '표에서 ' + d.ko + '의 세로줄을 다시 찾아봐요.'; }
      },
      step: function () { },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var P = window.EL5;
        if (S.phase === 1) {
          T(c, '성질이 비슷한 것끼리 3장씩 모아요', 560, 44, '#ffd60a', 32, 'center', 800, 1060);
          ['A', 'B'].forEach(function (k, i) { var b = boxR(k); box(c, b.x, b.y, b.w, b.h, 18, 'rgba(255,255,255,.05)', i ? '#9fd3ff' : '#ffb27a', 3); T(c, i ? '(나) 무리' : '(가) 무리', b.x + b.w / 2, b.y + 38, i ? '#9fd3ff' : '#ffb27a', 30); });
          if (inBox('A').length + inBox('B').length === 6) { box(c, OK.x, OK.y, OK.w, OK.h, 31, '#0a84ff', '#fff', 3); T(c, '확인하기', 560, 494, '#fff', 32); }
          if (S.msg) T(c, S.msg, 560, inBox('A').length + inBox('B').length === 6 ? 438 + 100 : 468, S.good ? '#7cf29a' : '#ff9d8f', 27, 'center', 800, 1060);
        } else {
          var o = { x: 29, y: 46, cw: 59, ch: 43, gap: 8, num: false };
          var sel = S.drag ? S.drag.k : null;
          o.col = function (z, q) {
            if (sel && NEW[sel].z === z) return ['#ffd60a', '#fff', '#10233b'];
            if (z === 3 || z === 11 || z === 19) return [S.a === 'A' ? '#9a5522' : '#24648f', '#fff', '#fff'];
            if (z === 2 || z === 10 || z === 18) return [S.a === 'A' ? '#24648f' : '#9a5522', '#fff', '#fff'];
            return null; };
          P.table(c, o);
          T(c, '표의 자리를 보고 어느 무리와 닮았을지 넣어요', 560, 32, '#ffd60a', 27, 'center', 800, 1060);
          ['A', 'B'].forEach(function (k) { var b = boxR(k), a = k === S.a; box(c, b.x, b.y, b.w, b.h, 16, a ? 'rgba(154,85,34,.35)' : 'rgba(36,100,143,.35)', a ? '#ffb27a' : '#9fd3ff', 3); T(c, '(' + (k === 'A' ? '가' : '나') + ') ' + (a ? '물과 반응해 수소 발생' : '거의 반응하지 않음'), b.x + b.w / 2, b.y + 36, '#fff', 26, 'center', 800, 510); });
          if (S.n >= 10) { box(c, 200, 628, 720, 108, 22, '#10331f', '#7cf29a', 4); T(c, '자리만 보고 성질을 예상했어요!', 560, 696, '#fff', 36, 'center', 800, 680); }
          if (S.msg) T(c, S.msg, 560, 613, S.good ? '#7cf29a' : '#ff9d8f', 24, 'center', 800, 1080);
        }
        keys().forEach(function (k) { if (!(S.drag && S.drag.k === k)) card(c, k, rect(k)); });
        if (S.drag) card(c, S.drag.k, rect(S.drag.k), true);
      }
    };
  }

  /* ---------- 영상 보기: 금속 카드를 화면에 끌어 놓으면 관찰 영상(칼로 자르기 → 물에 넣기) ---------- */
  var MET = [{ k: 'Li', ko: '리튬' }, { k: 'Na', ko: '나트륨' }, { k: 'K', ko: '칼륨' }, { k: 'Cu', ko: '구리(비교)' }];
  var SCR = { x: 20, y: 70, w: 1080, h: 500 };
  function createWater() {
    var S, out = [];
    function reset() { S = { k: null, t: 0, drag: null, seen: {}, n: 0, rec: false }; }
    reset();
    function home(i) { return { x: 32 + i * 270, y: 596, w: 252, h: 146 }; }
    function cardDraw(c, i, x, y, held) {
      var m = MET[i]; box(c, x, y, 252, 146, 15, '#f4f7fb', held ? '#ffd60a' : '#8aa0bd', held ? 5 : 3);
      lump(c, x + 126, y + 52, 38, m.k, m.k === 'Cu' ? 1 : .35); T(c, m.ko + ' ▶', x + 126, y + 126, '#10233b', 29, 'center', 800, 236);
    }
    function cut(c, t) {
      var cu = S.k === 'Cu', x = 560, y = 370, d = Math.min(1, t / 2.2);
      box(c, 250, 440, 620, 30, 8, '#8a6a45', '#c9a878', 3);
      var ky = 180 + d * (cu ? 138 : 250);
      if (!cu && d >= 1) {
        var gap = Math.min(60, (t - 2.2) * 120), sh = Math.max(0, 1 - Math.max(0, t - 2.8) / 1.8);
        [-1, 1].forEach(function (s) { c.save(); c.beginPath(); c.rect(s < 0 ? 0 : x + s * gap, 0, s < 0 ? x - gap : 1120, 760); c.clip(); lump(c, x + s * gap, y, 100, S.k, 0); c.restore(); var g = c.createLinearGradient(x + s * gap - 12, 0, x + s * gap + 12, 0); g.addColorStop(0, sh > .5 ? '#fff' : '#8b8e95'); g.addColorStop(1, 'rgb(' + [120 + 100 * sh, 122 + 106 * sh, 128 + 112 * sh].map(Math.round).join(',') + ')'); c.fillStyle = g; c.beginPath(); c.ellipse(x + s * gap, y - 2, 17, 64, 0, 0, TAU); c.fill(); });
      } else lump(c, x, y, 100, S.k, cu ? 1 : 0);
      if (t < 2.6) { var g2 = c.createLinearGradient(0, ky - 60, 0, ky + 20); g2.addColorStop(0, '#dfe6ee'); g2.addColorStop(1, '#8593a6'); c.fillStyle = g2; c.beginPath(); c.moveTo(x - 140, ky - 46); c.lineTo(x + 120, ky - 46); c.lineTo(x + 120, ky); c.quadraticCurveTo(x - 40, ky + 14, x - 140, ky - 46); c.fill(); box(c, x + 118, ky - 52, 180, 46, 16, '#3a2c22', '#a88a6c', 3); }
      var msg = cu ? (t > 2.2 ? '칼로 잘 잘리지 않아요' : '칼로 눌러 보는 중') : (t < 2.2 ? '칼로 자르는 중' : t < 3.6 ? '부드럽게 잘리고 자른 면이 반짝여요' : '자른 면이 곧 흐려져요');
      T(c, msg, 560, 528, '#ffd60a', 36, 'center', 800, 1000);
    }
    function water(c, t) {
      var cu = S.k === 'Cu', sy = 300;
      c.save(); var g = c.createLinearGradient(0, sy, 0, 480); g.addColorStop(0, 'rgba(90,170,235,.5)'); g.addColorStop(1, 'rgba(40,100,180,.6)'); c.fillStyle = g; c.beginPath(); c.roundRect(230, sy, 660, 184, [0, 0, 40, 40]); c.fill();
      c.strokeStyle = 'rgba(220,240,255,.85)'; c.lineWidth = 5; c.beginPath(); c.moveTo(225, 230); c.lineTo(230, 444); c.quadraticCurveTo(232, 486, 275, 486); c.lineTo(845, 486); c.quadraticCurveTo(888, 486, 890, 444); c.lineTo(895, 230); c.stroke();
      c.beginPath(); c.moveTo(232, sy); c.lineTo(888, sy); c.stroke(); c.restore();
      var drop = Math.min(1, t / 1), run = Math.max(0, t - 1), left = Math.max(0, 1 - run / 6), x = 560, y = 170 + drop * drop * (sy - 170), i;
      if (cu) { y = t < 1 ? y : Math.min(468, sy + (t - 1) * 190); lump(c, x, y, 32, 'Cu', 1); }
      else if (left > 0) {
        x += Math.sin(run * 1.7) * 210 * Math.min(1, run); var r = 14 + 24 * left;
        if (t >= 1) {
          for (i = 0; i < 16; i++) { var p = (t * 1.5 + i * .137) % 1; c.strokeStyle = 'rgba(255,255,255,' + (.9 - p * .7) + ')'; c.lineWidth = 2.5; c.beginPath(); c.arc(x + Math.sin(i * 2.4) * (r + 8), sy + 34 - p * 44, 3 + (i % 3) * 2, 0, TAU); c.stroke(); }
          for (i = 0; i < 9; i++) { var q = (t * .8 + i * .111) % 1; c.fillStyle = 'rgba(230,240,255,' + (.55 * (1 - q)) + ')'; c.beginPath(); c.arc(x + Math.sin(i * 3.1 + t) * 30, sy - 24 - q * 120, 6 + q * 10, 0, TAU); c.fill(); }
        }
        if (S.k === 'K' && t > 1.3) { for (i = -1; i <= 1; i++) { var fh = (58 - Math.abs(i) * 20) * (1 + .18 * Math.sin(t * 17 + i * 2)); var fg = c.createLinearGradient(0, y, 0, y - fh); fg.addColorStop(0, 'rgba(235,190,255,.95)'); fg.addColorStop(1, 'rgba(150,90,230,0)'); c.fillStyle = fg; c.beginPath(); c.moveTo(x + i * 18 - 14, y - 8); c.quadraticCurveTo(x + i * 18 - 10, y - fh * .6, x + i * 18, y - fh - 8); c.quadraticCurveTo(x + i * 18 + 10, y - fh * .6, x + i * 18 + 14, y - 8); c.fill(); } }
        if (S.k === 'Na' && t > 2) { var bg = c.createRadialGradient(x - r * .3, y - r * .3, 2, x, y, r); bg.addColorStop(0, '#fff'); bg.addColorStop(1, '#8e99a9'); c.fillStyle = bg; c.beginPath(); c.arc(x, y - 2, r * .85, 0, TAU); c.fill(); }
        else lump(c, x, y - 2, r, S.k, .5);
      }
      if (t < 1) { c.strokeStyle = '#cfd8e3'; c.lineWidth = 7; c.lineCap = 'round'; [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(x + s * 20, y - 6); c.quadraticCurveTo(x + 70 + s * 14, y - 70, x + 190, y - 100 + s * 6); c.stroke(); }); }
      var msg = cu ? (t < 2.6 ? '물에 넣어요' : '가라앉고, 눈에 띄는 변화가 없어요') : (t < 2.2 ? '쌀알만 한 조각을 물에 넣어요' : left > 0 ? (S.k === 'K' ? '물에 떠서 움직이며 수소 기체 발생 · 보라색 불꽃' : '물에 떠서 움직이며 수소 기체가 생겨요') : '조각이 모두 반응해 사라졌어요');
      T(c, msg, 560, 536, '#ffd60a', 34, 'center', 800, 1000);
    }
    var END_T = 5 + 7.6;
    return {
      reset: reset,
      info: function () { return { n: S.n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { for (var i = 0; i < 4; i++) { var r = home(i); if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) { S.drag = { i: i, x: x, y: y }; return true; } } return false; },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () { var d = S.drag; if (!d) return; S.drag = null; if (d.y < SCR.y + SCR.h) { S.k = MET[d.i].k; S.t = 0; S.rec = false; } },
      step: function (dt) {
        if (!S.k) return; S.t += dt;
        if (!S.rec && S.t >= END_T) {
          S.rec = true; var ko = MET.filter(function (m) { return m.k === S.k; })[0].ko;
          if (S.k !== 'Cu' && !S.seen[S.k]) { S.seen[S.k] = 1; S.n++; }
          out.push(S.k === 'Cu' ? '· <b>' + ko + '</b>: 칼로 잘 안 잘림 · 물에 가라앉고 변화 없음' : '✓ <b>' + ko + '</b>: 무르게 잘림 · 자른 면이 흐려짐 · 물에서 수소 발생');
        }
      },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '관찰 영상 (그림으로 다시 만든 것)', 24, 46, '#ffd60a', 31, 'left');
        T(c, '직접 실험하지 않아요', 1096, 46, '#ff9d8f', 29, 'right');
        box(c, SCR.x, SCR.y, SCR.w, SCR.h, 20, '#06101c', S.drag && S.drag.y < 570 ? '#ffd60a' : '#56708f', 5);
        if (!S.k) { T(c, '▶', 560, 300, 'rgba(255,255,255,.5)', 90); T(c, '금속 카드를 이 화면에 끌어 놓아요', 560, 392, '#fff', 36, 'center', 800, 1000); }
        else {
          c.save(); c.beginPath(); c.rect(SCR.x + 4, SCR.y + 4, SCR.w - 8, SCR.h - 8); c.clip();
          var name = MET.filter(function (m) { return m.k === S.k; })[0].ko, t = Math.min(S.t, END_T);
          if (t < 5) { cut(c, t); T(c, name + ' · ① 칼로 자르면', 560, 128, '#fff', 36); }
          else {
            water(c, t - 5); T(c, name + ' · ② 물에 넣으면', 560, 128, '#fff', 36);
            /* 투명 보호막 */
            box(c, 180, 156, 760, 344, 14, 'rgba(170,210,255,.06)', 'rgba(190,225,255,.45)', 3); T(c, '투명 보호막', 1010, 190, '#bfe0ff', 22, 'center', 700, 150);
          }
          c.restore();
        }
        for (var i = 0; i < 4; i++) if (!(S.drag && S.drag.i === i)) { var r = home(i); cardDraw(c, i, r.x, r.y); }
        if (S.drag) cardDraw(c, S.drag.i, S.drag.x - 126, S.drag.y - 110, true);
      }
    };
  }
  window.EL6 = { lump: lump, createKin: createKin, createWater: createWater };
})();
