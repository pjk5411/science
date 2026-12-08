// 수업 화면 공통 보정 (live-tv.js 가 불러와서 모든 수업 화면에 적용됨)
// 1) 누르고 있기(길게 누르기)가 우클릭 신호로 바뀌어 '이전 장면'으로 넘어가는 것을 막는다.
// 2) 아래 조작 막대(#bar)는 터치·마우스 이동에 저절로 뜨지 않는다.
//    - 오른쪽 아래 작은 쪽수 표시(#pg)를 누르면 열리고, 한 번 열면 그대로 유지된다.
//    - 마우스는 화면 맨 아래 띠에 올렸을 때만 열린다.
//    - 막대 밖을 누르거나 쪽수(가운데 숫자)를 누르면 닫힌다.
// 3) 도구 메뉴: 낮은 화면(가로 폰)에서는 2열로 배치해 화면 안에 넣고, 넘치면 스크롤. 레이저·펜을 고르면 메뉴를 닫고 도구 버튼에 이름을 표시.
// 4) 손가락으로 그리기 '자동' = 최근 5분 안에 펜을 썼을 때만 손가락을 끈다(손바닥 방지). 예전에 남은 설정은 초기화.
// 5) 타이머: 안내 글을 없애 ×가 오른쪽 위에 보이게 하고, ×를 누르면 시간도 멈춘다.
(function () {
  'use strict';
  if (window.__uiFix) return;
  window.__uiFix = 1;
  var d = document;

  var st = d.createElement('style');
  st.textContent =
    '#bar:not(.pin):not(.hov),#bar.show:not(.pin):not(.hov){opacity:0!important;pointer-events:none!important}' +
    '#bar.pin,#bar.hov{opacity:1!important;pointer-events:auto!important}' +
    '#bar #cnt{cursor:pointer}' +
    'button,.btn,[data-act],[data-hold]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    '#pg{position:fixed;right:84px;bottom:30px;height:32px;padding:0 14px;border-radius:16px;border:0;background:rgba(60,60,64,.45);' +
    'color:#fff;font:inherit;font-size:15px;line-height:32px;z-index:31;opacity:.55;cursor:pointer;white-space:nowrap}' +
    '#pg:hover,#pg:active{opacity:1;background:rgba(60,60,64,.9)}' +
    'body.pgopen #pg,.solo #pg{display:none!important}' +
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

  var bar = d.getElementById('bar'), cnt = d.getElementById('cnt');
  if (!bar) return;

  /* ---- 쪽수 표시 ---- */
  var pg = d.createElement('button');
  pg.id = 'pg'; pg.className = 'ui'; pg.type = 'button';
  pg.setAttribute('aria-label', '조작 막대 열기');
  pg.textContent = cnt ? cnt.textContent : '';
  d.body.appendChild(pg);
  if (cnt && window.MutationObserver) {
    new MutationObserver(function () { pg.textContent = cnt.textContent; })
      .observe(cnt, { childList: true, characterData: true, subtree: true });
  }

  function openBar() { bar.classList.add('pin'); bar.classList.remove('hov'); d.body.classList.add('pgopen'); }
  function closeBar() { bar.classList.remove('pin', 'hov'); d.body.classList.remove('pgopen'); }
  pg.addEventListener('click', function (e) { e.stopPropagation(); openBar(); });
  bar.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest && (t.closest('#cnt') || t.closest('[data-act="list"]'))) closeBar();
  });

  var lastPT = 'mouse';
  /* 막대 밖을 누르면 닫기 (누른 동작은 평소처럼 진행) */
  addEventListener('pointerdown', function (e) {
    lastPT = e.pointerType || lastPT;
    if (!bar.classList.contains('pin')) return;
    var t = e.target;
    if (t.closest && (t.closest('#bar') || t.closest('#pg'))) return;
    closeBar();
  }, true);

  /* 마우스: 맨 아래 띠에 올렸을 때만 열기 (터치가 만드는 가짜 마우스 신호는 pointermove 가 아니라 무시됨) */
  var hovT = 0;
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (e.clientY > innerHeight - 80) {
      clearTimeout(hovT);
      if (!bar.classList.contains('pin')) bar.classList.add('hov');
    } else if (bar.classList.contains('hov')) {
      clearTimeout(hovT);
      hovT = setTimeout(function () { bar.classList.remove('hov'); }, 500);
    }
  }, true);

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

  /* 레이저·펜 고르면 메뉴 닫기 + 도구 버튼에 이름 표시 */
  function syncTool() {
    if (!toolbtn) return;
    var on = tools && tools.querySelector('[data-t].on');
    toolbtn.textContent = on ? (on.getAttribute('data-t') === 'laser' ? '레이저' : '펜') : '도구';
    toolbtn.classList.toggle('act', !!on);
  }
  if (tools) {
    if (window.MutationObserver) new MutationObserver(syncTool).observe(tools, { attributes: true, attributeFilter: ['class'], subtree: true });
    addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest && t.closest('#tools [data-t]')) tools.classList.add('hide');
    }, true);
    syncTool();
  }

  /* 손가락으로 그리기: 화면의 세 단추(자동/켬/끔)를 직접 처리하고, 원래 코드에는 '켬'/'끔' 신호만 보낸다 */
  var row = tools && tools.querySelector('.row');
  if (row) {
    var FIVE_MIN = 5 * 60 * 1000, penT = 0, mode = 'auto', proxy = {};
    try { mode = localStorage.getItem('fset2') || 'auto'; } catch (e) {}
    if (mode !== 'auto' && mode !== 'on' && mode !== 'off') mode = 'auto';
    ['on', 'off'].forEach(function (v) {
      var b = d.createElement('button'); b.hidden = true; b.setAttribute('data-f', v); b.tabIndex = -1; tools.appendChild(b); proxy[v] = b;
    });
    var vis = Array.prototype.slice.call(row.querySelectorAll('[data-f]'));
    vis.forEach(function (b) { b.setAttribute('data-ff', b.getAttribute('data-f')); b.removeAttribute('data-f'); });
    var under = '';
    function setUnder(v) { if (under === v) return; under = v; setTimeout(function () { if (under === v) { proxy[v].click(); paint(); } }, 150); } /* 그리는 중 클릭 무시(swallow)를 피해 잠시 뒤에 보냄 */
    function paint() { vis.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ff') === mode); }); }
    function penRecent() { return Date.now() - penT < FIVE_MIN; }
    function apply() { setUnder(mode === 'off' ? 'off' : mode === 'on' ? 'on' : (penRecent() ? 'off' : 'on')); paint(); }
    row.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-ff]'); if (!b) return;
      e.stopPropagation();
      mode = b.getAttribute('data-ff'); try { localStorage.setItem('fset2', mode); } catch (er) {}
      apply();
    });
    addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'pen') { penT = Date.now(); if (mode === 'auto') setUnder('off'); }
    }, true);
    setInterval(function () { if (mode === 'auto' && under === 'off' && !penRecent()) setUnder('on'); }, 5000);
    var note = d.createElement('div'); note.className = 'note';
    note.textContent = '자동: 펜을 쓰면 5분 동안은 손가락이 안 그려져요 (손바닥 방지)';
    row.insertAdjacentElement('afterend', note);
    apply();
  }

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
