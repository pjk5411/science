// jv-foot.js — A4 학습지 PDF 의 맨 아랫줄(꼬리말)만 바꿔 새 PDF 로 만든다 (선생님 로그인 때 lessons.html 이 부른다)
//
// 저장소의 파일은 한 벌(대외용) 그대로다. 브라우저 안에서 저작권 줄·가운데 문구·직인 자리를 종이색으로 덮고
// 입력한 문구를 찍는다. 쪽 번호와 그 위의 선, 문제·그림·손글씨는 건드리지 않는다. 서버로 보내는 것은 없다.
// 원래 PDF 뒤에 덮는 내용만 덧붙이므로(PDF 의 「덧붙여 고치기」) 화질이 떨어지지 않는다.
//
// 학습지의 꼬리말 자리가 바뀌면 아래 AREA 만 고친다. 숫자는 쪽 너비·높이를 1 로 본 자리(왼쪽 위가 0,0)다.
//   cover: 덮을 네모 [왼쪽, 위, 오른쪽, 아래] · text: 문구가 놓일 [왼쪽, 오른쪽 끝, 가운데 높이] · bg: 종이색
const AREA = {
  basic: { cover: [[0.0490, 0.9594, 0.7050, 0.9760], [0.8380, 0.9594, 0.9530, 0.9760]], text: [0.0535, 0.7000, 0.9670], bg: [255, 255, 255] },
  hw: { cover: [[0.0840, 0.9716, 0.7400, 0.9890], [0.8510, 0.9716, 0.9640, 0.9890]], text: [0.0885, 0.7350, 0.9797], bg: [255, 253, 246] },
};
const SIZE = 6.8;           /* 문구 크기(포인트). 길면 칸에 맞게 줄인다 */
const INK = [51, 65, 85];  /* 원래 꼬리말 글자색 */
const DPI = 450;
const CALL = 'Q\nq /JvFootF Do Q\n';

const latin = (b) => { let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return s; };
const bytes = (s) => { const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };

async function inflate(b) {
  /* 끝에 줄바꿈이 더 붙은 파일이 있어, 다 풀린 뒤의 남는 글자 오류는 넘어간다 */
  const r = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
  const out = [];
  try { for (;;) { const { done, value } = await r.read(); if (done) break; out.push(value); } } catch (e) { if (!out.length) throw e; }
  const all = new Uint8Array(out.reduce((n, c) => n + c.length, 0));
  let p = 0;
  out.forEach((c) => { all.set(c, p); p += c.length; });
  return all;
}

