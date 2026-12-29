/* 별과 우주 8차시 「우주 탐사의 의의와 영향」 · 그림 도구와 실험 (전역 SR8, 글씨·하늘 도구는 SR1)
   SR8.createMission : 임무 카드를 끌어 알맞은 도구에 올리고 [보내기]
   SR8.createLife    : 우주에서 온 것을 생활 속 장면에 잇고 [연결 확인]
   SR8.machine / SR8.place : 장면·게임에서 같이 쓰는 그림
   과학 약속
   - 인공위성은 지구 둘레를 돈다. 달·행성으로 가는 것은 탐사선, 그 땅 위를 다니는 것은 탐사 차다.
   - 사진·로고 없이 단순하게 새로 그린 그림이며 크기와 거리는 실제 비율이 아니다.
   - [보내기]·[연결 확인]을 누르기 전에는 맞고 틀림을 알려 주지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  /* AI 일러스트 PNG (assets/img/sp-*.png): 인공위성 · 우주 망원경 · 탐사선 · 탐사 차 · 우주 정거장 */
  var SPACE_IMG = {};
  ['sat', 'tele', 'probe', 'rover', 'iss'].forEach(function (k) { var im = new Image(); im.src = '../../assets/img/sp-' + k + '.png'; SPACE_IMG[k] = im; });
  var SPACE_W = { sat: 168, tele: 156, probe: 166, rover: 150, iss: 174 };
  var PLACE_CLOUD = new Image(); PLACE_CLOUD.src = '../../assets/img/cloud.png';
  var P = window.SR1 || SR1, TAU = 6.283185, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

  /* ---------- 태양 전지판 ---------- */
  function panel(c, x, y, w, h) { box(c, x, y, w, h, 3, lg(c, x, y, x + w, y + h, [[0, '#3f6fd1'], [1, '#14306b']]), '#c8d8ff', 2); for (var i = 1; i < 4; i++) ln(c, x + w * i / 4, y + 2, x + w * i / 4, y + h - 2, 'rgba(200,220,255,.55)', 1.5); ln(c, x + 2, y + h / 2, x + w - 2, y + h / 2, 'rgba(200,220,255,.55)', 1.5); }
  function gold(c, x, y, w, h) { return lg(c, x, y, x + w, y + h, [[0, '#ffe9a8'], [.5, '#d9a33a'], [1, '#8a5f12']]); }

  /* ---------- 도구 그림: 가운데 (0,0), 대략 160×130 ---------- */
  function machine(c, k, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s || 1, s || 1); t = t || 0;
    var im = SPACE_IMG[k];
    if (im && im.complete && im.naturalWidth) {
      var bw = SPACE_W[k] || 160, bh = bw * im.naturalHeight / im.naturalWidth, dy = k === 'sat' ? 6 : k === 'rover' ? -2 : 0;
      c.drawImage(im, -bw / 2, -bh / 2 + dy, bw, bh); c.restore(); return;
    }
    if (k === 'sat') {
      panel(c, -82, -18, 52, 36); panel(c, 30, -18, 52, 36); ln(c, -30, 0, 30, 0, '#cfd8ea', 4);
      box(c, -24, -28, 48, 56, 6, gold(c, -24, -28, 48, 56), '#fff3cf', 2);
      ln(c, 0, 28, 0, 40, '#cfd8ea', 4); c.beginPath(); c.arc(0, 58, 22, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#eef3fc'; c.lineWidth = 6; c.stroke();
    } else if (k === 'tele') {
      c.rotate(-.42);
      box(c, -58, -28, 112, 56, 10, lg(c, 0, -28, 0, 28, [[0, '#f3f6fc'], [.5, '#aebbd2'], [1, '#55637f']]), '#eef3fc', 2);
      c.beginPath(); c.ellipse(54, 0, 12, 28, 0, 0, TAU); c.fillStyle = '#0b1326'; c.fill(); c.strokeStyle = '#eef3fc'; c.lineWidth = 3; c.stroke();
      c.beginPath(); c.moveTo(54, -28); c.lineTo(82, -46); c.strokeStyle = '#aebbd2'; c.lineWidth = 8; c.stroke();
      panel(c, -34, -66, 56, 28); panel(c, -34, 38, 56, 28); ln(c, -6, -38, -6, -28, '#cfd8ea', 4); ln(c, -6, 28, -6, 38, '#cfd8ea', 4);
    } else if (k === 'probe') {
      c.beginPath(); c.ellipse(0, -26, 44, 20, 0, 0, TAU); c.fillStyle = lg(c, -44, -46, 44, -6, [[0, '#ffffff'], [1, '#8d9bb5']]); c.fill();
      ln(c, 0, -26, 0, -56, '#cfd8ea', 3); disc(c, 0, -57, 5, '#ffd60a');
      box(c, -22, -8, 44, 40, 5, gold(c, -22, -8, 44, 40), '#fff3cf', 2);
      panel(c, -80, 2, 50, 24); panel(c, 30, 2, 50, 24); ln(c, -30, 14, -22, 14, '#cfd8ea', 4); ln(c, 22, 14, 30, 14, '#cfd8ea', 4);
      c.fillStyle = '#55637f'; c.beginPath(); c.moveTo(-10, 32); c.lineTo(10, 32); c.lineTo(17, 50); c.lineTo(-17, 50); c.closePath(); c.fill();
    } else if (k === 'rover') {
      ln(c, -46, 24, -58, 44, '#aebbd2', 6); ln(c, 46, 24, 58, 44, '#aebbd2', 6); ln(c, 0, 24, 0, 44, '#aebbd2', 6);
      [-58, 0, 58].forEach(function (a) { disc(c, a, 46, 17, '#2b3345'); disc(c, a, 46, 7, '#aebbd2'); });
      box(c, -60, -4, 120, 30, 7, gold(c, -60, -4, 120, 30), '#fff3cf', 2); panel(c, -56, -20, 80, 14);
      ln(c, 40, -4, 40, -48, '#cfd8ea', 6); box(c, 24, -68, 36, 24, 5, '#eef3fc', '#55637f', 2); disc(c, 34, -56, 6, '#14223c'); disc(c, 50, -56, 6, '#14223c');
      ln(c, 60, 8, 78, 4, '#cfd8ea', 5); ln(c, 78, 4, 84, 30, '#cfd8ea', 5); disc(c, 84, 32, 6, '#55637f');
    } else if (k === 'iss') {
      ln(c, -84, 0, 84, 0, '#cfd8ea', 6);
      [-78, -52, 34, 60].forEach(function (a) { panel(c, a, -52, 20, 44); panel(c, a, 8, 20, 44); });
      box(c, -28, -14, 56, 28, 12, lg(c, 0, -14, 0, 14, [[0, '#ffffff'], [1, '#8d9bb5']]), '#eef3fc', 2);
      box(c, -12, 14, 24, 30, 9, '#c6d0e4', '#eef3fc', 2); box(c, -12, -44, 24, 30, 9, '#c6d0e4', '#eef3fc', 2);
      disc(c, -14, 0, 5, '#ffd60a'); disc(c, 6, 0, 5, '#ffd60a');
    }
    c.restore();
  }

  /* ---------- 생활 장면: 가운데 (0,0), 대략 130×100. on=false 면 화면이 꺼진 모습 ---------- */
  function place(c, k, x, y, s, t, on) {
    c.save(); c.translate(x, y); c.scale(s || 1, s || 1); t = t || 0;
    var off = '#232c3c', i;
    function screen(bx, by, bw, bh, r) { box(c, bx - 6, by - 6, bw + 12, bh + 12, r + 4, '#0b1020', '#aebbd2', 3); box(c, bx, by, bw, bh, r, on ? '#2a6fbf' : off); }
    if (k === 'weather') {
      screen(-62, -42, 124, 80, 6); ln(c, 0, 44, 0, 54, '#aebbd2', 6); ln(c, -28, 54, 28, 54, '#aebbd2', 6);
      if (on) { c.fillStyle = '#58a45a'; c.beginPath(); c.moveTo(-10, -26); c.lineTo(16, -18); c.lineTo(10, 6); c.lineTo(20, 26); c.lineTo(-4, 22); c.lineTo(-2, -4); c.closePath(); c.fill();
        if (PLACE_CLOUD.complete && PLACE_CLOUD.naturalWidth) {
          c.save(); c.beginPath(); c.rect(-62, -42, 124, 80); c.clip(); c.globalAlpha = .95;
          var cw = 58, ch = cw * PLACE_CLOUD.naturalHeight / PLACE_CLOUD.naturalWidth;
          c.drawImage(PLACE_CLOUD, -50 + (t * 14) % 40, -14 - ch / 2, cw, ch); c.restore();
        } else {
          c.save(); c.translate(-28 + (t * 8) % 22, -4); [[0, 0, 15], [14, -6, 12], [-13, 5, 10]].forEach(function (p) { disc(c, p[0], p[1], p[2], 'rgba(255,255,255,.9)'); }); c.restore(); } }
    } else if (k === 'map') {
      screen(-34, -52, 68, 104, 10);
      if (on) { ln(c, -30, -8, 30, -18, '#9fc4ef', 7); ln(c, -8, -48, 4, 48, '#9fc4ef', 7); ln(c, -20, 40, 0, 4, '#ffd60a', 6); ln(c, 0, 4, 22, -14, '#ffd60a', 6);
        disc(c, -20, 40, 6, '#ffffff'); var u = (t % 2) / 2; disc(c, -20 + 20 * u, 40 - 36 * u, 8, '#ff453a'); }
    } else if (k === 'live') {
      screen(-62, -42, 124, 80, 6); ln(c, -30, 44, -40, 54, '#aebbd2', 6); ln(c, 30, 44, 40, 54, '#aebbd2', 6);
      if (on) { box(c, -56, -36, 112, 68, 3, '#2f8a46'); ln(c, 0, -36, 0, 32, '#fff', 2); c.beginPath(); c.arc(0, -2, 15, 0, TAU); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
        disc(c, Math.sin(t * 1.6) * 34, -2 + Math.cos(t * 2.3) * 18, 6, '#fff'); box(c, -54, -34, 46, 15, 3, '#ff453a'); T(c, 'LIVE', -31, -22, '#fff', 12, 'center', 900); }
    } else if (k === 'camera') {
      screen(-58, -40, 116, 76, 10); disc(c, 46, -2, 5, '#aebbd2');
      if (on) { box(c, -52, -34, 92, 64, 3, lg(c, 0, -34, 0, 30, [[0, '#8fd0ff'], [1, '#e8f6ff']])); disc(c, 22, -18, 9, '#ffd60a'); c.fillStyle = '#3f8f4a'; c.beginPath(); c.moveTo(-52, 30); c.lineTo(-22, -10); c.lineTo(2, 30); c.fill(); c.fillStyle = '#56a85c'; c.beginPath(); c.moveTo(-16, 30); c.lineTo(12, 0); c.lineTo(40, 30); c.fill(); }
    } else if (k === 'water') {
      box(c, -40, -54, 80, 40, 8, '#c6d0e4', '#eef3fc', 2); box(c, -22, -14, 44, 12, 3, '#8d9bb5');
      c.beginPath(); c.moveTo(-34, 8); c.lineTo(-26, 56); c.lineTo(26, 56); c.lineTo(34, 8); c.strokeStyle = '#dfe8f8'; c.lineWidth = 4; c.stroke();
      if (on) { box(c, -27, 24, 54, 29, 4, 'rgba(120,200,255,.85)'); for (i = 0; i < 3; i++) { var v = (t * 1.3 + i / 3) % 1; disc(c, 0, -2 + v * 30, 4, '#8fd0ff'); } }
      else T(c, '?', 0, 44, '#8ea6c4', 34, 'center', 900);
    }
    c.restore();
  }

  /* ================= 실험 1: 누구를 보낼까 ================= */
  var TOOLS = [
    { k: 'sat', a: '지구 둘레', b: '인공위성' }, { k: 'tele', a: '우주', b: '망원경' }, { k: 'probe', a: '달·행성', b: '탐사선' }, { k: 'rover', a: '행성의', b: '탐사 차' }, { k: 'iss', a: '우주', b: '정거장' }];
  var MIS = [
    { a: '화성 땅의 돌을', b: '가까이에서 살펴보기', s: '화성 돌 살펴보기', to: 3, ok: '땅 위를 옮겨 다니며 돌을 가까이에서 조사해요.', no: '화성 땅에 내려 돌아다니는 것이 필요해요.' },
    { a: '지구의 구름과 태풍', b: '계속 지켜보기', s: '구름과 태풍 지켜보기', to: 0, ok: '지구 둘레를 돌며 넓은 지역의 날씨를 살펴요.', no: '지구 가까이에서 지구를 내려다보는 것이 필요해요.' },
    { a: '아주 먼 은하의 빛을', b: '공기 밖에서 모으기', s: '먼 은하의 빛 모으기', to: 1, ok: '공기에 가려지거나 흔들리지 않고 먼 빛을 모아요.', no: '멀리 갈 수는 없으니 먼 빛을 모으는 것이 필요해요.' },
    { a: '사람이 우주에', b: '오래 머물며 실험하기', s: '우주에 머물며 실험하기', to: 4, ok: '사람이 여러 달 머물며 실험할 수 있어요.', no: '사람이 살 수 있는 곳이 필요해요.' },
    { a: '달 둘레를 돌며', b: '달 표면 사진 찍기', s: '달 표면 찍기', to: 2, ok: '달까지 날아가 둘레를 돌며 표면을 살펴요.', no: '달까지 날아가 달 둘레를 도는 것이 필요해요.' }];
  function createMission() {
    var CARD = MIS.map(function (m, i) { return { x: i < 3 ? 14 + i * 368 : 198 + (i - 3) * 368, y: i < 3 ? 16 : 136, w: 356, h: 108 }; });
    var TB = TOOLS.map(function (q, i) { return { x: 10 + i * 222, y: 430, w: 212, h: 318 }; });
    var GO = { x: 866, y: 292, w: 232, h: 100 };
    var S, out = [], done = {}, t = 0;
    function reset() { S = { drag: -1, x: 0, y: 0, dx: 0, dy: 0, card: -1, tool: -1, res: null }; done = {}; }
    reset();
    function card(c, i, x, y, hi) { var m = MIS[i], b = CARD[i]; box(c, x, y, b.w, b.h, 16, hi ? '#2c4a78' : '#1d3152', hi ? '#ffd60a' : '#8ea6c4', hi ? 4 : 2); T(c, m.a, x + b.w / 2, y + 45, '#fff', 30, 'center', 900, b.w - 20); T(c, m.b, x + b.w / 2, y + 85, '#fff', 30, 'center', 900, b.w - 20); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.card >= 0 && !S.res && inb(GO, x, y)) {
          var m = MIS[S.card], good = m.to === S.tool, nm = TOOLS[S.tool].a + ' ' + TOOLS[S.tool].b;
          S.res = { good: good, card: S.card, tool: S.tool };
          if (good) done[S.card] = 1;
          out.push(good ? '<b style="color:#30d158">✓ ' + m.s + '</b> → ' + nm + '<br>' + m.ok : '<b style="color:#ff6b60">✗ ' + m.s + '</b> → ' + nm + '<br>' + m.no);
          return false;
        }
        for (var i = 0; i < MIS.length; i++) if (!done[i] && inb(CARD[i], x, y)) { S.drag = i; S.dx = x - CARD[i].x; S.dy = y - CARD[i].y; S.x = x; S.y = y; S.card = -1; S.res = null; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; S.x = x; S.y = y; },
      up: function () {
        if (S.drag < 0) return;
        for (var i = 0; i < TB.length; i++) if (inb(TB[i], S.x, S.y)) { S.card = S.drag; S.tool = i; S.res = null; }
        S.drag = -1;
      },
      step: function (dt) { t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 181, false), 0, 0);
        MIS.forEach(function (m, i) {
          var b = CARD[i];
          if (done[i]) { box(c, b.x, b.y, b.w, b.h, 16, 'rgba(48,209,88,.14)', '#30d158', 2); T(c, '✓ 임무 보냄', b.x + b.w / 2, b.y + b.h / 2 + 11, '#7cf29a', 30, 'center', 900); }
          else if (S.drag !== i) card(c, i, b.x, b.y, S.card === i);
        });
        box(c, 14, 262, 1092, 154, 18, 'rgba(8,16,30,.9)', '#41587a', 2);
        if (S.res) {
          var m = MIS[S.res.card];
          T(c, (S.res.good ? '✓ 알맞아요! ' : '✗ 다시 골라 봐요 · ') + m.s, 560, 322, S.res.good ? '#7cf29a' : '#ff8a80', 36, 'center', 900, 1060);
          T(c, S.res.good ? m.ok : m.no, 560, 380, '#fff', 30, 'center', 800, 1060);
        } else if (S.card >= 0) {
          T(c, '임무: ' + MIS[S.card].s, 36, 322, '#fff', 32, 'left', 900, 800);
          T(c, '보낼 것: ' + TOOLS[S.tool].a + ' ' + TOOLS[S.tool].b, 36, 378, '#ffd60a', 32, 'left', 900, 800);
          box(c, GO.x, GO.y, GO.w, GO.h, 18, '#0a84ff', '#cfe0ff', 3); T(c, '보내기 ▲', GO.x + GO.w / 2, GO.y + 63, '#fff', 36, 'center', 900);
        } else {
          var all = Object.keys(done).length === MIS.length;
          T(c, all ? '임무를 모두 보냈어요!' : '임무 카드를 끌어 아래 그림에 올려요', 560, 352, all ? '#7cf29a' : '#cfe0ff', 34, 'center', 900, 1060);
        }
        TOOLS.forEach(function (q, i) {
          var b = TB[i], over = S.drag >= 0 && inb(b, S.x, S.y), sel = S.tool === i && (S.card >= 0 || S.res), col = sel && S.res ? (S.res.good ? '#30d158' : '#ff453a') : over || sel ? '#ffd60a' : '#41587a';
          box(c, b.x, b.y, b.w, b.h, 18, over ? 'rgba(60,90,140,.6)' : 'rgba(20,34,58,.85)', col, over || sel ? 5 : 2);
          var up = S.res && S.res.good && S.res.tool === i ? 14 + 8 * Math.sin(t * 3) : 0;
          machine(c, q.k, b.x + b.w / 2, b.y + 118 - up, 1.05, t);
          T(c, q.a, b.x + b.w / 2, b.y + 242, '#cfe0ff', 30, 'center', 900, b.w - 12); T(c, q.b, b.x + b.w / 2, b.y + 284, '#fff', 34, 'center', 900, b.w - 12);
          var n = MIS.filter(function (m, j) { return done[j] && m.to === i; }).length; if (n) T(c, '✓', b.x + b.w - 28, b.y + 40, '#30d158', 40, 'center', 900);
        });
        if (S.drag >= 0) card(c, S.drag, S.x - S.dx, S.y - S.dy, true);
      }
    };
  }

  /* ================= 실험 2: 우주에서 내 생활로 ================= */
  var FROM = [
    { a: '위치 신호를', b: '보내는 위성', s: '위치 신호 위성', to: 'map', ok: '위성 여러 대의 신호를 받아 내 위치를 알아요.' },
    { a: '우주용으로 만든', b: '작은 사진 센서', s: '작은 사진 센서', to: 'camera', ok: '작은 사진기를 만들려던 기술이 휴대전화에 쓰여요.' },
    { a: '구름을 찍는', b: '날씨 위성', s: '날씨 위성', to: 'weather', ok: '위성의 구름 사진이 일기 예보에 쓰여요.' },
    { a: '우주선의 마실 물', b: '살균 기술', s: '물 살균 기술', to: 'water', ok: '은 성분으로 세균을 없애는 기술이 정수에 쓰여요.' },
    { a: '신호를 이어 주는', b: '통신 위성', s: '통신 위성', to: 'live', ok: '먼 곳의 방송 신호를 이어 줘요(바닷속 케이블도 써요).' }];
  var PL = [{ k: 'weather', n: '일기 예보', w: '날씨를 내려다본 모습' }, { k: 'water', n: '정수 필터', w: '세균을 없애는 방법' }, { k: 'map', n: '길 찾기', w: '내 위치를 알 수 있는 신호' }, { k: 'live', n: '먼 나라 생중계', w: '먼 곳까지 신호를 잇는 것' }, { k: 'camera', n: '휴대전화 사진', w: '빛을 받아 사진을 만드는 부품' }];
  function createLife() {
    var CARD = FROM.map(function (m, i) { return { x: 14, y: 14 + i * 148, w: 350, h: 136 }; });
    var PB = PL.map(function (q, i) { return { x: 636, y: 14 + i * 148, w: 470, h: 136 }; });
    var GO = { x: 392, y: 646, w: 216, h: 100 };
    var S, out = [], done = {}, t = 0;
    function reset() { S = { drag: -1, x: 0, y: 0, dx: 0, dy: 0, card: -1, to: -1, msg: null }; done = {}; }
    reset();
    function card(c, i, x, y, hi, used) { var m = FROM[i], b = CARD[i]; box(c, x, y, b.w, b.h, 16, used ? 'rgba(48,209,88,.16)' : hi ? '#2c4a78' : '#1d3152', used ? '#30d158' : hi ? '#ffd60a' : '#8ea6c4', hi ? 4 : 2); T(c, m.a, x + b.w / 2, y + 60, '#fff', 30, 'center', 900, b.w - 20); T(c, m.b, x + b.w / 2, y + 102, '#fff', 30, 'center', 900, b.w - 20); }
    function placeOf(i) { for (var j = 0; j < PL.length; j++) if (PL[j].k === FROM[i].to) return j; return 0; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.card >= 0 && inb(GO, x, y)) {
          var m = FROM[S.card], q = PL[S.to], good = m.to === q.k;
          if (good) { done[S.card] = 1; out.push('<b style="color:#30d158">✓ ' + m.s + ' → ' + q.n + '</b><br>' + m.ok); S.msg = { good: true, a: '✓ 이어졌어요' }; }
          else { out.push('<b style="color:#ff6b60">✗ ' + m.s + ' → ' + q.n + '</b><br>이 장면에 필요한 것: ' + q.w); S.msg = { good: false, a: '✗ 다시 이어 봐요' }; }
          S.card = -1; S.to = -1;
          return false;
        }
        for (var i = 0; i < FROM.length; i++) if (!done[i] && inb(CARD[i], x, y)) { S.drag = i; S.dx = x - CARD[i].x; S.dy = y - CARD[i].y; S.x = x; S.y = y; S.card = -1; S.msg = null; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; S.x = x; S.y = y; },
      up: function () {
        if (S.drag < 0) return;
        for (var j = 0; j < PB.length; j++) if (inb(PB[j], S.x, S.y)) { var used = FROM.some(function (m, i) { return done[i] && placeOf(i) === j; }); if (!used) { S.card = S.drag; S.to = j; } }
        S.drag = -1;
      },
      step: function (dt) { t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 183, false), 0, 0);
        FROM.forEach(function (m, i) { if (S.drag !== i) card(c, i, CARD[i].x, CARD[i].y, S.card === i, !!done[i]); });
        PL.forEach(function (q, j) {
          var b = PB[j], on = FROM.some(function (m, i) { return done[i] && placeOf(i) === j; }), over = S.drag >= 0 && inb(b, S.x, S.y), sel = S.to === j;
          box(c, b.x, b.y, b.w, b.h, 16, over ? 'rgba(60,90,140,.6)' : 'rgba(20,34,58,.85)', on ? '#30d158' : over || sel ? '#ffd60a' : '#41587a', over || sel ? 5 : 2);
          place(c, q.k, b.x + 100, b.y + 68, 1.02, t, on);
          T(c, q.n, b.x + 196, b.y + 80, '#fff', 34, 'left', 900, b.w - 208);
        });
        FROM.forEach(function (m, i) {
          if (!done[i]) return; var a = CARD[i], b = PB[placeOf(i)], x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2;
          ln(c, x1, y1, x2, y2, 'rgba(48,209,88,.85)', 5); var u = (t * .5 + i * .2) % 1; disc(c, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 9, '#eafff0');
        });
        if (S.card >= 0) {
          var a = CARD[S.card], b = PB[S.to]; ln(c, a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2, '#ffd60a', 5, [14, 10]);
          box(c, GO.x, GO.y, GO.w, GO.h, 18, '#0a84ff', '#cfe0ff', 3); T(c, '연결 확인', GO.x + GO.w / 2, GO.y + 62, '#fff', 34, 'center', 900, GO.w - 16);
        } else {
          var all = Object.keys(done).length === FROM.length, s = all ? '모두 이었어요!' : S.msg ? S.msg.a : '카드를 끌어 이어요';
          box(c, 376, 668, 248, 70, 14, 'rgba(5,10,18,.9)', '#41587a', 2); T(c, s, 500, 713, all || (S.msg && S.msg.good) ? '#7cf29a' : S.msg ? '#ff8a80' : '#cfe0ff', 28, 'center', 900, 232);
        }
        if (S.drag >= 0) card(c, S.drag, S.x - S.dx, S.y - S.dy, true, false);
      }
    };
  }

  window.SR8 = { createMission: createMission, createLife: createLife, machine: machine, place: place, panel: panel };
})();
