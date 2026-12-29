/* 생식과 유전 6차시 「체세포분열과 생식세포 형성 과정 비교」 · 실험 (전역 RP6)
   세포·염색체 그림은 rp3-core.js(체세포분열) · rp5-core.js(감수분열)를 빌려 씀
   RP6.createSide : 같은 세포 2개를 나란히 놓고 손잡이 하나로 두 분열을 함께 진행
   RP6.createSort : 특징 카드와 「일어나는 경우」 카드를 세 칸(체세포분열 / 두 분열 모두 / 감수분열)에 끌어 놓기
   과학 약속
   - 염색체가 4개(2쌍)인 가상의 동물 세포 모형. 두 분열 모두 분열 전에 DNA가 한 번 복제된다.
   - 체세포분열 1번(딸세포 2개, 염색체 수 그대로) / 감수분열 연속 2번(딸세포 4개, 염색체 수 절반).
   - 손잡이의 같은 자리에 둔 것은 비교를 위한 것이고, 두 분열에 걸리는 시간이 같다는 뜻이 아니다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, M = window.RP5, T = R.T, box = R.box, dot = R.dot, line = R.line;
  function cl(v) { return Math.max(0, Math.min(1, v)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col) { box(c, b.x, b.y, b.w, b.h, 18, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 32, 'center', 800, b.w - 16); }

  /* 손잡이 자리: [진행값, 이름] */
  var STOP = [[0, '시작'], [1, 'DNA 복제'], [1.999, '전기'], [3, '중기'], [3.62, '후기'], [5, '말기'], [5.99, '중기'], [6.8, '후기'], [8, '끝']];
  var NOTE = [null,
    ['DNA가 복제돼요', 'DNA가 복제돼요'],
    ['염색체 4개가 따로따로 있어요', '크기와 모양이 같은 염색체끼리 짝을 지어요'],
    ['염색체 4개가 가운데에 한 줄', '짝지은 염색체가 가운데에 배열'],
    ['염색체의 두 가닥이 나뉘어요', '짝지었던 두 염색체가 나뉘어요'],
    ['세포 2개 · 염색체 4개씩', '세포 2개 · 염색체 2개씩'],
    ['분열이 끝난 채예요', 'DNA 복제 없이 두 세포에서 다시 가운데에 배열'],
    ['분열이 끝난 채예요', '염색체의 두 가닥이 나뉘어요'],
    ['세포 2개 · 염색체 4개씩', '세포 4개 · 염색체 2개씩']];
  var NAME = ['시작', '분열 전 (DNA 복제)', '전기', '중기', '후기', '말기', '두 번째 분열 중기', '두 번째 분열 후기', '분열 끝'];
  var TX0 = 80, TX1 = 1040, TY = 650;
  function sx(i) { return TX0 + (TX1 - TX0) * i / (STOP.length - 1); }
  function pOf(u) { var i = Math.min(STOP.length - 2, Math.floor(u)); return mix(STOP[i][0], STOP[i + 1][0], cl(u - i)); }

  /* 두 칸의 세포 그림 (교사 화면의 개념 장면·정리·게임에서도 씀) */
  function pair(c, x, y, s, kind, p, t) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (kind === 0) R.draw(c, Math.min(5, p), { t: t }); else M.draw(c, p, { t: t, side: [0, 1] });
    c.restore();
  }

  function createSide() {
    var S, out = [], got = {};
    var BSAVE = { x: 400, y: 688, w: 320, h: 62 };
    function reset() { S = { u: 0, goal: 0, drag: false, t: 0 }; }
    reset();
    function atStop() { var i = Math.round(S.u); return !S.drag && Math.abs(S.u - i) < .02 ? i : -1; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i = atStop();
        if (inb(BSAVE, x, y)) {
          if (i > 0) { got[i] = 1; out.push('<b>' + NAME[i] + '</b><br>체세포분열: ' + NOTE[i][0] + '<br>감수분열: ' + NOTE[i][1]); }
          return false;
        }
        if (y > TY - 60 && y < TY + 36) { S.drag = true; S.u = S.goal = Math.max(0, Math.min(8, (x - TX0) / (TX1 - TX0) * 8)); return true; }
        return false;
      },
      move: function (x) { if (S.drag) S.u = S.goal = Math.max(0, Math.min(8, (x - TX0) / (TX1 - TX0) * 8)); },
      up: function () { if (!S.drag) return; S.drag = false; S.goal = Math.round(S.u); },
      step: function (dt) { S.t += dt; if (!S.drag && S.u !== S.goal) { var d = S.goal - S.u, m = dt * 2.5; S.u = Math.abs(d) <= m ? S.goal : S.u + (d > 0 ? m : -m); } },
      draw: function (c) {
        var p = pOf(S.u), i;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '체세포분열', 280, 56, '#9fd3ff', 42, 'center', 900);
        T(c, '감수분열', 840, 56, '#ffb3d6', 42, 'center', 900);
        T(c, '염색체 4개인 생물의 세포 (모형)', 560, 112, '#cfe0ff', 28, 'center', 700, 700);
        line(c, 560, 136, 560, 540, 'rgba(255,255,255,.28)', 3);
        pair(c, 280, 340, .58, 0, p, S.t);
        pair(c, 840, 340, .58, 1, p, S.t);
        if (p >= 5) T(c, '분열 끝', 280, 548, '#7cf29a', 34, 'center', 900);
        if (p >= 8) T(c, '분열 끝', 840, 548, '#7cf29a', 34, 'center', 900);
        line(c, TX0, TY, TX1, TY, 'rgba(255,255,255,.3)', 10);
        line(c, TX0, TY, TX0 + (TX1 - TX0) * S.u / 8, TY, '#ffd60a', 10);
        T(c, '첫 번째 분열', (sx(2) + sx(5)) / 2, TY - 62, '#cfe0ff', 24, 'center', 700);
        T(c, '두 번째 분열', (sx(6) + sx(8)) / 2, TY - 62, '#ffb3d6', 24, 'center', 700);
        for (i = 0; i < STOP.length; i++) {
          dot(c, sx(i), TY, 9, i <= S.u + .02 ? '#ffd60a' : '#6b7f99');
          T(c, STOP[i][1], sx(i), TY - 26, Math.round(S.u) === i ? '#fff' : '#a9bbd4', 24, 'center', Math.round(S.u) === i ? 900 : 700, 112);
        }
        dot(c, TX0 + (TX1 - TX0) * S.u / 8, TY, 25, '#ffd60a');
        T(c, '↔', TX0 + (TX1 - TX0) * S.u / 8, TY + 10, '#111', 28, 'center', 900);
        i = atStop();
        if (i > 0) button(c, BSAVE, '지금 모습 적기', got[i] ? '#3b5572' : '#0a66c2');
        else T(c, '노란 손잡이를 오른쪽으로 끌어요', 560, 728, '#ffd60a', 32, 'center', 800, 1000);
      }
    };
  }

  /* ---------- 카드 나누기 ---------- */
  var BINS = ['체세포분열', '두 분열 모두', '감수분열'];
  var DECK = [
    { name: '특징 카드', cards: [
      ['분열 전에 DNA가 복제된다', 1, '두 분열 모두 시작하기 전을 떠올려요'],
      ['분열이 1번 일어난다', 0, '어느 분열이 연속해서 일어났나요?'],
      ['분열이 연속해서 2번 일어난다', 2, '생식세포를 만들 때를 떠올려요'],
      ['짝을 지은 2가 염색체가 나타난다', 2, '전기의 염색체 모습을 비교해요'],
      ['염색분체가 분리된다', 1, '두 번째 분열에서는 무엇이 나뉘었나요?'],
      ['짝을 이루었던 상동염색체가 분리된다', 2, '짝을 짓는 분열은 어느 것일까요?'],
      ['분열이 끝나면 딸세포가 2개이다', 0, '분열이 모두 끝난 때의 세포 수를 세어 봐요'],
      ['분열이 끝나면 딸세포가 4개이다', 2, '두 번 나누면 세포는 몇 개일까요?'],
      ['딸세포의 염색체 수가 모세포와 같다', 0, '상동염색체가 갈라지지 않는 분열이에요'],
      ['딸세포의 염색체 수가 모세포의 절반이다', 2, '상동염색체가 갈라지는 분열이에요']] },
    { name: '일어나는 경우', cards: [
      ['상처 난 피부가 아문다', 0, '같은 세포를 더 만들어야 해요'],
      ['양파의 뿌리 끝이 자란다', 0, '몸의 세포 수가 늘어나요'],
      ['어린이의 키가 자란다', 0, '몸의 세포 수가 늘어나요'],
      ['정자를 만든다', 2, '정자는 생식세포예요'],
      ['난자를 만든다', 2, '난자는 생식세포예요'],
      ['생식기관에서 일어날 수 있다', 1, '생식기관의 세포 수를 늘릴 때는 어떻게 할까요?']] }
  ];
  function createSort() {
    var S, out = [], got = {};
    var BD = [{ x: 190, y: 14, w: 360, h: 64 }, { x: 570, y: 14, w: 360, h: 64 }];
    var CARD = { x: 260, y: 100, w: 600, h: 88 };
    var BX = [{ x: 14, y: 220, w: 356, h: 484 }, { x: 382, y: 220, w: 356, h: 484 }, { x: 750, y: 220, w: 356, h: 484 }];
    function shuf(n) { var a = [], i, j, v; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { j = Math.random() * (i + 1) | 0; v = a[i]; a[i] = a[j]; a[j] = v; } return a; }
    function reset() { S = { d: S ? S.d : 0, D: DECK.map(function (k) { return { left: shuf(k.cards.length), in: [[], [], []] }; }), drag: null, hint: '', t: 0 }; }
    reset();
    function wrap(c, s, w) {
      var words = s.split(' '), L = [], cur = '';
      c.font = '800 28px Pretendard Variable, system-ui';
      words.forEach(function (v) { var t = cur ? cur + ' ' + v : v; if (cur && c.measureText(t).width > w) { L.push(cur); cur = v; } else cur = t; });
      L.push(cur); return L;
    }
    return {
      reset: function () { S = null; reset(); },
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i; for (i = 0; i < 2; i++) if (inb(BD[i], x, y)) { S.d = i; S.hint = ''; return false; }
        var Q = S.D[S.d]; if (!Q.left.length) return false;
        if (inb(CARD, x, y)) { S.drag = { dx: x - CARD.x, dy: y - CARD.y, x: CARD.x, y: CARD.y }; return true; }
        return false;
      },
      move: function (x, y) { var D = S.drag; if (!D) return; D.x = Math.max(0, Math.min(1120 - CARD.w, x - D.dx)); D.y = Math.max(90, Math.min(650, y - D.dy)); },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null;
        var cx = D.x + CARD.w / 2, cy = D.y + CARD.h / 2, k = -1, i;
        for (i = 0; i < 3; i++) if (cy > BX[i].y - 6 && cx > BX[i].x - 6 && cx < BX[i].x + BX[i].w + 6) k = i;
        if (k < 0) return;
        var Q = S.D[S.d], id = Q.left[0], cd = DECK[S.d].cards[id];
        if (cd[1] === k) {
          Q.left.shift(); Q.in[k].push(id); got[S.d + '-' + id] = 1; S.hint = '';
          out.push('✓ <b>' + BINS[k] + '</b> · ' + cd[0]);
        } else S.hint = cd[2];
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        DECK.forEach(function (k, i) { var n = S.D[i].left.length; button(c, BD[i], k.name + (n ? ' · ' + n + '장' : ' ✓'), i === S.d ? '#8a5a00' : '#2c4766'); });
        var Q = S.D[S.d];
        BX.forEach(function (b, i) {
          box(c, b.x, b.y, b.w, b.h, 20, '#14263a', i === 1 ? '#7cf29a' : i ? '#f27fb4' : '#5fb6f2', 3);
          T(c, BINS[i], b.x + b.w / 2, b.y + 46, i === 1 ? '#7cf29a' : i ? '#ffb3d6' : '#9fd3ff', 36, 'center', 900, b.w - 16);
          var y = b.y + 62;
          Q.in[i].forEach(function (id) {
            var L = wrap(c, DECK[S.d].cards[id][0], b.w - 40), h = L.length * 32 + 12;
            box(c, b.x + 8, y, b.w - 16, h, 12, '#243a55', null);
            L.forEach(function (s, j) { T(c, s, b.x + b.w / 2, y + 34 + j * 32 - 2, '#fff', 28, 'center', 800, b.w - 24); });
            y += h + 6;
          });
        });
        if (Q.left.length) {
          var id = Q.left[0], D = S.drag, x = D ? D.x : CARD.x, y2 = D ? D.y : CARD.y;
          box(c, x, y2, CARD.w, CARD.h, 18, '#fff7d6', '#ffd60a', 4);
          T(c, DECK[S.d].cards[id][0], x + CARD.w / 2, y2 + 55, '#1b1b1f', 34, 'center', 900, CARD.w - 30);
          T(c, S.hint ? '힌트: ' + S.hint : '카드를 알맞은 칸으로 끌어요', 560, 742, S.hint ? '#ff9d8f' : '#ffd60a', 30, 'center', 800, 1080);
        } else {
          T(c, '이 묶음을 모두 나눴어요', 560, 154, '#7cf29a', 40, 'center', 900);
          T(c, S.D[1 - S.d].left.length ? '위에서 다른 카드 묶음도 눌러 봐요' : '세 칸의 카드를 비교해 봐요', 560, 742, '#ffd60a', 30, 'center', 800, 1080);
        }
      }
    };
  }

  window.RP6 = { pair: pair, createSide: createSide, createSort: createSort };
})();