/* ---------- PDF 에서 쪽 정보만 읽기 ---------- */
async function readPdf(buf) {
  const b = new Uint8Array(buf), s = latin(b), where = new Map(), packs = new Map();
  let trailer = '', table = false;
  function dictEnd(i) {
    for (let d = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(') { for (let q = 1; q;) { i++; if (s[i] === '\\') i++; else if (s[i] === '(') q++; else if (s[i] === ')') q--; else if (i >= s.length) throw new Error('pdf'); } }
      else if (c === '<' && s[i + 1] === '<') { d++; i++; }
      else if (c === '>' && s[i + 1] === '>') { d--; i++; if (!d) return i + 1; }
    }
    throw new Error('pdf');
  }
  async function at(o) {
    const m = /^\s*\d+ \d+ obj\s*/.exec(s.slice(o, o + 60));
    if (!m) throw new Error('pdf');
    const a = o + m[0].length;
    if (!s.startsWith('<<', a)) return { d: s.slice(a, s.indexOf('endobj', a)).trim() };
    const e = dictEnd(a), d = s.slice(a, e), k = /^\s*stream\r?\n/.exec(s.slice(e, e + 20));
    if (!k) return { d };
    const L = d.match(/\/Length\s+(\d+)(\s+\d+\s+R)?/), n = L[2] ? +(await get(+L[1])).trim() : +L[1], q = e + k[0].length;
    return { d, st: b.subarray(q, q + n) };
  }
  async function open(o) {
    let r = /FlateDecode/.test(o.d) ? await inflate(o.st) : o.st;
    if (+(o.d.match(/\/Predictor\s+(\d+)/) || [])[1] >= 10) {
      const c = +(o.d.match(/\/Columns\s+(\d+)/) || [0, 1])[1], t = new Uint8Array(Math.floor(r.length / (c + 1)) * c);
      for (let y = 0; y * c < t.length; y++) {
        const f = r[y * (c + 1)];
        if (f > 2) throw new Error('pdf');
        for (let x = 0; x < c; x++) t[y * c + x] = r[y * (c + 1) + 1 + x] + (f === 2 && y ? t[(y - 1) * c + x] : f === 1 && x ? t[y * c + x - 1] : 0);
      }
      r = t;
    }
    return r;
  }
  async function get(n) {
    const w = where.get(n);
    if (!w) throw new Error('pdf');
    if (w[0] === 1) return (await at(w[1])).d;
    if (!packs.has(w[1])) {
      const o = await at(where.get(w[1])[1]), t = latin(await open(o)), f = +o.d.match(/\/First\s+(\d+)/)[1], h = t.slice(0, f).trim().split(/\s+/).map(Number), M = new Map();
      for (let i = 0; i < h.length; i += 2) M.set(h[i], t.slice(f + h[i + 1], i + 3 < h.length ? f + h[i + 3] : undefined).trim());
      packs.set(w[1], M);
    }
    return packs.get(w[1]).get(n);
  }
  const start = +s.slice(s.lastIndexOf('startxref') + 9).match(/\d+/)[0], todo = [start], seen = new Set();
  while (todo.length) {
    const o = todo.shift();
    if (seen.has(o)) continue;
    seen.add(o);
    let d;
    if (s.startsWith('xref', o)) {
      if (o === start) table = true;
      let i = s.indexOf('\n', o) + 1, m;
      while ((m = /^(\d+) (\d+)\s*[\r\n]+/.exec(s.slice(i, i + 40)))) {
        i += m[0].length;
        for (let k = 0; k < +m[2]; k++, i += 20) if (s[i + 17] === 'n' && !where.has(+m[1] + k)) where.set(+m[1] + k, [1, +s.slice(i, i + 10)]);
      }
      i = s.indexOf('<<', i);
      d = s.slice(i, dictEnd(i));
    } else {
      const x = await at(o), r = await open(x), W = x.d.match(/\/W\s*\[\s*(\d+)\s+(\d+)\s+(\d+)/).slice(1).map(Number);
      const I = (x.d.match(/\/Index\s*\[([^\]]*)/) || [0, '0 ' + x.d.match(/\/Size\s+(\d+)/)[1]])[1].trim().split(/\s+/).map(Number);
      let p = 0;
      const g = (n) => { let v = 0; while (n--) v = v * 256 + r[p++]; return v; };
      for (let i = 0; i < I.length; i += 2) for (let k = 0; k < I[i + 1]; k++) { const t = W[0] ? g(W[0]) : 1, a = g(W[1]), c = g(W[2]); if (t && !where.has(I[i] + k)) where.set(I[i] + k, [t, a, c]); }
      d = x.d;
    }
    if (!trailer) trailer = d;
    const h = d.match(/\/XRefStm\s+(\d+)/), v = d.match(/\/Prev\s+(\d+)/);
    if (h) todo.push(+h[1]);
    if (v) todo.push(+v[1]);
  }
  if (/\/Encrypt/.test(trailer)) throw new Error('pdf');
  const pages = [];
  await (async function walk(n, box) {
    const d = await get(n), mb = (d.match(/\/MediaBox\s*\[([^\]]*)\]/) || [0, box])[1];
    if (/\/Type\s*\/Pages\b/.test(d)) { for (const k of d.match(/\/Kids\s*\[([^\]]*)\]/)[1].matchAll(/(\d+)\s+\d+\s+R/g)) await walk(+k[1], mb); } else pages.push({ n, d, box: mb.trim().split(/\s+/).map(Number) });
  })(+(await get(+trailer.match(/\/Root\s+(\d+)/)[1])).match(/\/Pages\s+(\d+)/)[1], '0 0 595 842');
  return { b, s, get, pages, trailer, start, table, next: Math.max(+trailer.match(/\/Size\s+(\d+)/)[1], ...[...where.keys()].map((k) => k + 1)) };
}

