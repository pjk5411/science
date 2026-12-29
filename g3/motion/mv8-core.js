/* 운동과 에너지 8차시 「운동 예측」 · 실험 (전역 MV8, 그림 도구는 mv1-core.js 의 MV1)
   MV8.createPend : 줄에 매단 추를 끌어 놓을 높이를 정하고, 반대편에 예측 깃발을 놓은 뒤 확인 (공기 저항·마찰 없음 / 있음)
   MV8.createFire : 처음 속력 손잡이를 끌고 예측 깃발을 놓은 뒤 폭죽을 쏘아 올려 가장 높은 곳 확인
   과학 약속
   - 공기 저항·마찰이 없을 때만 역학적 에너지 보존. 추는 처음 놓은 높이와 같은 높이까지 올라간다.
   - 추의 기준면은 가장 낮은 곳 O, 폭죽의 기준면은 쏘는 곳. 화면에 적는다.
   - 폭죽은 공기 저항이 없다고 본 모형이다(실제 높이는 더 낮다). 결과·막대는 학생이 놓거나 쏜 뒤에만 나타난다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, G = 9.8;
  var CP = '#ffd60a', CK = '#30d158', CH = '#ff8a5c';
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return;
    var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(14, w * 2.3));
    ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col);
  }
  /* 위치 에너지는 노란색 빗금, 운동 에너지는 초록색 점: 색만으로 구분하지 않음 */
  function seg(c, x, y, w, h, kind) {
    if (w < 1 || h < 1) return;
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.fillStyle = kind === 'p' ? CP : kind === 'k' ? CK : CH; c.fill(); c.clip();
    if (kind === 'p') for (var i = -h; i < w; i += 18) ln(c, x + i, y + h, x + i + h, y, 'rgba(90,60,0,.45)', 3);
    else if (kind === 'k') for (var a = x + 9; a < x + w; a += 18) for (var b = y + 9; b < y + h; b += 18) disc(c, a, b, 3, 'rgba(0,50,15,.45)');
    else for (var j = 0; j < w; j += 14) ln(c, x + j, y, x + j, y + h, 'rgba(90,25,0,.4)', 3);
    c.restore();
  }
  function ball(c, x, y, r) { disc(c, x, y, r, lg(c, x - r, y - r, x + r, y + r, [[0, '#f2f5fa'], [.45, '#9aa6b8'], [1, '#3f4756']])); }
  function flag(c, x, y, col, s) { /* (x,y) = 깃대의 가리키는 점 */
    disc(c, x, y, 9, col); ln(c, x, y, x, y - 46, '#e8f0ff', 5);
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y - 46); c.lineTo(x + 46, y - 34); c.lineTo(x, y - 22); c.closePath(); c.fill();
    if (s) T(c, s, x + 52, y - 28, '#fff', 27, 'left', 900);
  }

  /* ================= 실험 1: 줄에 매단 추 ================= */
  function createPend() {
    var PX = 450, L = 500, PY = 80, OY = PY + L, PM = 1000; /* 1 m = 1000 px, 줄 0.5 m */
    var SEL = [{ x: 30, y: 650, w: 320, h: 96, v: 0 }, { x: 366, y: 650, w: 320, h: 96, v: 1 }], GO = { x: 790, y: 650, w: 300, h: 96 };
    var S, out = [], seen = {};
    function th(h) { return Math.acos(1 - h / (L / PM)); }
    function reset(fr) { S = { fr: fr != null ? fr : (S ? S.fr : 0), h0: S ? S.h0 : .15, flag: null, a: 0, w: 0, phase: 0, drag: null, h1: 0, vmax: 0, passed: false, moved: false }; S.a = -th(S.h0); }
    reset(0);
    function hOf(a) { return L / PM * (1 - Math.cos(a)); }
    function bob(a) { return [PX + L * Math.sin(a), PY + L * Math.cos(a)]; }
    function fx(h) { return PX + L * Math.sin(th(h)); }
    function finish() {
      S.phase = 2; S.h1 = hOf(S.a); seen[S.fr + '-' + Math.round(S.h0 * 100)] = 1;
      out.push('<b style="color:#d97706">' + (S.fr ? '저항 있음' : '저항 없음') + ' · A 높이 ' + Math.round(S.h0 * 100) + ' cm</b><br>내 예측 ' + Math.round(S.flag * 100) + ' cm → 반대편 <b>' + Math.round(S.h1 * 100) + ' cm</b><br>O를 지날 때 속력 ' + S.vmax.toFixed(1) + ' m/s');
    }
    return {
      reset: function () { S = null; reset(0); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1) return false;
        for (var i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { reset(SEL[i].v); return false; }
        if (inb(GO, x, y)) { if (S.phase === 2) reset(); else if (S.flag != null) { S.phase = 1; S.w = 0; S.vmax = 0; S.moved = false; } return false; }
        var p = bob(S.phase === 2 ? -th(S.h0) : S.a);
        if (Math.hypot(x - bob(S.a)[0], y - bob(S.a)[1]) < 70 || Math.hypot(x - p[0], y - p[1]) < 70) { reset(); S.drag = 'bob'; return true; }
        if (x > PX + 30 && x < 980 && y > 310 && y < 640) { if (S.phase === 2) reset(); S.drag = 'flag'; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'bob') { var a = Math.atan2(PX - x, Math.max(20, y - PY)); var h = Math.max(.04, Math.min(.2, hOf(a))); S.h0 = Math.round(h * 100) / 100; S.a = -th(S.h0); S.flag = null; }
        else if (S.drag === 'flag') { var v = (OY - y) / PM; S.flag = Math.round(Math.max(.01, Math.min(.24, v)) * 100) / 100; }
      },
      up: function () { S.drag = null; },
      step: function (dt) {
        if (S.phase !== 1) return;
        var n = 60, d = dt * .5 / n, l = L / PM, b = S.fr ? .55 : 0;
        for (var i = 0; i < n; i++) {
          var old = S.w, a0 = S.a;
          S.w += (-G / l * Math.sin(S.a) - b * S.w) * d; S.a += S.w * d;
          if (a0 < 0 && S.a >= 0) S.vmax = Math.abs(S.w) * l;
          if (S.a > 0 && old > 0 && S.w <= 0) { if (!b) S.a = th(S.h0); finish(); return; }
        }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, 760, [[0, '#14263f'], [1, '#2d4a6e']]); c.fillRect(0, 0, 1120, 760);
        /* 활동판 높이 선 */
        [0, 5, 10, 15, 20].forEach(function (cm) { var y = OY - cm / 100 * PM; ln(c, 40, y, 1000, y, cm ? 'rgba(255,255,255,.22)' : '#7cf29a', cm ? 2 : 4, cm ? [8, 8] : null); T(c, cm + ' cm', 1108, y + 9, cm ? '#cfe0ff' : '#7cf29a', 27, 'right', 800); });
        T(c, '기준면: O의 높이', 30, OY + 36, '#7cf29a', 28, 'left', 800);
        box(c, PX - 80, PY - 34, 160, 24, 8, '#8a93a5'); disc(c, PX, PY, 9, '#e8f0ff'); ln(c, PX, PY, PX, OY, 'rgba(255,255,255,.18)', 2, [6, 8]);
        var on = S.phase > 0, p = bob(S.a), a0 = bob(-th(S.h0));
        if (on) { disc(c, a0[0], a0[1], 28, 'rgba(255,255,255,.18)'); ln(c, PX, PY, a0[0], a0[1], 'rgba(255,255,255,.2)', 3); }
        ln(c, PX, PY, p[0], p[1], '#f2f5fa', 4); ball(c, p[0], p[1], 28);
        T(c, 'A', a0[0] - 52, a0[1] + 12, '#fff', 36, 'center', 900); T(c, 'O', PX, OY + 54, '#fff', 36, 'center', 900);
        if (S.phase === 0) T(c, 'A 높이 ' + Math.round(S.h0 * 100) + ' cm', 30, 60, '#fff', 34, 'left', 900);
        var fh = S.flag != null ? S.flag : .03; flag(c, fx(fh), OY - fh * PM, '#ff7a6b');
        T(c, S.flag != null ? '예측 ' + Math.round(S.flag * 100) + ' cm' : '끌어 올려 예측', fx(fh) - 14, OY - fh * PM - 28, '#fff', 27, 'right', 900);
        if (S.phase === 2) { var y1 = OY - S.h1 * PM; ln(c, PX, y1, fx(S.h1) + 190, y1, '#64d2ff', 4, [14, 8]); T(c, '도달 ' + Math.round(S.h1 * 100) + ' cm', fx(S.h1), y1 + 66, '#9fdcff', 32, 'center', 900); }
        /* 에너지 막대 */
        box(c, 764, 18, 340, 318, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        var P = hOf(S.a) / S.h0, K = S.w * S.w * (L / PM) * (L / PM) / (2 * G * S.h0);
        if (S.phase === 2) K = 0;
        [[790, '위치', 'p', P], [868, '운동', 'k', K]].forEach(function (b) { box(c, b[0], 40, 58, 220, 6, '#1b2a42'); if (on) seg(c, b[0], 260 - 220 * Math.min(1, b[3]), 58, 220 * Math.min(1, b[3]), b[2]); T(c, b[1], b[0] + 29, 300, b[2] === 'p' ? CP : CK, 26, 'center', 900); });
        box(c, 1004, 40, 58, 220, 6, '#1b2a42');
        if (on) { var p1 = Math.min(1, P), k1 = Math.min(1 - p1, K); seg(c, 1004, 260 - 220 * p1, 58, 220 * p1, 'p'); seg(c, 1004, 260 - 220 * (p1 + k1), 58, 220 * k1, 'k'); if (S.fr) seg(c, 1004, 40, 58, 220 * Math.max(0, 1 - p1 - k1), 'h'); }
        T(c, '합', 1033, 300, '#fff', 26, 'center', 900);
        if (on && S.fr) T(c, '주황 줄무늬: 다른 에너지', 934, 328, CH, 22, 'center', 800, 320);
        else if (!on) T(c, '놓은 뒤에 보여요', 934, 160, '#8ea6c4', 26, 'center', 800, 200);
        box(c, 0, 640, 1120, 120, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, b.v ? '저항 있음' : '저항 없음', S.fr === b.v ? '#0a66c2' : '#1f3149', S.fr === b.v, 32); });
        var ready = S.phase === 2 || (S.phase === 0 && S.flag != null);
        btn(c, GO, S.phase === 2 ? '다시 놓기' : S.phase ? '운동 중…' : S.flag == null ? '깃발 먼저' : '추 놓기', ready ? '#c2410c' : '#2c3a4e', ready, 34);
      }
    };
  }

  /* ================= 실험 2: 폭죽 쏘아 올리기 ================= */
  var VS = [4.9, 9.8, 14.7, 19.6];
  function createFire() {
    var GY = 590, PM = 25, X = 430, LX = 110; /* 1 m = 25 px */
    var SEL = [{ x: 30, y: 650, w: 200, h: 96, v: 1 }, { x: 246, y: 650, w: 200, h: 96, v: 2 }], GO = { x: 790, y: 650, w: 300, h: 96 };
    var S, out = [], seen = {};
    function reset(keep) { var o = S; S = { vi: o && keep ? o.vi : 0, m: o && keep ? o.m : 1, flag: null, t: 0, phase: 0, drag: null }; }
    reset();
    function ky(i) { return 540 - i * 130; }
    function v0() { return VS[S.vi]; }
    function H() { return v0() * v0() / (2 * G); }
    function hNow() { var v = v0(); return Math.max(0, v * S.t - 4.9 * S.t * S.t); }
    return {
      reset: function () { S = null; reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1) return false;
        for (var i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { reset(true); S.m = SEL[i].v; return false; }
        if (inb(GO, x, y)) { if (S.phase === 2) reset(true); else if (S.flag != null) { S.phase = 1; S.t = 0; } return false; }
        if (x < 260 && y > 90 && y < 600) { reset(true); S.drag = 'v'; this.move(x, y); return true; }
        if (x > 300 && x < 700 && y > 60 && y < 620) { if (S.phase === 2) reset(true); S.drag = 'flag'; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'v') { var i = Math.max(0, Math.min(3, Math.round((540 - y) / 130))); if (i !== S.vi) S.flag = null; S.vi = i; }
        else if (S.drag === 'flag') S.flag = Math.round(Math.max(.5, Math.min(21, (GY - y) / PM)) * 2) / 2;
      },
      up: function () { S.drag = null; },
      step: function (dt) {
        if (S.phase === 2) { S.boom = (S.boom || 0) + dt; return; }
        if (S.phase !== 1) return;
        S.t += dt * .6;
        if (S.t >= v0() / G) {
          S.t = v0() / G; S.phase = 2; S.boom = 0; seen[v0() + '-' + S.m] = 1;
          var E = .5 * S.m * v0() * v0();
          out.push('<b style="color:#d97706">' + S.m + ' kg · 처음 속력 ' + v0() + ' m/s</b><br>내 예측 ' + S.flag + ' m → 가장 높은 곳 <b>' + H().toFixed(1) + ' m</b><br>처음 운동 에너지 ' + Math.round(E) + '&nbsp;J = 가장 높은 곳의 위치 에너지 ' + Math.round(9.8 * S.m * H()) + '&nbsp;J');
        }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, GY, [[0, '#070f22'], [1, '#2b4a74']]); c.fillRect(0, 0, 1120, 760);
        var i;
        for (i = 0; i < 40; i++) disc(c, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*700) + 20, ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*480) + 20, 1.5, 'rgba(255,255,255,.35)');
        c.fillStyle = '#3b4a33'; c.fillRect(0, GY, 1120, 60); ln(c, 0, GY, 1120, GY, '#c9d79a', 4);
        /* 높이 자 */
        ln(c, 700, GY, 700, GY - 20 * PM, '#e8f0ff', 3);
        for (i = 0; i <= 20; i++) { var yy = GY - i * PM; ln(c, 700, yy, i % 5 ? 712 : 724, yy, '#e8f0ff', 3); if (i % 5 === 0) T(c, i + ' m', 732, yy + (i ? 9 : 0), '#cfe0ff', 26, 'left', 800); }
        T(c, '기준면: 쏘는 곳', 300, GY + 40, '#fff', 28, 'left', 800);
        /* 속력 손잡이 */
        box(c, 20, 60, 230, 530 - 4, 16, 'rgba(5,10,18,.88)', '#8ea6c4');
        T(c, '처음 속력', 135, 104, '#fff', 30, 'center', 900);
        ln(c, LX - 60, ky(0), LX - 60, ky(3), '#8ea6c4', 10);
        VS.forEach(function (v, k) { disc(c, LX - 60, ky(k), 9, '#cfe0ff'); T(c, v + ' m/s', LX + 20, ky(k) + 10, k === S.vi ? CP : '#cfe0ff', 28, 'left', 900); });
        box(c, LX - 94, ky(S.vi) - 26, 68, 52, 14, '#c2410c', '#fff', 3); ln(c, LX - 76, ky(S.vi) - 7, LX - 44, ky(S.vi) - 7, '#fff', 4); ln(c, LX - 76, ky(S.vi) + 7, LX - 44, ky(S.vi) + 7, '#fff', 4);
        /* 발사통 */
        box(c, X - 22, GY - 40, 44, 40, 6, '#7a4a2a', '#d9a06a', 3);
        if (S.flag != null) { var fy = GY - S.flag * PM; ln(c, X - 90, fy, 690, fy, 'rgba(255,122,107,.75)', 3, [10, 9]); flag(c, 496, fy, '#ff7a6b'); T(c, '예측 ' + S.flag + ' m', 692, fy - 10, '#ffb4a8', 28, 'right', 900); }
        else { flag(c, 540, GY - 2, '#ff7a6b'); T(c, '깃발을 끌어 올려 예측해요', 480, 80, '#ffd60a', 30, 'center', 900); }
        var h = hNow(), by = GY - 56 - h * PM + 16 * Math.min(1, h);
        by = GY - h * PM - 40 * Math.max(0, 1 - h);
        if (S.phase < 2) { ball(c, X, by, 18); if (S.phase === 1) { var v = v0() - G * S.t; if (v > 1) arr(c, X + 40, by + v * 3, X + 40, by - v * 3, '#9fdcff', 6, [12, 8]); } }
        else {
          var R = Math.min(1, (S.boom || 0) * 1.6) * 62, cy = GY - H() * PM;
          for (i = 0; i < 14; i++) { var a = i * .4488; ln(c, X + Math.cos(a) * R * .45, cy + Math.sin(a) * R * .45, X + Math.cos(a) * R, cy + Math.sin(a) * R, i % 2 ? '#ffd60a' : '#ff9ac2', 4); }
          ball(c, X, cy, 18); ln(c, X - 66, cy, X - 26, cy, '#64d2ff', 4, [10, 6]); T(c, H().toFixed(1) + ' m', X - 118, cy - 4, '#9fdcff', 32, 'center', 900); T(c, '속력 0', X - 118, cy + 34, '#9fdcff', 28, 'center', 900);
        }
        /* 에너지 막대 */
        box(c, 820, 30, 284, 560, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        T(c, '에너지', 962, 74, '#fff', 30, 'center', 900);
        var on = S.phase > 0, Emax = .5 * 2 * 19.6 * 19.6, vv = v0() - G * S.t, K = .5 * S.m * vv * vv, E = .5 * S.m * v0() * v0(), u = 420 / Emax;
        [[850, '위치', 'p', E - K], [960, '운동', 'k', K]].forEach(function (b) { box(c, b[0], 90, 70, 420, 6, '#1b2a42'); if (on) seg(c, b[0], 510 - b[3] * u, 70, b[3] * u, b[2]); T(c, b[1], b[0] + 35, 548, b[2] === 'p' ? CP : CK, 28, 'center', 900); T(c, on ? Math.round(b[3]) + ' J' : '?', b[0] + 35, 582, '#fff', 26, 'center', 800); });
        box(c, 0, 640, 1120, 120, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, b.v + ' kg', S.m === b.v ? '#0a66c2' : '#1f3149', S.m === b.v, 32); });
        var ready = S.phase === 2 || (S.phase === 0 && S.flag != null);
        btn(c, GO, S.phase === 2 ? '다시 쏘기' : S.phase ? '올라가는 중…' : S.flag == null ? '깃발 먼저' : '쏘아 올리기', ready ? '#c2410c' : '#2c3a4e', ready, 34);
      }
    };
  }

  window.MV8 = { createPend: createPend, createFire: createFire, seg: seg, ball: ball, arr: arr };
})();
