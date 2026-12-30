// 수업 화면 공통 보정 (live-tv.js 가 불러와서 모든 수업 화면에 적용됨)
// 1) 누르고 있기(길게 누르기)가 우클릭 신호로 바뀌어 '이전 장면'으로 넘어가는 것을 막는다.
// 2) 아래 조작 막대(#bar)는 쓰지 않는다 (2026-12-11, 폰·태블릿·노트북 같은 방식).
//    - 오른쪽 아래 쪽수 버튼(#pg 「☰ 8 / 17」)을 누르면 장면 목록이 바로 열린다. 장면을 누르면 이동하며 닫히고,
//      쪽수 버튼을 다시 누르거나 × · 목록 밖을 눌러도 닫힌다(목록 밖을 눌러 닫을 때는 쪽이 넘어가지 않음).
//    - 이전·다음은 화면 왼쪽·오른쪽 누르기·리모컨·방향키, 타이머·전체 화면은 도구 메뉴, 소리 켬/끔은 도구 메뉴에 새로 넣음.
// 3) 도구 메뉴: 낮은 화면(가로 폰)에서는 2열로 배치해 화면 안에 넣고, 넘치면 스크롤.
// 4) 판서(레이저·펜·지우기·손가락으로 그리기)는 ink.js 가 맡는다.
// 5) 타이머: 안내 글을 없애 ×가 오른쪽 위에 보이게 하고, ×를 누르면 시간도 멈춘다.
// 6) 관찰 기록 칸: 넘치지 않게 높이를 맞추고 칸 안에서 내려 보며, 칸 안의 손가락·휠 조작은 장면을 넘기지 않는다.
// 7) 끌기는 장면을 넘기지 않는다: 실험 그림에서 시작한 누름·밀기, 마우스로 끈 뒤 놓기는 넘기기로 쓰지 않는다.
(function () {
  'use strict';
  if (window.__uiFix) return;
  window.__uiFix = 1;
  var d = document;

  var st = d.createElement('style');
  st.textContent =
    '#bar{display:none!important}' +
    'button,.btn,[data-act],[data-hold]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    '#pg{position:fixed;right:84px;bottom:24px;height:44px;padding:0 16px;border-radius:22px;border:0;background:rgba(60,60,64,.6);' +
    'color:#fff;font:inherit;font-size:17px;font-weight:600;line-height:44px;z-index:31;opacity:.85;cursor:pointer;white-space:nowrap}' +
    '#pg:hover,#pg:active,#pg.on{opacity:1;background:rgba(60,60,64,.95)}' +
    '.solo #pg{display:none!important}' +
    /* 옆으로 긴 폰 화면: 쪽수·도구 단추를 화면 오른쪽 여백에 세워 수업 내용을 가리지 않는다 */
    '@media (min-aspect-ratio:21/10) and (max-height:520px){#pg{right:4px;bottom:80px;padding:0 7px;font-size:13px}#toolbtn{right:8px!important}}' +
    '#tools{max-height:calc(100vh - 100px);overflow-y:auto;-webkit-overflow-scrolling:touch}' +
    /* 도구 메뉴: 낮은 화면은 2열 + 스크롤 */
    '#tools .note{font-size:12px;line-height:1.4;color:#a1a1a6;padding:0 6px 2px}' +
    '#toolbtn.act{background:#2997ff;color:#000;font-weight:700}' +
    '#tools{background:#1e1e20!important}#tools .row button.on{background:#2997ff;color:#000;font-weight:700}' +
    '@media (max-height:560px){' +
      '#tools:not(.hide){display:grid!important;grid-template-columns:1fr 1fr;gap:4px 6px;width:min(440px,calc(100vw - 36px));' +
      'max-height:calc(100vh - 100px);overflow-y:auto;-webkit-overflow-scrolling:touch}' +
      '#tools button{padding:8px 12px;font-size:15px}' +
      '#tools .lab,#tools .row,#tools .note{grid-column:1/-1}' +
    '}' +
    /* 타이머: 안내 글 없음, × 는 오른쪽 위 */
    '#tmH span{display:none!important}#tmH button{width:40px;height:40px;font-size:26px}';
  d.head.appendChild(st);

  /* ---- 관찰 기록 칸 ----
     칸은 비어 있어도 저작권 줄 위까지 남은 자리를 모두 채우고, 기록이 넘치면 칸 안에서 손가락·휠로 내려 본다.
     칸 안의 누르기·밀기·휠은 장면 넘기기로 전달하지 않는다. */
  (function () {
    var stage = d.getElementById('stage');
    if (!stage || !window.MutationObserver) return;
    var LIMIT = 1002, MIN = 96; /* 무대(1920×1080) 좌표: 저작권 줄(1040)과 오른쪽 아래 쪽수·도구 단추(1012~) 위 */
    function topOf(e) { var y = 0; while (e && e !== stage) { y += e.offsetTop; e = e.offsetParent; } return y; }
    function leftOf(e) { var x = 0; while (e && e !== stage) { x += e.offsetLeft; e = e.offsetParent; } return x; }
    /* 열 바깥에 따로 놓인 것(아래 설명 줄 등)이 있으면 그 위에서 멈춘다 */
    function floorOf(sc, col, top) {
      var limit = LIMIT, l = leftOf(col), r = l + col.offsetWidth;
      [].forEach.call(sc.children, function (e) {
        if (e === col || e.contains(col) || !e.offsetParent || /(^| )(script|copy|head)( |$)/.test(e.className)) return;
        var t = topOf(e), x = leftOf(e);
        if (t > top + 60 && x < r - 8 && x + e.offsetWidth > l + 8) limit = Math.min(limit, t - 10);
      });
      return limit;
    }
    /* 높이를 정해 둔 오른쪽 열은 열을 늘린다. 아래에 걸친 한 줄 설명은 그림 쪽 너비 안으로 모은다. */
    function grow(sc, col) {
      if (!col.offsetParent) return;
      var top = topOf(col), l = leftOf(col), r = l + col.offsetWidth, floor = LIMIT;
      [].forEach.call(sc.children, function (e) {
        if (e === col || e.contains(col) || !e.offsetParent || /(^| )(script|copy|head)( |$)/.test(e.className)) return;
        var t = topOf(e), x = leftOf(e);
        if (!(t > top + 200 && x < r - 8 && x + e.offsetWidth > l + 8)) return;
        if (x < l - 300 && !e.classList.contains('card') && !e.querySelector('canvas,button,input,img,svg,.card') && e.textContent.trim() && e.offsetHeight < 80) {
          var w = e.style.width;
          e.style.width = (l - 24 - x) + 'px';
          if (topOf(e) + e.offsetHeight <= 1040) return;
          e.style.width = w;
        }
        floor = Math.min(floor, t - 10);
      });
      if (floor - top > col.offsetHeight + 8) col.style.height = (floor - top) + 'px';
    }
    [].forEach.call(d.querySelectorAll('section.scene'), function (sc) {
      var list = [], cols = [];
      [].forEach.call(sc.querySelectorAll('.card'), function (card) {
        if (!/관찰 ?기록/.test(card.textContent)) return;
        var log = card.querySelector('div[id$="Log"],div[id$="log"],div.scroll');
        if (!log) return;
        /* 이미 남은 높이를 채우고 스스로 내려가는 칸(flex:1)은 높이는 그대로 두고 손가락 조작만 막아 준다 */
        var fill = log.classList.contains('scroll') && log.style.flexGrow === '1';
        /* 카드 높이가 정해져 있고 카드가 내려가는 모양이면 카드를 내려 보는 칸으로 쓴다 */
        var whole = /auto|scroll/.test(card.style.overflow + card.style.overflowY), box = whole ? card : log;
        card.classList.add('nonav');
        var col = card.parentElement;
        var fixed = col !== sc && /px$/.test(col.style.height) && col.classList.contains('abs');
        if (fixed) {
          if (cols.indexOf(col) < 0) cols.push(col);
          /* 열이 늘어난 만큼 기록 칸이 함께 늘어나게 */
          if (!fill && !whole && log.parentElement === card) {
            card.style.display = 'flex'; card.style.flexDirection = 'column'; card.style.flex = '1 1 0'; card.style.minHeight = '0';
            log.style.flex = '1 1 0'; log.style.height = 'auto'; log.style.maxHeight = 'none'; log.style.minHeight = '0';
            log.classList.add('scroll'); log.style.overflowY = 'auto'; log.style.touchAction = 'pan-y'; log.style.overscrollBehavior = 'contain';
            fill = true;
          }
        }
        ['touchstart', 'touchmove', 'touchend', 'wheel'].forEach(function (ev) {
          box.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true });
        });
        if (fill) return;
        box.classList.add('scroll');
        var ls = box.style;
        ls.overflowY = 'auto'; ls.touchAction = 'pan-y'; ls.overscrollBehavior = 'contain'; ls.webkitOverflowScrolling = 'touch';
        if (!whole) {
          list.push({ log: log, card: card });
          /* 같은 열의 다른 칸 높이가 달라지면(안내 글이 길어지는 등) 다시 맞춘다 */
          if (window.ResizeObserver) { var ro = new ResizeObserver(function () { later(); }); [].forEach.call(card.parentElement.children, function (c) { ro.observe(c); }); }
        }
        new MutationObserver(function (m) {
          later();
          if (m.some(function (x) { return x.addedNodes.length; })) box.scrollTop = box.scrollHeight;
        }).observe(log, { childList: true });
      });
      if (!list.length && !cols.length) return;
      var pending = 0;
      function fit() {
        pending = 0;
        cols.forEach(function (c) { grow(sc, c); });
        list.forEach(function (o) {
          if (!o.log.offsetParent) return;
          var col = o.card.parentElement, bottom = 0, top = topOf(o.card);
          if (col === sc) bottom = top + o.card.offsetHeight;
          else [].forEach.call(col.children, function (c) { if (c.offsetParent) bottom = Math.max(bottom, topOf(c) + c.offsetHeight); });
          var room = (col === sc ? LIMIT : floorOf(sc, col, top)) - (bottom - o.log.offsetHeight);
          var h = Math.floor(Math.max(MIN, room)) + 'px';
          if (o.log.style.height !== h) { o.log.style.height = o.log.style.maxHeight = h; o.log.style.minHeight = '0px'; o.log.style.boxSizing = 'border-box'; }
        });
      }
      function later() { if (!pending) pending = requestAnimationFrame(fit); }
      new MutationObserver(later).observe(sc, { attributes: true, attributeFilter: ['class'], subtree: true });
      later();
    });
  })();

  /* ---- 끌기는 장면을 넘기지 않는다 (2026-12-30, 모든 단원) ----
     수업 틀은 화면 왼쪽·오른쪽 누르기(click)와 좌우로 밀기(touchend)로 장면을 넘긴다. 그래서 실험을 끌다가
     그림 밖에서 놓거나 그림 위 안내 배지에서 끌면 장면이 넘어갔다.
     누름이 끝나는 순간(틀의 click·touchend 보다 먼저) 아래 경우면 html 에 잠깐 nonav 를 달아 두 길을 함께 막는다.
       ① 누른 자리에 실험 그림·조작 칸이 있었다(배지에 가려 있어도)  ② 마우스로 30px 넘게 끌었다
     빈 곳에서 손가락으로 밀어 넘기기와 누르기 넘기기는 그대로다. */
  (function () {
    var root = d.documentElement, press = null, touchSurf = false, added = false, timer = 0;
    function onSurface(e, x, y) {
      var t = e.target;
      if (t && t.closest && t.closest('.nonav,input')) return true;
      var list = d.elementsFromPoint ? d.elementsFromPoint(x, y) : [];
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (el === d.body || el === root) break;
        if (el.matches('.nonav,input')) return true;
        var ta = getComputedStyle(el).touchAction;
        if (ta === 'none' || ta === 'pan-y') return true;
      }
      return false;
    }
    function unblock() { clearTimeout(timer); if (added) { added = false; root.classList.remove('nonav'); } }
    function block() {
      if (!added && !root.classList.contains('nonav')) { added = true; root.classList.add('nonav'); }
      clearTimeout(timer); timer = setTimeout(unblock, 500);
    }
    addEventListener('pointerdown', function (e) {
      if (!e.isPrimary) return;
      unblock();
      press = { id: e.pointerId, x: e.clientX, y: e.clientY, far: 0, surf: onSurface(e, e.clientX, e.clientY) };
    }, true);
    function track(e) { if (press && e.pointerId === press.id) press.far = Math.max(press.far, Math.hypot(e.clientX - press.x, e.clientY - press.y)); }
    addEventListener('pointermove', track, true);
    addEventListener('pointerup', function (e) {
      if (!press || e.pointerId !== press.id) return;
      track(e);
      if (press.surf || (e.pointerType === 'mouse' && press.far > 30)) block();
    }, true);
    addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      unblock();
      touchSurf = onSurface(e, e.touches[0].clientX, e.touches[0].clientY);
    }, { capture: true, passive: true });
    addEventListener('touchend', function () { if (touchSurf) block(); }, { capture: true, passive: true });
    /* 틀의 click 처리(먼저 등록됨)가 끝난 뒤 바로 푼다 */
    addEventListener('click', unblock, true);
  })();

  var bar = d.getElementById('bar'), cnt = d.getElementById('cnt');
  if (!bar) return;

  /* ---- 쪽수 버튼 = 장면 목록 ---- */
  var ov = d.getElementById('overview'), listBtn = bar.querySelector('[data-act="list"]');
  var pg = d.createElement('button');
  pg.id = 'pg'; pg.className = 'ui'; pg.type = 'button';
  pg.setAttribute('aria-label', '장면 목록 열기');
  function pgText() { pg.textContent = '\u2630 ' + (cnt ? cnt.textContent : ''); }
  pgText();
  d.body.appendChild(pg);
  if (cnt && window.MutationObserver) {
    new MutationObserver(pgText).observe(cnt, { childList: true, characterData: true, subtree: true });
  }
  function ovOpen() { return !!ov && !ov.classList.contains('hide'); }
  if (ov && window.MutationObserver) new MutationObserver(function () { pg.classList.toggle('on', ovOpen()); }).observe(ov, { attributes: true, attributeFilter: ['class'] });
  /* 수업 틀은 목록이 열려 있을 때 목록 밖을 누르면 먼저 닫는다 → 누르기 시작할 때 열려 있었는지 기억 */
  var wasOpen = false;
  pg.addEventListener('pointerdown', function () { wasOpen = ovOpen(); }, true);
  pg.addEventListener('click', function (e) {
    e.stopPropagation();
    if (wasOpen) { if (ov) ov.classList.add('hide'); }
    else if (!ovOpen() && listBtn) listBtn.click();
    wasOpen = false;
  });

  var lastPT = 'mouse';
  addEventListener('pointerdown', function (e) { lastPT = e.pointerType || lastPT; }, true);

  /* ---- 길게 누르기 → '이전 장면' 막기 ----
     손가락으로 길게 누르면 우클릭(contextmenu) 신호가 생긴다. 원래 코드는 이를 '이전'으로 처리했다.
     터치·버튼·그림 위에서는 아무 일도 하지 않고, 빈 곳에서 마우스 우클릭일 때만 원래대로 이전으로 간다. */
  addEventListener('contextmenu', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('iframe,input')) return;
    var touchish = e.pointerType ? e.pointerType !== 'mouse' : lastPT !== 'mouse';
    var onCtl = t.closest('button,a,select,textarea,.ui,.nonav,[data-hold],[data-act]');
    if (touchish || onCtl) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  /* ---- 도구 메뉴 · 손가락 그리기 · 타이머 ---- */
  var tools = d.getElementById('tools'), toolbtn = d.getElementById('toolbtn'), timer = d.getElementById('timer');

  /* 소리 켬/끔: 도구 메뉴의 전체 화면 위에 (원래 막대의 #sbtn 과 같은 신호, 글자는 따라 바뀜) */
  var sb = d.getElementById('sbtn');
  if (tools && sb && !d.getElementById('sbtnT')) {
    var sbt = d.createElement('button'); sbt.id = 'sbtnT'; sbt.type = 'button'; sbt.setAttribute('data-act', 'sound');
    var fsb = tools.querySelector('[data-act="fs"]');
    tools.insertBefore(sbt, fsb || null);
    var sLab = function () { sbt.textContent = /끔/.test(sb.textContent) ? '소리: 끔' : '소리: 켬'; };
    if (window.MutationObserver) new MutationObserver(sLab).observe(sb, { childList: true, characterData: true, subtree: true });
    sLab();
  }

  /* 판서(레이저·펜·지우기·손가락으로 그리기·도구 단추 이름)는 ink.js 가 맡는다 */

  /* 타이머: ×를 누르면 시간도 멈추고 처음 상태로 */
  if (timer) {
    addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest && t.closest('#timer [data-tm="close"]')) {
        var rs = timer.querySelector('[data-tm="reset"]'); if (rs) rs.click();
      }
    }, true);
  }
})();
