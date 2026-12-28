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
    /* 허용 장면만 보이고, 교사용·방해 UI 는 단독 모드(body.jv-only)에서만 전부 숨김 (일반 수업 화면에는 body.jv-only 가 없어 0% 영향) */
    'body.jv-only .scene:not(.jv-allow){display:none!important}',
    /* 하단 막대·목차·대본·도움말·도구 단추와 패널(끼워넣기·화이트 판서·손가락 그리기·타이머·검토 모드·메모 모아 보내기)·수업 연결·쪽수(≡ N / M) */
    'body.jv-only #bar,body.jv-only .navb,body.jv-only #script,body.jv-only #overview,body.jv-only #help,' +
    'body.jv-only #toolbtn,body.jv-only #tools,body.jv-only #inkx,body.jv-only #wbd,body.jv-only #wbbar,' +
    'body.jv-only #pg,body.jv-only #timer,body.jv-only #veil,' +
    'body.jv-only #lvConnect,body.jv-only #lvChip,body.jv-only #lvMenu,body.jv-only #lvAway,body.jv-only #lvQ,body.jv-only #lvQr,body.jv-only #lvToast,body.jv-only #lvFind,' +
    'body.jv-only .pushbox,body.jv-only .qi-tools-extra,' +
    'body.jv-only #qi2-overlay,body.jv-only #qi2-a4,body.jv-only #qi2-a4view,body.jv-only #qi2-zoom,body.jv-only #qi2-player,body.jv-only #qi2-viewer,body.jv-only #qi2-big,body.jv-only #qi2-modal,body.jv-only #qi2-toast,' +
    'body.jv-only #fbFab,body.jv-only #fbLayer,body.jv-only #fbBox,body.jv-only .fbPin{display:none!important}',
    /* 단독 모드: 바깥 여백 없이 스테이지를 뷰포트 100% 에 맞춤 (100svh → 100dvh) */
    'body.jv-only{width:100vw!important;height:100vh!important;height:100svh!important;height:100dvh!important;min-height:0!important;max-height:none!important;overflow:hidden!important;background:#000!important}',
    'body.jv-only #wrap{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100svh!important;height:100dvh!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border-radius:0!important}',
    /* 상단 초슬림 컴팩트 알약 (세로·가로·데스크톱 모두 상단 — 하단 글자 가림 0) */
    '#jvOnlyBar{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 6px);bottom:auto;transform:translateX(-50%);z-index:45;display:flex;align-items:center;gap:1px;max-width:calc(100vw - 16px);padding:2px;border-radius:999px;background:rgba(22,22,26,.74);border:1px solid rgba(255,255,255,.14);box-shadow:0 6px 20px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(14px) saturate(150%);backdrop-filter:blur(14px) saturate(150%);font-family:\'Pretendard Variable\',Pretendard,system-ui,-apple-system,\'Apple SD Gothic Neo\',sans-serif;font-size:12.5px;font-weight:600;line-height:1;color:#f5f5f7;letter-spacing:-.01em;opacity:.92;transition:opacity .2s;-webkit-user-select:none;user-select:none}',
    '#jvOnlyBar:hover,#jvOnlyBar:focus-within{opacity:1}',
    '#jvOnlyBar .jv-back{display:inline-flex;align-items:center;gap:6px;min-width:0;height:28px;padding:0 10px 0 8px;border-radius:999px;color:#f5f5f7;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#jvOnlyBar .jv-back:hover{background:rgba(255,255,255,.12)}',
    '#jvOnlyBar .jv-arrow{font-size:13px;font-weight:500;color:#a1a1a6;flex:0 0 auto}',
    '#jvOnlyBar .jv-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto}',
    '#jvOnlyBar .jv-sep{width:1px;height:14px;background:rgba(255,255,255,.16);margin:0 3px;flex:0 0 auto}',
    '#jvOnlyBar .jv-nav{width:28px;height:28px;padding:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:17px;font-weight:500;line-height:1;color:#f5f5f7;background:none;flex:0 0 auto}',
    '#jvOnlyBar .jv-nav:hover:not(:disabled){background:rgba(255,255,255,.14)}',
    '#jvOnlyBar .jv-nav:disabled{opacity:.28;cursor:default}',
    '#jvOnlyBar .jv-nav:focus-visible,#jvOnlyBar .jv-back:focus-visible,#jvOnlyBar .jv-fs:focus-visible{outline:2px solid #2997ff;outline-offset:2px}',
    '#jvOnlyBar .jv-count{min-width:34px;text-align:center;font-size:12px;font-weight:600;color:#d2d2d7;font-variant-numeric:tabular-nums;letter-spacing:.02em;flex:0 0 auto}',
    '#jvOnlyBar .jv-fs{width:28px;height:28px;padding:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;line-height:1;color:#f5f5f7;background:none;flex:0 0 auto}',
    '#jvOnlyBar .jv-fs:hover{background:rgba(255,255,255,.14)}',
    '#jvOnlyBar .jv-fs.on{background:rgba(41,151,255,.92);color:#00131f}',
    /* 넓은 화면(가로 폰·데스크톱)은 「← 모아보기」 짧은 문구, 좁은 세로 화면은 이름까지 */
    '#jvOnlyBar .jv-short{display:inline}',
    '#jvOnlyBar .jv-long{display:none}',
    /* 좁은 세로 화면(폰 세로): 회전 안내 글자 아래에 유지 */
    '@media (max-width:560px){#jvOnlyBar{top:calc(env(safe-area-inset-top,0px) + 42px)}#jvOnlyBar .jv-short{display:none}#jvOnlyBar .jv-long{display:inline}}',
    /* 낮은 가로 화면(폰 가로): 장면 머리글(왼쪽)·키워드 배지(오른쪽 위)를 가리지 않게 최상단 오른쪽 모서리에 아주 작게,
       그 자리의 키워드 배지(#kw)는 단독 모드 가로에서만 숨짐 */
    '@media (max-height:520px) and (min-width:561px){#jvOnlyBar{left:auto;right:calc(env(safe-area-inset-right,0px) + 6px);top:calc(env(safe-area-inset-top,0px) + 4px);transform:none}body.jv-only #kw{display:none!important}}',
    '#jvOnlyEmpty{position:fixed;inset:0;z-index:44;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;background:#000;color:#f5f5f7;font-family:\'Pretendard Variable\',Pretendard,system-ui,-apple-system,\'Apple SD Gothic Neo\',sans-serif;font-size:22px;font-weight:500}',
    '#jvOnlyEmpty a{color:#2997ff;text-decoration:none;font-size:18px;font-weight:600;padding:10px 18px;border:1px solid rgba(255,255,255,.18);border-radius:999px}',
    '#jvOnlyEmpty a:hover{background:rgba(255,255,255,.1)}'
  ].join('\n');
  document.head.appendChild(css);
  try { window.dispatchEvent(new Event('resize')); } catch (e) {}   /* #wrap 크기(100svh)가 바뀌었으면 스테이지 크기를 다시 맞춤 */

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
    '<span class="jv-long">' + LABEL[type] + ' 모아보기</span><span class="jv-short">모아보기</span>';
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

  /* ---------- 전체 화면(⛶) 토글 ----------
     Android Chrome 은 스크립트만으로 강제 전체 화면이 안 된다(사용자 제스처 필요).
     그래서 ① 바의 ⛶ 버튼(누르면 바로 전환), ② 가로 화면에서 첫 터치 때 1회 조용히 requestFullscreen 시도(거절되면 무시).
     데스크톱은 자동 시도하지 않고 버튼으로만. */
  var fsSep = document.createElement('span');
  fsSep.className = 'jv-sep';
  fsSep.setAttribute('aria-hidden', 'true');
  bar.appendChild(fsSep);
  var fsB = document.createElement('button');
  fsB.type = 'button'; fsB.className = 'jv-fs';
  fsB.textContent = '⛶';
  fsB.setAttribute('aria-label', '전체 화면');
  fsB.title = '전체 화면';
  bar.appendChild(fsB);
  document.body.appendChild(bar);

  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function paintFs() {
    var on = isFs();
    fsB.textContent = on ? '⤢' : '⛶';
    fsB.classList.toggle('on', on);
    fsB.title = on ? '전체 화면 끄기' : '전체 화면';
    fsB.setAttribute('aria-label', on ? '전체 화면 끄기' : '전체 화면');
  }
  function reqFs() {
    try {
      var el = document.documentElement;
      var fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!fn) return;
      var pr = fn.call(el, { navigationUI: 'hide' });
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }
  function exitFs() {
    try {
      var fn = document.exitFullscreen || document.webkitExitFullscreen;
      if (fn) { var pr = fn.call(document); if (pr && pr.catch) pr.catch(function () {}); }
    } catch (e) {}
  }
  fsB.addEventListener('click', function (e) {
    e.stopPropagation();
    if (isFs()) exitFs(); else reqFs();
    try { fsB.blur(); } catch (er) {}
  });
  document.addEventListener('fullscreenchange', paintFs);
  document.addEventListener('webkitfullscreenchange', paintFs);

  var fsArmed = false, fsTried = false;
  function isTouchLandscape() {
    try {
      if (innerWidth <= innerHeight) return false;
      if (innerWidth > 1100) return false;                 /* 데스크톱·큰 태블릿 가로는 버튼으로만 */
      return (navigator.maxTouchPoints || 0) > 0 || (window.matchMedia && matchMedia('(pointer: coarse)').matches);
    } catch (e) { return false; }
  }
  function disarmFs() {
    window.removeEventListener('pointerdown', fsOnce, true);
    window.removeEventListener('pointerup', fsOnce, true);
    fsArmed = false;
  }
  function fsOnce(e) {
    var t = e && e.target;
    if (t && t.closest && t.closest('#jvOnlyBar')) return;   /* 바의 ⛶ 버튼은 자기 클릭에 맡김 */
    if (isFs()) { fsTried = true; disarmFs(); return; }       /* 이미 전체 화면이면 다시 시도하지 않음 */
    if (!isTouchLandscape()) { disarmFs(); return; }          /* 세로로 돌아갔으면 다음에 가로가 됐을 때 다시 */
    fsTried = true;
    disarmFs();
    reqFs();
  }
  function armFs() {
    if (fsTried || fsArmed || isFs() || !isTouchLandscape()) return;
    fsArmed = true;
    window.addEventListener('pointerdown', fsOnce, true);
    window.addEventListener('pointerup', fsOnce, true);
  }
  armFs();
  window.addEventListener('resize', armFs);
  window.addEventListener('orientationchange', function () { setTimeout(armFs, 60); });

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
  /* 교사용 단축키는 단독 모드에서 막음: I 끼워넣기 · D 화이트 판서 · K 타이머 · M 메모/소리 · T/N 대본 · H 도움말 ·
     L/P/G/E/Z/C 판서 도구 · B/W 검은/흰 화면 · F 전체 화면(바의 ⛶ 버튼 사용) */
  var BLOCK_CODES = { KeyI: 1, KeyD: 1, KeyK: 1, KeyM: 1, KeyT: 1, KeyN: 1, KeyH: 1, KeyB: 1, KeyW: 1, KeyL: 1, KeyP: 1, KeyG: 1, KeyE: 1, KeyZ: 1, KeyC: 1, KeyF: 1 };
  var BLOCK_KEYS = { i: 1, d: 1, k: 1, m: 1, t: 1, n: 1, h: 1, b: 1, w: 1, l: 1, p: 1, g: 1, e: 1, z: 1, c: 1, f: 1 };
  function block(e) { e.preventDefault(); e.stopImmediatePropagation(); }

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target && e.target.tagName;
    if (tg === 'TEXTAREA' || (tg === 'INPUT' && e.target.type !== 'range')) return;
    if (e.target && e.target.isContentEditable) return;
    var k = e.key;
    if ((tg === 'BUTTON' || tg === 'A') && (k === 'Enter' || k === ' ')) return;
    var lk = (k || '').toLowerCase();
    if ((e.code && BLOCK_CODES[e.code]) || BLOCK_KEYS[lk]) { block(e); return; }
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
