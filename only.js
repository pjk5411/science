/* JAEVERSE 단독 모드 공통 파일 (?only=sim|game|ox|quiz) · 2026-12-28
   수업 목록(lessons.html)의 모아보기에서 차시를 열면 그 종류의 장면만 보여 주고,
   다른 장면으로는 넘어가지 못하게 잠근다. (예: g1/life/lesson1.html?only=game → 게임 장면 1개만)
   - 180개 차시 HTML은 그대로 두고, 모든 차시가 부르는 ink.js 가 이 파일을 불러온다.
   - ?only= 가 없거나 값이 sim·game·ox·quiz 가 아니면 아무것도 하지 않는다 (일반 수업 화면 100% 그대로).
   - 장면 종류 판정은 lessons.html 을 만든 scan.py 와 같은 기준을 DOM 에서 본다.
       sim  : data-push="sim-…" · <input type="range"> · 제목/머리 태그에 '시뮬레이션'
       game : data-game 속성 · class 에 gm
       ox   : data-push="ox-pre" / "ox-post"
       quiz : data-push="q-…"
   - 키보드·화면 클릭·좌우 밀기·오른쪽 클릭·주소 해시(#장면.단계)가 모두 허용 장면 안에 머물게 한다.
   - 화면 위 최소 바: 「← 게임 모아보기」 + (2장면 이상일 때) 「‹ 1 / 2 ›」 */
