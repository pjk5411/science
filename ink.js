// 판서 공통 파일 (모든 차시가 함께 씀, 2026-12-11)
// - 예전에는 차시 파일마다 판서 코드가 따로 들어 있었다. 이제 이 파일 하나만 고치면 모든 차시가 같이 바뀐다.
// - 각 차시 파일에는 window.INK 를 부르는 짧은 연결만 남아 있다(장면 바뀜·넘기기 막기·지우기 단추·단축키).
// - 차시 파일이 따로 부르고(<script type="module" src="../../ink.js">), live-tv.js 도 부른다.
//   인터넷이 막혀 live-tv.js 가 안 떠도 판서는 된다. 같은 주소라 한 번만 실행된다.
//
// 도구 메뉴 위쪽: 아이콘 8개(레이저·펜·형광펜·선·화살표·도형·도장·지우개). 아이콘을 고르면 그 도구에 맞는 줄만 펼쳐진다.
//   펜: 색(빨강·파랑·초록·검정·흰색, 색 이름도 씀)·굵기 / 형광펜: 반투명 색·굵기 / 선·화살표: 색·굵기·실선·점선(거의 수평·수직이면 맞춤)
//   도형: 동그라미·네모 / 도장: ★(같은 자리를 다시 누르면 ★★·★★★)·✓·?·!·물결 밑줄 / 지우개: 문지르면 한 획씩, 되돌리기, 모두 지우기
// 그린 것은 장면마다 따로 남는다(앞 장면으로 돌아가면 다시 보임). 차시 화면을 닫으면 지워진다. 레이저는 손을 떼면 1초 뒤 사라진다.
// 화이트 판서: 수업 화면 위를 흰 판으로 덮고 여러 쪽에 쓴다(바탕: 흰 판·칠판·모눈·줄). 「수업으로」를 누르면 돌아가고, 다시 열면 그대로 있다.
// 도구를 고른 동안: 메뉴는 그리기 줄(아이콘·색·굵기)만 작게 남아 그리는 동안 닫히지 않는다(선생님 요청 2026-12-11). 나머지 메뉴는 「☰ 메뉴」로 펼침.
//   메뉴를 닫으려면 「도구」 단추를 다시 누르거나 「그리기 끄기」. 화면을 눌러도 쪽이 넘어가지 않고 그리기만 된다(넘기기는 리모컨·방향키·쪽수 버튼).
//   메뉴를 닫은 채 그리는 중이면 도구 단추 위 × 로 끈다.
// 손가락으로 그리기: 자동/켬/끔 (자동 = 최근 5분 안에 펜을 썼으면 손가락은 안 그림, 손바닥 방지).
// 단축키: L 레이저 · P 펜 · G 형광펜 · E 지우개 · Z 되돌리기 · C 모두 지우기 · D 화이트 판서 · Esc 도구 끄기
// 단독 모드(?only=sim|game|ox|quiz)는 공통 파일 only.js 가 맡는다 (모든 차시가 ink.js 를 함께 부름 · 2026-12-28). 없으면 아무 일도 없음.
import './only.js?v=20261228b';
(function () {
  'use strict';
  if (window.INK) return;
  var d = document;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  var stage = $('#stage'), cv = $('#ink');
  if (!stage || !cv) return;
  var cx = cv.getContext('2d');
  var FONT = "'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";

  /* ---------------- 설정 ---------------- */
  var PEN = [['#e0201c', '빨강'], ['#1a73e8', '파랑'], ['#1e8e3e', '초록'], ['#1d1d1f', '검정'], ['#ffffff', '흰색']];
  var HL = [['#ffe600', '노랑'], ['#5cff5c', '연두'], ['#ff6fcf', '분홍'], ['#4fd2ff', '하늘']];
  var WID = { pen: [4, 7, 12], hl: [18, 28, 42] };
  var NAME = { laser: '레이저', pen: '펜', hl: '형광펜', line: '선', arrow: '화살표', shape: '도형', stamp: '도장', erase: '지우개' };
  var SHORT = { laser: '레이저', pen: '펜', hl: '형광', line: '선', arrow: '화살표', shape: '도형', stamp: '도장', erase: '지우개' };
  var pref = { col: 0, hcol: 0, w: 1, hw: 1, dash: 0, shape: 'o', stamp: 'star' };
  try { var sv = JSON.parse(ls('inkPref') || '{}'); for (var kk in sv) if (kk in pref) pref[kk] = sv[kk]; } catch (e) {}
  function save() { ls('inkPref', JSON.stringify(pref)); }
  function penCol() { return (PEN[pref.col] || PEN[0])[0]; }
  function hlCol() { return (HL[pref.hcol] || HL[0])[0]; }

  /* ---------------- 상태 ---------------- */
  var more = false, tool = '', laser = [], drawing = null, swallow = false, raf = 0;
  var pages = {}, key = 's0', lessonKey = 's0', boardOn = false, bpage = 0, bcount = 1, bbg = ls('inkBg') || 'white';
  function page(k) { k = k || key; return pages[k] || (pages[k] = { items: [], undo: [] }); }

  /* ---------------- 손가락으로 그리기 ---------------- */
  var FIVE_MIN = 5 * 60 * 1000, penT = 0, fmode = ls('fset2') || 'auto';
  if (fmode !== 'auto' && fmode !== 'on' && fmode !== 'off') fmode = 'auto';
  function penRecent() { return Date.now() - penT < FIVE_MIN; }
  function fingerOK() { return fmode === 'on' || (fmode === 'auto' && !penRecent()); }

  function pt(e) { var r = stage.getBoundingClientRect(), k = r.width / 1920 || 1; return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  /* 거의 수평·수직이면 딱 맞춤 (7° 안) */
  function snap(a, b) {
    var ang = Math.abs(Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI);
    if (ang < 7 || ang > 173) return { x: b.x, y: a.y };
    if (Math.abs(ang - 90) < 7) return { x: a.x, y: b.y };
    return b;
  }

  /* ---------------- 그리기 ---------------- */
  function smooth(p) {
    cx.beginPath(); cx.moveTo(p[0].x, p[0].y);
    if (p.length === 1) { cx.lineTo(p[0].x + .1, p[0].y); return; }
    for (var i = 1; i < p.length - 1; i++) cx.quadraticCurveTo(p[i].x, p[i].y, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2);
    cx.lineTo(p[p.length - 1].x, p[p.length - 1].y);
  }
  function wavePts(a, b, w) {
    var L = dist(a, b), out = []; if (L < 1) return [a];
    var ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, A = Math.max(6, w * 1.2), lam = Math.max(20, w * 3.4);
    for (var s = 0; s <= L; s += 3) { var o = A * Math.sin(2 * Math.PI * s / lam); out.push({ x: a.x + ux * s - uy * o, y: a.y + uy * s + ux * o }); }
    return out;
  }
  function star(x, y, R) {
    cx.beginPath();
    for (var i = 0; i < 10; i++) { var r = i % 2 ? R * .43 : R, t = -Math.PI / 2 + i * Math.PI / 5; cx.lineTo(x + r * Math.cos(t), y + r * Math.sin(t)); }
    cx.closePath(); cx.fill();
  }
  function rrect(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r);
    cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath();
  }
  var STAMP_S = 74;
  function drawItem(it, now) {
    cx.save(); cx.globalAlpha = 1; cx.strokeStyle = cx.fillStyle = it.c; cx.lineWidth = it.w || 6; cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (it.t === 'pen') { smooth(it.p); cx.stroke(); }
    else if (it.t === 'hl') { cx.globalAlpha = .38; smooth(it.p); cx.stroke(); }
    else if (it.t === 'line' || it.t === 'arrow') {
      var a = it.a, b = it.b, L = dist(a, b);
      if (it.dash) cx.setLineDash([it.w * 1.4, it.w * 2.4]);
      if (it.t === 'line' || L < 2) { cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      else { /* 화살표 머리: 길이 = max(10, 굵기×2.3), 선 길이의 42 % 이하, 양쪽 폭은 길이의 절반씩 (수업 화면 규칙과 같음) */
        var ux = (b.x - a.x) / L, uy = (b.y - a.y) / L, h = Math.min(L * .42, Math.max(10, it.w * 2.3)), hw = h * .5, bx = b.x - ux * h, by = b.y - uy * h;
        cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(bx + ux, by + uy); cx.stroke(); cx.setLineDash([]);
        cx.beginPath(); cx.moveTo(b.x, b.y); cx.lineTo(bx - uy * hw, by + ux * hw); cx.lineTo(bx + uy * hw, by - ux * hw); cx.closePath(); cx.fill();
      }
    }
    else if (it.t === 'shape') {
      var x0 = Math.min(it.a.x, it.b.x), y0 = Math.min(it.a.y, it.b.y), ww = Math.abs(it.b.x - it.a.x), hh = Math.abs(it.b.y - it.a.y);
      if (it.k === 'o') { cx.beginPath(); cx.ellipse(x0 + ww / 2, y0 + hh / 2, Math.max(1, ww / 2), Math.max(1, hh / 2), 0, 0, 6.2832); cx.stroke(); }
      else { rrect(x0, y0, ww, hh, 10); cx.stroke(); }
    }
    else if (it.t === 'wave') { smooth(wavePts(it.a, it.b, it.w)); cx.stroke(); }
    else if (it.t === 'stamp') {
      var t = (now - it.born) / 260, sc = t < 1 ? 1 + .55 * (1 - t) * (1 - t) : 1;   /* 찍힐 때 톡 튐 */
      cx.globalAlpha = Math.min(1, Math.max(0, t * 3 + .2));
      cx.translate(it.x, it.y); cx.scale(sc, sc);
      var S = STAMP_S;
      if (it.k === 'star') { var n = it.n || 1; for (var i = 0; i < n; i++) star((i - (n - 1) / 2) * S * .92, 0, S / 2); }
      else if (it.k === 'check') { cx.lineWidth = S * .14; cx.beginPath(); cx.moveTo(-S * .36, 0); cx.lineTo(-S * .1, S * .28); cx.lineTo(S * .4, -S * .32); cx.stroke(); }
      else { cx.font = '800 ' + Math.round(S * 1.05) + 'px ' + FONT; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(it.k === 'q' ? '?' : '!', 0, S * .04); }
    }
    cx.restore();
    return it.t === 'stamp' && now - it.born < 300;
  }
  function redraw() {
    var now = performance.now(), anim = false;
    cx.clearRect(0, 0, 1920, 1080); cx.lineCap = 'round'; cx.lineJoin = 'round';
    page().items.forEach(function (it) { if (drawItem(it, now)) anim = true; });
    laser = laser.filter(function (s) { return !s.end || now - s.end < 1000; });
    laser.forEach(function (s) {
      var a = s.end ? 1 - (now - s.end) / 1000 : 1; cx.globalAlpha = a; cx.strokeStyle = '#ff453a'; cx.lineWidth = 10;
      cx.beginPath(); cx.moveTo(s.pts[0].x, s.pts[0].y); for (var i = 1; i < s.pts.length; i++) cx.lineTo(s.pts[i].x, s.pts[i].y);
      if (s.pts.length === 1) cx.lineTo(s.pts[0].x + .1, s.pts[0].y); cx.stroke();
      var p = s.pts[s.pts.length - 1]; cx.fillStyle = '#ff453a'; cx.beginPath(); cx.arc(p.x, p.y, 16, 0, 6.283); cx.fill();
    });
    cx.globalAlpha = 1;
    if (drawing || laser.length || anim) raf = requestAnimationFrame(redraw); else raf = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(redraw); }

  /* ---------------- 지우개: 문지른 곳에 닿은 획을 지움 ---------------- */
  function hitPts(it) {
    if (it._hp) return it._hp;
    var out = [];
    function seg(a, b) { var L = dist(a, b), n = Math.max(1, Math.ceil(L / 6)); for (var i = 0; i <= n; i++) out.push({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n }); }
    if (it.t === 'pen' || it.t === 'hl') { if (it.p.length === 1) out.push(it.p[0]); for (var k = 1; k < it.p.length; k++) seg(it.p[k - 1], it.p[k]); }
    else if (it.t === 'line' || it.t === 'arrow') seg(it.a, it.b);
    else if (it.t === 'wave') out = wavePts(it.a, it.b, it.w);
    else if (it.t === 'shape') {
      var x0 = Math.min(it.a.x, it.b.x), y0 = Math.min(it.a.y, it.b.y), x1 = Math.max(it.a.x, it.b.x), y1 = Math.max(it.a.y, it.b.y);
      if (it.k === 'o') for (var i = 0; i < 72; i++) { var t = i / 72 * 6.2832; out.push({ x: (x0 + x1) / 2 + (x1 - x0) / 2 * Math.cos(t), y: (y0 + y1) / 2 + (y1 - y0) / 2 * Math.sin(t) }); }
      else { seg({ x: x0, y: y0 }, { x: x1, y: y0 }); seg({ x: x1, y: y0 }, { x: x1, y: y1 }); seg({ x: x1, y: y1 }, { x: x0, y: y1 }); seg({ x: x0, y: y1 }, { x: x0, y: y0 }); }
    }
    else if (it.t === 'stamp') { var n = it.k === 'star' ? (it.n || 1) : 1; for (var j = 0; j < n; j++) out.push({ x: it.x + (j - (n - 1) / 2) * STAMP_S * .92, y: it.y }); }
    it._hp = out;
    return out;
  }
  function eraseAt(q, got) {
    var P = page();
    for (var i = P.items.length - 1; i >= 0; i--) {
      var it = P.items[i], r = 26 + (it.t === 'stamp' ? STAMP_S * .45 : (it.w || 6) / 2), hp = hitPts(it);
      for (var j = 0; j < hp.length; j++) if (Math.abs(hp[j].x - q.x) < r && Math.abs(hp[j].y - q.y) < r && dist(hp[j], q) < r) { got.push([i, it]); P.items.splice(i, 1); break; }
    }
  }

  /* ---------------- 되돌리기·모두 지우기 (장면마다 따로) ---------------- */
  function undo() {
    var P = page(), u = P.undo.pop(); if (!u) return;
    if (u.op === 'add') { var i = P.items.indexOf(u.it); if (i >= 0) P.items.splice(i, 1); }
    else if (u.op === 'del') u.list.forEach(function (e) { P.items.splice(Math.min(e[0], P.items.length), 0, e[1]); });
    else if (u.op === 'clr') P.items = u.items.concat(P.items);
    else if (u.op === 'up') { u.it.n = u.prev; u.it._hp = null; }
    redraw();
  }
  function clearAll() { var P = page(); if (P.items.length) P.undo.push({ op: 'clr', items: P.items }); P.items = []; laser = []; drawing = null; redraw(); }

  /* ---------------- 도구 메뉴 ---------------- */
  var ICON = {
    laser: '<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    pen: '<path d="M4 20l1.2-4.6L16 4.6a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M14.5 6l3.5 3.5"/>',
    hl: '<path d="M9 15l-3 5h7l1-2"/><path d="M8.5 14.5l8-10.5 4 3-8 10.5z" fill="currentColor" fill-opacity=".35"/>',
    line: '<path d="M4 19L20 5"/><circle cx="4" cy="19" r="1.6" fill="currentColor"/><circle cx="20" cy="5" r="1.6" fill="currentColor"/>',
    arrow: '<path d="M4 20L18 6"/><path d="M10 5.5h8.5V14"/>',
    shape: '<circle cx="9" cy="10" r="6"/><rect x="11" y="11" width="10" height="9" rx="1.5"/>',
    stamp: '<path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor" fill-opacity=".25"/>',
    erase: '<path d="M8.5 20H20"/><path d="M3.8 14.6L13.6 4.8a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8L10.4 20H8.6l-4.8-4.6a.6.6 0 0 1 0-.8z"/><path d="M8 10.5l5.5 5.5"/>'
  };
  var ORDER = ['laser', 'pen', 'hl', 'line', 'arrow', 'shape', 'stamp', 'erase'];
  var tools = $('#tools'), toolbtn = $('#toolbtn'), opt = null, xbtn = null, wbBtn = null;

  var st = el('style');
  st.textContent =
    '#tools .inkbox{display:flex;flex-direction:column;gap:6px;grid-column:1/-1}' +
    '#tools .inkg{display:grid;grid-template-columns:repeat(auto-fill,minmax(48px,1fr));gap:3px}' +
    '#tools .inkg button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 0 4px;text-align:center;font-size:11px;line-height:1.15;border-radius:10px;color:#f5f5f7}' +
    '#tools .inkg button.on{background:#2997ff;color:#000;font-weight:700}' +
    '#tools .inkg svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '#tools .inko{display:flex;flex-direction:column;gap:5px;background:rgba(255,255,255,.07);border-radius:12px;padding:6px}' +
    '#tools .inko:empty{display:none}' +
    '#tools .inkr{display:flex;gap:3px}' +
    '#tools .inkr button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 0 4px;text-align:center;font-size:11px;line-height:1.15;border-radius:9px;color:#f5f5f7}' +
    '#tools .inkr button.on{background:#2997ff;color:#000;font-weight:700}' +
    '#tools .inkr i{display:block;width:18px;height:18px;border-radius:50%;box-shadow:0 0 0 1.5px rgba(255,255,255,.55)}' +
    '#tools .inkr .wb{display:flex;align-items:center;height:18px}#tools .inkr b{display:block;width:26px;border-radius:9px;background:currentColor}' +
    '#tools .inkr .gl{font-size:19px;line-height:20px;font-weight:800;font-style:normal}' +
    '#tools .inkr.wide button{flex-direction:row;justify-content:center;gap:5px;font-size:13px;padding:8px 0}' +
    '#tools .inkf{display:none;gap:4px}#tools.inkmode .inkf{display:flex}' +
    '#tools .inkf button{flex:1;min-width:0;text-align:center;font-size:13px;padding:7px 0;border-radius:9px;background:rgba(255,255,255,.1);color:#f5f5f7}' +
    '#tools.inkmode>:not(.inkbox){display:none!important}' +
    '#tools .inkn{font-size:12px;line-height:1.4;color:#a1a1a6;padding:0 4px;word-break:keep-all}' +
    '#inkx{position:fixed;right:26px;bottom:84px;width:40px;height:40px;padding:0;border-radius:50%;border:0;background:rgba(60,60,64,.85);color:#fff;font:inherit;font-size:22px;line-height:40px;text-align:center;z-index:31;display:none;cursor:pointer}' +
    'body.tool #inkx{display:block}body.tool #tools:not(.hide)~#inkx{display:none}' +
    '.solo #inkx,.solo #wbbar,.solo #wbd{display:none!important}' +
    '#wbd{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:19;display:none;background:#fff}' +
    'body.wb #wbd{display:block}' +
    '#wbd.bg-green{background:#1f4a3a}' +
    '#wbd.bg-grid{background-color:#fff;background-image:linear-gradient(rgba(26,115,232,.18) 2px,transparent 2px),linear-gradient(90deg,rgba(26,115,232,.18) 2px,transparent 2px);background-size:60px 60px}' +
    '#wbd.bg-lines{background-color:#fff;background-image:linear-gradient(transparent 78px,rgba(26,115,232,.28) 78px,rgba(26,115,232,.28) 80px);background-size:100% 80px}' +
    '#wbbar{position:fixed;left:50%;top:12px;transform:translateX(-50%);display:none;align-items:center;gap:4px;padding:5px;border-radius:24px;background:rgba(30,30,32,.92);z-index:32;white-space:nowrap}' +
    'body.wb #wbbar{display:flex}' +
    '#wbbar button{border:0;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:15px;height:38px;min-width:38px;padding:0 12px;border-radius:19px;cursor:pointer}' +
    '#wbbar button:disabled{opacity:.35}#wbbar .pn{min-width:54px;text-align:center;color:#fff;font-size:15px;font-weight:600}' +
    '#wbbar .back{background:#2997ff;color:#000;font-weight:700}' +
    /* 키가 낮은 화면(폰 가로): 도구 줄을 옆으로 붙여 메뉴가 짧아지게 */
    '@media (max-height:560px){#tools .inko{flex-direction:row;flex-wrap:wrap}#tools .inkr{flex:1 1 180px}#tools .inkn{flex:1 1 100%}' +
    '#tools .inkr button{padding:4px 0 3px;gap:2px}#tools .inkr i{width:15px;height:15px}#tools .inkr .wb{height:15px}#tools .inkr .gl{font-size:16px;line-height:17px}#tools .inkr.wide button{padding:6px 0}#tools .inkg button{padding:4px 0 3px}body.tool #tools .note{display:none}}' +
    '@media (max-width:560px){#wbbar button{font-size:13px;padding:0 9px;height:34px;min-width:34px}#wbbar .pn{min-width:44px;font-size:13px}}';
  d.head.appendChild(st);

  if (tools) {
    /* 예전 단추(레이저·빨간 펜·한 획 지우기·모두 지우기)는 아이콘 줄로 바꾼다 */
    $$('[data-t],[data-act="undo"],[data-act="clear"]', tools).forEach(function (b) { b.parentNode.removeChild(b); });
    var box = el('div', 'inkbox'), g = el('div', 'inkg');
    ORDER.forEach(function (t) {
      var b = el('button', '', '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[t] + '</svg><span>' + SHORT[t] + '</span>');
      b.type = 'button'; b.setAttribute('data-ink', 'tool'); b.setAttribute('data-k', t); b.title = NAME[t]; b.setAttribute('aria-label', NAME[t]); g.appendChild(b);
    });
    opt = el('div', 'inko');
    var foot = el('div', 'inkf', '<button type="button" data-ink="more">\u2630 메뉴</button><button type="button" data-ink="off">\u00d7 그리기 끄기</button>');
    box.appendChild(g); box.appendChild(opt); box.appendChild(foot);
    tools.insertBefore(box, tools.firstChild);
    /* 화이트 판서: 전체 화면 다음 */
    wbBtn = el('button', '', '화이트 판서 (D)'); wbBtn.type = 'button'; wbBtn.setAttribute('data-ink', 'board');
    var fsb = $('[data-act="fs"]', tools); if (fsb) fsb.parentNode.insertBefore(wbBtn, fsb.nextSibling); else tools.appendChild(wbBtn);
    var row = $('.row', tools);
    if (row && !$('.note', tools)) {
      var note = el('div', 'note'); note.textContent = '자동: 펜을 쓰면 5분 동안은 손가락이 안 그려져요 (손바닥 방지)';
      row.parentNode.insertBefore(note, row.nextSibling);
    }
    xbtn = el('button', 'ui', '×'); xbtn.id = 'inkx'; xbtn.type = 'button'; xbtn.setAttribute('data-ink', 'x'); xbtn.setAttribute('aria-label', '그리기 도구 끄기');
    tools.parentNode.insertBefore(xbtn, tools.nextSibling);
  }
  /* 도움말의 판서 단축키 줄 */
  var help = $('#help');
  if (help) help.innerHTML = help.innerHTML.replace(/<b>L<\/b>레이저[\s\S]*?<br>/,
    '<b>L</b>레이저 &nbsp; <b>P</b>펜 &nbsp; <b>G</b>형광펜 &nbsp; <b>E</b>지우개 &nbsp; <b>Z</b>되돌리기 &nbsp; <b>C</b>모두 지우기 &nbsp; <b>D</b>화이트 판서<br>');

  function chip(attr, val, on, inner, label) { return '<button type="button" data-ink="' + attr + '" data-v="' + val + '"' + (on ? ' class="on"' : '') + ' aria-label="' + label + '">' + inner + '</button>'; }
  function colorRow(list, cur, attr) { return '<div class="inkr">' + list.map(function (c, i) { return chip(attr, i, i === cur, '<i style="background:' + c[0] + '"></i>' + c[1], c[1]); }).join('') + '</div>'; }
  function widthRow(attr, cur, ws) {
    var nm = ['가늘게', '보통', '굵게'], hp = ws[2] > 20 ? [5, 9, 14] : [3, 6, 10];
    return '<div class="inkr">' + ws.map(function (w, i) { return chip(attr, i, i === cur, '<span class="wb"><b style="height:' + hp[i] + 'px"></b></span>' + nm[i], nm[i]); }).join('') + '</div>';
  }
  function paintOpt() {
    if (!opt) return;
    var h = '';
    if (tool === 'pen') h = colorRow(PEN, pref.col, 'col') + widthRow('w', pref.w, WID.pen);
    else if (tool === 'hl') h = colorRow(HL, pref.hcol, 'hcol') + widthRow('hw', pref.hw, WID.hl);
    else if (tool === 'line' || tool === 'arrow') h = colorRow(PEN, pref.col, 'col') + widthRow('w', pref.w, WID.pen) +
      '<div class="inkr wide">' + chip('dash', 0, !pref.dash, '실선', '실선') + chip('dash', 1, !!pref.dash, '점선', '점선') + '</div>';
    else if (tool === 'shape') h = '<div class="inkr wide">' + chip('shape', 'o', pref.shape === 'o', '동그라미', '동그라미') + chip('shape', 'r', pref.shape === 'r', '네모', '네모') + '</div>' +
      colorRow(PEN, pref.col, 'col') + widthRow('w', pref.w, WID.pen);
    else if (tool === 'stamp') h = '<div class="inkr">' + [['star', '★', '별'], ['check', '✓', '체크'], ['q', '?', '물음'], ['ex', '!', '느낌'], ['wave', '〰', '밑줄']].map(function (s) {
      return chip('stamp', s[0], pref.stamp === s[0], '<span class="gl">' + s[1] + '</span>' + s[2], s[2]); }).join('') + '</div>' +
      colorRow(PEN, pref.col, 'col') + '<div class="inkn">★는 같은 자리를 다시 누르면 ★★, ★★★가 돼요. 밑줄은 끌어서 그어요.</div>';
    else if (tool === 'erase') h = '<div class="inkr wide">' + chip('do', 'undo', false, '↶ 되돌리기', '되돌리기') + chip('do', 'clear', false, '모두 지우기', '모두 지우기') + '</div>' +
      '<div class="inkn">그은 것을 문지르면 한 획씩 지워져요.</div>';
    opt.innerHTML = h;
  }
  function curColor() { return tool === 'hl' ? hlCol() : tool === 'laser' ? '#ff453a' : tool === 'erase' ? '' : penCol(); }
  function paintTools() {
    $$('#tools [data-ink="tool"]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === tool); });
    if (toolbtn) {
      toolbtn.textContent = tool ? SHORT[tool] : '도구'; toolbtn.classList.toggle('act', !!tool);
      var c = tool && curColor(); toolbtn.style.boxShadow = c ? 'inset 0 0 0 4px ' + c : '';
    }
    if (wbBtn) wbBtn.classList.toggle('on', boardOn);
    if (tools) tools.classList.toggle('inkmode', !!tool && !more);
    paintOpt();
  }
  function setTool(t) { tool = (tool === t) ? '' : t; more = false; d.body.classList.toggle('tool', !!tool); paintTools(); }
  function paintF() { $$('#tools [data-f]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-f') === fmode); }); }

  if (tools) tools.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ink],[data-f]'); if (!b) return;
    if (b.hasAttribute('data-f')) { fmode = b.getAttribute('data-f'); ls('fset2', fmode); paintF(); b.blur(); return; }
    var a = b.getAttribute('data-ink'), v = b.getAttribute('data-v');
    if (a === 'tool') { setTool(b.getAttribute('data-k')); if (!tool) tools.classList.add('hide'); }   /* 도구를 고른 동안 메뉴는 열린 채 */
    else if (a === 'more') { more = true; paintTools(); }
    else if (a === 'off') { if (tool) setTool(tool); tools.classList.add('hide'); }
    else if (a === 'board') { board(!boardOn); tools.classList.add('hide'); }
    else if (a === 'do') { if (v === 'undo') undo(); else clearAll(); }
    else if (a === 'col' || a === 'hcol' || a === 'w' || a === 'hw' || a === 'dash') { pref[a] = +v; save(); paintTools(); }
    else if (a === 'shape' || a === 'stamp') { pref[a] = v; save(); paintTools(); }
    if (b.blur) b.blur();
  });
  if (toolbtn) toolbtn.addEventListener('click', function () { more = false; setTimeout(paintTools, 0); });   /* 메뉴를 다시 열면 그리기 줄만 */
  if (xbtn) xbtn.addEventListener('click', function (e) { e.stopPropagation(); if (tool) setTool(tool); });
  paintF(); paintTools();

  /* ---------------- 화이트 판서 ---------------- */
  var wbd = el('div', 'nonav'); wbd.id = 'wbd'; stage.insertBefore(wbd, cv);
  var bar = el('div', 'ui'); bar.id = 'wbbar';
  bar.innerHTML = '<button type="button" data-wb="prev" aria-label="앞 쪽">◀</button><span class="pn"></span><button type="button" data-wb="next" aria-label="다음 쪽">▶</button>' +
    '<button type="button" data-wb="add">+ 새 쪽</button><button type="button" data-wb="bg"></button><button type="button" data-wb="back" class="back">수업으로</button>';
  d.body.appendChild(bar);
  var BG = [['white', '흰 판'], ['green', '칠판'], ['grid', '모눈'], ['lines', '줄']];
  function fitColor() {   /* 칠판에 검정 펜·흰 판에 흰 펜이면 보이는 색으로 */
    if (bbg === 'green' && pref.col === 3) { pref.col = 4; save(); }
    if (bbg !== 'green' && pref.col === 4) { pref.col = 3; save(); }
  }
  function paintBoard() {
    wbd.className = 'nonav' + (bbg !== 'white' ? ' bg-' + bbg : '');
    bar.querySelector('.pn').textContent = (bpage + 1) + ' / ' + bcount;
    bar.querySelector('[data-wb="prev"]').disabled = bpage === 0; bar.querySelector('[data-wb="next"]').disabled = bpage >= bcount - 1;
    var nm = BG.filter(function (x) { return x[0] === bbg; })[0] || BG[0]; bar.querySelector('[data-wb="bg"]').textContent = '바탕: ' + nm[1];
  }
  function board(on) {
    if (on === boardOn) return;
    boardOn = on; laser = []; drawing = null;
    if (on) { key = 'wb' + bpage; fitColor(); if (!tool || tool === 'laser') { tool = ''; setTool('pen'); } }
    else key = lessonKey;
    d.body.classList.toggle('wb', on); paintBoard(); paintTools(); redraw();
  }
  function goPage(i) { bpage = Math.max(0, Math.min(bcount - 1, i)); key = 'wb' + bpage; laser = []; drawing = null; paintBoard(); redraw(); }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-wb]'); if (!b) return; e.stopPropagation();
    var a = b.getAttribute('data-wb');
    if (a === 'prev') goPage(bpage - 1); else if (a === 'next') goPage(bpage + 1);
    else if (a === 'add') { bcount++; goPage(bcount - 1); }
    else if (a === 'bg') { var i = BG.map(function (x) { return x[0]; }).indexOf(bbg); bbg = BG[(i + 1) % BG.length][0]; ls('inkBg', bbg); fitColor(); paintBoard(); paintTools(); }
    else if (a === 'back') board(false);
    if (b.blur) b.blur();
  });
  paintBoard();
  /* 판서 중: ← → 는 판서 쪽 넘기기, Esc 는 수업으로 (수업 장면은 그대로) */
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target && e.target.tagName; if (tg === 'TEXTAREA' || (tg === 'INPUT' && e.target.type !== 'range')) return;
    var k = e.key || '';
    if (boardOn) {
      var nx = { ArrowRight: 1, PageDown: 1, ' ': 1, Enter: 1, ArrowDown: 1 }, pv = { ArrowLeft: 1, PageUp: 1, Backspace: 1, ArrowUp: 1 };
      if (nx[k] || pv[k] || k === 'Escape') {
        if ((k === ' ' || k === 'Enter') && (tg === 'BUTTON' || tg === 'A')) return;
        e.preventDefault(); e.stopImmediatePropagation();
        if (k === 'Escape') board(false); else goPage(bpage + (nx[k] ? 1 : -1));
        return;
      }
    }
    var lk = k.toLowerCase();
    if (lk === 'g') setTool('hl'); else if (lk === 'e') setTool('erase'); else if (lk === 'd') board(!boardOn);
  }, true);

  /* ---------------- 누르기·끌기 ---------------- */
  addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'pen') penT = Date.now();
    if (!tool) return;
    if (e.target.closest && e.target.closest(window.INK_SKIP || '.ui')) { if (e.target.closest('.ui')) swallow = false; return; }   /* 메뉴 단추를 누르는 클릭은 삼키지 않음 */   /* 기체 단원은 단추·카드 위에서 그리지 않음 */
    if (e.pointerType === 'touch' && !fingerOK()) return;
    e.preventDefault();
    var q = pt(e), P = page(), it = null, now = performance.now();
    if (tool === 'laser') { it = { t: 'laser', pts: [q], end: 0 }; laser.push(it); }
    else if (tool === 'erase') { it = { t: 'erase', got: [], last: q }; eraseAt(q, it.got); redraw(); }
    else if (tool === 'pen' || tool === 'hl') { it = { t: tool, p: [q], c: tool === 'hl' ? hlCol() : penCol(), w: tool === 'hl' ? WID.hl[pref.hw] : WID.pen[pref.w] }; P.items.push(it); }
    else if (tool === 'line' || tool === 'arrow') { it = { t: tool, a: q, b: q, c: penCol(), w: WID.pen[pref.w], dash: pref.dash }; P.items.push(it); }
    else if (tool === 'shape') { it = { t: 'shape', k: pref.shape, a: q, b: q, c: penCol(), w: WID.pen[pref.w] }; P.items.push(it); }
    else if (tool === 'stamp' && pref.stamp === 'wave') { it = { t: 'wave', a: q, b: q, c: penCol(), w: WID.pen[pref.w] }; P.items.push(it); }
    else if (tool === 'stamp') {
      var hit = null;
      if (pref.stamp === 'star') for (var i = P.items.length - 1; i >= 0; i--) {
        var s = P.items[i];
        if (s.t === 'stamp' && s.k === 'star' && Math.abs(s.y - q.y) < STAMP_S * .6 && Math.abs(s.x - q.x) < STAMP_S * (.4 + .46 * (s.n || 1))) { hit = s; break; }
      }
      if (hit) { P.undo.push({ op: 'up', it: hit, prev: hit.n || 1 }); hit.n = Math.min(3, (hit.n || 1) + 1); hit.born = now; hit._hp = null; }
      else { var sp = { t: 'stamp', k: pref.stamp, x: q.x, y: q.y, c: penCol(), n: 1, born: now }; P.items.push(sp); P.undo.push({ op: 'add', it: sp }); }
      swallow = true; setTimeout(function () { swallow = false; }, 400); kick();
      return;
    }
    if (!it) return;
    it.id = e.pointerId; drawing = it; swallow = true; kick();
  }, true);
  addEventListener('pointermove', function (e) {
    if (!drawing || e.pointerId !== drawing.id) return; e.preventDefault();
    var q = pt(e), it = drawing;
    if (it.t === 'laser') it.pts.push(q);
    else if (it.t === 'erase') {   /* 빨리 문질러도 빈틈 없이: 지난 자리와 사이를 촘촘히 봄 */
      var n = it.got.length, L = it.last ? dist(it.last, q) : 0, m = Math.max(1, Math.ceil(L / 12));
      for (var s = 1; s <= m; s++) eraseAt(it.last ? { x: it.last.x + (q.x - it.last.x) * s / m, y: it.last.y + (q.y - it.last.y) * s / m } : q, it.got);
      it.last = q; if (it.got.length !== n) redraw(); return;
    }
    else if (it.t === 'pen' || it.t === 'hl') { if (dist(it.p[it.p.length - 1], q) > 1.5) it.p.push(q); }
    else if (it.t === 'line' || it.t === 'arrow') it.b = snap(it.a, q);
    else if (it.t === 'wave') it.b = Math.abs(q.y - it.a.y) < Math.abs(q.x - it.a.x) * .18 ? { x: q.x, y: it.a.y } : q;
    else if (it.t === 'shape') it.b = q;
    it._hp = null; kick();
  }, true);
  function up(e) {
    if (!drawing || e.pointerId !== drawing.id) return;
    var it = drawing, P = page(); drawing = null;
    if (it.t === 'laser') it.end = performance.now();
    else if (it.t === 'erase') { if (it.got.length) P.undo.push({ op: 'del', list: it.got.slice().reverse() }); }
    else if (it.a && dist(it.a, it.b) < 8) { var i = P.items.indexOf(it); if (i >= 0) P.items.splice(i, 1); }   /* 너무 짧은 선·도형은 버림 */
    else { delete it.id; P.undo.push({ op: 'add', it: it }); }
    redraw();
    setTimeout(function () { swallow = false; }, 80);
  }
  addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);

  /* ---------------- 차시 파일이 부르는 연결 ---------------- */
  window.INK = {
    scene: function (i, offTool) {                       /* 장면이 바뀜: 그 장면에 그렸던 것을 다시 보여 줌 (판서 중이면 수업으로) */
      lessonKey = 's' + i; laser = []; drawing = null;
      if (boardOn) { boardOn = false; d.body.classList.remove('wb'); }
      key = lessonKey; if (offTool && tool) setTool(tool); paintTools(); redraw();
    },
    on: function () { return !!tool; },                                                 /* 도구를 고른 상태인지 */
    blocksSwipe: function () { return !!tool && fingerOK(); },                          /* 손가락으로 그리는 중이라 밀어 넘기기 막음 */
    swallow: function () { if (swallow) { swallow = false; return true; } return false; }, /* 그린 뒤 생기는 클릭 한 번은 넘기기로 쓰지 않음 */
    set: function (t) { setTool(t); },
    off: function () { if (tool) setTool(tool); },
    undo: undo,
    clear: clearAll,
    board: function (on) { board(on === undefined ? !boardOn : !!on); }
  };
})();
