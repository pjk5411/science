// 정리(오늘 배운 것) 카드 노란 안내 효과 · live-tv.js 가 불러와서 모든 수업 화면에 적용됨
// 아직 안 연 카드는 제목만 보이는 닫힌 카드 · 다음에 열 카드는 노란 테두리가 깜박 · 그 뒤 카드는 흐리게
// 대상: #sc-end 의 가로 카드 묶음(.card.st[data-s]). 접이식 카드(.ec)를 쓰는 단원(전기·화학 반응)은 각 단원 틀에서 처리한다.
(function () {
  'use strict';
  var sc = document.getElementById('sc-end');
  if (!sc || sc.querySelector('.ec')) return;
  var cards = [].slice.call(sc.querySelectorAll(':scope > div > .card.st[data-s]'));
  if (!cards.length) return;
  var box = cards[0].parentNode, NUM = '①②③④⑤';
  var css = document.createElement('style');
  css.textContent =
    '#sc-end .endseq>.card.st{position:relative;transition:opacity .4s,box-shadow .4s}' +
    '#sc-end .endseq>.card.st:not(.on){opacity:1;transform:none}' +
    '#sc-end .endseq>.card.st:not(.on)>*{visibility:hidden}' +
    '#sc-end .endseq>.card.st:not(.on)::after{content:attr(data-label);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;text-align:center;font-size:42px;font-weight:700;line-height:1.35;color:#f5f5f7}' +
    '#sc-end .endseq>.card.st.lock{opacity:.42}' +
    '#sc-end .endseq>.card.st.nxt{cursor:pointer;animation:endPulse 1.6s ease-in-out infinite}' +
    '@keyframes endPulse{0%,100%{box-shadow:inset 0 0 0 2px rgba(255,214,10,.2)}50%{box-shadow:inset 0 0 0 5px rgba(255,214,10,.9)}}';
  document.head.appendChild(css);
  box.classList.add('endseq', 'nonav');
  cards.forEach(function (cd, i) {
    var t = cd.querySelector('.mute');
    cd.dataset.label = NUM.charAt(i) + ' ' + (t ? t.textContent.trim() : '');
  });
  function paint() {
    var next = -1;
    cards.forEach(function (cd, i) { if (next < 0 && !cd.classList.contains('on')) next = i; });
    cards.forEach(function (cd, i) { cd.classList.toggle('nxt', i === next); cd.classList.toggle('lock', next >= 0 && i > next); });
  }
  var mo = new MutationObserver(paint);
  cards.forEach(function (cd) { mo.observe(cd, { attributes: true, attributeFilter: ['class'] }); });
  box.addEventListener('click', function (e) { if (e.target.closest('.card') && window.LESSON) window.LESSON.next(); });
  paint();
})();
