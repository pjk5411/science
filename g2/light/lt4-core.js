/* 빛과 파동 4차시 「거울과 렌즈」 실험 도구 (전역 LT4) · 교사 화면과 학생 태블릿이 같이 씀 · lt2(눈)·lt3(양초) 그림을 빌림
   createSort : 생활 속 거울·렌즈 카드를 「옆에서 자른 모양」을 보고 다섯 칸에 나누기
   createLook : 양초를 가까이↔멀리 끌며 거울·렌즈에 생기는 상의 크기와 선 모양 관찰
   과학 약속: 상의 크기는 얇은 거울·렌즈의 관계로 계산한 모형이며 거리·초점 수치는 보이지 않음. 초점 근처는 「알아보기 어려움」. 결과 글은 손을 뗀 뒤에만.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT4 = (function () {
  var TAU = 6.2832, F = 150;
  var NAME = { pm: '평면거울', cm: '볼록 거울', vm: '오목 거울', cl: '볼록 렌즈', vl: '오목 렌즈' };
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al, wt) { font(c, px, wt); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.9)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function box(c, b, fill, st) { c.fillStyle = fill; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 16); c.fill(); c.strokeStyle = st || 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; c.stroke(); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  /* 옆에서 자른 모양: 빛은 왼쪽에서 옴. 거울은 뒷면에 빗금, 렌즈는 투명 */
  function prof(c, k, x, y, h) {
    var r = h / 2, b = h * .17; c.save(); c.lineCap = 'round';
    if (k === 'cl' || k === 'vl') {
      c.fillStyle = 'rgba(150,215,255,.34)'; c.strokeStyle = '#d6efff'; c.lineWidth = Math.max(2.5, h * .022); c.beginPath();
      if (k === 'cl') { c.moveTo(x, y - r); c.quadraticCurveTo(x + b * 1.9, y, x, y + r); c.quadraticCurveTo(x - b * 1.9, y, x, y - r); }
      else { var w = b * 1.05; c.moveTo(x - w, y - r); c.lineTo(x + w, y - r); c.quadraticCurveTo(x, y, x + w, y + r); c.lineTo(x - w, y + r); c.quadraticCurveTo(x, y, x - w, y - r); }
      c.closePath(); c.fill(); c.stroke();
    } else {
      var d = k === 'cm' ? -b * 1.7 : k === 'vm' ? b * 1.7 : 0; /* 가운데가 빛 쪽(왼쪽)으로 나오면 볼록 */
      var x0 = x - d / 4;
      c.strokeStyle = 'rgba(160,190,210,.7)'; c.lineWidth = Math.max(2, h * .018);
      for (var i = 0; i <= 8; i++) { var t = i / 8, px = x0 + 2 * t * (1 - t) * d, py = y - r + h * t; c.beginPath(); c.moveTo(px + 4, py); c.lineTo(px + 4 + h * .08, py + h * .07); c.stroke(); }
      c.strokeStyle = '#eaf7ff'; c.lineWidth = Math.max(4, h * .05); c.beginPath(); c.moveTo(x0, y - r); c.quadraticCurveTo(x0 + d, y, x0, y + r); c.stroke();
    }
    c.restore();
  }
  function mag(k, u) { if (k === 'pm') return 1; if (k === 'cm' || k === 'vl') return F / (F + u); return F / (F - u); }
  /* 거울·렌즈를 통해 본 모습: 가운데 (x,y), 반지름 R. 양초 상. 실제 크기는 옆에 점선 */
  function view(c, k, u, x, y, R, h0) {
    var m = mag(k, u), near = (k === 'vm' || k === 'cl') && Math.abs(u - F) < 42;
    c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip();
    var g = c.createRadialGradient(x - R * .3, y - R * .3, 5, x, y, R); g.addColorStop(0, '#33506e'); g.addColorStop(1, '#14273c'); c.fillStyle = g; c.fillRect(x - R, y - R, R * 2, R * 2);
    var h = h0 * Math.max(-2.6, Math.min(2.6, m));
    if (near) { for (var i = -3; i <= 3; i++) window.LT3.candle(c, x + i * R * .16, y + h0 * 2.2 / 2, h0 * 2.2, true, .13); }
    else { c.save(); c.translate(x, y); if (h < 0) c.scale(1, -1); window.LT3.candle(c, 0, Math.abs(h) / 2, Math.abs(h), true); c.restore(); }
    c.restore();
    c.strokeStyle = k === 'cl' || k === 'vl' ? '#d6efff' : '#c9a46a'; c.lineWidth = 12; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke();
    return { m: m, near: near };
  }
  function say(m) { var a = Math.abs(m); return (a > 1.08 ? '크고' : a < .92 ? '작고' : '물체만 하고') + (m > 0 ? ' 바로 선' : ' 거꾸로 선') + ' 상'; }

  function createSort() {
    var ITEMS = [['손거울', 'pm'], ['도로 안전 거울', 'cm'], ['화장 확대 거울', 'vm'], ['확대경(루페)', 'cl'], ['근시용 안경알', 'vl'], ['자전거 손목 거울', 'cm']];
    var ORDER = ['pm', 'cm', 'vm', 'cl', 'vl'], pos, done, drag, msg, bad, out;
    function home(i) { return { x: 26 + (i % 3) * 364, y: 66 + Math.floor(i / 3) * 214, w: 340, h: 190 }; }
    function bin(j) { return { x: 14 + j * 220, y: 520, w: 210, h: 224 }; }
    function reset() { done = {}; drag = null; msg = ''; bad = false; out = []; pos = null; }
    reset();
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      txt(c, '카드의 그림은 옆에서 자른 모양이에요. 빛은 왼쪽에서 와요.', 560, 40, '#cfe0ff', 26);
      ORDER.forEach(function (k, j) { var b = bin(j); box(c, b, '#16253a', '#8fa4c2'); txt(c, NAME[k], b.x + b.w / 2, b.y + 40, '#ffd60a', 30); var n = 0; ITEMS.forEach(function (it, i) { if (done[i] && it[1] === k) { txt(c, it[0], b.x + b.w / 2, b.y + 92 + n * 52, '#7cf29a', 23); n++; } }); });
      function card(i, b) { box(c, b, '#24344c'); txt(c, ITEMS[i][0], b.x + b.w / 2, b.y + 40, '#fff', 30); prof(c, ITEMS[i][1], b.x + b.w / 2, b.y + 118, 106); }
      ITEMS.forEach(function (it, i) { if (!done[i] && !(drag && drag.i === i)) card(i, home(i)); });
      if (drag) card(drag.i, { x: pos.x - 170, y: pos.y - 99, w: 340, h: 190 });
      var all = Object.keys(done).length === ITEMS.length;
      if (msg || all) pill(c, all ? '모두 나눴어요!' : msg, 560, 505, bad && !all ? '#ffb4a8' : '#7cf29a', 25);
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) { for (var i = 0; i < ITEMS.length; i++) if (!done[i] && inB(home(i), x, y)) { drag = { i: i }; pos = { x: x, y: y }; msg = ''; return true; } return false; },
      move: function (x, y) { if (drag) pos = { x: x, y: y }; },
      up: function () {
        if (!drag) return; var i = drag.i, k = ITEMS[i][1]; drag = null;
        for (var j = 0; j < 5; j++) if (inB(bin(j), pos.x, pos.y)) {
          if (ORDER[j] === k) { done[i] = 1; bad = false; msg = '맞아요!'; out.push('<b>' + ITEMS[i][0] + '</b> → ' + NAME[k]); }
          else { bad = true; var lensCard = k === 'cl' || k === 'vl', lensBin = j >= 3; msg = lensCard !== lensBin ? (lensCard ? '빛이 통과해요. 렌즈일까요, 거울일까요?' : '빗금은 뒷면이에요. 빛이 통과할까요?') : lensCard ? '가운데와 가장자리의 두께를 비교해요.' : '빛을 받는 면의 가운데가 나왔나요, 들어갔나요?'; }
        }
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: Object.keys(done).length }; }
    };
  }

  function createLook() {
    var KS = ['cm', 'vm', 'cl', 'vl'], ki, u, drag, shown, recs, out;
    var TABS = KS.map(function (k, i) { return { x: 20 + i * 272, y: 14, w: 262, h: 62 }; });
    function reset() { ki = 0; u = 70; drag = false; shown = false; recs = []; out = []; }
    reset();
    function lens() { return KS[ki] === 'cl' || KS[ki] === 'vl'; }
    function ox() { return lens() ? 640 : 720; }
    function zone() { return u <= 100 ? '가까이' : u >= 200 && u <= 262 ? '멀리' : u >= 380 ? '아주 멀리' : ''; }
    function draw(c) {
      var k = KS[ki], X = ox(), Y = 640;
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      TABS.forEach(function (b, i) { box(c, b, i === ki ? '#0a84ff' : '#2c3a4d'); txt(c, NAME[KS[i]], b.x + b.w / 2, b.y + 42, '#fff', 30); });
      var v = view(c, k, u, 300, 300, 190, 120);
      pill(c, (lens() ? '렌즈' : '거울') + '를 통해 본 모습', 300, 530, '#cfe0ff', 25);
      c.save(); c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.strokeRect(590, 230, 52, 130); c.restore(); window.LT3.candle(c, 616, 356, 120, true, .45); pill(c, '실제 크기', 616, 400, '#cfe0ff', 24);
      if (shown) pill(c, v.near ? '흐릿해요. 조금 더 옮겨요' : say(v.m), 880, 300, v.near ? '#ffb4a8' : '#7cf29a', 34);
      else pill(c, '양초를 끌어 옮겨요', 880, 300, '#fff', 30);
      c.strokeStyle = '#4a5a74'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, Y + 46); c.lineTo(1060, Y + 46); c.stroke();
      prof(c, k, X, Y - 20, 130);
      var cx = X - u;
      window.LT3.candle(c, cx, Y + 42, 76, true);
      if (lens()) window.LT2.eye(c, 980, Y - 30, .8);
      else { c.save(); c.translate(80, Y - 72); c.scale(-1, 1); window.LT2.eye(c, 0, 0, .7); c.restore(); }
      pill(c, NAME[k], X, Y + 92, '#bfe6ff', 26);
      pill(c, '◀ 끌어요 ▶', Math.max(150, Math.min(X - 130, cx)), Y - 76, '#ffd60a', 24);
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) {
        for (var i = 0; i < 4; i++) if (inB(TABS[i], x, y)) { ki = i; u = 70; shown = false; return false; }
        if (Math.abs(x - (ox() - u)) < 70 && y > 540) { drag = true; shown = false; return true; }
        return false;
      },
      move: function (x) { if (drag) u = Math.max(50, Math.min(lens() ? 540 : 520, ox() - x)); },
      up: function () {
        if (!drag) return; drag = false; shown = true;
        var z = zone(), k = KS[ki], m = mag(k, u), key = k + z;
        if (z && recs.indexOf(key) < 0) { recs.push(key); out.push('<b>' + NAME[k] + '</b> · ' + z + ' → <b>' + say(m) + '</b>'); }
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length, k: ki }; }
    };
  }
  return { createSort: createSort, createLook: createLook, prof: prof, view: view, mag: mag, NAME: NAME };
})();
if (typeof window !== 'undefined') window.LT4 = LT4;
