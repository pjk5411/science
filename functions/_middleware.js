// functions/_middleware.js — 화면(HTML)을 내려보내기 직전에 하는 일곱 가지 일
//
// ① 공개용 / 선생님용 나누기 (2026-12-31)
//    차시 목록(lessons)·단원 목록·차시 화면(g1·g2·g3·quantum)의 <head> 맨 앞에 jv-gate.js 를 넣는다.
//    무엇을 숨기는지는 jv-gate.js 한 곳에만 적는다. 수업 HTML 180여 개는 고치지 않는다.
//    학생 화면(student.html, ?s=1, ?solo=1)·학습지(science-notes-gN)·리모컨·기록·채점은 그대로 둔다.
//    jv-gate.js 를 고치면 아래 GATE 버전값을 올린다.
//
// ② ?only=sim|game|ox|quiz 단독 모드 차시의 캐시 고침 (2026-12-28)
//    차시 HTML 은 ink.js 를 `ink.js?v=20261211t3` 으로 부르는데, 이 주소가 캐시(4시간)에 남은 기기에서는
//    only.js 를 부르지 않던 옛 ink.js 가 열려 단독 모드가 켜지지 않았다. 그래서 ?only= 요청의 HTML 에서만
//    새 버전 주소로 바꿔 내려보내고 no-store 로 둔다. ink.js·only.js 를 고칠 때는 NEW_INK 를 올린다.
//
// ③ 미리보기 주소(jaeverse.com 이 아닌 곳)에서는 https://jaeverse.com/ 링크를 그 주소로 바꾼다.
//    실제 홈페이지에서는 아무 일도 하지 않는다.
//
// ④ 정답 학습지 잠그기 (2026-12-31)
//    정답 학습지(basic-teacher·hw-full 의 HTML·PDF·그림)는 선생님으로 로그인한 사람에게만 내려보낸다.
//    jv-gate.js 나 아래 잠금 화면이 로그인 증표(구글 로그인 토큰, 1시간짜리)를 /jv-key 로 보내면, 그 증표로
//    Firestore teachers/{uid} 를 읽어 firestore.rules 의 선생님 확인을 통과했을 때만 쿠키(열쇠)를 준다.
//    이메일이나 비밀 값은 여기에 적지 않는다. 확인하지 못하면(인터넷 문제 등) 열지 않는다.
//    학습지 폴더에서는 학생용(basic·hw-blank)만 열려 있고, 새 이름의 파일은 저절로 잠긴다.
//    jaeverse.com 안에서만 잠긴다. GitHub 저장소와 pjk5411.github.io 주소는 따로 막아야 한다.
//
// ⑤ 유튜브 쇼츠용 짧은 주소 (2026-12-31)
//    jaeverse.com/전기6 처럼 입력하면 그 차시로 보낸다. 새 쇼츠를 올리면 아래 SHORT 에 한 줄 더한다.
//    주소 끝의 #번호 는 바로 열 실험 화면의 원래 장면 번호다. 그 차시에 장면을 더하거나 빼면 이 번호도 고친다.
//
// ⑥ 화면의 저작권 줄·직인에서 실명 빼기 (2026-12-31)
//    차시·양자역학·옛 노트 HTML 을 내려보낼 때 만든 사람을 「jaeverse 과학」으로만 보이게 한다. 수업 HTML 은 고치지 않는다.
//    작업 안내 파일(CLAUDE.md·README.md·firestore.rules)은 홈페이지 주소로 열리지 않게 한다.
//
// ⑦ 혼자 보는 방문자용 길 안내 (2027-01-02)
//    아래 GO 의 차시를 「차시 주소?go=1」로 열면 go.js·go.css 를 넣고 교실용 도구(판서·수업 연결·표지 효과)는 뺀다.
//    주소에 ?go=1 이 없으면 수업 화면은 전과 같고, 로그인하지 않은 방문자만 jv-gate.js 가 ?go=1 로 보낸다.
//    끄려면 GO 에서 그 줄을 지우고 SHORT 의 주소를 되돌린다. go.js·go.css 를 고치면 GO_V 를 올린다.

