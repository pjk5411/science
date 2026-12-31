// functions/_middleware.js — 화면(HTML)을 내려보내기 직전에 하는 세 가지 일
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

const GATE = '20261231b';
const GATE_TAG = '<script src="/jv-gate.js?v=' + GATE + '"></script>';
const SITE = 'https://jaeverse.com';
const ONLY_TYPES = { sim: 1, game: 1, ox: 1, quiz: 1 };
const OLD_INK = 'ink.js?v=20261211t3';
const NEW_INK = 'ink.js?v=20261228solo3';

export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  const p = url.searchParams;
  const student = p.get('s') === '1' || p.get('solo') === '1';
  const lesson = /^\/g[123]\//.test(url.pathname);
  const only = lesson && !!ONLY_TYPES[p.get('only') || ''];
  const gate = !student && (lesson || /^\/quantum\//.test(url.pathname) || /^\/lessons(\.html)?$/.test(url.pathname));
  const preview = url.hostname !== 'jaeverse.com' && url.hostname !== 'www.jaeverse.com';
  const home = preview && /^\/(index\.html)?$/.test(url.pathname);

  if (req.method !== 'GET' || !(gate || only || home)) return context.next();
  if (/\.(?!html$)[a-z0-9]+$/i.test(url.pathname)) return context.next();   /* 그림·스크립트 등은 그대로 */

  /* 브라우저에 남은 옛 HTML 을 「안 바뀜(304)」으로 다시 쓰지 않게, 원본에는 조건 없이 묻는다 */
  const ask = new Headers(req.headers);
  ask.delete('if-none-match');
  ask.delete('if-modified-since');
  const res = await context.next(new Request(req.url, { method: 'GET', headers: ask, redirect: 'manual' }));

  if (res.status !== 200) return res;                             /* .html → 깔끔한 주소 308 리다이렉트 등은 그대로 */
  if ((res.headers.get('content-type') || '').indexOf('text/html') === -1) return res;

  let html = await res.text();
  const ink = only && html.indexOf(OLD_INK) !== -1;
  if (ink) html = html.split(OLD_INK).join(NEW_INK);
  if (preview) html = html.split(SITE + '/').join(url.origin + '/');
  if (gate) {
    html = html.replace(/<head[^>]*>/i, function (m) { return m + GATE_TAG; });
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
