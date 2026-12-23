/* 빛과 파동 6차시 「빛의 합성」 실험 도구 (전역 LT6) · 교사 화면과 학생 태블릿이 같이 씀
   createMix    : 빨강·초록·파랑 조명을 끌어 흰 화면에서 겹치기(더하기 혼합)
   createScreen : 화면 그림 위에 돋보기를 끌어 화소의 빨강·초록·파랑 빛 살펴보기
   과학 약속: 겹친 색은 빛을 더한 값. 화소는 크게 과장해 그림. 색에는 늘 이름을 함께 씀. 결과 글은 해 본 뒤에만.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT6 = (function () {
  var TAU = 6.2832, KEY = ['R', 'G', 'B'];
  var LN = { R: '빨간색', G: '초록색', B: '파란색' }, PURE = { R: '#ff0000', G: '#00ff00', B: '#0000ff' };
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al, wt) { font(c, px, wt); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.92)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function rgb(r, g, b) { return 'rgb(' + Math.round(r * 2.55) + ',' + Math.round(g * 2.55) + ',' + Math.round(b * 2.55) + ')'; }
  var MIXNAME = { '': '빛 없음', R: '빨간색', G: '초록색', B: '파란색', RG: '노란색', GB: '청록색', RB: '자홍색', RGB: '흰색' };
  /* 화소 하나: 빨강·초록·파랑 작은 광원 (밝기 0~100) */
  function pixel(c, x, y, w, h, r, g, b) {
    var v = [r, g, b];
    c.fillStyle = '#05060a'; c.fillRect(x, y, w, h);
    KEY.forEach(function (k, i) { var a = v[i] / 100, px = x + w * (.08 + i * .31); c.fillStyle = '#1b1d25'; c.beginPath(); c.roundRect(px, y + h * .08, w * .23, h * .84, w * .08); c.fill(); if (a > 0) { c.globalAlpha = a; c.fillStyle = PURE[k]; c.fill(); c.globalAlpha = 1; } });
  }

  function createMix() {
    var S, on, drag, recs, out, HOME = { R: { x: 250, y: 260 }, G: { x: 870, y: 260 }, B: { x: 560, y: 480 } }, RAD = 165;
    var BT = KEY.map(function (k, i) { return { x: 40 + i * 362, y: 668, w: 318, h: 74 }; });
    function reset() { S = { R: { x: HOME.R.x, y: HOME.R.y }, G: { x: HOME.G.x, y: HOME.G.y }, B: { x: HOME.B.x, y: HOME.B.y } }; on = { R: true, G: true, B: true }; drag = null; recs = []; out = []; }
    reset();
    /* 지금 화면에 겹쳐진 조합들 */
    function combos() {
      var set = {};
      function at(x, y) { var s = KEY.filter(function (k) { return on[k] && Math.hypot(x - S[k].x, y - S[k].y) < RAD - 14; }).join(''); if (s.length > 1) set[s] = (set[s] || 0) + 1; }
      for (var x = 40; x < 1090; x += 14) for (var y = 40; y < 640; y += 14) at(x, y);
      return Object.keys(set).filter(function (k) { return set[k] >= 8; });
    }
    function record() { combos().forEach(function (s) { if (recs.indexOf(s) >= 0) return; recs.push(s); out.push('<b>' + s.split('').map(function (k) { return LN[k]; }).join(' + ') + '</b> → <b>' + MIXNAME[s] + '</b>'); }); }
    function draw(c) {
      c.fillStyle = '#000'; c.fillRect(0, 0, 1120, 760);
      c.save(); c.beginPath(); c.rect(0, 0, 1120, 652); c.clip(); c.globalCompositeOperation = 'lighter';
      KEY.forEach(function (k) { if (on[k]) { c.fillStyle = PURE[k]; c.beginPath(); c.arc(S[k].x, S[k].y, RAD, 0, TAU); c.fill(); } });
      c.restore();
      KEY.forEach(function (k) { if (!on[k]) { c.save(); c.setLineDash([10, 9]); c.strokeStyle = '#6b7589'; c.lineWidth = 3; c.beginPath(); c.arc(S[k].x, S[k].y, RAD, 0, TAU); c.stroke(); c.restore(); } pill(c, LN[k], S[k].x + (k === 'R' ? -50 : k === 'G' ? 50 : 0), Math.min(630, S[k].y + (k === 'B' ? 110 : -100)), '#fff', 26); });
      pill(c, '흰 화면 · 빛 동그라미를 끌어 겹쳐요', 560, 36, '#cfe0ff', 25);
      KEY.forEach(function (k, i) { var b = BT[i]; c.fillStyle = on[k] ? '#1d2a40' : '#101522'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 16); c.fill(); c.strokeStyle = PURE[k] === '#0000ff' ? '#6c8cff' : PURE[k]; c.lineWidth = 4; c.stroke(); txt(c, LN[k] + (on[k] ? ' 끄기' : ' 켜기'), b.x + b.w / 2, b.y + 48, '#fff', 30); });
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) {
        for (var i = 0; i < 3; i++) { var b = BT[i]; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { on[KEY[i]] = !on[KEY[i]]; record(); return false; } }
        var best = null, bd = RAD; KEY.forEach(function (k) { var d = Math.hypot(x - S[k].x, y - S[k].y); if (d < bd) { bd = d; best = k; } });
        if (!best) return false; drag = { k: best, dx: S[best].x - x, dy: S[best].y - y }; return true;
      },
      move: function (x, y) { if (!drag) return; S[drag.k].x = Math.max(120, Math.min(1000, x + drag.dx)); S[drag.k].y = Math.max(120, Math.min(540, y + drag.dy)); },
      up: function () { if (!drag) return; drag = null; record(); },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length }; }
    };
  }

  /* 화면 속 그림: [이름, 빨강, 초록, 파랑] */
  var SPOT = [
    { n: '빨간 컵', v: [100, 0, 0] }, { n: '초록 잎', v: [0, 100, 0] }, { n: '파란 풍선', v: [0, 0, 100] },
    { n: '노란 풍선', v: [100, 100, 0] }, { n: '청록 풍선', v: [0, 100, 100] }, { n: '흰 의자', v: [100, 100, 100] }, { n: '검은 고양이', v: [0, 0, 0] }
  ];
  var POS = [[150, 220], [360, 250], [520, 130], [700, 120], [890, 150], [640, 330], [950, 330]];
  function thing(c, i, x, y) {
    var v = SPOT[i].v; c.fillStyle = rgb(v[0], v[1], v[2]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath();
    if (i === 0) { c.moveTo(x - 58, y - 60); c.lineTo(x + 58, y - 60); c.lineTo(x + 46, y + 64); c.quadraticCurveTo(x, y + 80, x - 46, y + 64); c.closePath(); }
    else if (i === 1) { c.moveTo(x - 90, y + 30); c.bezierCurveTo(x - 50, y - 70, x + 50, y - 80, x + 90, y - 40); c.bezierCurveTo(x + 50, y + 50, x - 40, y + 70, x - 90, y + 30); }
    else if (i >= 2 && i <= 4) c.ellipse(x, y, 66, 82, 0, 0, TAU);
    else if (i === 5) { c.rect(x - 62, y - 90, 124, 80); c.rect(x - 72, y - 10, 144, 34); c.rect(x - 62, y + 24, 22, 60); c.rect(x + 40, y + 24, 22, 60); }
    else { c.moveTo(x - 56, y + 72); c.bezierCurveTo(x - 66, y, x - 50, y - 20, x - 42, y - 30); c.lineTo(x - 46, y - 84); c.lineTo(x - 16, y - 58); c.quadraticCurveTo(x, y - 62, x + 16, y - 58); c.lineTo(x + 46, y - 84); c.lineTo(x + 42, y - 30); c.bezierCurveTo(x + 50, y - 20, x + 66, y, x + 56, y + 72); c.closePath(); }
    c.fill(); c.stroke();
    if (i >= 2 && i <= 4) { c.strokeStyle = '#8fa4c2'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 82); c.quadraticCurveTo(x - 20, y + 120, x + 6, y + 160); c.stroke(); }
  }
  function createScreen() {
    var L, drag, at, recs, out;
    function reset() { L = { x: 160, y: 590 }; drag = false; at = -1; recs = []; out = []; }
    reset();
    function find() { at = -1; for (var i = 0; i < POS.length; i++) if (Math.hypot(L.x - POS[i][0], L.y - POS[i][1]) < 62) at = i; }
    function say(v) { var s = KEY.filter(function (k, i) { return v[i] > 0; }).map(function (k) { return LN[k]; }); return s.length ? s.join(' + ') + ' 화소 켜짐' : '모든 화소 꺼짐'; }
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      c.fillStyle = '#10141f'; c.beginPath(); c.roundRect(30, 20, 1060, 500, 20); c.fill(); c.strokeStyle = '#59647a'; c.lineWidth = 12; c.stroke();
      SPOT.forEach(function (s, i) { thing(c, i, POS[i][0], POS[i][1]); });
      /* 돋보기 확대 창 */
      c.fillStyle = '#05070c'; c.beginPath(); c.roundRect(340, 536, 740, 208, 18); c.fill(); c.strokeStyle = '#8fa4c2'; c.lineWidth = 3; c.stroke();
      if (at >= 0) {
        var v = SPOT[at].v; for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) pixel(c, 362 + i * 66, 556 + j * 86, 60, 80, v[0], v[1], v[2]);
        txt(c, SPOT[at].n, 920, 590, '#fff', 32); KEY.forEach(function (k, i) { txt(c, LN[k] + ' ' + (v[i] ? '켜짐' : '꺼짐'), 920, 640 + i * 42, v[i] ? (k === 'B' ? '#7f9bff' : PURE[k]) : '#7b859a', 27); });
      } else txt(c, '돋보기를 화면의 물체 위에 놓아요', 710, 652, '#cfe0ff', 30);
      c.strokeStyle = '#c9a46a'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(L.x + 44, L.y + 44); c.lineTo(L.x + 92, L.y + 92); c.stroke(); c.lineWidth = 10; c.beginPath(); c.arc(L.x, L.y, 62, 0, TAU); c.stroke(); c.fillStyle = 'rgba(190,225,255,.14)'; c.fill();
      if (at < 0) pill(c, '돋보기', L.x, L.y - 82, '#ffd60a', 26);
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) { if (Math.hypot(x - L.x, y - L.y) < 110) { drag = true; return true; } return false; },
      move: function (x, y) { if (!drag) return; L.x = Math.max(70, Math.min(1050, x)); L.y = Math.max(70, Math.min(660, y)); find(); },
      up: function () { if (!drag) return; drag = false; find(); if (at >= 0 && recs.indexOf(at) < 0) { recs.push(at); out.push('<b>' + SPOT[at].n + '</b> : ' + say(SPOT[at].v)); } },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length }; }
    };
  }
  return { createMix: createMix, createScreen: createScreen, pixel: pixel, rgb: rgb, MIXNAME: MIXNAME };
})();
if (typeof window !== 'undefined') window.LT6 = LT6;
