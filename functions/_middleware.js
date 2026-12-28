// functions/_middleware.js — ?only=sim|game|ox|quiz 단독 모드 차시의 캐시 고침 (2026-12-28)
//
// 무슨 일이 있었나:
//   only.js(단독 모드)는 2026-12-28 14:36 에 생겼고, 모든 차시가 부르는 ink.js 가 `import './only.js'` 로 불러 준다.
//   그런데 차시 HTML 195개는 ink.js 를 `ink.js?v=20261211t3` 으로 부르고, 이 주소는 12-11 이후 그대로라
//   Cloudflare Pages 가 주는 `cache-control: max-age=14400`(4시간) 때문에 그 전에 차시를 열었던 폰은
//   only.js 를 부르지 않던 옛 ink.js 를 캐시에서 계속 썼다 → ?only=sim#8 로 들어가도 단독 모드가 켜지지 않고
//   전체 수업(모든 장면)이 그대로 열렸다. (새 브라우저에서는 정상 동작 — 2026-12-28 확인)
//
// 고치는 방법 (180여 개 차시 HTML 은 손대지 않는다):
//   - ?only= 요청의 차시 HTML 만 받아서, 그 안의 `ink.js?v=20261211t3` 를 단독 모드용 새 버전 주소
//     `ink.js?v=20261228solo` 로 바꿔 내려보낸다. 브라우저는 캐시에 없는 새 주소라 ink.js 를 새로 받고,
//     새 ink.js 가 only.js 를 불러 단독 모드가 바로 켜진다. (HTML 자체는 no-store 로 내려 캐시하지 않는다)
//   - ?only= 가 없는 평소 요청은 context.next() 그대로 통과시킨다. 아무 일도 하지 않는다.
//   - 루트 `_headers` 와 함께 쓴다: /ink.js·/only.js 는 매번 재검증(must-revalidate)해 다음 수정부터는
//     버전 주소를 바꾸지 않아도 최신 판이 가게 한다.

const ONLY_TYPES = { sim: 1, game: 1, ox: 1, quiz: 1 };
const OLD_INK = 'ink.js?v=20261211t3';
const NEW_INK = 'ink.js?v=20261228solo';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const only = url.searchParams.get('only') || '';
  if (!ONLY_TYPES[only]) return context.next();
  if (!/^\/g[123]\//.test(url.pathname)) return context.next();      /* 차시 화면(g1·g2·g3)만 */

  const res = await context.next();
  try {
    if (res.status !== 200) return res;                          /* .html → 깔끔한 주소 308 리다이렉트 등은 그대로 */
    const ct = res.headers.get('content-type') || '';
    if (ct.indexOf('text/html') === -1) return res;

    const html = await res.text();
    const changed = html.indexOf(OLD_INK) !== -1;
    const body = changed ? html.split(OLD_INK).join(NEW_INK) : html;

    const headers = new Headers();
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('cache-control', 'no-store');
    if (changed) headers.set('x-jv-only-ink', '20261228solo');
    return new Response(body, { status: 200, headers });
  } catch (e) {
    return res;
  }
}