const GATE = '20270102a';
const GATE_TAG = '<script src="/jv-gate.js?v=' + GATE + '"></script>';
const SITE = 'https://jaeverse.com';
const GO_V = '20270102c';
const GO = { '/g1/force/lesson6': 'force-6', '/g1/gas/gas3': 'gas-3', '/g2/electricity/lesson6': 'electricity-6',
  '/g1/heat/lesson3': 'heat-3',
  '/g1/life/lesson2': 'life-2',
  '/g1/solar/lesson7': 'solar-7',
  '/g1/state/lesson5': 'state-5',
  '/g2/property/lesson3': 'property-3',
  '/g2/light/lesson5': 'light-5',
  '/g2/animal/lesson6': 'animal-6',
  '/g2/plant/lesson1': 'plant-1',
  '/g2/star/lesson4': 'star-4',
  '/g2/crust/lesson6': 'crust-6',
  '/g2/element/lesson4': 'element-4',
  '/g3/motion/lesson3': 'motion-3',
  '/g3/reaction/lesson6': 'reaction-6',
  '/g3/weather/lesson8': 'weather-8',
  '/g3/ocean/lesson7': 'ocean-7',
  '/g3/repro/lesson9': 'repro-9',
  '/g3/sense/lesson8': 'sense-8',
};
const ONLY_TYPES = { sim: 1, game: 1, ox: 1, quiz: 1 };
const OLD_INK = 'ink.js?v=20261211t3';
const NEW_INK = 'ink.js?v=20261228solo3';

/* ---------- ⑥ 실명 빼기 ---------- */
const NAME = '\uBC15\uC7AC\uAD6D';
function noName(html) {
  if (html.indexOf(NAME) === -1) return html;
  return html.split('jaeverse 과학 ' + NAME).join('jaeverse 과학').split(' | © ' + NAME).join('').split('© ' + NAME).join('© jaeverse 과학').split(NAME).join('재버스 과학쌤')
    .replace(/(<symbol id="jv-seal"[\s\S]*?)<line x1="133\.72"[^>]*\/><path[^>]*\/>(?=<\/symbol>)/, '$1')
    .split('viewBox="0 0 254.92 64"').join('viewBox="0 0 110 64"');
}

/* ---------- ⑤ 쇼츠용 짧은 주소 ---------- */
const SHORT = {
  '전기6': '/g2/electricity/lesson6?go=1#5',
  '기체3': '/g1/gas/gas3?go=1#5',
  '열3': '/g1/heat/lesson3?go=1#7',
  '힘6': '/g1/force/lesson6?go=1#8',
  '세포2': '/g1/life/lesson2?go=1#10',
  '태양계7': '/g1/solar/lesson7?go=1#5',
  '상태변화5': '/g1/state/lesson5?go=1#8',
  '특성3': '/g2/property/lesson3?go=1#8',
  '빛5': '/g2/light/lesson5?go=1#9',
  '동물6': '/g2/animal/lesson6?go=1#9',
  '식물1': '/g2/plant/lesson1?go=1#7',
  '별4': '/g2/star/lesson4?go=1#8',
  '지권6': '/g2/crust/lesson6?go=1#7',
  '원자4': '/g2/element/lesson4?go=1#9',
  '운동3': '/g3/motion/lesson3?go=1#7',
  '화학6': '/g3/reaction/lesson6?go=1#8',
  '날씨8': '/g3/weather/lesson8?go=1#10',
  '바다7': '/g3/ocean/lesson7?go=1#9',
  '유전9': '/g3/repro/lesson9?go=1#9',
  '자극8': '/g3/sense/lesson8?go=1#9',
};

/* ---------- ⑦ 혼자 보는 방문자용 길 안내 ---------- */
function goPage(html, path) {
  html = html.replace(/<script[^>]*src="[^"]*(?:ink|live-tv|coverfx|endfx)\.js[^>]*><\/script>/g, '');
  html = html.replace(/<\/head>/i, function (m) { return '<link rel="canonical" href="' + SITE + path + '"><link rel="stylesheet" href="/go.css?v=' + GO_V + '">' + m; });
  const i = html.lastIndexOf('</body>');
  return html.slice(0, i) + '<script type="module" src="/endfx.js?v=20261211s8"></script><script type="module" src="/go.js?v=' + GO_V + '"></script>' + html.slice(i);
}