(function () {
  'use strict';

  var LABEL = { sim: '시뮬레이션', game: '게임', ox: 'OX', quiz: '확인 문제' };
  var DOT = { sim: '#2997ff', game: '#bf5af2', ox: '#ffd60a', quiz: '#30d158' };

  var type;
  try { type = new URLSearchParams(location.search).get('only'); } catch (e) { return; }
  if (!type || !Object.prototype.hasOwnProperty.call(LABEL, type)) return;

  var L = window.LESSON;
  if (!L || !L.scenes || !L.scenes.length || typeof L.show !== 'function') return;
  var scenes = L.scenes, N = scenes.length;

  /* ---------- 장면 종류 판정 (scan.py 와 같은 규칙) ---------- */
  function isType(sc, t) {
    var push = sc.getAttribute('data-push') || '';
    if (t === 'ox') return push === 'ox-pre' || push === 'ox-post';
    if (t === 'quiz') return push.indexOf('q-') === 0;
    if (t === 'game') {
      if (sc.hasAttribute('data-game')) return true;
      if (sc.classList.contains('gm')) return true;
      return !!sc.querySelector('.gm');
    }
    /* sim */
    if (push.indexOf('sim-') === 0) return true;
    /* 게임 장면은 게임 스크립트가 슬라이더(input[type=range])를 나중에 넣기도 해서,
       정적 HTML 기준(scan.py)과 같이 게임 장면은 아래 기준에서 뺀다 */
    if (sc.hasAttribute('data-game') || sc.classList.contains('gm') || sc.querySelector('.gm')) return false;
    if (sc.querySelector('input[type="range"]')) return true;
    if ((sc.getAttribute('data-title') || '').indexOf('시뮬레이션') !== -1) return true;
    var tag = sc.querySelector('.tag');
    if (tag && (tag.textContent || '').indexOf('시뮬레이션') !== -1) return true;
    return false;
  }

  var allowed = [];
  for (var i = 0; i < N; i++) if (isType(scenes[i], type)) allowed.push(i);

  /* 장면별 마지막 단계 (차시 파일의 maxS 와 같은 계산) */
  var maxes = scenes.map(function (sc) {
    var m = 0, els = sc.querySelectorAll('[data-s]');
    for (var j = 0; j < els.length; j++) { var v = +els[j].getAttribute('data-s') || 0; if (v > m) m = v; }
    return m;
  });

  /* ---------- body · 스타일 ---------- */
  document.body.classList.add('jv-only', 'jv-only-' + type);
  allowed.forEach(function (k) { scenes[k].classList.add('jv-allow'); });

  var css = document.createElement('style');
  css.id = 'jvOnlyCss';
  css.textContent = [
    /* 허용 장면만 보이고, 수업의 무거운 하단 바·목차·대본·카운터·도움말은 단독 모드에서만 숨김 */
    'body.jv-only .scene:not(.jv-allow){display:none!important}',
    'body.jv-only #bar,body.jv-only .navb,body.jv-only #script,body.jv-only #overview,body.jv-only #help{display:none!important}',
    '#jvOnlyBar{position:fixed;left:calc(env(safe-area-inset-left,0px) + 12px);top:calc(env(safe-area-inset-top,0px) + 10px);z-index:45;display:flex;align-items:center;gap:2px;max-width:calc(100vw - 24px);padding:4px;border-radius:999px;background:rgba(22,22,26,.72);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 30px rgba(0,0,0,.32);-webkit-backdrop-filter:blur(16px) saturate(150%);backdrop-filter:blur(16px) saturate(150%);font-family:\'Pretendard Variable\',Pretendard,system-ui,-apple-system,\'Apple SD Gothic Neo\',sans-serif;font-size:14px;font-weight:600;line-height:1;color:#f5f5f7;letter-spacing:-.01em;opacity:.9;transition:opacity .2s;-webkit-user-select:none;user-select:none}',
    '#jvOnlyBar:hover,#jvOnlyBar:focus-within{opacity:1}',
    '#jvOnlyBar .jv-back{display:inline-flex;align-items:center;gap:7px;min-width:0;padding:8px 13px 8px 11px;border-radius:999px;color:#f5f5f7;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#jvOnlyBar .jv-back:hover{background:rgba(255,255,255,.12)}',
    '#jvOnlyBar .jv-arrow{font-size:15px;font-weight:500;color:#a1a1a6;flex:0 0 auto}',
    '#jvOnlyBar .jv-dot{width:7px;height:7px;border-radius:50%;flex:0 0 auto}',
    '#jvOnlyBar .jv-sep{width:1px;height:18px;background:rgba(255,255,255,.16);margin:0 4px;flex:0 0 auto}',
    '#jvOnlyBar .jv-nav{width:30px;height:30px;padding:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;font-weight:500;line-height:1;color:#f5f5f7;background:none;flex:0 0 auto}',
    '#jvOnlyBar .jv-nav:hover:not(:disabled){background:rgba(255,255,255,.14)}',
    '#jvOnlyBar .jv-nav:disabled{opacity:.28;cursor:default}',
    '#jvOnlyBar .jv-nav:focus-visible,#jvOnlyBar .jv-back:focus-visible{outline:2px solid #2997ff;outline-offset:2px}',
    '#jvOnlyBar .jv-count{min-width:42px;text-align:center;font-size:13px;font-weight:600;color:#d2d2d7;font-variant-numeric:tabular-nums;letter-spacing:.02em;flex:0 0 auto}',
    /* 짧은 화면(작은 노트북 창·폰 가로): 장면 머리말과 겹치지 않게 아래 가운데로 — 좌·우 아래 모서리 단추와는 가로로 떨어져 있음 */
    '@media (max-height:660px) and (min-width:561px){#jvOnlyBar{top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 30px);left:50%;transform:translateX(-50%)}}',
    /* 좁은 세로 화면(폰 세로): 아래 모서리의 「수업 연결」·「도구」 단추와 겹치지 않게 위쪽 가운데(회전 안내 글자 아래)로 */
    '@media (max-width:560px){#jvOnlyBar{top:calc(env(safe-area-inset-top,0px) + 42px);bottom:auto;left:50%;transform:translateX(-50%)}}',
    '#jvOnlyEmpty{position:fixed;inset:0;z-index:44;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;background:#000;color:#f5f5f7;font-family:\'Pretendard Variable\',Pretendard,system-ui,-apple-system,\'Apple SD Gothic Neo\',sans-serif;font-size:22px;font-weight:500}',
    '#jvOnlyEmpty a{color:#2997ff;text-decoration:none;font-size:18px;font-weight:600;padding:10px 18px;border:1px solid rgba(255,255,255,.18);border-radius:999px}',
    '#jvOnlyEmpty a:hover{background:rgba(255,255,255,.1)}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------- 돌아가기 주소: lessons.html 의 그 종류 모아보기 ---------- */
  var backUrl = new URL('../../lessons.html#type-' + type, location.href).href;

  /* ---------- 최소 플로팅 바 ---------- */
  var bar = document.createElement('div');
  bar.id = 'jvOnlyBar';
  bar.className = 'ui';
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', LABEL[type] + ' 단독 보기');

  var backA = document.createElement('a');
  backA.className = 'jv-back';
  backA.href = backUrl;
  backA.title = LABEL[type] + ' 모아보기로 돌아가기';
  backA.innerHTML = '<span class="jv-arrow" aria-hidden="true">←</span>' +
    '<span class="jv-dot" aria-hidden="true" style="background:' + DOT[type] + '"></span>' +
    LABEL[type] + ' 모아보기';
  bar.appendChild(backA);

  var prevB = null, nextB = null, cntEl = null;
  if (allowed.length > 1) {
    var sep = document.createElement('span');
    sep.className = 'jv-sep';
    sep.setAttribute('aria-hidden', 'true');
    bar.appendChild(sep);

    prevB = document.createElement('button');
    prevB.type = 'button'; prevB.className = 'jv-nav'; prevB.textContent = '‹';
    prevB.setAttribute('aria-label', '이전 ' + LABEL[type] + ' 장면');
    prevB.addEventListener('click', function () { move(-1); });

    cntEl = document.createElement('span');
    cntEl.className = 'jv-count';
    cntEl.setAttribute('aria-live', 'polite');

    nextB = document.createElement('button');
    nextB.type = 'button'; nextB.className = 'jv-nav'; nextB.textContent = '›';
    nextB.setAttribute('aria-label', '다음 ' + LABEL[type] + ' 장면');
    nextB.addEventListener('click', function () { move(1); });

    bar.appendChild(prevB); bar.appendChild(cntEl); bar.appendChild(nextB);
  }
  document.body.appendChild(bar);

  if (!allowed.length) {
    /* 이 차시에는 그 종류의 장면이 없음 — 빈 화면 대신 안내 (모아보기에서는 이런 차시가 목록에 없음) */
    var empty = document.createElement('div');
    empty.id = 'jvOnlyEmpty';
    empty.className = 'ui';
    empty.innerHTML = '<span>이 차시에는 ' + LABEL[type] + ' 장면이 없어요.</span>' +
      '<a href="' + backUrl.replace(/"/g, '&quot;') + '">' + LABEL[type] + ' 모아보기 →</a>';
    document.body.appendChild(empty);
    renderBar();
    window.JV_ONLY = { type: type, allowed: [], maxes: maxes, pos: function () { return -1; }, move: function () {} };
    return;
  }

  /* ---------- 상태 ---------- */
  var pos = 0;        /* allowed 안에서 지금 위치 */
  var lastStep = 0;   /* 지금 허용 장면에서 마지막으로 보던 단계 */

  function renderBar() {
    if (cntEl) cntEl.textContent = (pos + 1) + ' / ' + allowed.length;
    if (prevB) prevB.disabled = pos <= 0;
    if (nextB) nextB.disabled = pos >= allowed.length - 1;
  }

  function nearestAllowed(idx) {
    if (idx <= allowed[0]) return 0;
    if (idx >= allowed[allowed.length - 1]) return allowed.length - 1;
    var best = 0, bd = Math.abs(allowed[0] - idx);
    for (var k = 1; k < allowed.length; k++) {
      var d = Math.abs(allowed[k] - idx);
      if (d < bd) { bd = d; best = k; }
    }
    return best;
  }

  /* 허용 장면 사이에서만 이동 (차시 파일의 next()/prev() 와 같은 방식) */
  function move(dir) {
    var cur = L.cur, step = L.step;
    if (dir > 0) {
      if (step < maxes[cur]) { L.show(cur, step + 1); return; }
      if (pos < allowed.length - 1) L.show(allowed[pos + 1], 0);
    } else {
      if (step > 0) { L.show(cur, step - 1, true); return; }
      if (pos > 0) L.show(allowed[pos - 1], maxes[allowed[pos - 1]], true);
    }
  }

  function jump(p, step, instant) {
    if (p < 0 || p >= allowed.length) return;
    L.show(allowed[p], step == null ? 0 : step, instant);
  }

  /* ---------- 허용 목록 밖으로 나가려 하면 즉시 되돌림 ---------- */
  L.onChange.push(function (cur, step) {
    var p = allowed.indexOf(cur);
    if (p >= 0) { pos = p; lastStep = step; renderBar(); return; }
    var home = allowed[pos];
    if (cur > home) {
      if (pos < allowed.length - 1) L.show(allowed[pos + 1], 0);
      else L.show(home, lastStep, true);
    } else {
      if (pos > 0) L.show(allowed[pos - 1], maxes[allowed[pos - 1]], true);
      else L.show(home, lastStep, true);
    }
  });

  /* ---------- 처음 열 때: 주소 해시(#장면.단계)의 장면이 허용이면 그대로, 아니면 가장 가까운 허용 장면 ---------- */
  function parseHash() {
    var m = (location.hash || '').match(/#(\d+)(?:\.(\d+))?/);
    if (!m) return null;
    return { idx: (+m[1]) - 1, step: +(m[2] || 0) };
  }
  (function init() {
    var h = parseHash(), startPos = 0, st = 0;
    if (h && h.idx >= 0 && h.idx < N) {
      var p = allowed.indexOf(h.idx);
      if (p >= 0) { startPos = p; st = h.step; }
      else startPos = nearestAllowed(h.idx);
    }
    pos = startPos; lastStep = st;
    L.show(allowed[startPos], st, true);
    renderBar();
  })();

  /* ---------- 키보드 (window 캡처: 차시 파일의 keydown 보다 먼저) ---------- */
  var NEXT_KEYS = { ArrowRight: 1, ' ': 1, Enter: 1, PageDown: 1, ArrowDown: 1 };
  var PREV_KEYS = { ArrowLeft: 1, PageUp: 1, Backspace: 1, ArrowUp: 1 };
  function block(e) { e.preventDefault(); e.stopImmediatePropagation(); }

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target && e.target.tagName;
    if (tg === 'TEXTAREA' || (tg === 'INPUT' && e.target.type !== 'range')) return;
    var k = e.key;
    if ((tg === 'BUTTON' || tg === 'A') && (k === 'Enter' || k === ' ')) return;
    if (document.body.classList.contains('wb')) return;   /* 화이트 판서 중에는 판서 쪽 넘기기를 그대로 둠 */
    if (k === 'Home') { block(e); jump(0, 0); return; }
    if (k === 'End') { block(e); jump(allowed.length - 1, maxes[allowed[allowed.length - 1]]); return; }
    if (k === 'o' || k === 'O') { block(e); return; }     /* 전체 장면 목록(모든 수업)은 단독 모드에서 막음 */
    if (NEXT_KEYS[k]) {
      if (L.step < maxes[L.cur]) return;                  /* 장면 안 단계 넘기기는 차시 파일이 그대로 */
      block(e); move(1); return;
    }
    if (PREV_KEYS[k]) {
      if (L.step > 0) return;
      block(e); move(-1); return;
    }
  }, true);

  /* ---------- 화면 왼쪽/오른쪽 절반 클릭 ----------
     차시 파일의 click 핸들러는 window 캡처에서 먼저 돌고, 첫 줄이 if(ink('swallow')) return 이다.
     장면 경계(첫 단계에서 왼쪽·마지막 단계에서 오른쪽) 클릭이면 ink.swallow 가 한 번 true 를 돌려주게 해서
     차시 파일의 넘기기를 삼키고, 여기서 허용 장면 사이로만 넘긴다 (다른 장면을 거쳐 가지 않음).
     ink.js 가 없어 삼키지 못하면 아래 onChange 되돌림이 대신 막는다. */
  var jvSwallow = false, swallowT = 0, pending = null, swallowPatched = false;

  function patchSwallow() {
    var I = window.INK;
    if (swallowPatched || !I || typeof I.swallow !== 'function') return;
    swallowPatched = true;
    var orig = I.swallow;
    I.swallow = function () {
      if (jvSwallow) { jvSwallow = false; clearTimeout(swallowT); return true; }
      return orig.apply(this, arguments);
    };
  }
  setTimeout(patchSwallow, 0);

  var EXCLUDE = '.ui,.nonav,input,button,a,iframe,label,select,textarea,#veil,[data-act],[data-go],[data-pick],[data-t],[data-f],[data-ink],[data-tm]';

  function halfOf(x) {
    var st = document.getElementById('stage');
    if (!st) return 0;
    var r = st.getBoundingClientRect();
    return x < r.left + r.width / 2 ? -1 : 1;
  }

  window.addEventListener('pointerdown', function (e) {
    pending = null;
    if (typeof e.button === 'number' && e.button !== 0) return;      /* 오른쪽 클릭은 contextmenu 가 맡음 */
    if (window.INK && window.INK.on && window.INK.on()) return;     /* 판서 도구를 쓰는 중이면 그대로 */
    var t = e.target;
    if (!t || !t.closest || t.closest(EXCLUDE)) return;
    patchSwallow();
    var cur = L.cur, step = L.step;
    var right = halfOf(e.clientX) > 0;
    if (right && step >= maxes[cur]) {
      pending = { dir: pos < allowed.length - 1 ? 1 : 0, target: t, t: Date.now() };
    } else if (!right && step <= 0) {
      pending = { dir: pos > 0 ? -1 : 0, target: t, t: Date.now() };
    } else return;                                                  /* 장면 안 단계 넘기기는 차시 파일이 그대로 */
    jvSwallow = true;
    clearTimeout(swallowT);
    swallowT = setTimeout(function () { jvSwallow = false; pending = null; }, 900);
  }, true);

  window.addEventListener('click', function (e) {
    if (!pending) return;
    var p = pending; pending = null;
    if (!e.defaultPrevented) return;            /* 삼키지 못했으면 차시 파일 핸들러가 이미 처리 (되돌림이 막음) */
    if (e.target !== p.target) return;
    if (Date.now() - p.t > 1200) return;
    if (p.dir) move(p.dir);
  }, true);

  /* ---------- 좌우로 밀기 (터치) ---------- */
  var jtx = 0, jty = 0, jtt = 0;
  window.addEventListener('touchstart', function (e) {
    var t = e.touches && e.touches[0]; if (!t) return;
    jtx = t.clientX; jty = t.clientY; jtt = Date.now();
  }, { capture: true, passive: true });

  window.addEventListener('touchend', function (e) {
    if (window.INK && window.INK.blocksSwipe && window.INK.blocksSwipe()) return;
    var t0 = e.target;
    if (t0 && t0.closest && t0.closest('.ui,.nonav,input,iframe')) return;
    var t = e.changedTouches && e.changedTouches[0]; if (!t) return;
    var dx = t.clientX - jtx, dy = t.clientY - jty;
    if (!(Math.abs(dx) > 70 && Math.abs(dy) < 90 && Date.now() - jtt < 900)) return;
    var cur = L.cur, step = L.step;
    if (dx < 0) {
      if (step < maxes[cur]) return;
      e.stopImmediatePropagation(); move(1);
    } else {
      if (step > 0) return;
      e.stopImmediatePropagation(); move(-1);
    }
  }, { capture: true, passive: true });

  /* ---------- 오른쪽 클릭 = 이전 ---------- */
  window.addEventListener('contextmenu', function (e) {
    var t0 = e.target;
    if (t0 && t0.closest && t0.closest('iframe,input')) return;     /* 차시 파일과 같은 예외 */
    if (L.step > 0) return;                                         /* 단계 되돌리기는 차시 파일이 그대로 */
    e.preventDefault(); e.stopImmediatePropagation();
    move(-1);
  }, true);

  /* ---------- 주소 해시가 허용 목록 밖으로 바뀌면 되돌림 ---------- */
  window.addEventListener('hashchange', function () {
    var h = parseHash();
    if (!h || h.idx < 0 || h.idx >= N) return;
    if (allowed.indexOf(h.idx) === -1) jump(nearestAllowed(h.idx), 0, true);
    else if (h.idx !== L.cur) L.show(h.idx, h.step, true);
  });

  /* 검증용 (읽기 전용 상태) */
  window.JV_ONLY = { type: type, allowed: allowed.slice(), maxes: maxes, pos: function () { return pos; }, move: move };
})();
