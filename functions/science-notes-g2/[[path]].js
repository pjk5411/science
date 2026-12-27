// functions/science-notes-g2/[[path]].js
// https://jaeverse.com/science-notes-g2/...  →  https://pjk5411.github.io/science-notes-g2/...
// 중2 A4 학습지 저장소(science-notes-g2)는 별도 GitHub Pages 저장소로 분리되어 있어서(2026-12-26),
// Cloudflare Pages Functions 가 경로와 쿼리(?s=1&solo=1 등)를 그대로 보존해 넘겨준다.
// 리다이렉트가 아니라 프록시라서 jaeverse.com 주소 그대로 PDF·쪽 그림(JPG)·보기 화면(HTML)이 열린다.

const UPSTREAM_ORIGIN = 'https://pjk5411.github.io';
const REPO_PREFIX = '/science-notes-g2/';
const PROXY_NAME = 'science-notes-g2';

// GitHub Pages 응답 중 그대로 전달할 헤더 (content-encoding·content-length 는 Workers 가 본문에 맞춰 정하므로 넘기지 않는다)
const PASS_RESPONSE_HEADERS = [
  'content-type', 'content-disposition', 'content-language',
  'cache-control', 'etag', 'last-modified',
  'accept-ranges', 'content-range', 'access-control-allow-origin', 'vary',
];
const PASS_REQUEST_HEADERS = ['accept', 'accept-language', 'range', 'if-none-match', 'if-modified-since'];

export async function onRequest(context) {
  const { request } = context;
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
  }
  const url = new URL(request.url);
  if (!url.pathname.startsWith(REPO_PREFIX)) {
    return new Response('Not Found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  // 경로·쿼리를 그대로 붙여 같은 이름의 저장소 주소로 보낸다.
  const upstream = new URL(url.pathname + url.search, UPSTREAM_ORIGIN);

  const reqHeaders = new Headers();
  for (const name of PASS_REQUEST_HEADERS) {
    const v = request.headers.get(name);
    if (v) reqHeaders.set(name, v);
  }

  let resp;
  try {
    resp = await fetch(upstream.toString(), { method, headers: reqHeaders, redirect: 'manual' });
  } catch (err) {
    return new Response('업스트림 요청 실패: ' + (err && err.message ? err.message : String(err)), {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const out = new Headers();
  for (const name of PASS_RESPONSE_HEADERS) {
    const v = resp.headers.get(name);
    if (v) out.set(name, v);
  }
  out.set('x-jaeverse-proxy', PROXY_NAME);

  // 저장소 쪽 리다이렉트(예: 끝 슬래시 보충)는 jaeverse.com 안의 경로로 바꿔 돌려준다.
  const location = resp.headers.get('location');
  if (location && resp.status >= 300 && resp.status < 400) {
    try {
      const loc = new URL(location, upstream);
      out.set('location', loc.origin === UPSTREAM_ORIGIN ? loc.pathname + loc.search : location);
    } catch (e) {
      out.set('location', location);
    }
  }

  if (method === 'HEAD' || resp.status === 204 || resp.status === 304) {
    return new Response(null, { status: resp.status, statusText: resp.statusText, headers: out });
  }
  return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers: out });
}