function shortTo(pathname) {
  let p = pathname;
  try { p = decodeURIComponent(p); } catch (e) { return null; }
  p = p.normalize('NFC').replace(/^\/|\/$/g, '').replace(/\s+/g, '');       /* 「전기 6」처럼 띄어 써도 된다 */
  return Object.prototype.hasOwnProperty.call(SHORT, p) ? SHORT[p] : null;
}

/* ---------- ④ 정답 학습지 잠그기 ---------- */
const PROJECT = 'science-class-bce29';
const KEY = 'jvkey';
const KEY_PATHS = ['/science-notes-g1', '/science-notes-g2', '/science-notes-g3', '/insert/notes', '/tools/worksheets'];
const OPEN_SHEET = /^[a-z]+-\d+\/(basic|hw-blank)(-\d+)?(\.(html|pdf|jpg))?$/;
/* 첫 화면(index.html)의 학습지 소개가 쓰는 정답 그림 두 장만 열어 둔다 */
const OPEN_INTRO = /^\/insert\/notes\/gas-3\/(basic-teacher|hw-full)-1\.jpg$/;

function isAnswer(pathname) {
  let p = pathname;
  try { for (let i = 0; i < 3 && p.indexOf('%') !== -1; i++) p = decodeURIComponent(p); } catch (e) { /* 깨진 주소는 그대로 본다 */ }
  p = p.toLowerCase().replace(/[\\/]+/g, '/');
  if (OPEN_INTRO.test(pathname)) return false;
  if (/basic-teacher|hw-full/.test(p) || /^\/tools\/worksheets(\/|$)/.test(p)) return true;
  const m = p.match(/^\/(?:science-notes-g\d+|insert)\/notes\/(.+)$/);
  return !!m && !OPEN_SHEET.test(m[1]);
}

const okTokens = new Map();   /* 이미 확인한 증표 → 끝나는 때(초). 그림마다 다시 묻지 않게 */

function readToken(token) {
  try {
    const b = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const v = JSON.parse(atob(b));
    if (v.aud !== PROJECT || !/^[\w-]{1,128}$/.test(v.user_id) || !(v.exp * 1000 > Date.now())) return null;
    return { uid: v.user_id, exp: v.exp };
  } catch (e) { return null; }
}

/* true 선생님 · false 아님 · null 확인 못 함. 증표가 진짜인지는 Firestore 가 판단한다 */
async function isTeacher(token) {
  const t = token && token.length < 3900 && /^[\w-]+\.[\w-]+\.[\w-]+$/.test(token) ? readToken(token) : null;
  if (!t) return false;
  if (okTokens.has(token)) return true;
  try {
    const r = await fetch('https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents/teachers/' + t.uid + '/gate/check',
      { headers: { authorization: 'Bearer ' + token } });
    const body = await r.text();
    /* 읽기가 허락되면 200, 문서가 없으면 「Document … not found」 404 가 온다 */
    if (r.status === 200 || (r.status === 404 && body.indexOf('/documents/teachers/' + t.uid + '/gate/check') !== -1)) {
      if (okTokens.size > 100) okTokens.clear();
      okTokens.set(token, t.exp);
      return true;
    }
    return r.status === 401 || r.status === 403 ? false : null;
  } catch (e) { return null; }
}

/* POST = 증표를 확인하고 열쇠 주기 · DELETE = 열쇠 거두기(로그아웃) */
async function keyDesk(req) {
  const h = new Headers({ 'cache-control': 'no-store', 'content-type': 'application/json' });
  function cookies(value, age) {
    KEY_PATHS.forEach(function (p) { h.append('set-cookie', KEY + '=' + value + '; Path=' + p + '; Max-Age=' + age + '; HttpOnly; Secure; SameSite=Lax'); });
  }
  if (req.method === 'DELETE') { cookies('', 0); return new Response('{}', { headers: h }); }
  if (req.method !== 'POST') return new Response('{}', { status: 405, headers: h });
  const token = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  const ok = await isTeacher(token);
  if (!ok) return new Response('{}', { status: ok === null ? 503 : 403, headers: h });
  const left = Math.floor(readToken(token).exp - Date.now() / 1000);
  cookies(token, left);
  return new Response(JSON.stringify({ left: left }), { headers: h });
}

