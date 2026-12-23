/* 물질의 구성 2차시 「원소를 나타내는 약속」 · 실험과 그림 (전역 EL2, 그림 도구는 el1-core.js 의 EL1)
   과학 약속
   - 원소 기호는 원소의 영어·라틴어 이름 등에서 글자를 따며, 첫 글자는 대문자, 덧붙이는 글자는 소문자다.
   - 둘째 글자를 무엇으로 할지는 국제적으로 약속한 것이라 규칙만으로 하나로 정해지지 않는다.
   - 외우기 활동이 되지 않게 이름의 철자를 화면에서 볼 수 있게 한다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.EL1, T = E.T, box = E.box;
  var LIST = [
    ['H', '수소', 'Hydrogen'], ['He', '헬륨', 'Helium'], ['Li', '리튬', 'Lithium'], ['B', '붕소', 'Boron'], ['C', '탄소', 'Carbon'], ['N', '질소', 'Nitrogen'], ['O', '산소', 'Oxygen'], ['F', '플루오린', 'Fluorine'],
    ['Ne', '네온', 'Neon'], ['Na', '나트륨(소듐)', 'Natrium'], ['Mg', '마그네슘', 'Magnesium'], ['Al', '알루미늄', 'Aluminium'], ['Si', '규소', 'Silicon'], ['S', '황', 'Sulfur'], ['Cl', '염소', 'Chlorine'], ['Ar', '아르곤', 'Argon'],
    ['K', '칼륨(포타슘)', 'Kalium'], ['Ca', '칼슘', 'Calcium'], ['Mn', '망가니즈', 'Manganese'], ['Fe', '철', 'Ferrum'], ['Cu', '구리', 'Cuprum'], ['Zn', '아연', 'Zinc'], ['I', '아이오딘', 'Iodine'], ['Pb', '납', 'Plumbum']
  ];
  var LATIN = { Na: 1, K: 1, Fe: 1, Cu: 1, Pb: 1 };

  /* ---------- 실험 1: 원소 기호 만들기 (이름의 글자를 칸에 끌어 놓고, 누르면 대·소문자 바뀜) ---------- */
  var TASK = [
    { ko: '탄소', en: 'Carbon', from: '영어', a: 'C', used: {} },
    { ko: '칼슘', en: 'Calcium', from: '영어', a: 'Ca', used: { C: '탄소' } },
    { ko: '염소', en: 'Chlorine', from: '영어', a: 'Cl', used: { C: '탄소', Ca: '칼슘' } },
    { ko: '규소', en: 'Silicon', from: '영어', a: 'Si', used: { S: '황' } },
    { ko: '구리', en: 'Cuprum', from: '라틴어', a: 'Cu', used: { C: '탄소', Ca: '칼슘', Cl: '염소' } },
    { ko: '철', en: 'Ferrum', from: '라틴어', a: 'Fe', used: { F: '플루오린' } }
  ];
  function createMake() {
    var S, out = [];
    function reset() { S = { i: 0, slot: [null, null], drag: null, msg: '', ok: false, done: (S && S.done) || {}, t: 0, shake: 0 }; }
    function load(i) { S.i = i; S.slot = [null, null]; S.msg = ''; S.ok = false; }
    function tiles() {
      var w = TASK[S.i].en.toUpperCase().split(''), n = w.length, tw = Math.min(108, (1060 - (n - 1) * 12) / n), x0 = 560 - (n * tw + (n - 1) * 12) / 2;
      return w.map(function (ch, i) { return { ch: ch, x: x0 + i * (tw + 12), y: 260, w: tw, h: 108 }; });
    }
    var SL = [{ x: 368, y: 400, w: 170, h: 184 }, { x: 566, y: 400, w: 170, h: 184 }];
    var BTN = { x: 800, y: 442, w: 280, h: 100 }, CLR = { x: 30, y: 442, w: 250, h: 100 };
    function tab(i) { return { x: 22 + i * 181, y: 26, w: 170, h: 96 }; }
    function hit(p, x, y) { return x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h; }
    function sym() { return S.slot.map(function (s) { return s ? (s.low ? s.ch.toLowerCase() : s.ch) : ''; }).join(''); }
    function check() {
      var q = TASK[S.i], a = S.slot[0], b = S.slot[1], s = sym(), m = '';
      if (!a) m = '첫 칸부터 글자를 끌어 놓아요.';
      else if (a.ch !== q.a[0]) m = '첫 칸에는 이름의 <b>첫 글자</b>를 써요.';
      else if (a.low) m = '첫 글자는 <b>대문자</b>예요. 칸의 글자를 눌러 바꿔요.';
      else if (b && !b.low) m = '덧붙이는 둘째 글자는 <b>소문자</b>예요. 글자를 눌러 바꿔요.';
      else if (q.used[s]) m = '<b>' + s + '</b> 는 이미 <b>' + q.used[s] + '</b>의 기호예요. 글자를 하나 더 붙여 구별해요.';
      else if (s !== q.a) m = q.a.length === 1 ? '첫 글자가 겹치는 원소가 없으면 <b>한 글자</b>로 써요.' : (b ? '쓰는 법에는 맞지만 <b>약속한 기호</b>는 아니에요. 다른 글자를 골라 봐요.' : '이 원소는 <b>두 글자</b>로 약속했어요. 둘째 칸도 채워요.');
      if (m) { S.msg = m; S.shake = .5; out.push('✗ ' + q.ko + ' → ' + (s || '빈칸') + ' · ' + m); return; }
      S.ok = true; S.done[S.i] = 1; S.msg = '맞아요! ' + q.ko + '의 원소 기호는 ' + q.a;
      out.push('✓ <b>' + q.ko + '</b> (' + q.from + ' ' + q.en + ') → <b>' + q.a + '</b>' + (Object.keys(q.used).length ? ' · 이미 있는 ' + Object.keys(q.used).join(', ') + ' 와 구별' : ''));
    }
    reset();
    return {
      reset: function () { S.done = {}; reset(); },
      info: function () { return { n: Object.keys(S.done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < TASK.length; i++) if (hit(tab(i), x, y)) { load(i); return false; }
        if (hit(BTN, x, y)) { if (S.ok) load((S.i + 1) % TASK.length); else check(); return false; }
        if (hit(CLR, x, y)) { load(S.i); return false; }
        if (S.ok) return false;
        for (i = 0; i < 2; i++) if (S.slot[i] && hit(SL[i], x, y)) { S.drag = { ch: S.slot[i].ch, low: S.slot[i].low, from: i, x: x, y: y, x0: x, y0: y }; return true; }
        var t = tiles();
        for (i = 0; i < t.length; i++) if (hit(t[i], x, y)) { S.drag = { ch: t[i].ch, low: false, from: -1, x: x, y: y, x0: x, y0: y }; return true; }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (d) { d.x = x; d.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var moved = Math.hypot(d.x - d.x0, d.y - d.y0) > 16, i;
        if (!moved) { /* 누르기: 칸의 글자는 대·소문자 바꿈, 위의 글자는 빈칸에 넣음 */
          if (d.from >= 0) S.slot[d.from].low = !S.slot[d.from].low;
          else { i = S.slot[0] ? 1 : 0; S.slot[i] = { ch: d.ch, low: false }; }
          S.msg = ''; return;
        }
        var to = -1; for (i = 0; i < 2; i++) if (d.x > SL[i].x - 14 && d.x < SL[i].x + SL[i].w + 14 && d.y > SL[i].y - 60 && d.y < SL[i].y + SL[i].h + 60) to = i;
        if (d.from >= 0) S.slot[d.from] = null;
        if (to >= 0) S.slot[to] = { ch: d.ch, low: d.low };
        S.msg = '';
      },
      step: function (dt) { S.t += dt; if (S.shake > 0) S.shake -= dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var q = TASK[S.i], i;
        TASK.forEach(function (k, j) { var p = tab(j), on = j === S.i; box(c, p.x, p.y, p.w, p.h, 16, on ? '#ffd60a' : '#17283c', on ? '#fff' : 'rgba(255,255,255,.4)', 3); T(c, k.ko + (S.done[j] ? ' ✓' : ''), p.x + p.w / 2, p.y + 62, on ? '#111' : '#fff', 36, 'center', 800, p.w - 10); });
        T(c, q.from + ' 이름 · ' + q.en, 560, 184, '#9fd3ff', 42);
        T(c, '글자를 끌어 아래 칸에 놓아요', 560, 236, 'rgba(255,255,255,.65)', 27);
        tiles().forEach(function (p) { box(c, p.x, p.y, p.w, p.h, 16, '#24405f', '#cfe0ff', 3); T(c, p.ch, p.x + p.w / 2, p.y + 76, '#fff', 60); });
        var sx = S.shake > 0 ? Math.sin(S.shake * 50) * 9 : 0;
        SL.forEach(function (p, j) {
          box(c, p.x + sx, p.y, p.w, p.h, 22, S.ok && S.slot[j] ? '#14502f' : 'rgba(255,255,255,.06)', S.ok ? '#7cf29a' : '#ffd60a', 4);
          var s = S.slot[j], mine = S.drag && S.drag.from === j;
          if (s && !mine) T(c, s.low ? s.ch.toLowerCase() : s.ch, p.x + p.w / 2 + sx, p.y + 128, '#fff', 120);
          T(c, j ? '둘째 칸' : '첫째 칸', p.x + p.w / 2, p.y + p.h + 40, 'rgba(255,255,255,.65)', 27);
        });
        box(c, BTN.x, BTN.y, BTN.w, BTN.h, 20, S.ok ? '#1f7a44' : '#0a84ff', '#fff', 3); T(c, S.ok ? '다음 원소 ▶' : '이 기호로!', BTN.x + 140, BTN.y + 63, '#fff', 36);
        box(c, CLR.x, CLR.y, CLR.w, CLR.h, 20, '#2c2c2e', '#8e8e93', 3); T(c, '칸 비우기', CLR.x + 125, CLR.y + 63, '#fff', 34);
        var u = Object.keys(q.used);
        T(c, u.length ? '이미 쓰는 기호 :  ' + u.map(function (k) { return k + ' (' + q.used[k] + ')'; }).join('   ') : '첫 글자가 겹치는 원소가 아직 없어요', 560, 686, '#ffd08f', 34, 'center', 800, 1080);
        T(c, '칸의 글자를 누르면 대문자 ↔ 소문자', 560, 740, 'rgba(255,255,255,.65)', 27);
        if (S.drag && Math.hypot(S.drag.x - S.drag.x0, S.drag.y - S.drag.y0) > 16) { box(c, S.drag.x - 58, S.drag.y - 62, 116, 124, 18, '#ffd60a', '#fff', 3); T(c, S.drag.low ? S.drag.ch.toLowerCase() : S.drag.ch, S.drag.x, S.drag.y + 22, '#111', 66); }
      }
    };
  }

  /* ---------- 실험 2: 이름 카드와 기호 카드 짝 맞추기 (세 묶음, 8장씩) ---------- */
  var SETS = [[0, 1, 4, 5, 6, 9, 14, 17], [2, 3, 7, 8, 10, 11, 12, 13], [15, 16, 18, 19, 20, 21, 22, 23]];
  var ORDER = [[3, 6, 0, 5, 7, 2, 4, 1], [5, 2, 7, 0, 6, 4, 1, 3], [6, 3, 0, 7, 2, 5, 1, 4]];
  function createMatch() {
    var W = 260, H = 130, S, out = [];
    function reset() { S = { s: 0, got: {}, hint: false, drag: null, bad: null }; }
    function nameAt(k) { return { x: 14 + (k % 4) * 277, y: 90 + Math.floor(k / 4) * 144 }; }
    function symAt(k) { return { x: 14 + (k % 4) * 277, y: 398 + Math.floor(k / 4) * 182, w: W, h: 170 }; }
    var HB = { x: 14, y: 10, w: 420, h: 66 }, NX = { x: 758, y: 10, w: 348, h: 66 };
    function hit(p, x, y) { return x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h; }
    reset();
    return {
      reset: function () { reset(); },
      info: function () { return { n: Object.keys(S.got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (hit(HB, x, y)) { S.hint = !S.hint; return false; }
        if (hit(NX, x, y)) { S.s = (S.s + 1) % 3; S.drag = null; return false; }
        var set = SETS[S.s];
        for (var k = 0; k < 8; k++) { var e = set[k], p = nameAt(k); if (!S.got[e] && x > p.x && x < p.x + W && y > p.y && y < p.y + H) { S.drag = { e: e, k: k, dx: p.x - x, dy: p.y - y, x: p.x, y: p.y }; return true; } }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (d) { d.x = Math.max(0, Math.min(1120 - W, x + d.dx)); d.y = Math.max(0, Math.min(760 - H, y + d.dy)); } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var mx = d.x + W / 2, my = d.y + H / 2, set = SETS[S.s];
        for (var j = 0; j < 8; j++) {
          var p = symAt(j), t = set[ORDER[S.s][j]];
          if (hit(p, mx, my) && !S.got[t]) {
            var L = LIST[d.e];
            if (t === d.e) { S.got[t] = 1; out.push('✓ <b>' + L[1] + '</b> → <b>' + L[0] + '</b> (' + (LATIN[L[0]] ? '라틴어 ' : '영어 ') + L[2] + ')'); }
            else { S.bad = { j: j, t: 0 }; out.push('✗ <b>' + L[1] + '</b> ↔ ' + LIST[t][0] + ' 은 짝이 아니에요. [이름 힌트]를 켜고 첫 글자를 견주어 봐요.'); }
            break;
          }
        }
      },
      step: function (dt) { if (S.bad) { S.bad.t += dt; if (S.bad.t > .8) S.bad = null; } },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var set = SETS[S.s], left = 0;
        box(c, HB.x, HB.y, HB.w, HB.h, 18, S.hint ? '#ffd60a' : '#2c2c2e', '#ffd60a', 3); T(c, '영어·라틴어 이름 힌트 ' + (S.hint ? '끄기' : '보기'), HB.x + HB.w / 2, HB.y + 44, S.hint ? '#111' : '#ffd60a', 28, 'center', 800, HB.w - 20);
        T(c, '묶음 ' + (S.s + 1) + ' / 3', 596, 55, '#fff', 36);
        box(c, NX.x, NX.y, NX.w, NX.h, 18, '#0a84ff', '#fff', 3); T(c, '다른 묶음 ▶', NX.x + NX.w / 2, NX.y + 44, '#fff', 30);
        for (var j = 0; j < 8; j++) {
          var p = symAt(j), e = set[ORDER[S.s][j]], L = LIST[e], g = S.got[e], bad = S.bad && S.bad.j === j, x = p.x + (bad ? Math.sin(S.bad.t * 40) * 8 : 0);
          box(c, x, p.y, p.w, p.h, 18, g ? '#14502f' : '#17283c', g ? '#7cf29a' : bad ? '#ff6b6b' : 'rgba(255,255,255,.45)', 3);
          T(c, L[0], x + p.w / 2, p.y + 88, '#fff', 80);
          if (g) T(c, L[1], x + p.w / 2, p.y + 148, '#bfffd0', 32, 'center', 800, p.w - 16);
          else if (S.hint) T(c, L[2], x + p.w / 2, p.y + 146, '#ffd60a', 30, 'center', 800, p.w - 16);
        }
        for (var k = 0; k < 8; k++) {
          var en = set[k]; if (S.got[en]) continue; left++;
          if (S.drag && S.drag.e === en) continue;
          var q = nameAt(k); box(c, q.x, q.y, W, H, 16, '#24405f', '#cfe0ff', 3); T(c, LIST[en][1], q.x + W / 2, q.y + 80, '#fff', 40, 'center', 800, W - 16);
        }
        if (S.drag) { var d = S.drag; box(c, d.x, d.y, W, H, 16, '#ffd60a', '#fff', 3); T(c, LIST[d.e][1], d.x + W / 2, d.y + 80, '#111', 40, 'center', 800, W - 16); }
        if (!left) { T(c, '이 묶음을 모두 맞혔어요!', 560, 190, '#7cf29a', 52); T(c, '[다른 묶음 ▶]을 눌러 더 해 봐요', 560, 260, '#fff', 34); }
      }
    };
  }

  /* ---------- 그림: 알루미늄 포일 두루마리 · 말풍선 · 옛 기호 ---------- */
  function foil(c, x, y, k, t) {
    c.save(); c.translate(x, y); c.scale(k, k);
    /* 펼쳐진 포일 */
    var g = c.createLinearGradient(-200, 60, 220, 200); g.addColorStop(0, '#f4f8fc'); g.addColorStop(.3, '#aab4c0'); g.addColorStop(.55, '#eef3f8'); g.addColorStop(.8, '#98a2b0'); g.addColorStop(1, '#dfe6ee');
    c.fillStyle = g; c.beginPath(); c.moveTo(-170, 40); c.lineTo(190, 40); c.lineTo(245, 190); for (var i = 0; i <= 14; i++) c.lineTo(245 - i * 34, 190 + (i % 2 ? 9 : 0)); c.lineTo(-230, 190); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; [[-150, 60, -80, 175], [-20, 50, 30, 120], [90, 65, 190, 165], [-190, 150, -120, 120], [40, 180, 100, 130]].forEach(function (s) { c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); c.stroke(); });
    /* 두루마리 */
    var h = c.createLinearGradient(0, -60, 0, 60); h.addColorStop(0, '#8c96a3'); h.addColorStop(.28, '#ffffff'); h.addColorStop(.6, '#b4bdc9'); h.addColorStop(1, '#5f6975');
    box(c, -180, -60, 370, 110, 16, h);
    c.fillStyle = '#a57c4f'; c.beginPath(); c.ellipse(190, -5, 26, 55, 0, 0, TAU); c.fill(); c.fillStyle = '#5c4126'; c.beginPath(); c.ellipse(190, -5, 13, 30, 0, 0, TAU); c.fill();
    c.restore();
  }
  function bubble(c, s, x, y, px, col) {
    c.font = '800 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 50, h = px * 1.9;
    c.fillStyle = col || '#f4f7fb'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fill(); c.beginPath(); c.moveTo(x - 16, y + h / 2 - 4); c.lineTo(x - 26, y + h / 2 + 24); c.lineTo(x + 12, y + h / 2 - 4); c.fill();
    c.fillStyle = '#10233b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 2); c.textBaseline = 'alphabetic';
  }
  /* 옛 기호: kind 'a'(연금술) | 'd'(돌턴), el 0 황 · 1 은 · 2 구리 · 3 금 */
  function old(c, kind, el, x, y, r, col) {
    c.save(); c.translate(x, y); c.strokeStyle = col || '#fff'; c.fillStyle = col || '#fff'; c.lineWidth = r * .11; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    if (kind === 'd') {
      c.arc(0, 0, r, 0, TAU); c.stroke();
      if (el === 0) { c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.moveTo(0, -r); c.lineTo(0, r); c.stroke(); }
      else T(c, 'SCG'.charAt(el - 1), 0, r * .38, col || '#fff', r * 1.1);
    } else if (el === 0) { c.moveTo(0, -r); c.lineTo(r * .7, r * .15); c.lineTo(-r * .7, r * .15); c.closePath(); c.moveTo(0, r * .15); c.lineTo(0, r); c.moveTo(-r * .42, r * .58); c.lineTo(r * .42, r * .58); c.stroke(); }
    else if (el === 1) { c.arc(0, 0, r * .9, -1.95, 1.95, true); c.bezierCurveTo(r * .2, r * .4, r * .2, -r * .4, -r * .333, -r * .836); c.stroke(); }
    else if (el === 2) { c.arc(0, -r * .38, r * .55, 0, TAU); c.moveTo(0, r * .17); c.lineTo(0, r); c.moveTo(-r * .4, r * .6); c.lineTo(r * .4, r * .6); c.stroke(); }
    else { c.arc(0, 0, r * .9, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, r * .17, 0, TAU); c.fill(); }
    c.restore();
  }
  window.EL2 = { LIST: LIST, createMake: createMake, createMatch: createMatch, foil: foil, bubble: bubble, old: old };
})();