/* 문구를 진하기 그림으로 그린다 (PDF 에 한글 글꼴을 넣지 않아도 되게) */
function drawText(text, maxPt) {
  const k = DPI / 72, c = document.createElement('canvas'), font = (z) => '500 ' + z * k + 'px Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';
  let g = c.getContext('2d'), z = SIZE;
  g.font = font(z);
  const w0 = g.measureText(text).width / k;
  if (w0 > maxPt - 2) z *= (maxPt - 2) / w0;
  g.font = font(z);
  const w = c.width = Math.ceil(g.measureText(text).width) + 8, h = c.height = Math.ceil(z * 1.6 * k);
  g = c.getContext('2d', { willReadFrequently: true });
  g.font = font(z);
  g.textBaseline = 'alphabetic';
  g.fillText(text, 4, h * 0.71);
  const p = g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
  for (let i = 0; i < a.length; i++) a[i] = p[i * 4 + 3];
  return { w, h, a, pw: w / k, ph: h / k };
}

/** buf: 원래 PDF · kind: 'basic' | 'hw' · text: 찍을 문구(빈칸이면 덮기만) → 새 PDF(Uint8Array) */
export async function swapFooter(buf, kind, text) {
  const P = await readPdf(buf), A = AREA[kind], parts = [P.b], pos = new Map();
  let len = P.b.length, id = P.next;
  const add = (x) => { const v = typeof x === 'string' ? bytes(x) : x; parts.push(v); len += v.length; };
  const put = (n, d, st) => { pos.set(n, len); add(n + ' 0 obj\n' + d); if (st) { add('\nstream\n'); add(st); add('\nendstream'); } add('\nendobj\n'); };
  const rgb = (c) => c.map((v) => (v / 255).toFixed(4)).join(' ') + ' rg ';
  add('\n');
  const label = String(text || '').replace(/\s+/g, ' ').trim();
  if (label && document.fonts) { try { await document.fonts.load('500 40px Pretendard', label); } catch (e) { /* 기기 글꼴로 */ } }
  const W0 = P.pages[0].box[2] - P.pages[0].box[0], T = label ? drawText(label, (A.text[1] - A.text[0]) * W0) : null;
  const im = id++, sm = id++, open = id++;
  if (T) {
    const head = '<< /Type /XObject /Subtype /Image /Width ' + T.w + ' /Height ' + T.h + ' /ColorSpace /DeviceGray /BitsPerComponent ';
    put(sm, head + '8 /Length ' + T.a.length + ' >>', T.a);
    /* 글자색 한 점을 늘려 놓고, 위 그림을 비침(SMask)으로 쓴다 */
    put(im, '<< /Type /XObject /Subtype /Image /Width 1 /Height 1 /ColorSpace /DeviceRGB /BitsPerComponent 8 /SMask ' + sm + ' 0 R /Length 3 >>', new Uint8Array(INK));
  }
  put(open, '<< /Length 2 >>', bytes('q\n'));
  for (const g of P.pages) {
    const [x0, y0, x1, y1] = g.box, W = x1 - x0, H = y1 - y0, X = (v) => (x0 + v * W).toFixed(3), Y = (v) => (y1 - v * H).toFixed(3);
    let c = 'q ' + rgb(A.bg);
    A.cover.forEach((r) => { c += X(r[0]) + ' ' + Y(r[3]) + ' ' + ((r[2] - r[0]) * W).toFixed(3) + ' ' + ((r[3] - r[1]) * H).toFixed(3) + ' re f '; });
    let form = '';
    if (T) {
      c += 'q ' + T.pw.toFixed(3) + ' 0 0 ' + T.ph.toFixed(3) + ' ' + X(A.text[0]) + ' ' + (y1 - A.text[2] * H - T.ph / 2).toFixed(3) + ' cm /JvFoot Do Q ';
      form = ' /XObject << /JvFoot ' + im + ' 0 R >>';
    }
    c += 'Q\n';
    /* 덮는 내용은 따로 묶어, 원래 쪽의 자원 목록은 이름 하나만 늘린다 */
    const fx = id++, cs = id++;
    put(fx, '<< /Type /XObject /Subtype /Form /BBox [ ' + g.box.join(' ') + ' ] /Resources <<' + form + ' >> /Length ' + c.length + ' >>', bytes(c));
    put(cs, '<< /Length ' + CALL.length + ' >>', bytes(CALL));
    const old = g.d.match(/\/Contents\s*(\[[^\]]*\]|\d+\s+\d+\s+R)/);
    let d = g.d.replace(old[0], '/Contents [ ' + open + ' 0 R ' + old[1].replace(/^\[|\]$/g, '') + ' ' + cs + ' 0 R ]');
    d = await addForm(P, d, '/JvFootF ' + fx + ' 0 R', put);
    put(g.n, d);
  }
  const at = len, root = P.trailer.match(/\/Root\s+\d+\s+\d+\s+R/)[0], info = (P.trailer.match(/\/Info\s+\d+\s+\d+\s+R/) || [''])[0], ids = [...pos.keys()].sort((a, b) => a - b);
  if (P.table) {
    let x = 'xref\n';
    ids.forEach((n) => { x += n + ' 1\n' + String(pos.get(n)).padStart(10, '0') + ' 00000 n \n'; });
    add(x + 'trailer\n<< /Size ' + id + ' ' + root + ' ' + info + ' /Prev ' + P.start + ' >>\n');
  } else {
    const xn = id++;
    pos.set(xn, at);
    ids.push(xn);
    const t = new Uint8Array(ids.length * 6), v = new DataView(t.buffer);
    ids.forEach((n, i) => { t[i * 6] = 1; v.setUint32(i * 6 + 1, pos.get(n)); });
    put(xn, '<< /Type /XRef /Size ' + id + ' /W [ 1 4 1 ] /Index [ ' + ids.map((n) => n + ' 1').join(' ') + ' ] ' + root + ' ' + info + ' /Prev ' + P.start + ' /Length ' + t.length + ' >>', t);
  }
  add('startxref\n' + at + '\n%%EOF\n');
  const out = new Uint8Array(len);
  let p = 0;
  parts.forEach((x) => { out.set(x, p); p += x.length; });
  return out;
}

