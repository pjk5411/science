// 수업 화면 공통 보정 (live-tv.js 가 불러와서 모든 수업 화면에 적용됨)
// 1) 누르고 있기(길게 누르기)가 우클릭 신호로 바뀌어 '이전 장면'으로 넘어가는 것을 막는다.
// 2) 아래 조작 막대(#bar)는 터치·마우스 이동에 저절로 뜨지 않는다.
//    - 오른쪽 아래 작은 쪽수 표시(#pg)를 누르면 열리고, 한 번 열면 그대로 유지된다.
//    - 마우스는 화면 맨 아래 띠에 올렸을 때만 열린다.
//    - 막대 밖을 누르거나 쪽수(가운데 숫자)를 누르면 닫힌다.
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
    'body.pgopen #pg,.solo #pg{display:none!important}';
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
})();