const LOCK_PAGE = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>선생님용 정답 학습지</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#1d1d1f;color:#f5f5f7;font-family:system-ui,sans-serif;word-break:keep-all}main{padding:24px;max-width:520px;text-align:center}h1{font-size:1.75rem;margin:0 0 12px}p{font-size:1.125rem;line-height:1.6;margin:0 0 24px;color:#d2d2d7}button,a{display:inline-block;box-sizing:border-box;min-height:48px;padding:12px 22px;margin:4px;border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;text-decoration:none}button{background:#2997ff;color:#00131f}button:disabled{opacity:.5}a{color:#2997ff}[hidden]{display:none}</style></head>
<body><main><h1>선생님용 정답 학습지</h1><p id="msg" role="status">선생님인지 확인하고 있어요.</p><button id="in" type="button" hidden>선생님 로그인</button><a href="/lessons">수업 목록으로</a></main>
<script type="module">
const msg = document.getElementById('msg'), btn = document.getElementById('in');
const say = (t, b) => { msg.textContent = t; btn.hidden = !b; btn.disabled = false; };
const NET = '확인하지 못했어요. 인터넷 연결을 확인하고 새로 고쳐 주세요.';
const HERE = /(^|\\.)jaeverse\\.com$/.test(location.hostname);
async function open(u) {
  let n = 0;
  try { const a = JSON.parse(sessionStorage.getItem('jvLock') || '[0,0]'); if (Date.now() - a[0] < 20000) n = a[1]; } catch (e) {}
  if (n >= 2) { say('정답 학습지를 열지 못했어요. 브라우저가 쿠키를 막고 있는지 확인해 주세요.', false); return true; }
  const r = await fetch('/jv-key', { method: 'POST', headers: { authorization: 'Bearer ' + await u.getIdToken(true) } });
  if (r.ok) { try { sessionStorage.setItem('jvLock', JSON.stringify([Date.now(), n + 1])); } catch (e) {} location.reload(); return true; }
  if (r.status !== 403) { say(NET, false); return true; }
  return false;
}
try {
  const m = await import('/live-common.js?v=20261210d');
  const u = await new Promise((done) => { const off = m.onAuthStateChanged(m.auth, (x) => { off(); done(x); }); });
  if (!m.isTeacherUser(u)) say('선생님으로 로그인해야 볼 수 있어요.', true);
  else if (!await open(u)) say('선생님 계정이 아니라서 열 수 없어요.', true);
  btn.onclick = async () => {
    btn.disabled = true;
    try { if (!await open(await m.teacherLogin())) { await m.signOut(m.auth); say('선생님 계정이 아니라서 열 수 없어요.', true); } }
    catch (e) {
      const c = (e && e.code) || '';
      if (/popup-closed|cancelled-popup/.test(c)) say('선생님으로 로그인해야 볼 수 있어요.', true);
      else if (/popup-blocked/.test(c)) say('로그인 창이 막혔어요. 팝업을 허용하고 다시 눌러 주세요.', true);
      else say(HERE ? '로그인하지 못했어요. 잠시 뒤 다시 눌러 주세요.' : '이 연습용 주소에서는 로그인할 수 없어요. jaeverse.com 에서만 돼요.', true);
    }
  };
} catch (e) { say(NET, false); }
</script></body></html>`;

async function answerSheet(context) {
  const req = context.request;
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)jvkey=([^;]+)/);
  if (await isTeacher(m && m[1])) {
    const res = await context.next();
    const h = new Headers(res.headers);
    h.set('cache-control', 'private, no-cache');          /* 로그아웃한 뒤 남은 그림이 열리지 않게 늘 다시 묻는다 */
    h.set('vary', 'Cookie');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }
  const page = /text\/html/.test(req.headers.get('accept') || '');   /* 주소로 연 것이면 안내 화면, 그림 등은 글자만 */
  return new Response(req.method === 'HEAD' ? null : page ? LOCK_PAGE : '선생님만 볼 수 있어요.', {
    status: 401,
    headers: { 'content-type': (page ? 'text/html' : 'text/plain') + '; charset=utf-8', 'cache-control': 'private, no-store', vary: 'Cookie, Accept', 'x-robots-tag': 'noindex' },
  });
}

export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  if (url.pathname === '/jv-key') return keyDesk(req);
  if (isAnswer(url.pathname)) return answerSheet(context);
  const go = shortTo(url.pathname);
  if (/^\/+(claude\.md|readme\.md|firestore\.rules)$/i.test(url.pathname)) return new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  if (go) return new Response(null, { status: 302, headers: { location: url.origin + go, 'cache-control': 'no-cache' } });
  const p = url.searchParams;
  const student = p.get('s') === '1' || p.get('solo') === '1';
  const lesson = /^\/g[123]\//.test(url.pathname);
  const only = lesson && !!ONLY_TYPES[p.get('only') || ''];
  const gate = !student && (lesson || /^\/quantum\//.test(url.pathname) || /^\/lessons(\.html)?$/.test(url.pathname));
  const goId = gate && lesson && !only ? GO[url.pathname.replace(/\.html$/, '')] : '';
  const going = !!goId && p.get('go') === '1';
  const preview = url.hostname !== 'jaeverse.com' && url.hostname !== 'www.jaeverse.com';
  const home = preview && /^\/(index\.html)?$/.test(url.pathname);

  const veil = lesson || /^\/(quantum|notes)(\/|$)/.test(url.pathname);
  if (req.method !== 'GET' || !(gate || only || home || veil)) return context.next();
  if (/\.(?!html$)[a-z0-9]+$/i.test(url.pathname)) return context.next();   /* 그림·스크립트 등은 그대로 */

  /* 브라우저에 남은 옛 HTML 을 「안 바뀜(304)」으로 다시 쓰지 않게, 원본에는 조건 없이 묻는다 */
  const ask = new Headers(req.headers);
  ask.delete('if-none-match');
  ask.delete('if-modified-since');
  const res = await context.next(new Request(req.url, { method: 'GET', headers: ask, redirect: 'manual' }));

  if (res.status !== 200) return res;                             /* .html → 깔끔한 주소 308 리다이렉트 등은 그대로 */
  if ((res.headers.get('content-type') || '').indexOf('text/html') === -1) return res;

  let html = noName(await res.text());
  const ink = only && html.indexOf(OLD_INK) !== -1;
  if (ink) html = html.split(OLD_INK).join(NEW_INK);
  if (preview) html = html.split(SITE + '/').join(url.origin + '/');
  if (gate) {
    const mark = goId ? '<script>window.JV_GO="' + goId + '"</script>' : '';
    html = html.replace(/<head[^>]*>/i, function (m) { return m + mark + GATE_TAG; });
    if (going) html = goPage(html, url.pathname.replace(/\.html$/, ''));
    /* 차시 목록: 목록 자료를 쓰기 전에 jv-gate.js 에 한 번 보여 준다 (선생님이면 그대로) */
    html = html.replace('var UNITS = DATA.units;', 'if (window.JV_LIST) window.JV_LIST(DATA); var UNITS = DATA.units;');
    html = html.replace('title="A4 학습지 4종 있음"', 'title="A4 학습지 \' + (window.JV_PUB ? 2 : 4) + \'종 있음"');
  }

  const headers = new Headers(res.headers);
  ['etag', 'last-modified', 'content-length', 'content-encoding'].forEach(function (n) { headers.delete(n); });
  headers.set('content-type', 'text/html; charset=utf-8');
  headers.set('cache-control', only ? 'no-store' : 'public, max-age=0, must-revalidate');
  if (ink) headers.set('x-jv-only-ink', '20261228solo3');
  return new Response(html, { status: 200, headers: headers });
}
