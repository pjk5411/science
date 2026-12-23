/* 물질의 구성 5차시 「원소를 배치한 표」 · 주기율표 자료와 실험 (전역 EL5, 글씨·상자 도구는 el1-core.js 의 EL1)
   과학 약속
   - 원자 번호 = 양성자 수. 표는 원자 번호 차례(왼쪽→오른쪽, 위→아래)로 놓는다.
   - 가로줄 = 주기(1~7), 세로줄 = 족(1~18). 57~71번, 89~103번은 따로 떼어 아래에 놓는다.
   - 수소는 1족 칸에 있지만 리튬·나트륨과 성질이 다르다(화면에 밝힌다).
   - 원소 이름은 대한화학회 이름을 기준으로 하되 중학교에서 쓰는 「나트륨·칼륨」을 쓴다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var E = window.EL1, T = E.T, box = E.box;
  var SYM = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe ' +
    'Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');
  var KO = ('수소 헬륨 리튬 베릴륨 붕소 탄소 질소 산소 플루오린 네온 나트륨 마그네슘 알루미늄 규소 인 황 염소 아르곤 칼륨 칼슘 스칸듐 타이타늄 바나듐 크로뮴 망가니즈 철 코발트 니켈 구리 아연 갈륨 저마늄 비소 셀레늄 브로민 크립톤 ' +
    '루비듐 스트론튬 이트륨 지르코늄 나이오븀 몰리브데넘 테크네튬 루테늄 로듐 팔라듐 은 카드뮴 인듐 주석 안티모니 텔루륨 아이오딘 제논 세슘 바륨 란타넘 세륨 프라세오디뮴 네오디뮴 프로메튬 사마륨 유로퓸 가돌리늄 터븀 디스프로슘 홀뮴 어븀 툴륨 이터븀 루테튬 ' +
    '하프늄 탄탈럼 텅스텐 레늄 오스뮴 이리듐 백금 금 수은 탈륨 납 비스무트 폴로늄 아스타틴 라돈 프랑슘 라듐 악티늄 토륨 프로트악티늄 우라늄 넵투늄 플루토늄 아메리슘 퀴륨 버클륨 캘리포늄 아인슈타이늄 페르뮴 멘델레븀 노벨륨 로렌슘 ' +
    '러더포듐 더브늄 시보귬 보륨 하슘 마이트너륨 다름슈타튬 뢴트게늄 코페르니슘 니호늄 플레로븀 모스코븀 리버모륨 테네신 오가네손').split(' ');
  /* 원자 번호 → 자리. p = 주기, g = 족(57~71, 89~103 은 0), col·row = 그림 자리(row 7·8 은 따로 뗀 두 줄) */
  function pos(z) {
    var ends = [0, 2, 10, 18, 36, 54, 86, 118], p = 1; while (z > ends[p]) p++;
    var k = z - ends[p - 1], g;
    if (p === 1) g = z === 1 ? 1 : 18;
    else if (p < 4) g = k <= 2 ? k : k + 10;
    else if (p < 6) g = k;
    else { if (k <= 2) g = k; else if (k <= 17) return { p: p, g: 0, col: k - 1, row: p + 1 }; else g = k - 14; }
    return { p: p, g: g, col: g - 1, row: p - 1 };
  }
  function at(p, g) { for (var z = 1; z <= 118; z++) { var q = pos(z); if (q.p === p && q.g === g) return z; } return 0; }

  /* 표 그리기: o = {x, y, cw, ch, gap(따로 뗀 두 줄과의 틈), col(z) → [바탕, 테두리, 글자색], sym:false 면 빈 칸, num:false, rows} */
  function cellXY(z, o) { var q = pos(z); return { x: o.x + q.col * o.cw, y: o.y + q.row * o.ch + (q.row >= 7 ? (o.gap || 0) : 0) }; }
  function table(c, o) {
    var z, max = o.max || 118;
    for (z = 1; z <= max; z++) {
      var q = cellXY(z, o), s = (o.col && o.col(z, pos(z))) || ['#1c2d45', 'rgba(255,255,255,.35)', '#fff'];
      box(c, q.x + 2, q.y + 2, o.cw - 4, o.ch - 4, 7, s[0], s[1], 2);
      if (o.sym === false) continue;
      if (o.num !== false) T(c, String(z), q.x + o.cw / 2, q.y + o.ch * .34, s[2], Math.round(o.ch * .23), 'center', 700, o.cw - 6);
      T(c, SYM[z - 1], q.x + o.cw / 2, q.y + o.ch * (o.num !== false ? .8 : .66), s[2], Math.round(o.ch * .4), 'center', 800, o.cw - 6);
    }
    if (max > 56) { var ph = [[6, '57~71'], [7, '89~103']]; ph.forEach(function (v) { var x = o.x + 2 * o.cw, y = o.y + (v[0] - 1) * o.ch; box(c, x + 2, y + 2, o.cw - 4, o.ch - 4, 7, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.3)', 2); T(c, v[1], x + o.cw / 2, y + o.ch * .62, 'rgba(255,255,255,.75)', Math.round(o.ch * .2), 'center', 700, o.cw - 6); }); }
  }
  function hitCell(x, y, o, max) { for (var z = 1; z <= (max || 118); z++) { var q = cellXY(z, o); if (x >= q.x && x < q.x + o.cw && y >= q.y && y < q.y + o.ch) return z; } return 0; }
  function addr(z) { var q = pos(z); return q.g ? q.p + '주기 ' + q.g + '족' : q.p + '주기 (따로 뗀 줄)'; }

  /* ---------- 실험 1: 원소 카드 1~20 놓기 ---------- */
  function createPlace() {
    var TB = { x: 20, y: 70, cw: 60, ch: 98 }, SLOT = 5, S, out = [];
    function slot(i) { return { x: 120 + i * 178, y: 560, w: 162, h: 168 }; }
    function reset() {
      var d = [], i, j, t; for (i = 1; i <= 20; i++) d.push(i);
      for (i = 19; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = d[i]; d[i] = d[j]; d[j] = t; }
      S = { deck: d, hand: [], put: {}, n: 0, drag: null, msg: '', good: false };
      for (i = 0; i < SLOT; i++) S.hand.push(S.deck.pop());
    }
    reset();
    function card(c, z, x, y, w, h) {
      box(c, x, y, w, h, 14, '#f4f7fb', '#8aa0bd', 3);
      T(c, '양성자 ' + z + '개', x + w / 2, y + h * .2, '#a8321f', 24, 'center', 800, w - 10);
      T(c, SYM[z - 1], x + w / 2, y + h * .62, '#10233b', Math.round(h * .34), 'center', 800);
      T(c, KO[z - 1], x + w / 2, y + h * .89, '#10233b', 24, 'center', 800, w - 10);
    }
    return {
      reset: reset,
      info: function () { return { n: S.n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < SLOT; i++) { var r = slot(i); if (S.hand[i] && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) { S.drag = { i: i, z: S.hand[i], x: x, y: y }; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null;
        var to = hitCell(g.x, g.y, TB, 20); if (!to) return;
        if (to === g.z) {
          var q = pos(g.z); S.put[g.z] = 1; S.n++; S.hand[g.i] = S.deck.pop() || 0; S.good = true; S.msg = KO[g.z - 1] + ' 자리가 맞아요.';
          out.push('✓ <b>' + g.z + '번 ' + SYM[g.z - 1] + ' ' + KO[g.z - 1] + '</b> → ' + q.p + '번째 가로줄, ' + q.g + '번째 세로줄');
        } else {
          S.good = false; S.msg = S.put[to] ? '이미 카드가 있는 칸이에요.' : '여기는 ' + to + '번 자리예요. 1번부터 차례로 세어 봐요.';
        }
      },
      step: function () { },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '빈 표에 원소 카드 놓기', 20, 46, '#ffd60a', 34, 'left');
        T(c, S.n + ' / 20', 1095, 46, '#fff', 34, 'right');
        table(c, { x: TB.x, y: TB.y, cw: TB.cw, ch: TB.ch, max: 20, sym: false, col: function (z) { return S.put[z] ? ['#f4f7fb', '#7cf29a', '#10233b'] : ['rgba(255,255,255,.06)', 'rgba(255,255,255,.5)', '#fff']; } });
        Object.keys(S.put).forEach(function (z) { var q = cellXY(+z, TB); T(c, String(z), q.x + TB.cw / 2, q.y + 32, '#a8321f', 22); T(c, SYM[z - 1], q.x + TB.cw / 2, q.y + 76, '#10233b', 33); });
        T(c, '→ 원자 번호(양성자 수) 차례, 줄 끝이면 다음 줄로', 560, 500, '#9fd3ff', 30, 'center', 800, 1060);
        T(c, S.msg || '카드를 끌어 알맞은 칸에 놓아요', 560, 542, S.msg ? (S.good ? '#7cf29a' : '#ff9d8f') : 'rgba(255,255,255,.7)', 28, 'center', 800, 1060);
        if (S.n >= 20) { box(c, 220, 570, 680, 150, 24, '#10331f', '#7cf29a', 4); T(c, '1번부터 20번까지 완성!', 560, 640, '#fff', 44); T(c, '가로줄과 세로줄을 살펴봐요', 560, 692, '#bfffd0', 30); }
        for (var i = 0; i < SLOT; i++) { if (!S.hand[i] || (S.drag && S.drag.i === i)) continue; var r = slot(i); card(c, S.hand[i], r.x, r.y, r.w, r.h); }
        if (S.drag) { card(c, S.drag.z, S.drag.x - 66, S.drag.y - 150, 132, 136); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(S.drag.x, S.drag.y, 9, 0, 6.2832); c.fill(); }
      }
    };
  }

  /* ---------- 실험 2: 전체 표에서 원소의 주소 찾기 ---------- */
  var MISSION = [
    { t: '3주기 17족 원소를 찾아요', z: 17 },
    { t: '2주기 18족 원소를 찾아요', z: 10 },
    { t: '원자 번호 26 원소를 찾아요', z: 26 },
    { t: '리튬(Li)과 같은 족, 4주기 원소', z: 19 },
    { t: '6주기 11족 원소를 찾아요', z: 79 },
    { t: '플루오린(F)과 같은 족, 5주기 원소', z: 53 }
  ];
  function createFind() {
    var TB = { x: 24, y: 126, cw: 59.5, ch: 64, gap: 14 }, HOME = { x: 1040, y: 62 }, S, out = [];
    function reset() { S = { i: 0, x: HOME.x, y: HOME.y, drag: false, cur: 0, n: 0, msg: '', good: false }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: S.n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (Math.hypot(x - S.x, y - S.y) > 70 && !hitCell(x, y, TB)) return false;
        S.drag = true; S.x = x; S.y = y; S.cur = hitCell(x, y, TB); return true;
      },
      move: function (x, y) { if (!S.drag) return; S.x = x; S.y = y; S.cur = hitCell(x, y, TB); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var z = hitCell(S.x, S.y, TB); S.cur = z; S.x = HOME.x; S.y = HOME.y;
        if (!z || S.i >= MISSION.length) return;
        var m = MISSION[S.i];
        if (z === m.z) {
          S.n++; S.i++; S.good = true; S.msg = '찾았어요! ' + KO[z - 1];
          out.push('✓ <b>' + z + '번 ' + SYM[z - 1] + ' ' + KO[z - 1] + '</b> · ' + addr(z));
        } else { S.good = false; S.msg = '거기는 ' + addr(z) + ' 이에요.'; }
      },
      step: function () { },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var m = MISSION[S.i];
        box(c, 24, 14, 940, 80, 18, '#22344c', '#ffd60a', 3);
        T(c, m ? '임무 ' + (S.i + 1) + '/' + MISSION.length + '  ' + m.t : '임무 끝! 표를 자유롭게 살펴봐요', 494, 66, '#ffd60a', 34, 'center', 800, 910);
        table(c, { x: TB.x, y: TB.y, cw: TB.cw, ch: TB.ch, gap: TB.gap, col: function (z) { return z === S.cur ? ['#ffd60a', '#fff', '#10233b'] : null; } });
        var ix = TB.x + 2 * TB.cw + 14;
        if (S.cur) { var bx = ix + 40; box(c, bx, 130, 430, 112, 16, '#08101a', '#fff', 2); T(c, S.cur + '번  ' + SYM[S.cur - 1], bx + 215, 176, '#ffd60a', 36); T(c, KO[S.cur - 1], bx + 215, 224, '#fff', 34, 'center', 800, 410); }
        else { T(c, S.msg || '노란 핀을 끌어 원소 칸에 놓아요', ix + 255, 176, S.msg ? (S.good ? '#7cf29a' : '#ff9d8f') : 'rgba(255,255,255,.75)', 28, 'center', 800, 500); T(c, '가로줄과 세로줄을 세어 봐요', ix + 255, 222, 'rgba(255,255,255,.55)', 26, 'center', 800, 500); }
        c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(S.x, S.y - (S.drag ? 30 : 0), 24, 0, 6.2832); c.fill();
        c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.beginPath(); c.moveTo(S.x, S.y - (S.drag ? 8 : -22)); c.lineTo(S.x, S.y + (S.drag ? 0 : 30)); c.stroke();
        c.fillStyle = '#10233b'; c.beginPath(); c.arc(S.x, S.y - (S.drag ? 30 : 0), 9, 0, 6.2832); c.fill();
      }
    };
  }
  window.EL5 = { SYM: SYM, KO: KO, pos: pos, at: at, addr: addr, table: table, cellXY: cellXY, hitCell: hitCell, createPlace: createPlace, createFind: createFind };
})();
