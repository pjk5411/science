// 판서 공통 파일 (모든 차시가 함께 씀, 2026-12-11)
// - 예전에는 차시 파일마다 판서 코드가 따로 들어 있었다. 이제 이 파일 하나만 고치면 모든 차시가 같이 바뀐다.
// - 각 차시 파일에는 window.INK 를 부르는 짧은 연결만 남아 있다(장면 바뀜·넘기기 막기·지우기 단추·단축키).
// - 차시 파일이 따로 부르고(<script type="module" src="../../ink.js">), live-tv.js 도 부른다.
//   인터넷이 막혀 live-tv.js 가 안 떠도 판서는 된다. 같은 주소라 한 번만 실행된다.
// 하는 일: 레이저(손을 떼면 1초 뒤 사라짐)·빨간 펜·한 획 지우기·모두 지우기,
//          손가락으로 그리기(자동/켬/끔, 자동 = 최근 5분 안에 펜을 썼으면 손가락은 안 그림),
//          도구를 고르면 메뉴를 닫고 도구 단추에 이름 표시.
(function () {
  'use strict';
  if (window.INK) return;
  var d = document;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var stage = $('#stage'), cv = $('#ink');
  if (!stage || !cv) return;
  var cx = cv.getContext('2d');
  var tool = '', pen = [], laser = [], drawing = null, swallow = false, raf = 0;

  /* ---- 손가락으로 그리기: 자동 · 켬 · 끔 ---- */
  var FIVE_MIN = 5 * 60 * 1000, penT = 0, fmode = ls('fset2') || 'auto';
  if (fmode !== 'auto' && fmode !== 'on' && fmode !== 'off') fmode = 'auto';
  function penRecent() { return Date.now() - penT < FIVE_MIN; }
  function fingerOK() { return fmode === 'on' || (fmode === 'auto' && !penRecent()); }

  function pt(e) { var r = stage.getBoundingClientRect(), k = r.width / 1920 || 1; return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; }
  function path(s, color, w, a) {
    if (s.pts.length < 1) return;
    cx.globalAlpha = a; cx.strokeStyle = color; cx.lineWidth = w; cx.beginPath();
    cx.moveTo(s.pts[0].x, s.pts[0].y);
    for (var i = 1; i < s.pts.length; i++) cx.lineTo(s.pts[i].x, s.pts[i].y);
    if (s.pts.length === 1) cx.lineTo(s.pts[0].x + .1, s.pts[0].y);
    cx.stroke();
  }
  function redraw() {
    cx.clearRect(0, 0, 1920, 1080); cx.lineCap = 'round'; cx.lineJoin = 'round';
    pen.forEach(function (s) { path(s, '#e0201c', 7, 1); });
    var now = performance.now();
    laser = laser.filter(function (s) { return !s.end || now - s.end < 1000; });
    laser.forEach(function (s) {
      var a = s.end ? 1 - (now - s.end) / 1000 : 1; path(s, '#ff453a', 10, a);
      var p = s.pts[s.pts.length - 1]; cx.globalAlpha = a; cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(p.x, p.y, 16, 0, 6.283); cx.fill();
    });
    cx.globalAlpha = 1;
    if (drawing || laser.length) raf = requestAnimationFrame(redraw); else raf = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(redraw); }
  function clearInk() { pen = []; laser = []; drawing = null; redraw(); }

  /* ---- 도구 고르기 ---- */
  var tools = $('#tools'), toolbtn = $('#toolbtn');
  function paintTools() {
    $$('#tools [data-t]').forEach(function (b) { b.classList.toggle('on', b.dataset.t === tool); });
    if (toolbtn) { toolbtn.textContent = tool ? (tool === 'laser' ? '레이저' : '펜') : '도구'; toolbtn.classList.toggle('act', !!tool); }
  }
  function setTool(t) { tool = (tool === t) ? '' : t; d.body.classList.toggle('tool', !!tool); paintTools(); }
  function paintF() { $$('#tools [data-f]').forEach(function (b) { b.classList.toggle('on', b.dataset.f === fmode); }); }

  if (tools) {
    var row = $('.row', tools);
    if (row && !$('.note', tools)) {
      var note = d.createElement('div'); note.className = 'note';
      note.textContent = '자동: 펜을 쓰면 5분 동안은 손가락이 안 그려져요 (손바닥 방지)';
      row.insertAdjacentElement('afterend', note);
    }
    tools.addEventListener('click', function (e) {
      var tb = e.target.closest && e.target.closest('[data-t]');
      if (tb) { setTool(tb.dataset.t); tb.blur(); tools.classList.add('hide'); return; }
      var fb = e.target.closest && e.target.closest('[data-f]');
      if (fb) { fmode = fb.dataset.f; ls('fset2', fmode); paintF(); fb.blur(); }
    });
  }
  paintF(); paintTools();

  /* ---- 그리기 ---- */
  addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'pen') penT = Date.now();
    if (!tool) return;
    if (e.target.closest && e.target.closest(window.INK_SKIP || '.ui')) return;   /* 기체 단원은 단추·카드 위에서 그리지 않음 */
    if (e.pointerType === 'touch' && !fingerOK()) return;
    e.preventDefault();
    var s = { id: e.pointerId, pts: [pt(e)], end: 0 };
    drawing = s; if (tool === 'pen') pen.push(s); else laser.push(s);
    swallow = true; kick();
  }, true);
  addEventListener('pointermove', function (e) {
    if (!drawing || e.pointerId !== drawing.id) return; e.preventDefault(); drawing.pts.push(pt(e)); kick();
  }, true);
  function up(e) {
    if (!drawing || e.pointerId !== drawing.id) return; drawing.end = performance.now(); drawing = null; kick();
    setTimeout(function () { swallow = false; }, 80);
  }
  addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);

  /* ---- 차시 파일이 부르는 연결 ---- */
  window.INK = {
    scene: function (i, offTool) { clearInk(); if (offTool && tool) setTool(tool); },  /* 장면이 바뀜 */
    on: function () { return !!tool; },                                                 /* 도구를 고른 상태인지 */
    blocksSwipe: function () { return !!tool && fingerOK(); },                          /* 손가락으로 그리는 중이라 밀어 넘기기 막음 */
    swallow: function () { if (swallow) { swallow = false; return true; } return false; }, /* 그린 뒤 생기는 클릭 한 번은 넘기기로 쓰지 않음 */
    set: function (t) { setTool(t); },
    off: function () { if (tool) setTool(tool); },
    undo: function () { if (pen.length) { pen.pop(); redraw(); } },
    clear: clearInk
  };
})();
