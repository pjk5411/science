/* 별과 우주 6차시 「성운과 성단」 · 그림 도구와 실험 (전역 SR6, 글씨·별 도구는 SR1)
   SR6.createCloud   : 구름 종류와 별의 종류·자리를 바꾸고 [관측하기] — 망원경에 어떻게 보이는지, 빛이 어디로 가는지
   SR6.createCluster : 관측 원을 별 무리에 끌어 놓고 [살펴보기] — 모양·별의 수·색·나이
   과학 약속
   - 기체가 빛을 내려면 아주 뜨거운 별의 강한 빛(주로 눈에 안 보이는 자외선)이 필요하다. 덜 뜨거운 별로는 거의 빛나지 않는다.
   - 티끌은 스스로 빛을 내지 않는다. 곁의 별빛을 튕겨 내면 밝게(별빛과 비슷한 색, 푸른빛이 더 잘 흩어짐), 뒤의 별빛을 막으면 어둡게 보인다.
   - 실제 성간 구름에는 기체와 티끌이 섞여 있다. 「기체가 많은 구름」과 「티끌이 빽빽한 구름」으로 나눈 것은 단순 모형이다.
   - 별 무리의 별 수·나이·색은 대략값과 경향이다. 그림 속 점의 수는 실제 별의 수가 아니다.
   - 버튼을 누르기 전에는 결과를 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var P = window.SR1 || SR1, TAU = 6.283185, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function btn(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 16, on ? '#0a66c2' : '#1f3149', on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, (on ? '✓ ' : '') + label, b.x + b.w / 2, b.y + b.h / 2 + 10, '#fff', 28, 'center', 900, b.w - 16); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function arrow(c, x1, y1, x2, y2, col, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.6; ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - Math.cos(a - .45) * h, y2 - Math.sin(a - .45) * h); c.lineTo(x2 - Math.cos(a + .45) * h, y2 - Math.sin(a + .45) * h); c.fill(); }
  function moving(c, x1, y1, x2, y2, col, t) { for (var i = 0; i < 3; i++) { var u = (t * .35 + i / 3) % 1; disc(c, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 6, col); } }

  /* ---------- 구름 그림: kind = 'emit'(붉게 스스로) · 'refl'(튕김) · 'dark'(가림) · 'gray'(모형) ---------- */
  var CACHE = {};
  function cloudImg(kind, seed, tint) {
    var k = kind + seed + (tint || '');
    if (CACHE[k]) return CACHE[k];
    var S = 400, cv = document.createElement('canvas'); cv.width = cv.height = S; var c = cv.getContext('2d'), q = P.rnd(seed), i;
    var col = { emit: ['255,86,110', '255,128,120', '214,60,110'], refl: tint === 'warm' ? ['255,176,120', '255,205,160', '214,140,100'] : ['120,170,255', '170,205,255', '100,130,230'], dark: ['10,8,12', '18,12,12', '6,5,10'], gray: ['140,150,170', '170,178,196', '110,118,140'] }[kind];
    var al = kind === 'dark' ? .34 : kind === 'gray' ? .11 : .12;
    for (i = 0; i < 300; i++) {
      var a = q() * TAU, d = Math.pow(q(), .8) * (105 + 38 * Math.sin(a * 3 + seed) + 22 * Math.sin(a * 5 + 1)), x = 200 + Math.cos(a) * d, y = 200 + Math.sin(a) * d * .82, r = 14 + q() * 44;
      c.fillStyle = rg(c, x, y, 1, r, [[0, 'rgba(' + col[i % 3] + ',' + al + ')'], [1, 'rgba(' + col[i % 3] + ',0)']]); c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    if (kind === 'emit' || kind === 'refl') for (i = 0; i < 70; i++) { var x2 = 110 + q() * 180, y2 = 130 + q() * 140, r2 = 4 + q() * 18; c.save(); c.translate(x2, y2); c.rotate(q() * 3); c.scale(2.6, .6); c.fillStyle = rg(c, 0, 0, 0, r2, [[0, 'rgba(' + col[1] + ',.16)'], [1, 'rgba(' + col[1] + ',0)']]); c.fillRect(-r2, -r2, r2 * 2, r2 * 2); c.restore(); }
    return (CACHE[k] = cv);
  }
  function cloud(c, x, y, r, kind, seed, tint) { c.drawImage(cloudImg(kind, seed || 7, tint), x - r * 1.35, y - r * 1.35, r * 2.7, r * 2.7); }
  function field(c, x, y, w, h, n, seed) { var q = P.rnd(seed), i; for (i = 0; i < n; i++) disc(c, x + q() * w, y + q() * h, q() > .95 ? 2.4 : 1.1, ['rgba(255,255,255,.9)', 'rgba(200,218,255,.85)', 'rgba(255,238,208,.85)'][i % 3]); }

  /* ================= 실험 1: 별을 옮겨 구름 비추기 ================= */
  var CX = 370, CY = 330;
  var KINDS = [{ x: 748, y: 440, w: 176, h: 70, k: 'gas', n: '기체 구름' }, { x: 932, y: 440, w: 176, h: 70, k: 'dust', n: '티끌 구름' }];
  var TEMPS = [{ x: 748, y: 546, w: 176, h: 70, k: 'hot', n: '뜨거운 별' }, { x: 932, y: 546, w: 176, h: 70, k: 'cool', n: '덜 뜨거운 별' }];
  var GO = { x: 748, y: 652, w: 360, h: 88 };
  function createCloud() {
    var S, out = [], seen = {}, got = {};
    function reset() { S = { x: 640, y: 120, cloud: 'gas', temp: 'hot', res: null, drag: false, t: 0 }; seen = {}; got = {}; }
    reset();
    function judge() {
      var d = Math.hypot(S.x - CX, S.y - CY), near = d < 270, behind = S.y < CY - 90 && Math.abs(S.x - CX) < 130;
      if (S.cloud === 'gas') return { r: near && S.temp === 'hot' ? 'emit' : 'none', near: near, behind: behind };
      return { r: near && !behind ? 'refl' : 'dark', near: near, behind: behind };
    }
    function words(j) {
      var st = S.temp === 'hot' ? '뜨거운 별' : '덜 뜨거운 별', where = j.behind ? '구름 뒤' : j.near ? '구름 곁' : '구름에서 멀리', cl = S.cloud === 'gas' ? '기체 구름' : '티끌 구름';
      var res = { emit: '구름이 <b>스스로</b> 붉게 빛남', refl: '<b>별빛이 구름에서 되돌아 나와</b> 뿌옇게 밝음', dark: '<b>뒤의 별빛을 가려</b> 검게 보임', none: '거의 빛나지 않음' }[j.r];
      return '<b style="color:#d97706">' + cl + ' · ' + st + ' · ' + where + '</b> → ' + res;
    }
    function look(c) { /* 망원경에 보이는 모습 */
      var ex = 928, ey = 214, R = 160, j = S.res;
      disc(c, ex, ey, R + 9, '#3a465c'); disc(c, ex, ey, R, '#040816');
      T(c, '망원경에 보이는 모습', ex, 34, '#cfe0ff', 28, 'center', 900);
      if (!j) { T(c, '?', ex, ey + 34, 'rgba(255,255,255,.3)', 96, 'center', 900); return; }
      c.save(); c.beginPath(); c.arc(ex, ey, R, 0, TAU); c.clip();
      field(c, ex - R, ey - R, R * 2, R * 2, 300, 17);
      if (j.r === 'dark') { c.fillStyle = rg(c, ex, ey, 20, R, [[0, 'rgba(150,160,205,.42)'], [1, 'rgba(150,160,205,.06)']]); c.fillRect(ex - R, ey - R, R * 2, R * 2); field(c, ex - R, ey - R, R * 2, R * 2, 520, 29); }
      var col = S.temp === 'hot' ? '#cfe0ff' : '#ffb489', sx = ex + (j.near ? (S.x < CX ? -80 : 80) : (S.x < CX ? -135 : 135)), sy = ey - (j.near ? 20 : 90);
      if (j.r === 'emit') { cloud(c, ex, ey, 130, 'emit', 7); cloud(c, ex + 10, ey + 8, 80, 'emit', 9); P.star(c, sx, sy, 9, col); }
      else if (j.r === 'refl') { cloud(c, ex, ey, 122, 'refl', 7, S.temp === 'hot' ? '' : 'warm'); P.star(c, sx, sy, 9, col); }
      else if (j.r === 'dark') { cloud(c, ex, ey, 112, 'dark', 7); cloud(c, ex - 12, ey + 6, 76, 'dark', 9); if (!j.behind) P.star(c, sx, sy, 8, col); }
      else { c.globalAlpha = .16; cloud(c, ex, ey, 120, 'gray', 7); c.globalAlpha = 1; if (!j.behind || S.cloud === 'gas') P.star(c, sx, sy, 8, col); }
      c.restore();
      var s = { emit: '붉게 빛나는 구름', refl: '뿌옇게 밝은 구름', dark: '검은 구름 모양', none: '구름이 거의 안 보임' }[j.r];
      T(c, s, ex, 414, '#ffd60a', 34, 'center', 900, 360);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 2; i++) if (inb(KINDS[i], x, y)) { if (S.cloud !== KINDS[i].k) { S.cloud = KINDS[i].k; S.res = null; } return false; }
        for (i = 0; i < 2; i++) if (inb(TEMPS[i], x, y)) { if (S.temp !== TEMPS[i].k) { S.temp = TEMPS[i].k; S.res = null; } return false; }
        if (inb(GO, x, y)) {
          var j = judge(); S.res = j; S.t = 0;
          if (j.r !== 'none') got[j.r] = 1;
          var key = S.cloud + S.temp + (j.behind ? 'b' : j.near ? 'n' : 'f') + j.r;
          if (!seen[key]) { seen[key] = 1; out.push(words(j)); }
          return false;
        }
        if (x < 735 && y < 640) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = Math.max(50, Math.min(690, x)); S.y = Math.max(105, Math.min(560, y)); if (Math.hypot(S.x - CX, S.y - CY) < 150 && !(S.y < CY - 90)) { var a = Math.atan2(S.y - CY, S.x - CX); S.x = CX + Math.cos(a) * 150; S.y = CY + Math.sin(a) * 150; } if (S.y < CY - 90 && Math.hypot(S.x - CX, S.y - CY) < 150) S.y = CY - Math.sqrt(150 * 150 - Math.pow(S.x - CX, 2)); S.res = null; },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#050a16'; c.fillRect(0, 0, 1120, 760);
        c.drawImage(P.sky(730, 760, 61, false), 0, 0);
        T(c, '옆에서 내려다본 모형', 18, 36, '#cfe0ff', 28, 'left', 900);
        T(c, '↑ 더 먼 곳(뒤)', 712, 36, '#8ea6c4', 24, 'right', 800);
        var j = S.res, gas = S.cloud === 'gas', i;
        cloud(c, CX, CY, 118, 'gray', gas ? 7 : 23);
        if (!gas) { var q = P.rnd(5); for (i = 0; i < 130; i++) { var a = q() * TAU, d = Math.sqrt(q()) * 112; disc(c, CX + Math.cos(a) * d, CY + Math.sin(a) * d * .8, 2 + q() * 2.4, '#8a6a55'); } }
        if (j) {
          var ux = S.x - CX, uy = S.y - CY, L = Math.hypot(ux, uy) || 1; ux /= L; uy /= L;
          var hx = CX + ux * 105, hy = CY + uy * 85, col = S.temp === 'hot' ? '#cfe0ff' : '#ffb489';
          if (j.r === 'emit') { cloud(c, CX, CY, 118, 'emit', 7); arrow(c, S.x - ux * 30, S.y - uy * 30, hx, hy, '#c9a8ff', 6); moving(c, S.x - ux * 30, S.y - uy * 30, hx, hy, '#e6d6ff', S.t); arrow(c, CX, CY + 108, CX, 605, '#ff7a8a', 6); moving(c, CX, CY + 108, CX, 600, '#ffc0c8', S.t);
            box(c, 24, 500, 300, 96, 12, 'rgba(5,10,18,.92)', '#ff7a8a', 2); T(c, '구름이 낸 빛', 174, 540, '#ff9aa8', 28, 'center', 900); T(c, '(붉은빛)', 174, 580, '#ff9aa8', 24, 'center', 800);
            box(c, 430, 500, 290, 96, 12, 'rgba(5,10,18,.92)', '#c9a8ff', 2); T(c, '별의 강한 빛', 575, 540, '#d9c4ff', 28, 'center', 900); T(c, '(눈에 안 보임)', 575, 580, '#d9c4ff', 24, 'center', 800); }
          else if (j.r === 'refl') { cloud(c, CX, CY, 118, 'refl', 7, S.temp === 'hot' ? '' : 'warm'); arrow(c, S.x - ux * 30, S.y - uy * 30, hx, hy, col, 6); moving(c, S.x - ux * 30, S.y - uy * 30, hx, hy, '#fff', S.t); arrow(c, CX, CY + 108, CX, 605, col, 6); moving(c, CX, CY + 108, CX, 600, '#fff', S.t);
            box(c, 24, 510, 300, 76, 12, 'rgba(5,10,18,.92)', col, 2); T(c, '되돌아 나온 별빛', 174, 558, col, 28, 'center', 900); }
          else if (j.r === 'dark') { for (i = -1; i < 2; i++) { arrow(c, CX + i * 62, 66, CX + i * 62, CY - 86, '#fff2c0', 6); c.fillStyle = '#ff6b6b'; T(c, '✕', CX + i * 62, CY - 52, '#ff6b6b', 34, 'center', 900); } box(c, 24, 510, 330, 76, 12, 'rgba(5,10,18,.92)', '#ff9a8a', 2); T(c, '뒤의 별빛이 막혀요', 189, 558, '#ffb4a8', 28, 'center', 900, 310); }
          else { arrow(c, CX, 66, CX, 604, 'rgba(255,242,192,.75)', 5); box(c, 24, 510, 330, 76, 12, 'rgba(5,10,18,.92)', '#8ea6c4', 2); T(c, '빛이 대부분 지나가요', 189, 558, '#cfe0ff', 28, 'center', 900, 310); }
        }
        T(c, gas ? '기체가 많은 구름' : '티끌이 빽빽한 구름', CX, CY + 8, '#fff', 30, 'center', 900, 210);
        var sc = S.temp === 'hot' ? '#bcd4ff' : '#ff9d6a';
        c.fillStyle = rg(c, S.x, S.y, 4, 52, [[0, sc], [1, 'rgba(0,0,0,0)']]); c.fillRect(S.x - 52, S.y - 52, 104, 104);
        disc(c, S.x, S.y, 22, sc); c.beginPath(); c.arc(S.x, S.y, 34, 0, TAU); c.setLineDash([6, 7]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
        T(c, S.temp === 'hot' ? '뜨거운 별' : '덜 뜨거운 별', Math.max(95, Math.min(640, S.x)), S.y - 46, sc, 26, 'center', 900);
        /* 보는 곳 */
        box(c, CX - 95, 640, 190, 84, 14, '#1d2c44', '#8ea6c4', 2); T(c, '우리가 보는 곳', CX, 692, '#fff', 26, 'center', 900, 180);
        T(c, '별을 끌어 옮겨요', 18, 744, '#ffd60a', 24, 'left', 800);
        box(c, 732, 0, 388, 760, 0, '#0a1222');
        look(c);
        KINDS.forEach(function (b) { btn(c, b, b.n, S.cloud === b.k); });
        TEMPS.forEach(function (b) { btn(c, b, b.n, S.temp === b.k); });
        box(c, GO.x, GO.y, GO.w, GO.h, 18, '#c2410c', '#ffd60a', 3); T(c, '관측하기', GO.x + GO.w / 2, GO.y + 56, '#fff', 36, 'center', 900);
      }
    };
  }

  /* ================= 실험 2: 별 무리 살펴보기 ================= */
  var GROUPS = [
    { id: 'm45', tag: '가', x: 150, y: 190, nm: '플레이아데스 (M45)', kind: 'o', cnt: '수백~천여 개', age: '약 1억 년', color: '푸른빛 별이 눈에 띔', shape: '일정한 모양 없이 엉성함' },
    { id: 'm13', tag: '나', x: 420, y: 150, nm: 'M13', kind: 'g', cnt: '수십만 개', age: '약 110억 년', color: '노랗고 붉은 별이 많음', shape: '공 모양으로 빽빽함' },
    { id: 'm6', tag: '다', x: 700, y: 205, nm: 'M6 (나비 모양)', kind: 'o', cnt: '수백 개', age: '약 1억 년', color: '푸른빛 별이 많음', shape: '일정한 모양 없이 엉성함' },
    { id: 'm22', tag: '라', x: 965, y: 160, nm: 'M22', kind: 'g', cnt: '수십만 개', age: '약 120억 년', color: '노랗고 붉은 별이 많음', shape: '공 모양으로 빽빽함' }
  ];
  /* 별 무리 그림: kind 'o' 엉성 · 'g' 공 모양. R = 반지름 */
  function swarm(c, x, y, R, kind, seed) {
    var q = P.rnd(seed), i;
    function gs() { return Math.sqrt(-2 * Math.log(q() + 1e-9)) * Math.cos(TAU * q()); }
    var s = R / 160;
    if (kind === 'g') {
      c.fillStyle = rg(c, x, y, 0, R * .72, [[0, 'rgba(255,226,170,.75)'], [.3, 'rgba(255,214,150,.3)'], [1, 'rgba(255,200,130,0)']]); c.fillRect(x - R, y - R, R * 2, R * 2);
      for (i = 0; i < 1900; i++) { var a = q() * TAU, d = Math.min(R, R * .3 * Math.abs(gs()) + (q() < .12 ? q() * R * .6 : 0)); disc(c, x + Math.cos(a) * d, y + Math.sin(a) * d, (q() > .97 ? 2.8 : 1.15) * Math.max(.55, s), ['#ffe2a0', '#ffd27a', '#fff3d8', '#ffa066', '#ffe2a0'][i % 5]); }
    } else {
      var hubs = [[-.3, -.2], [.25, .05], [-.05, .35], [.45, -.35], [-.5, .25]];
      for (i = 0; i < 120; i++) { var h = hubs[i % 5], px = x + (h[0] + gs() * .24) * R, py = y + (h[1] + gs() * .22) * R; if (Math.hypot(px - x, py - y) > R) continue; disc(c, px, py, (1 + q() * 1.4) * Math.max(.6, s), ['#cfdcff', '#fff', '#bcd0ff', '#fff0d0'][i % 4]); }
      for (i = 0; i < 9; i++) { var h2 = hubs[i % 5]; P.star(c, x + (h2[0] + gs() * .13) * R, y + (h2[1] + gs() * .12) * R, Math.max(1.6, (3 + q() * 3) * s), '#bcd4ff', .9); }
      if (seed === 603) P.star(c, x + R * .58, y + R * .24, 8 * Math.max(.4, s), '#ffb066');
    }
  }
  var SEED = { m45: 601, m13: 602, m6: 603, m22: 604 };
  var BTN = { x: 850, y: 652, w: 250, h: 88 };
  function createCluster() {
    var S, out = [], done = {};
    function reset() { S = { x: 560, y: 325, drag: false, on: -1, shown: -1 }; done = {}; }
    reset();
    function near() { for (var i = 0; i < GROUPS.length; i++) if (Math.hypot(S.x - GROUPS[i].x, S.y - GROUPS[i].y) < 92) return i; return -1; }
    return {
      reset: reset,
      info: function () { var o = 0, g = 0, i; for (i = 0; i < 4; i++) if (done[i]) { if (GROUPS[i].kind === 'o') o++; else g++; } return { n: o && g ? o + g : Math.min(2, o + g) }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          if (S.on < 0) return false; S.shown = S.on; var v = GROUPS[S.on];
          if (!done[S.on]) { done[S.on] = 1; out.push('<b style="color:#d97706">' + v.tag + ' · ' + v.nm + '</b> → ' + v.shape + ' · ' + v.cnt + ' · ' + v.color + ' · ' + v.age); }
          return false;
        }
        if (y < 380) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = Math.max(60, Math.min(1060, x)); S.y = Math.max(70, Math.min(330, y)); var o = near(); if (o !== S.on) S.shown = -1; S.on = o; },
      up: function () { if (!S.drag) return; S.drag = false; if (S.on >= 0) { S.x = GROUPS[S.on].x; S.y = GROUPS[S.on].y; } },
      step: function () { },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 71, false), 0, 0);
        T(c, '망원경으로 찾은 별 무리 네 곳 (모형)', 20, 40, '#cfe0ff', 28, 'left', 900);
        GROUPS.forEach(function (v, i) {
          swarm(c, v.x, v.y, 46, v.kind, SEED[v.id]);
          c.setLineDash([6, 8]); c.beginPath(); c.arc(v.x, v.y, 66, 0, TAU); c.strokeStyle = done[i] ? '#7cf29a' : 'rgba(190,210,255,.5)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
          box(c, v.x - 46, v.y + 76, 92, 40, 8, 'rgba(3,6,15,.85)'); T(c, (done[i] ? '✓ ' : '') + v.tag, v.x, v.y + 106, done[i] ? '#7cf29a' : '#fff', 30, 'center', 900);
        });
        c.beginPath(); c.arc(S.x, S.y, 56, 0, TAU); c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.stroke();
        ln(c, S.x + 40, S.y + 40, S.x + 70, S.y + 70, '#ffd60a', 11);
        box(c, 0, 382, 1120, 378, 0, 'rgba(8,14,28,.96)');
        var ex = 196, ey = 570, R = 168;
        disc(c, ex, ey, R + 9, '#3a465c'); disc(c, ex, ey, R, '#03060f');
        if (S.shown >= 0) {
          var v = GROUPS[S.shown];
          c.save(); c.beginPath(); c.arc(ex, ey, R, 0, TAU); c.clip(); swarm(c, ex, ey, 150, v.kind, SEED[v.id]); c.restore();
          T(c, v.tag + ' · ' + v.nm, 392, 428, '#ffd60a', 34, 'left', 900, 690);
          [['생김새', v.shape], ['별의 수', v.cnt], ['색', v.color], ['나이', v.age]].forEach(function (r, i) {
            var y = 484 + i * 52; T(c, r[0], 392, y, '#9fd3ff', 30, 'left', 900); T(c, r[1], 540, y, '#fff', 30, 'left', 800, i === 3 ? 300 : 560);
          });
        } else {
          T(c, '?', ex, ey + 34, 'rgba(255,255,255,.3)', 96, 'center', 900);
          T(c, S.on >= 0 ? '[살펴보기]를 눌러요.' : '노란 원을 별 무리에 끌어 놓아요.', 392, 460, '#cfe0ff', 32, 'left', 800, 690);
        }
        box(c, BTN.x, BTN.y, BTN.w, BTN.h, 18, S.on >= 0 ? '#c2410c' : '#27405c', '#ffd60a', 3); T(c, '살펴보기', BTN.x + BTN.w / 2, BTN.y + 56, '#fff', 36, 'center', 900);
        T(c, '수·나이는 대략값', 392, 712, '#8ea6c4', 24, 'left', 800);
      }
    };
  }

  window.SR6 = { cloud: cloud, field: field, swarm: swarm, arrow: arrow, createCloud: createCloud, createCluster: createCluster };
})();
