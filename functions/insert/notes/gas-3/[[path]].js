// functions/insert/notes/gas-3/[[path]].js
// 첫 화면(index.html) 「A4 학습지」 소개 그림 4장은 학습지 저장소(science-notes-g1)의 지금 파일을 그대로 보여 준다.
// 학습지를 고쳐 그 저장소에 올리면 첫 화면도 저절로 바뀐다 (2027-01-01).
// 정답 그림 두 장이 열려 있는 것은 전과 같다(_middleware.js 의 OPEN_INTRO). 잠금 규칙은 바꾸지 않았다.
// 저장소에서 못 가져오면 이 저장소의 insert/notes/gas-3 옛 그림을 대신 보여 준다.

const UPSTREAM = 'https://pjk5411.github.io/science-notes-g1/notes/gas-3/';
const LIVE = /^\/insert\/notes\/gas-3\/(basic-1|basic-teacher-1|hw-blank-1|hw-full-1)\.jpg$/;

export async function onRequest(context) {
  const { request } = context;
  const m = new URL(request.url).pathname.match(LIVE);
  if (!m || (request.method !== 'GET' && request.method !== 'HEAD')) return context.next();

  let resp;
  try { resp = await fetch(UPSTREAM + m[1] + '.jpg', { method: request.method }); } catch (e) { return context.next(); }
  if (resp.status !== 200) return context.next();

  const out = new Headers();
  for (const name of ['content-type', 'etag', 'last-modified']) {
    const v = resp.headers.get(name);
    if (v) out.set(name, v);
  }
  out.set('cache-control', 'public, max-age=600');
  out.set('x-jaeverse-proxy', 'science-notes-g1');
  return new Response(request.method === 'HEAD' ? null : resp.body, { status: 200, headers: out });
}
