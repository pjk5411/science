// 칠판 글자 크게 (모든 수업 화면 공통 · live-tv.js 가 맨 먼저 불러옴)
// - 장면이 처음 보일 때 글자를 키운다: 48px 이하 글자 ×1.16, 그보다 큰 제목 ×1.07
// - 태블릿·폰처럼 화면이 작으면(무대 축소 비율 0.9 이하) 더 키운다: 화면이 0.6 이하일 때 글자 ×1.35, 제목 ×1.12 (TV·전자칠판은 그대로)
// - 키운 뒤 넘침·겹침을 검사해서, 문제가 생긴 덩어리(.abs)만 반쯤 줄이고, 그래도 안 되면 원래 크기로 되돌린다
//   · 화면(1920×1080) 밖으로 나감 · 높이를 정해 둔 상자 안에서 넘침 · 원래 안 겹치던 덩어리끼리 겹침 · 한 줄 보기(.opt)가 두 줄이 됨
// - 한국어 낱말이 줄 끝에서 잘리지 않도록 word-break: keep-all
// - 캔버스·SVG 그림 속 글자는 그대로 (그림 쪽에서 크기를 정함)
// - 끄기: 주소 끝에 ?big=0 또는 localStorage.bigtext='0'
(function () {
  if (window.__bigtext) return; window.__bigtext = 1;
  const off = /[?&]big=0/.test(location.search) || (function () { try { return localStorage.getItem('bigtext') === '0'; } catch (e) { return false; } })();
  const css = document.createElement('style');
  css.textContent = '.scene{word-break:keep-all;overflow-wrap:break-word}.scene .opt{white-space:nowrap}';
  document.head.appendChild(css);
  if (off) return;
  let F_SMALL = 1.16, F_BIG = 1.07;
  /* 화면이 작을수록 글자를 더 키운다 (무대 1920 폭을 줄여 보여 주는 비율 k 로 정함) */
  function tune() { const st = document.getElementById('stage'); const k = Math.min(innerWidth / 1920, innerHeight / 1080) || 1; const t = Math.min(1, Math.max(0, (0.9 - k) / 0.3)); F_SMALL = 1.16 + 0.19 * t; F_BIG = 1.07 + 0.05 * t; }
  const SKIP = '.copy,.script,svg,canvas,#bar,#tools,.lv,.lvb,.exb,.no';
  const done = new WeakSet();

  function textEls(root) {
    const out = [];
    root.querySelectorAll('*').forEach((el) => {
      if (el.closest(SKIP)) return;
      let has = false; for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { has = true; break; }
      if (has || el.matches('input,button')) out.push(el);
    });
    return out;
  }
  function k() { const st = document.getElementById('stage'); return st ? st.getBoundingClientRect().width / 1920 : 1; }
  function rectOf(el, o) { const r = el.getBoundingClientRect(), s = k(); return { l: (r.left - o.left) / s, t: (r.top - o.top) / s, r: (r.right - o.left) / s, b: (r.bottom - o.top) / s }; }
  function hit(a, b) { return Math.min(a.r, b.r) - Math.max(a.l, b.l) > 3 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 3; }
  function overflowIn(block) {
    const list = [block, ...block.querySelectorAll('*')];
    for (const el of list) {
      if (el.closest('svg,canvas')) continue;
      const st = el.style;
      if ((st.height || st.maxHeight) && el.scrollHeight > el.clientHeight + 2) return true;
      if (el.classList && el.classList.contains('opt') && (el.scrollWidth > el.clientWidth + 2)) return true;
      /* 두 칸 보기: 한 줄 보기가 칸을 밀어내 덩어리 밖으로 나가는 경우 */
      if (el.classList && el.classList.contains('opt') && el.getBoundingClientRect().right > block.getBoundingClientRect().right + 2) return true;
    }
    return false;
  }
  function fit(scene) {
    if (done.has(scene) || !scene.offsetParent && getComputedStyle(scene).display === 'none') return;
    done.add(scene); tune();
    const o = scene.getBoundingClientRect();
    /* 그림(svg·canvas) 덩어리도 겹침 검사에 넣음: 커진 글 상자가 아래 그림에 가리지 않게 */
    const blocks = [...scene.querySelectorAll('.abs')].filter((b) => !b.parentElement.closest('.abs') && !b.closest('.copy,.script,#bar,#tools') && (b.getBoundingClientRect().width > 0));
    const els = textEls(scene).map((el) => ({ el, orig: el.style.fontSize, px: parseFloat(getComputedStyle(el).fontSize) || 0 }));
    const r0 = blocks.map((b) => rectOf(b, o));
    const cp = scene.querySelector('.copy'); const foot = cp && cp.offsetParent ? rectOf(cp, o) : null;
    const set = (list, g) => list.forEach((x) => { if (!x.px) return; const f = x.px > 48 ? 1 + (F_BIG - 1) * g : 1 + (F_SMALL - 1) * g; x.el.style.fontSize = g ? (x.px * f).toFixed(1) + 'px' : x.orig; });
    set(els, 1);
    const inBlock = (b) => els.filter((x) => b.contains(x.el));
    // 덩어리마다 검사 → 반만 키우기 → 원래대로
    for (const g of [0.7, 0.4, 0]) {
      const r1 = blocks.map((b) => rectOf(b, o));
      const bad = new Set();
      blocks.forEach((b, i) => {
        const r = r1[i];
        if ((r.r > 1912 && r.r > r0[i].r + 1) || (r.b > 1076 && r.b > r0[i].b + 1) || (r.l < 8 && r.l < r0[i].l - 1)) bad.add(i);
        if (overflowIn(b)) bad.add(i);
        if (foot && hit(r, foot) && !hit(r0[i], foot)) bad.add(i);   /* 아래 저작권 줄을 덮음 */
        for (let j = 0; j < blocks.length; j++) if (j !== i && !b.contains(blocks[j]) && !blocks[j].contains(b) && hit(r, r1[j]) && !hit(r0[i], r0[j])) { bad.add(i); bad.add(j); }
      });
      if (!bad.size) break;
      bad.forEach((i) => set(inBlock(blocks[i]), g));
    }
  }
  function watch() {
    const scenes = document.querySelectorAll('section.scene');
    if (!scenes.length) return;
    const mo = new MutationObserver((ms) => ms.forEach((m) => { const s = m.target; if (s.classList.contains('active')) fit(s); }));
    scenes.forEach((s) => { mo.observe(s, { attributes: true, attributeFilter: ['class'] }); if (s.classList.contains('active')) fit(s); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  window.bigtextFit = fit;
})();
