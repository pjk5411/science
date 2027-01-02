/* JAEVERSE 공개용 / 선생님용 나누기 · 2026-12-31 · jaeverse 과학
   functions/_middleware.js 가 차시 목록·단원 목록·차시 화면의 <head> 맨 앞에 이 파일을 넣는다. (HTML 은 고치지 않는다)
   - 선생님(구글 로그인 + firestore.rules 의 선생님 확인 통과): 아무것도 바꾸지 않는다.
   - 그 밖의 사람: 수업 운영 기능을 지우지 않고 「숨긴다」. 공개 저장소라서 진짜 잠금은 아니다.
   - 학생 화면(?s=1, ?solo=1): 수업 연결 번호가 어긋나면 안 되므로 손대지 않는다.
   누가 선생님인지는 teachers/{uid} 읽기가 허락되는지로 확인한다. 이메일을 여기에 적지 않는다. */
(function () {
  'use strict';
  var d = document, H = d.documentElement, P = location.pathname, Q;
  try { Q = new URLSearchParams(location.search); } catch (e) { return; }
  if (Q.get('s') === '1' || Q.get('solo') === '1') return;

  var FLAG = 'jvTeacher', LIVE = '/live-common.js?v=20261210d';
  var IS_LIST = /^\/lessons(\.html)?$/.test(P);
  var IS_LESSON = /\/(lesson|gas)\d+(\.html)?$/.test(P) || /^\/g1\/force\/(index\.html)?$/.test(P);   /* 힘 단원은 index 도 수업 화면 */

  /* 보스 게임이 있는 27개 차시 (장면의 data-boss 와 같은 목록) */
  var BOSS = {
    life: [4, 8], state: [4, 8], animal: [4, 9], crust: [1, 7], element: [2, 7], light: [4, 8], plant: [3, 5],
    property: [4], star: [4, 8], motion: [4, 7], ocean: [8], repro: [4, 7, 10], sense: [4, 7, 10], weather: [14]
  };
  function isBoss(id) {
    var m = String(id).match(/^([a-z]+)-(\d+)$/);
    return !!(m && BOSS[m[1]] && BOSS[m[1]].indexOf(+m[2]) >= 0);
  }

  function getFlag() { try { return localStorage.getItem(FLAG) || ''; } catch (e) { return ''; } }
  function setFlag(v) {
    try { if (v) localStorage.setItem(FLAG, v); else localStorage.removeItem(FLAG); } catch (e) {}
    return getFlag() === (v || '');
  }
  function reload() {           /* 되풀이해서 새로 고치지 않게 10초에 두 번까지만 */
    try {
      var a = JSON.parse(sessionStorage.getItem('jvGateR') || '[]').filter(function (t) { return Date.now() - t < 10000; });
      if (a.length >= 2) return;
      a.push(Date.now()); sessionStorage.setItem('jvGateR', JSON.stringify(a));
    } catch (e) { return; }
    location.reload();
  }

  var PUB = !getFlag();
  window.JV_PUB = PUB;

  /* 혼자 보는 방문자용 길 안내(_middleware.js ⑦): 방문자는 ?go=1 로, 선생님은 원래 수업 화면으로.
     장면 번호(#8)나 다른 조건이 붙은 주소는 그 장면을 보려는 것이므로 그대로 연다 */
  if (window.JV_GO) {
    if (Q.get('go') === '1') { if (!PUB) { location.replace(P + location.hash); return; } }
    else if (PUB && !location.search && !location.hash) { location.replace(P + '?go=1'); return; }
  }

  /* ---------- 선생님인지 확인 ---------- */
  function load() { return import(LIVE); }
  /* true 선생님 · false 아님 · null 확인 못 함(인터넷 끊김 등) */
  function check(m, u) {
    if (!u || u.isAnonymous || !u.email) return Promise.resolve(false);
    return m.getDoc(m.doc(m.db, 'teachers', u.uid, 'gate', 'check')).then(function () { return true; }, function (e) {
      return e && e.code === 'permission-denied' ? false : null;
    });
  }
  /* ---------- 정답 학습지 열쇠: 로그인 증표를 서버(_middleware.js ④)에 보여 주고 쿠키를 받는다. 1시간짜리라 끝나기 전에 다시 받는다 ---------- */
  var keyUser = null, keyEnd = 0, keyTimer = 0;
  function giveKey(u, fresh) {
    keyUser = u; clearTimeout(keyTimer);
    return u.getIdToken(!!fresh).then(function (t) {
      return fetch('/jv-key', { method: 'POST', headers: { authorization: 'Bearer ' + t } });
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      if (!v || keyUser !== u) return;
      if (v.left < 600 && !fresh) return giveKey(u, true);
      keyEnd = Date.now() + v.left * 1000;
      keyTimer = setTimeout(function () { giveKey(u, true); }, Math.max(60, v.left - 300) * 1000);
    }).catch(function () {});
  }
  function dropKey() {
    keyUser = null; keyEnd = 0; clearTimeout(keyTimer);
    return fetch('/jv-key', { method: 'DELETE' }).catch(function () {});
  }
  d.addEventListener('visibilitychange', function () {   /* 컴퓨터가 잠들었다 깨어난 때 */
    if (!d.hidden && keyUser && keyEnd && keyEnd - Date.now() < 300000) giveKey(keyUser, true);
  });
  function watch() {
    load().then(function (m) {
      m.onAuthStateChanged(m.auth, function (u) {
        if (busy) return;
        if (u && getFlag() === u.uid) { giveKey(u); return; }
        check(m, u).then(function (ok) {
          if (ok === null || busy) return;
          var was = !!getFlag();
          if (was && !ok) dropKey();
          if (setFlag(ok ? u.uid : '') && ok === PUB && ok !== was) reload();
        });
      });
    }).catch(function () {});
  }
  var busy = false;
  if (IS_LESSON || !PUB) watch();                    /* 차시 화면은 원래도 로그인 모듈을 부른다 */
  else if (window.indexedDB && indexedDB.databases) { /* 로그인한 적이 있는 기기에서만 확인 */
    indexedDB.databases().then(function (l) {
      if (l.some(function (x) { return x.name === 'firebaseLocalStorageDb'; })) watch();
    }).catch(function () {});
  }

  /* ---------- 차시 목록의 로그인 단추 ---------- */
  function loginButton() {
    var nav = d.querySelector('.site-head .nav');
    if (!nav || nav.querySelector('.jv-login')) return;
    var b = d.createElement('button');
    b.type = 'button'; b.className = 'jv-login'; b.textContent = PUB ? '선생님 로그인' : '로그아웃';
    var note = d.createElement('p');
    note.className = 'jv-login-note'; note.setAttribute('role', 'status'); note.hidden = true;
    nav.appendChild(b); nav.parentNode.parentNode.appendChild(note);
    function say(t) { note.textContent = t; note.hidden = !t; }
    if (PUB) ['pointerenter', 'focus'].forEach(function (n) { b.addEventListener(n, function () { load().catch(function () {}); }, { once: true }); });
    b.addEventListener('click', function () {
      if (busy) return;
      busy = true; b.disabled = true; say('');
      function done(t) { busy = false; b.disabled = false; say(t); }
      load().then(function (m) {
        if (!PUB) return m.signOut(m.auth).then(dropKey).then(function () { setFlag(''); location.reload(); });
        return m.teacherLogin().then(function (u) {
          return check(m, u).then(function (ok) {
            if (ok) { setFlag(u.uid); location.reload(); return; }
            if (ok === null) return done('인터넷 연결을 확인하고 다시 눌러 주세요.');
            return m.signOut(m.auth).then(function () { done('선생님 계정이 아니에요. 로그인하지 않아도 수업은 모두 볼 수 있어요.'); });
          });
        });
      }).catch(function (e) {
        var c = (e && e.code) || '';
        if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return done('');
        if (c === 'auth/popup-blocked') return done('로그인 창이 막혔어요. 팝업을 허용하고 다시 눌러 주세요.');
        if (c === 'auth/unauthorized-domain' || !/(^|\.)jaeverse\.com$/.test(location.hostname)) return done('이 연습용 주소에서는 로그인할 수 없어요. jaeverse.com 에서만 돼요.');
        done('로그인하지 못했어요. 잠시 뒤 다시 눌러 주세요.');
      });
    });
  }

  /* ---------- 스타일 ---------- */
  var css = '.jv-login{appearance:none;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:8px 10px;min-height:44px;opacity:.8;white-space:nowrap}' +
    '.jv-login:hover{opacity:1}.jv-login:disabled{opacity:.4}' +
    '.jv-login-note{margin:0;padding:8px 20px 12px;text-align:center;font-size:.875rem;color:#ffd60a}.jv-login-note[hidden]{display:none}';
  function hide(list) { return list.map(function (s) { return 'html.jv-pub ' + s; }).join(',') + '{display:none!important}'; }
  if (PUB) {
    H.classList.add('jv-pub');
    if (IS_LIST) css += hide(['#tools', '.nav a[href="#tools"]', '.note']);
    else if (IS_LESSON) css += hide([
      '#lvConnect', '.pushbox', '#fbFab', '#timer', '[data-act="timer"]', '#tools [data-fb]', '#tools [data-ink="board"]',
      '#tools [data-t="laser"]', '#tools [data-ink="tool"][data-k="laser"]', '#tools [data-ink="tool"][data-k="line"]',
      '#tools [data-ink="tool"][data-k="arrow"]', '#tools [data-ink="tool"][data-k="shape"]', '#tools [data-ink="tool"][data-k="stamp"]',
      '#qi-open-insert', '#help .qi-helpline', '.qi-a4card[data-ver="basic-teacher"]', '.qi-a4card[data-ver="hw-full"]', '.qi-a4v-seg',
      '.jv-off'
    ]);
    else css += hide(['.row a[href$="student.html"]', '.row a[href$="remote.html"]', '.row a[href$="records.html"]', '.row a[href$="grade.html"]', '.note']);
  }
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  if (IS_LIST) d.addEventListener('DOMContentLoaded', loginButton);
  if (!PUB) return;

  /* ---------- 차시 목록: 보스 게임을 게임에서 뺀다 (_middleware.js 가 목록 자료를 넘겨 준다) ---------- */
  window.JV_LIST = function (data) {
    var n = 0;
    data.units.forEach(function (u) {
      u.lessons.forEach(function (l) { if (isBoss(l.id)) l.game = false; if (l.game) n++; });
    });
    var c = d.querySelector('.type[data-type="game"] .type-n'); if (c) c.textContent = n;
  };

  /* ---------- 단원 목록: 카드 설명에서 보스 게임 이름을 뺀다 ---------- */
  if (!IS_LIST && !IS_LESSON) {
    d.addEventListener('DOMContentLoaded', function () {
      var unit = P.split('/')[2];
      d.querySelectorAll('a.c').forEach(function (a) {
        var m = a.getAttribute('href').match(/lesson(\d+)/), p = a.querySelector('.p');
        if (p && m && isBoss(unit + '-' + m[1])) p.textContent = p.textContent.replace(/\s*·\s*게임 [^()·]*(\([^)]*\))?/, '');
      });
    });
  }
  if (!IS_LESSON) return;

  /* ---------- 차시 화면: 입장 QR 장면·보스 게임 장면을 장면 목록에서 뺀다 ----------
     차시 코드가 .scene 을 모으기 전에 class 만 떼므로 앞뒤 이동·장면 번호가 저절로 이어진다.
     주소의 #장면.단계 는 원래 번호를 그대로 써서, 이미 나눠 준 주소와 선생님 화면의 주소가 같은 장면을 가리킨다. */
  var ONLY = /^(sim|game|ox|quiz)$/.test(Q.get('only') || '');
  var gone = [], ready = false, rawReplace = history.replaceState;
  function toPub(n) { return Math.max(1, n - gone.filter(function (g) { return g < n; }).length); }
  function toOrig(n) { gone.forEach(function (g) { if (g <= n) n++; }); return n; }   /* gone 은 작은 번호부터 */
  function strip() {
    if (ready || !d.getElementById('toolbtn') && !d.getElementById('tools')) return;   /* 장면이 모두 읽힌 뒤 */
    ready = true;
    if (ONLY) {                          /* 단독 모드는 종류로만 장면을 고르므로 그대로. 보스 게임만 일반 화면으로 보낸다 */
      if (Q.get('only') === 'game' && d.querySelector('.scene[data-boss]')) location.replace(P);
      return;
    }
    [].forEach.call(d.querySelectorAll('.scene'), function (s, i) {
      if (s.id === 'sc-join' || s.hasAttribute('data-boss')) { gone.push(i + 1); s.classList.remove('scene'); s.classList.add('jv-off'); }
    });
    var m = location.hash.match(/^#(\d+)(\.\d+)?$/);
    if (m) {
      var off = gone.indexOf(+m[1]) >= 0;
      rawReplace.call(history, null, '', '#' + toPub(+m[1]) + (off ? '' : m[2] || ''));
    }
    history.replaceState = function (s, t, u) {
      var h = typeof u === 'string' && u.match(/^#(\d+)(\.\d+)$/);
      return rawReplace.call(history, s, t, h ? '#' + toOrig(+h[1]) + h[2] : u);
    };
  }
  var mo = new MutationObserver(function () { strip(); if (ready) mo.disconnect(); });
  mo.observe(d, { childList: true, subtree: true });

  /* 숨긴 도구의 단축키도 끈다. M 은 메모 대신 원래의 「소리」로 쓴다 */
  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT' || (tag === 'INPUT' && t.type !== 'range') || (t && t.isContentEditable)) return;
    var c = e.code || '', k = (e.key || '').toLowerCase();
    if (/^Key[LDKI]$/.test(c) || /^[ldki]$/.test(k)) { e.stopImmediatePropagation(); return; }
    if (c === 'KeyM' || k === 'm') {
      e.stopImmediatePropagation();
      var b = d.querySelector('#bar [data-act="sound"]'); if (b && !e.repeat) b.click();
    }
  }, true);

  /* 도움말·A4 개수 글자 */
  function tidy() {
    var h = d.getElementById('help');
    if (h) {
      [].forEach.call(h.querySelectorAll('b'), function (b) {
        if (!/^[LKDIM]$/.test(b.textContent.trim()) || b.classList.contains('jv-off')) return;
        var n = b.nextSibling;
        if (b.textContent.trim() === 'M') { if (n && n.nodeType === 3 && !/소리/.test(n.data)) n.data = '소리 \u00a0 '; return; }
        b.classList.add('jv-off'); if (n && n.nodeType === 3) n.data = '';
      });
    }
    var a = d.querySelector('#qi-open-a4 .qi-kbd'); if (a && a.textContent !== '2종') a.textContent = '2종';
  }
  window.addEventListener('load', function () {
    tidy(); var o = new MutationObserver(tidy);
    ['help', 'tools'].forEach(function (id) { var x = d.getElementById(id); if (x) o.observe(x, { childList: true, subtree: true }); });
  });
})();
