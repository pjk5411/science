// 정리(오늘 배운 것) 화면 공통 모양 · 모든 학년·단원이 이 파일 하나를 쓴다.
// 닫힌 카드 「① 제목 ＋」 3장 → 다음에 열 카드는 노란 테두리가 깜박, 그 뒤 카드는 흐리게 → 누르면 그림과 큰 글자 설명이 펼쳐짐
// → 세 장을 다 연 뒤 한 번 더 누르면 「다음 시간 궁금증」. 리모컨·키보드의 「다음」으로도 같은 순서.
// 화면 왼쪽 절반(닫힌 카드 말고)을 누르면 이전 단계: 마지막에 연 카드부터 닫히고, 다 닫히면 앞 화면.
// 장면 틀: #sc-end > div(가로 묶음) > .card.st[data-s] , 궁금증 상자는 #sc-end > .card.st[data-s]
// 카드 안은 (.mute 제목 + canvas·설명) 이거나 (.ech 제목줄 + .ecb 내용) 둘 다 받는다. live-tv.js 와 단원 틀이 불러온다.
(function () {
  'use strict';
  // 한 번만: 페이지가 이 파일을 다른 ?v= 주소로 두 번 불러도(live-tv.js 와 수업 틀) 카드가 한 번에 두 장씩 열리지 않게
  if (window.__endfx) return; window.__endfx = 1;
  var sc = document.getElementById('sc-end');
  if (!sc) return;
  var cards = [].slice.call(sc.querySelectorAll(':scope > div > .card.st[data-s]'));
  if (!cards.length) return;
  var box = cards[0].parentNode, NUM = '①②③④⑤';
  if (box.classList.contains('endseq')) return; // 예전 판이 이미 꾸민 화면
  var nextBox = sc.querySelector(':scope > .card.st[data-s]');

  var css = document.createElement('style');
  var S = '#sc-end .endseq>.card.st';
  css.textContent =
    '#sc-end .endseq{left:120px!important;top:215px!important;width:1680px!important;gap:22px!important;align-items:start}' +
    S + '{opacity:1;visibility:visible;transform:none;padding:0!important;overflow:hidden;cursor:pointer;transition:opacity .4s,box-shadow .4s}' +
    S + ' .ech{display:flex;align-items:center;gap:14px;padding:18px 28px}' +
    S + ' .ect{flex:1;font-size:42px!important;font-weight:700;line-height:1.3!important;color:#f5f5f7;word-break:keep-all}' +
    S + ' .echv{flex:none;display:inline-block;font-size:36px;color:#8e8e93;transition:transform .45s cubic-bezier(.2,.8,.2,1),color .3s}' +
    S + ' .ecb{max-height:0;opacity:0;overflow:hidden;padding:0 24px;transition:max-height .65s cubic-bezier(.2,.8,.2,1),opacity .5s}' +
    S + '.on .ecb{max-height:620px;opacity:1;padding-bottom:18px}' +
    S + ' .ecb canvas{display:block;margin:0 auto 10px;max-width:100%;border-radius:12px}' +
    S + ' .ecb>div{font-size:36px!important;line-height:1.35!important;font-weight:700!important;color:#f5f5f7;margin:0!important;word-break:keep-all}' +
    S + '.on{box-shadow:inset 0 0 0 2px rgba(41,151,255,.45)}' +
    S + '.on .echv{transform:rotate(45deg);color:#2997ff}' +
    S + '.lock{opacity:.42}' +
    S + '.nxt{animation:endPulse 1.6s ease-in-out infinite}' +
    '@keyframes endPulse{0%,100%{box-shadow:inset 0 0 0 2px rgba(255,214,10,.2)}50%{box-shadow:inset 0 0 0 5px rgba(255,214,10,.9)}}' +
    /* 궁금증 상자는 가운데 폭: 왼쪽 아래 「수업 연결」, 오른쪽 아래 쪽수·도구 버튼과 겹치지 않게 */
    '#sc-end>.card.st[data-s]{top:848px!important;left:190px!important;width:1390px!important;padding:14px 44px!important}' +
    '#sc-end>.card.st[data-s] .big{margin-top:4px!important;font-size:36px!important;line-height:1.3!important}' +
    '#sc-end>.card.st[data-s] .mute{font-size:26px!important}' +
    '#sc-end>.mid.mute.st[data-s]{top:1000px!important;font-size:26px!important}';
  document.head.appendChild(css);

  var tag = sc.querySelector('.head .tag'), h1 = sc.querySelector('.head h1');
  if (tag) tag.textContent = '정리';
  if (h1) h1.textContent = '오늘 배운 것';

  function el(cls, html) { var d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; return d; }
  box.classList.add('endseq');
  cards.forEach(function (cd, i) {
    // 설명 속 화살표(↑↓)만 다음 줄로 넘어가지 않게 앞말에 붙인다
    var w = document.createTreeWalker(cd, NodeFilter.SHOW_TEXT), nd;
    while ((nd = w.nextNode())) nd.nodeValue = nd.nodeValue.replace(/ ([↑↓])/g, '\u00a0$1');
    if (cd.querySelector(':scope > .ecb')) return;
    var t = cd.querySelector(':scope > .mute'), title = t ? t.textContent.trim() : '';
    if (t) t.remove();
    var body = el('ecb');
    while (cd.firstChild) body.appendChild(cd.firstChild);
    var head = el('ech', '<span class="ect"></span><span class="echv">＋</span>');
    head.firstChild.textContent = NUM.charAt(i) + ' ' + title.replace(/^[①-⑤]\s*/, '');
    cd.appendChild(head); cd.appendChild(body);
  });

  var was = cards.map(function () { return false; });
  function paint() {
    var next = -1;
    cards.forEach(function (cd, i) {
      var on = cd.classList.contains('on');
      if (on && !was[i]) { var cv = cd.querySelector('canvas.endc'); if (cv) cv.__t0 = 0; }
      was[i] = on;
      if (next < 0 && !on) next = i;
    });
    cards.forEach(function (cd, i) {
      var n = i === next, l = next >= 0 && i > next;
      if (cd.classList.contains('nxt') !== n) cd.classList.toggle('nxt', n);
      if (cd.classList.contains('lock') !== l) cd.classList.toggle('lock', l);
    });
  }
  // 카드 묶음은 수업 틀의 화면 넘기기에서 빼고(nonav) 여기서 처리한다.
  // 닫힌 카드를 누르면 다음 카드가 위에서부터 한 장씩 열리고,
  // 열린 카드·빈 곳은 다른 화면처럼 왼쪽 절반 = 이전(마지막에 연 카드부터 닫힘, 다 닫히면 앞 화면), 오른쪽 절반 = 다음.
  // 묶음 밖(궁금증 상자·빈 곳)은 수업 틀이 똑같이 왼쪽·오른쪽으로 처리한다.
  box.classList.add('nonav');
  sc.classList.remove('nonav');
  var mo = new MutationObserver(paint);
  cards.forEach(function (cd) { mo.observe(cd, { attributes: true, attributeFilter: ['class'] }); });
  sc.addEventListener('click', function (e) {
    var t = e.target;
    if (!window.LESSON || !t.closest || !box.contains(t)) return;
    if (t.closest('button,a,input,iframe,.ui')) return;
    var cd = t.closest('.card.st');
    if (cd && !cd.classList.contains('on')) { window.LESSON.next(); return; }
    var st = document.getElementById('stage'), r = (st || sc).getBoundingClientRect();
    if (e.clientX < r.left + r.width / 2) window.LESSON.prev(); else window.LESSON.next();
  });
  paint();
})();