/* 쪽 자원 목록의 /XObject 에 이름 하나를 더한다. 목록이 따로 떨어져 있으면 그 목록을 고쳐 쓴다 */
async function addForm(P, page, entry, put) {
  const into = async (d) => {
    const m = d.match(/\/XObject\s*(<<|(\d+)\s+\d+\s+R)/);
    if (!m) { const i = d.lastIndexOf('>>'); return d.slice(0, i) + '/XObject << ' + entry + ' >> ' + d.slice(i); }
    if (m[2]) return d.replace(m[0], '/XObject ' + (await P.get(+m[2])).trim().replace(/>>$/, ' ' + entry + ' >>'));
    return d.replace(m[0], '/XObject << ' + entry + ' ');
  };
  const r = page.match(/\/Resources\s*(<<|(\d+)\s+\d+\s+R)/);
  if (!r) throw new Error('pdf');
  if (r[2]) return page.replace(r[0], '/Resources ' + await into(await P.get(+r[2])));
  let i = r.index + r[0].length, d = 1;
  for (; d; i++) { if (page[i] === '<' && page[i + 1] === '<') { d++; i++; } else if (page[i] === '>' && page[i + 1] === '>') { d--; i++; } if (i > page.length) throw new Error('pdf'); }
  const a = r.index + r[0].length - 2;
  return page.slice(0, a) + await into(page.slice(a, i)) + page.slice(i);
}