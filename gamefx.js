// 학생 태블릿 게임 화면 (모든 단원 공통 · live-tv.js 가 불러옴)
// - 학생이 「직접 해 보기」(주소에 solo=1)로 게임을 열면, 게임 판을 줄어든 수업 장면에서 꺼내
//   기기 화면 가득 크게 보여 준다. 태블릿 가로는 판을 위, 조작 칸을 아래에 두고, 넓은 화면은 판 왼쪽·조작 칸 오른쪽.
// - 한 판이 끝나면 「결과 카드」: 내 기록 · 지난 기록과 비교한 성장 · 다음 목표 · 힌트 · 돌아보기 한 줄
// - 게임 코드(games-head/tail)는 그대로 쓰고, 이 파일이 겉모양만 바꾼다. TV·선생님 화면(solo 아님)은 건드리지 않는다.
// - 단원 게임이 window.GAME_REVIEW[게임id] = function(d){ return {weak:'약한 유형', hint:'힌트'} } 를 정하면 결과 카드에 함께 보인다.
// 만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지
(function () {
  if (window.__gamefx) return; window.__gamefx = 1;
  if (!/[?&]solo=1/.test(location.search)) return;
  let tries = 0;
  (function wait() {   /* 게임 판은 장면이 만들어진 뒤에 생기므로 잠시 기다린다 */
    /* 학생에게 보낸 장면이 게임 장면일 때만 판을 꺼낸다. 문서 전체에서 찾으면 실험 장면을 보내도 게임판이 화면을 덮는다(2026-12-26). */
    const sc = document.querySelector('.scene.active');
    if (sc && !sc.querySelector('[data-game]')) return;
    const r = sc && sc.querySelector('.gm[data-game]');
    if (r && r.querySelector('.gst') && r.querySelector('.gside')) return go(r);
    if (++tries < 80) setTimeout(wait, 150);
  })();
  function go(root) {
  const stage = root.querySelector('.gst'), side = root.querySelector('.gside');
  const cs = getComputedStyle(stage);
  const SW = stage.offsetWidth || parseFloat(cs.width) || 1100, SH = stage.offsetHeight || parseFloat(cs.height) || 619;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 1) 판 꺼내기: 화면 전체를 덮는 자리로 옮기고, 판은 배율만 바꿔 화면에 맞춘다 */
  const css = document.createElement('style');
  css.textContent =
    '.gm.gfull{position:fixed!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;transform:none!important;z-index:9000;margin:0;padding:8px;box-sizing:border-box;background:#0b0b0d;display:flex;flex-direction:column;gap:8px;align-items:stretch;overflow:hidden}' +
    '.gm.gfull.grow{flex-direction:row;align-items:flex-start}' +
    '.gm.gfull .gwrap{position:relative;flex:none;margin:0 auto}.gm.gfull.grow .gwrap{margin:0}' +
    '.gm.gfull .gst{position:absolute;left:0;top:0;transform-origin:0 0;width:' + SW + 'px;height:' + SH + 'px}' +
    '.gm.gfull .gside{flex:1;min-width:0;min-height:0;max-height:none;overflow:auto;gap:10px 18px;padding:2px 4px}' +
    /* 옆으로 놓일 때 조작 칸 높이를 화면에 맞춰야 손가락으로 내릴 수 있다 */
    '.gm.gfull.grow .gside{align-self:stretch;height:auto!important;min-height:0!important;touch-action:pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}' +
    '.gm.gfull:not(.grow) .gside{flex-direction:row;flex-wrap:wrap;align-content:flex-start;align-items:center}' +
    '.gm.gfull:not(.grow) .ghow,.gm.gfull:not(.grow) .gnote{flex:1 1 100%}' +
    '.gm.gfull:not(.grow) .gctl{flex:1 1 auto}.gm.gfull:not(.grow) .gmsg{flex:1 1 220px}' +
    '.gm.gfull.playing .gnote{display:none}.gm.gfull.playing .ghow{display:none}' +
    '.gm.gfull .gside,.gm.gfull .gside *{font-size:22px!important}.gm.gfull .gside .gnote{font-size:20px!important}' +
    '.gm.gfull .gb{min-height:56px!important;padding:8px 22px!important;font-size:22px!important}' +
    '.gm.gfull .gside .val{font-size:28px!important}.gm.gfull .gside textarea{font-size:22px!important;min-height:96px}' +
    '@media (max-height:520px){.gm.gfull .gside,.gm.gfull .gside *{font-size:17px!important}.gm.gfull .gside .gnote{font-size:15px!important}.gm.gfull .gb{min-height:44px!important;padding:6px 14px!important;font-size:17px!important}.gm.gfull .gside .val{font-size:21px!important}}' +
    '.gm.gfull .gres:not(:empty){position:fixed;left:50%;top:max(10px,4vh);transform:translateX(-50%);width:min(800px,94vw);max-height:92vh;overflow:auto;z-index:9100;background:#1c1c1f;border:2px solid #3a3a3f;border-radius:22px;padding:20px 24px;box-shadow:0 0 0 200vmax rgba(0,0,0,.74)}' +
    '.gm.gfull .gres .gcard{display:grid;gap:10px;margin:10px 0 12px}' +
    '.gm.gfull .gres .gcard>div{background:#2a2a2e;border-radius:14px;padding:10px 14px;line-height:1.4}' +
    '.gm.gfull .gres .gcard small{display:block;color:#a1a1a8;font-weight:700;font-size:17px!important;margin-bottom:2px}' +
    '.gm.gfull .gres .gcard .up{color:#30d158;font-weight:800}.gm.gfull .gres .gcard .dn{color:#ffb067;font-weight:800}.gm.gfull .gres .gcard .eq{color:#9ac8ff;font-weight:800}' +
    'html.gamefull,html.gamefull body{overflow:hidden;background:#0b0b0d}html.gamefull #stage{visibility:hidden}';
  document.head.appendChild(css);
  const wrap = document.createElement('div'); wrap.className = 'gwrap';
  root.insertBefore(wrap, stage); wrap.appendChild(stage);
  document.body.appendChild(root); root.classList.add('gfull');
  document.documentElement.classList.add('gamefull');

  let ownResize = false;
  function layout() {
    const vw = innerWidth, vh = innerHeight, pad = 8;
    const sA = Math.min((vw - 2 * pad) / SW, (vh - 2 * pad - 168) / SH);   /* 판 위 · 조작 칸 아래 */
    const sB = Math.min((vw - 2 * pad - 330) / SW, (vh - 2 * pad) / SH);   /* 판 왼쪽 · 조작 칸 오른쪽 */
    const row = sB > sA * 1.12, s = Math.max(0.2, Math.min(1.7, row ? sB : sA));
    root.classList.toggle('grow', row);
    wrap.style.width = Math.round(SW * s) + 'px'; wrap.style.height = Math.round(SH * s) + 'px';
    stage.style.transform = 'scale(' + s.toFixed(4) + ')';
    ownResize = true; dispatchEvent(new Event('resize')); ownResize = false;   /* 게임이 선명하게 다시 그리게 */
  }
  addEventListener('resize', () => { if (!ownResize) layout(); });
  layout();
  setTimeout(layout, 300);

  /* 2) 결과 카드 */
  let last = null;   /* 방금 끝난 판: {game, v, low, txt} */
  try {
    const P = window.parent;
    if (P && P !== window) { const pm = P.postMessage; P.postMessage = function (o, t) { try { if (o && o.type === 'game') last = o; } catch (e) {} return pm.call(P, o, t); }; }
  } catch (e) {}
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const res = side.querySelector('.gres');
  let busy = false;
  function card() {
    if (busy || !res.innerHTML.trim() || res.querySelector('.gcard')) return;
    if (!last) {   /* 부모 창이 없을 때(따로 열었을 때)는 화면 글에서 기록을 읽는다 */
      const t0 = ((res.firstElementChild || {}).textContent || '').replace(/^\s*내 기록\s*/, '').trim(), m = t0.match(/-?\d+(\.\d+)?/);
      if (!m) return; last = { game: root.dataset.game || 'g', v: parseFloat(m[0]), low: /초|시간/.test(t0) && !/점/.test(t0), txt: t0 };
    }
    busy = true;
    const d = last, key = 'gbest:' + location.pathname.replace(/^.*\/(g\d\/[a-z0-9]+)\/.*$/, '$1') + ':' + d.game;
    const prev = lsGet(key), low = !!d.low;
    let grow = '', next = '';
    if (!prev) { grow = '<span class="eq">첫 기록이에요!</span> 이 기록이 내 출발점이에요.'; next = '방금 기록 <b>' + esc(d.txt) + '</b>을(를) 넘어 보기'; lsSet(key, { v: d.v, txt: d.txt }); }
    else {
      const diff = low ? prev.v - d.v : d.v - prev.v;
      if (diff > 0) { grow = '<span class="up">▲ 좋아졌어요!</span> 지난 최고 ' + esc(prev.txt) + ' → 이번 ' + esc(d.txt); next = '이번 기록 <b>' + esc(d.txt) + '</b>보다 더 좋게'; lsSet(key, { v: d.v, txt: d.txt }); }
      else if (diff < 0) { grow = '<span class="dn">지난 최고가 더 좋아요.</span> 지난 최고 ' + esc(prev.txt) + ' · 이번 ' + esc(d.txt); next = '지난 최고 <b>' + esc(prev.txt) + '</b> 넘어 보기'; }
      else { grow = '<span class="eq">지난 최고와 같아요.</span> ' + esc(prev.txt); next = '지난 최고 <b>' + esc(prev.txt) + '</b>보다 한 걸음 더'; }
    }
    let rv = null; try { const f = window.GAME_REVIEW && window.GAME_REVIEW[d.game]; if (f) rv = f(d); } catch (e) {}
    const note = (side.querySelector('.gnote') || {}).textContent || '';
    const hint = (rv && rv.hint) || note;
    const html = '<div class="gcard"><div><small>나의 성장</small>' + grow + '</div>' +
      (rv && rv.weak ? '<div><small>약한 유형</small>' + esc(rv.weak) + '</div>' : '') +
      (hint ? '<div><small>힌트</small>' + esc(hint) + '</div>' : '') +
      '<div><small>다음 목표</small>' + next + '</div></div>';
    const first = res.querySelector('.mute');
    if (first) first.insertAdjacentHTML('afterend', html); else res.insertAdjacentHTML('afterbegin', html);
    busy = false; last = null;
  }
  new MutationObserver(() => { if (!res.innerHTML.trim()) root.classList.remove('playing'); card(); }).observe(res, { childList: true });
  side.addEventListener('click', (e) => { if (e.target.closest('.gctl') && !res.innerHTML.trim()) root.classList.add('playing'); });
  }
})();
