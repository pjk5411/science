/* 물질의 상태 변화 4차시 「상태 변화의 종류」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   ST4.createMap  : 상태 변화 지도 — 시료를 고체·액체·기체 칸 사이로 끌어 옮기면 같은 입자 36개의 모형이 이어서 바뀜
   ST4.createSort : 사례 분류 — 생활 속 사례 카드 8장을 상태 변화 이름 상자에 끌어 놓기
   과학 약속
   - 상태가 변해도 입자의 종류·수(36개)·크기·색은 그대로다. 코드에서 입자 수를 센다. 달라지는 것은 입자 사이 거리·배열·움직임.
   - 고체: 규칙적으로 늘어선 채 제자리에서 떨림. 액체: 가깝지만 불규칙하고 이웃과 자리를 바꾸며 바닥 쪽에 모임.
     기체: 서로 멀고 불규칙하며 용기 안을 곧게 날다 부딪히면 방향이 바뀜. 세 상태 모두 같은 온도의 모형이라 평균 빠르기는 같게 그렸다.
   - 변화 이름은 시료를 놓은 뒤에만 나온다. 열의 출입·온도 변화는 이 차시에서 다루지 않는다(6·7차시).
   - 입자 크기·기체의 듬성한 정도는 과장(화면에 밝힘). 분자라는 말은 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.02, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  var PCOL = ['#6fc0ff', '#1f5fa8'];
  var N = 36, RP = 13, SV = 90, SP = 40;
  var NAME = { 'solid>liquid': '융해', 'liquid>solid': '응고', 'liquid>gas': '기화', 'gas>liquid': '액화', 'solid>gas': '승화', 'gas>solid': '승화' };
  var SN = { solid: '고체', liquid: '액체', gas: '기체' };
  var WHY = {
    'solid>liquid': '배열이 불규칙해지고, 입자가 이웃과 자리를 바꾸며 움직여요.',
    'liquid>solid': '입자가 다시 규칙적으로 늘어서서 제자리에서 떨어요.',
    'liquid>gas': '입자 사이가 멀어지고 용기 안으로 흩어져 날아다녀요.',
    'gas>liquid': '입자가 서로 가까이 모여 바닥 쪽에 불규칙하게 쌓여요.',
    'solid>gas': '액체를 거치지 않고 바로 입자 사이가 멀어져 흩어져요.',
    'gas>solid': '액체를 거치지 않고 바로 입자가 규칙적으로 늘어서요.'
  };

  /* ---------- 상태가 이어서 바뀌는 입자 모형 (같은 입자 36개) ----------
     o: {x0,y0,x1,y1}  kind: 처음 상태 */
  function phaseCloud(o, kind) {
    var S = { o: o, kind: kind, P: [], mode: kind, ks: 0, tl: 0, trail: [], t: 0, busy: 0 };
    var P = S.P, cw = o.x1 - o.x0, chh = o.y1 - o.y0, i, j;
    var sp = o.sp || SP, w6 = sp * 5, bx = (o.x0 + o.x1) / 2 - w6 / 2, by = o.y1 - RP - 14 - w6, slots = [];
    for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) slots.push([bx + i * sp, by + j * sp]);
    function mk(x, y) { return { x: x, y: y, vx: gauss() * SV, vy: gauss() * SV, hx: x, hy: y }; }
    function place(k) {
      P.length = 0;
      if (k === 'solid') { slots.forEach(function (s) { P.push(mk(s[0], s[1])); }); }
      else if (k === 'liquid') {
        var cols = Math.floor(cw / (SP * 1.05)), n = 0;
        for (j = 0; n < N; j++) for (i = 0; i < cols && n < N; i++, n++) P.push(mk(o.x0 + RP + 6 + (i + (j % 2) * .5) * (cw - 2 * RP - 12) / (cols - .5) + gauss() * 3, o.y1 - RP - 6 - j * SP * .9));
      } else {
        for (i = 0; i < N; i++) {
          var tries = 0, x, y, ok;
          do { x = o.x0 + RP + Math.random() * (cw - 2 * RP); y = o.y0 + RP + Math.random() * (chh - 2 * RP); ok = true; for (j = 0; j < P.length; j++) if (Math.hypot(P[j].x - x, P[j].y - y) < 2.4 * RP) { ok = false; break; } } while (!ok && ++tries < 200);
          P.push(mk(x, y));
        }
      }
      P.forEach(function (p, n) { var s = slots[n % slots.length]; p.hx = s[0]; p.hy = s[1]; });
      S.ks = k === 'solid' ? 1000 : 0; S.mode = k; S.tl = 0;
    }
    place(kind);
    /* 가장 가까운 자리부터 하나씩 짝지어 규칙 배열의 자리(홈)를 정함 */
    function assign() {
      var pairs = [], a, b;
      for (a = 0; a < P.length; a++) for (b = 0; b < slots.length; b++) pairs.push([Math.hypot(P[a].x - slots[b][0], P[a].y - slots[b][1]), a, b]);
      pairs.sort(function (u, v) { return u[0] - v[0]; });
      var pu = {}, su = {};
      pairs.forEach(function (q) { if (pu[q[1]] || su[q[2]]) return; pu[q[1]] = 1; su[q[2]] = 1; P[q[1]].hx = slots[q[2]][0]; P[q[1]].hy = slots[q[2]][1]; });
    }
    S.count = function () { return P.length; };
    S.setState = function (k) {
      if (k === S.mode) return;
      var from = S.mode; S.mode = k; S.tl = 0; S.busy = 3.2;
      if (k === 'solid') { assign(); S.ks = 0; }
      else if (from === 'solid') { S.ks = Math.min(S.ks, 1000); }
    };
    S.step = function (dt) {
      S.t += dt; S.tl += dt; if (S.busy > 0) S.busy -= dt;
      var n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n, s, a, b, d, f, dx, dy, m = S.mode;
      for (s = 0; s < n; s++) {
        if (m === 'solid') S.ks = Math.min(1000, S.ks + 700 * h); else S.ks = Math.max(0, S.ks - 3000 * h);
        if (m === 'solid' || S.ks > 0) {
          var gs = 2.5 + 11.5 * (1 - S.ks / 1000);
          for (a = 0; a < P.length; a++) { var p = P[a];
            p.vx += (-S.ks * (p.x - p.hx) - gs * p.vx) * h + Math.sqrt(2 * gs * SV * SV * h) * gauss();
            p.vy += (-S.ks * (p.y - p.hy) - gs * p.vy) * h + Math.sqrt(2 * gs * SV * SV * h) * gauss();
            p.x += p.vx * h; p.y += p.vy * h;
            if (m !== 'solid') { wall(p); } }
          if (m === 'solid') continue;
        }
        if (m === 'liquid') {
          var F = P.map(function () { return [0, 0]; });
          for (a = 0; a < P.length; a++) for (b = a + 1; b < P.length; b++) { dx = P[b].x - P[a].x; dy = P[b].y - P[a].y; d = Math.hypot(dx, dy); if (d < 36 && d > 1e-4) { f = 900 * (36 - d) / d; F[a][0] -= f * dx; F[a][1] -= f * dy; F[b][0] += f * dx; F[b][1] += f * dy; } }
          for (a = 0; a < P.length; a++) { var q = P[a]; if (S.ks > 0) continue;
            q.vx += (F[a][0] - 6 * q.vx) * h + Math.sqrt(2 * 6 * SV * SV * h) * gauss();
            q.vy += (F[a][1] + 1200 - 6 * q.vy) * h + Math.sqrt(2 * 6 * SV * SV * h) * gauss();
            q.x += q.vx * h; q.y += q.vy * h; wall(q); }
        } else if (m === 'gas') {
          for (a = 0; a < P.length; a++) { var g = P[a]; if (S.ks > 0) continue; g.x += g.vx * h; g.y += g.vy * h; wall(g); }
          for (a = 0; a < P.length; a++) for (b = a + 1; b < P.length; b++) { dx = P[b].x - P[a].x; dy = P[b].y - P[a].y; d = Math.hypot(dx, dy);
            if (d < 2 * RP && d > 1e-4) { var nx = dx / d, ny = dy / d, rv = (P[b].vx - P[a].vx) * nx + (P[b].vy - P[a].vy) * ny;
              if (rv < 0) { P[a].vx += rv * nx; P[a].vy += rv * ny; P[b].vx -= rv * nx; P[b].vy -= rv * ny; }
              var ov = (2 * RP - d) / 2; P[a].x -= nx * ov; P[a].y -= ny * ov; P[b].x += nx * ov; P[b].y += ny * ov; } }
        }
      }
      var tp = P[14]; S.trail.push([tp.x, tp.y]); if (S.trail.length > 90) S.trail.shift();
    };
    function wall(p) {
      if (p.x < o.x0 + RP) { p.x = o.x0 + RP; p.vx = Math.abs(p.vx); } if (p.x > o.x1 - RP) { p.x = o.x1 - RP; p.vx = -Math.abs(p.vx); }
      if (p.y < o.y0 + RP) { p.y = o.y0 + RP; p.vy = Math.abs(p.vy); } if (p.y > o.y1 - RP) { p.y = o.y1 - RP; p.vy = -Math.abs(p.vy); }
    }
    S.draw = function (c) {
      var i;
      if (S.mode === 'liquid' && S.tl > 1.2) {
        var ys = P.map(function (p) { return p.y; }).sort(function (a, b) { return a - b; }), top = ys[3] - RP * .6;
        c.fillStyle = 'rgba(70,150,230,' + (.16 * cl((S.tl - 1.2) / 1.5, 0, 1)) + ')'; c.fillRect(o.x0, top, o.x1 - o.x0, o.y1 - top);
      }
      if (S.trail.length > 1) { c.strokeStyle = 'rgba(255,214,10,.85)'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); S.trail.forEach(function (q, k) { if (k) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); }
      for (i = 0; i < P.length; i++) ball(c, P[i].x, P[i].y, RP, PCOL[0], PCOL[1]);
      c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(P[14].x, P[14].y, RP + 4, 0, TAU); c.stroke();
    };
    S.reset = function (k) { place(k || kind); S.trail = []; S.busy = 0; };
    return S;
  }

  /* =====================================================================
     상태 변화 지도 : 시료를 고체 · 액체 · 기체 칸으로 끌어 옮기기
     ===================================================================== */
  function createMap() {
    var W = 1120, H = 760;
    var BOX = { x0: 40, y0: 150, x1: 620, y1: 690 };
    var PAD = [
      { k: 'gas', x: 700, y: 140, w: 380, h: 160, col: '#7cf29a' },
      { k: 'liquid', x: 700, y: 330, w: 380, h: 160, col: '#ffd60a' },
      { k: 'solid', x: 700, y: 520, w: 380, h: 160, col: '#9fd3ff' }
    ];
    function pad(k) { return PAD.filter(function (p) { return p.k === k; })[0]; }
    var cloud, S, logs = [], seen = {}, nseen = 0, T = 0;
    function reset() { cloud = phaseCloud(BOX, 'solid'); S = { st: 'solid', tx: 0, ty: 0, drag: false, hover: null, shown: null, ft: 0 }; var p = pad('solid'); S.tx = p.x + p.w / 2; S.ty = p.y + p.h / 2 + 10; }
    reset();
    function padAt(x, y) { for (var i = 0; i < PAD.length; i++) { var p = PAD[i]; if (x > p.x - 14 && x < p.x + p.w + 14 && y > p.y - 14 && y < p.y + p.h + 14) return p; } return null; }
    function home() { var p = pad(S.st); S.tx = p.x + p.w / 2; S.ty = p.y + p.h / 2 + 10; }
    function sample(c, x, y, big) {
      var r = big ? 54 : 48;
      var g = c.createRadialGradient(x - r * .3, y - r * .35, 6, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.3, '#cfe8ff'); g.addColorStop(1, '#4a8fd6');
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 4, y + r + 6, r * .9, 10, 0, 0, TAU); c.fill();
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.stroke();
      txt(c, '시료', x, y + 11, '#0b2a4a', 30, 'center', 900);
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nseen }; },
      step: function (dt) { T += dt; cloud.step(dt); },
      down: function (x, y) { if (Math.hypot(x - S.tx, y - S.ty) < 76) { S.drag = true; S.ox = x - S.tx; S.oy = y - S.ty; return true; } return false; },
      move: function (x, y) { if (!S.drag) return; S.tx = cl(x - S.ox, 40, W - 40); S.ty = cl(y - S.oy, 70, H - 20); S.hover = padAt(S.tx, S.ty); },
      up: function () {
        if (!S.drag) return; S.drag = false; S.hover = null;
        var p = padAt(S.tx, S.ty);
        if (!p || p.k === S.st) { home(); return; }
        var key = S.st + '>' + p.k, nm = NAME[key];
        cloud.setState(p.k); S.shown = { nm: nm, from: S.st, to: p.k }; S.ft = 0; S.st = p.k; home();
        var wasNew = !seen[nm]; if (wasNew) { seen[nm] = 1; nseen++; }
        logs.push('<b>' + nm + '</b> · ' + SN[S.shown.from] + ' → ' + SN[p.k] + ' · 입자 ' + cloud.count() + '개 그대로 · ' + WHY[key]);
        if (nseen === 5 && wasNew) logs.push('다섯 가지 이름을 모두 찾았어요. 승화는 고체↔기체를 액체 없이 바로 오갈 때예요.');
      },
      draw: function (c) {
        S.ft += 0;
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        /* 머리글 */
        if (S.shown) { txt(c, S.shown.nm, 40, 74, '#ffd60a', 54, 'left', 900); txt(c, SN[S.shown.from] + ' → ' + SN[S.shown.to], 40 + c.measureText(S.shown.nm).width + 26, 74, '#e8eef6', 30, 'left', 800); }
        else txt(c, '지금 상태: ' + SN[S.st], 40, 74, '#e8eef6', 40, 'left', 900);
        txt(c, '시료를 다른 칸으로 끌어다 놓아요', 40, 118, '#aeb8c6', 22, 'left', 700);
        /* 입자 상자 */
        c.fillStyle = 'rgba(150,170,190,.07)'; rr(c, BOX.x0, BOX.y0, BOX.x1 - BOX.x0, BOX.y1 - BOX.y0, 14); c.fill();
        cloud.draw(c);
        c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(BOX.x0 - 4, BOX.y0 - 4); c.lineTo(BOX.x0 - 4, BOX.y1 + 4); c.lineTo(BOX.x1 + 4, BOX.y1 + 4); c.lineTo(BOX.x1 + 4, BOX.y0 - 4); c.stroke();
        tagBox(c, '입자 ' + cloud.count() + '개', BOX.x0 + 78, BOX.y0 + 34, '#7cf29a', 24);
        tagBox(c, '노란 테두리 = 같은 입자 하나', 440, BOX.y0 + 34, '#ffd60a', 20);
        /* 칸 */
        PAD.forEach(function (p) {
          var cur = S.st === p.k, hv = S.hover === p;
          c.fillStyle = cur ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.04)'; rr(c, p.x, p.y, p.w, p.h, 18); c.fill();
          c.strokeStyle = hv ? '#ffffff' : (cur ? p.col : 'rgba(255,255,255,.28)'); c.lineWidth = hv ? 7 : (cur ? 5 : 2); rr(c, p.x, p.y, p.w, p.h, 18); c.stroke();
          txt(c, SN[p.k], p.x + 26, p.y + 50, p.col, 38, 'left', 900);
        });
        sample(c, S.tx, S.ty, S.drag);
        txt(c, '입자 크기·기체의 듬성한 정도는 과장했어요', W - 20, 748, 'rgba(255,255,255,.5)', 16, 'right', 600);
      }
    };
    return core;
  }

  /* =====================================================================
     사례 분류 : 생활 속 사례 카드를 상태 변화 이름 상자에 끌어 놓기
     ===================================================================== */
  function createSort() {
    var W = 1120, H = 760;
    var CARDS = [
      { t: ['흘러내린 촛농이', '굳는다'], a: '응고', fr: '액체', to: '고체' },
      { t: ['프라이팬 위에서', '버터가 녹는다'], a: '융해', fr: '고체', to: '액체' },
      { t: ['운동 후 흘린', '땀이 마른다'], a: '기화', fr: '액체', to: '기체' },
      { t: ['뜨거운 국물 앞에서', '안경에 김이 서린다'], c: '안경에 김이 서린다', a: '액화', fr: '기체', to: '액체' },
      { t: ['드라이아이스가', '점점 작아진다'], a: '승화', fr: '고체', to: '기체' },
      { t: ['겨울 유리창에', '성에가 생긴다'], a: '승화', fr: '기체', to: '고체' },
      { t: ['처마 끝에', '고드름이 생긴다'], a: '응고', fr: '액체', to: '고체' },
      { t: ['설탕이 물에', '녹아 퍼진다'], a: '없음' }
    ];
    var BOXES = ['융해', '응고', '기화', '액화', '승화', '없음'];
    var BLAB = { 융해: '융해', 응고: '응고', 기화: '기화', 액화: '액화', 승화: '승화', 없음: '상태 변화가 아니에요' };
    var BX = 30, BW = 340, BH = 148, BG = 20;
    function boxRect(i) { return { x: BX + (i % 3) * (BW + BG), y: 352 + Math.floor(i / 3) * (BH + 18), w: BW, h: BH }; }
    function cardHome(i) { return { x: 30 + (i % 4) * 270, y: 64 + Math.floor(i / 4) * 112 }; }
    var CW = 258, CH = 98;
    var S, logs = [], tried = 0, okN = 0;
    function reset() { S = { c: CARDS.map(function (cd, i) { var h = cardHome(i); return { x: h.x, y: h.y, home: h, box: -1, shake: 0 }; }), drag: -1 }; okN = 0; }
    reset();
    function boxAt(x, y) { for (var i = 0; i < BOXES.length; i++) { var r = boxRect(i); if (x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h) return i; } return -1; }
    function countIn(bi) { var n = 0; S.c.forEach(function (c) { if (c.box === bi) n++; }); return n; }
    function place(i, bi) { var k = countIn(bi), r = boxRect(bi); S.c[i].box = bi; S.c[i].x = r.x + 10; S.c[i].y = r.y + 50 + k * 46; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: okN, m: tried }; },
      step: function (dt) { S.c.forEach(function (c) { if (c.shake > 0) c.shake -= dt; }); },
      down: function (x, y) {
        for (var i = S.c.length - 1; i >= 0; i--) { var c = S.c[i]; if (c.box >= 0) continue; if (x > c.x && x < c.x + CW && y > c.y && y < c.y + CH) { S.drag = i; S.ox = x - c.x; S.oy = y - c.y; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var c = S.c[S.drag]; c.x = cl(x - S.ox, 0, W - CW); c.y = cl(y - S.oy, 0, H - CH); },
      up: function () {
        if (S.drag < 0) return; var i = S.drag, c = S.c[i], cd = CARDS[i]; S.drag = -1;
        var bi = boxAt(c.x + CW / 2, c.y + CH / 2);
        if (bi < 0) { c.x = c.home.x; c.y = c.home.y; return; }
        tried++;
        var name = BOXES[bi], text = cd.t.join(' ');
        if (name === cd.a) {
          place(i, bi); okN++;
          logs.push('✅ <b>' + text + '</b> → ' + (cd.a === '없음' ? '상태 변화가 아니에요 · 설탕이 물에 골고루 섞이는 용해예요. 고체가 액체로 변하는 융해와 달라요.' : cd.a + ' · ' + cd.fr + ' → ' + cd.to));
          if (okN === CARDS.length) logs.push('여덟 장을 모두 맞게 놓았어요. 승화는 두 방향(고체→기체, 기체→고체)이 있어요.');
        } else {
          c.x = c.home.x; c.y = c.home.y; c.shake = .5;
          logs.push('❌ <b>' + text + '</b> → ' + BLAB[name] + ' · ' + (cd.a === '없음' ? '설탕이 물에 녹는 것은 물질의 상태가 바뀌는 것이 아니에요. 다시 생각해 봐요.' : '이 사례는 ' + cd.fr + '가 ' + cd.to + '로 바뀌어요. 다시 생각해 봐요.'));
        }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '카드를 알맞은 이름 상자에 끌어다 놓아요', 30, 38, '#e8eef6', 26, 'left', 800);
        txt(c, '맞게 놓은 카드 ' + okN + ' / ' + CARDS.length, W - 30, 38, '#7cf29a', 24, 'right', 800);
        BOXES.forEach(function (b, i) {
          var r = boxRect(i), hv = S.drag >= 0 && boxAt(S.c[S.drag].x + CW / 2, S.c[S.drag].y + CH / 2) === i;
          c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, r.x, r.y, r.w, r.h, 16); c.fill();
          c.strokeStyle = hv ? '#ffffff' : 'rgba(255,255,255,.3)'; c.lineWidth = hv ? 6 : 2; rr(c, r.x, r.y, r.w, r.h, 16); c.stroke();
          txt(c, BLAB[b], r.x + 18, r.y + 36, b === '없음' ? '#ffb4a8' : '#ffd60a', b === '없음' ? 24 : 30, 'left', 900);
        });
        S.c.forEach(function (cd, i) {
          var d = CARDS[i], inb = cd.box >= 0, sx = cd.shake > 0 ? Math.sin(cd.shake * 60) * 6 : 0, x = cd.x + sx, y = cd.y;
          if (inb) { c.fillStyle = 'rgba(124,242,154,.18)'; rr(c, x, y, BW - 20, 40, 10); c.fill(); c.strokeStyle = '#7cf29a'; c.lineWidth = 2; rr(c, x, y, BW - 20, 40, 10); c.stroke(); txt(c, d.c || d.t.join(' '), x + 10, y + 28, '#f5f5f7', 17, 'left', 700); return; }
          c.fillStyle = S.drag === i ? '#2f4a73' : '#223049'; rr(c, x, y, CW, CH, 14); c.fill(); c.strokeStyle = S.drag === i ? '#ffd60a' : 'rgba(255,255,255,.4)'; c.lineWidth = S.drag === i ? 4 : 2; rr(c, x, y, CW, CH, 14); c.stroke();
          txt(c, d.t[0], x + CW / 2, y + 40, '#f5f5f7', 21, 'center', 800); txt(c, d.t[1], x + CW / 2, y + 74, '#f5f5f7', 21, 'center', 800);
        });
      }
    };
    return core;
  }

  window.ST4 = { createMap: createMap, createSort: createSort, phaseCloud: phaseCloud, NAME: NAME, N: N, RP: RP, PCOL: PCOL };
})();
