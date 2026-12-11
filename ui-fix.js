// 수업 화면 공통 보정 (live-tv.js 가 불러와서 모든 수업 화면에 적용됨)
// 1) 누르고 있기(길게 누르기)가 우클릭 신호로 바뀌어 '이전 장면'으로 넘어가는 것을 막는다.
// 2) 아래 조작 막대(#bar)는 쓰지 않는다 (2026-12-11, 폰·태블릿·노트북 같은 방식).
//    - 오른쪽 아래 쪽수 버튼(#pg 「☰ 8 / 17」)을 누르면 장면 목록이 바로 열린다. 장면을 누르면 이동하며 닫히고,
//      쪽수 버튼을 다시 누르거나 × · 목록 밖을 눌러도 닫힌다(목록 밖을 눌러 닫을 때는 쪽이 넘어가지 않음).
//    - 이전·다음은 화면 왼쪽·오른쪽 누르기·리모컨·방향키, 타이머·전체 화면은 도구 메뉴, 소리 켬/끔은 도구 메뉴에 새로 넣음.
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
    '#bar{display:none!important}' +
    'button,.btn,[data-act],[data-hold]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    '#pg{position:fixed;right:84px;bottom:24px;height:44px;padding:0 16px;border-radius:22px;border:0;background:rgba(60,60,64,.6);' +
    'color:#fff;font:inherit;font-size:17px;font-weight:600;line-height:44px;z-index:31;opacity:.85;cursor:pointer;white-space:nowrap}' +
    '#pg:hover,#pg:active,#pg.on{opacity:1;background:rgba(60,60,64,.95)}' +
    '.solo #pg{display:none!important}' +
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
