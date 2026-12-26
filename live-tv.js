// 수업 화면(TV)용 실시간 연결
// - 선생님 구글 로그인 → 입장 코드 만들기 → 학생 기기와 연결
// - 장면에 data-push="활동id" 가 있으면 「학생에게 보내기」 단추가 생김
// - 학생 답을 모아 장면 안의 .lv 칸에 결과를 보여 줌 (선생님이 「결과 보기」를 누를 때만)
// - 질문은 숫자로만 표시, Q 키로 열기 · 소단원 끝(data-qcheck)에서 한 번 알림
// - S 또는 / 키 : 단어로 장면 찾아 바로 가기 (연결 없이도 동작)
import './bigtext.js?v=20261225r10';
import './feedback.js?v=20261210d';
import './ui-fix.js?v=20261227a';
import './ink.js?v=20261211t3';
import './endfx.js?v=20261211s8';
import {
  auth, db, doc, updateDoc, onSnapshot, collection, onAuthStateChanged, signOut,
  teacherLogin, isTeacherUser, findMyActiveSession, createSession, studentUrl, esc, errMsg,
} from './live-common.js?v=20261210d';
import { loadNames, who as whoOf, nextMode, getMode, MODE_LABEL } from './names.js?v=20261210d';
// TV에 학생을 띄울 때(순위표 · 게임)는 이걸 씀: 명렬표 이름 / 번호 / 숨김
const who = (sid) => whoOf(sid, sess && sess.joinMode);
window.tvWho = who;
// 이 수업 화면의 차시 (예: <meta name="lesson" content="force-2">) → 그 차시 문항 파일을 불러옴
const LESSON_META = (document.querySelector('meta[name="lesson"]') || {}).content || 'force-1';
// 단원 폴더: g1/force · g1/gas · g1/heat · g1/solar · g2/electricity (문항 파일과 수업 화면이 같은 폴더에 있어요)
const UNIT = LESSON_META.split('-')[0];
// 학년별 폴더(g1 · g2 · g3)는 지금 열린 수업 화면의 주소에서 찾아요.
const GRADE_DIR = (location.pathname.match(/\/(g[123])\/[a-z0-9]+\//) || [])[1] || 'g1';
// 특별 단원(양자역학)은 학년 폴더 없이 저장소 맨 위 quantum/ 에 있어요.
const UNIT_DIR = UNIT === 'quantum' ? 'quantum/' : GRADE_DIR + '/' + UNIT + '/';
const ITEMS_URL = './' + UNIT_DIR + LESSON_META + '.items.js';
const LESSON_PATH = UNIT_DIR + (UNIT === 'gas' ? 'gas' : 'lesson') + LESSON_META.split('-')[1] + '.html';
const { ITEMS, LESSON_ID, LESSON_TITLE } = await import(ITEMS_URL + '?v=20261210d');

const L = window.LESSON;
const STU = new URLSearchParams(location.search).get('s') === '1';
const SOLO = new URLSearchParams(location.search).get('solo') === '1';
// 학생이 직접 조작할 수 있는 장면 (슬라이더 · 단추 · 눌러서 확인하기 카드 · 눌러서 움직이는 그림)
// 제목이 길면 오른쪽 위의 「결과 보기·학생에게 보내기·정답 보기」 단추와 겹친다 → 제목 글자를 줄여 단추 왼쪽에 맞춘다
function fitHeadToPush(sc, pb) {
  const h1 = sc.querySelector('.head h1');
  if (!h1 || pb.classList.contains('low')) return;
  const run = () => {
    h1.style.fontSize = '';
    const cs = getComputedStyle(h1), size = parseFloat(cs.fontSize);
    if (!size) return;
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = cs.fontWeight + ' ' + size + 'px ' + cs.fontFamily;
    const w = ctx.measureText(h1.textContent.trim()).width * 1.12;
    const right = pb.classList.contains('withans') ? 1500 : 1800;
    const left = right - 470;
    const avail = left - 120 - 24;
    if (w > avail) h1.style.fontSize = Math.max(size * 0.62, size * avail / w) + 'px';
  };
  run();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
}
// 화면 크기에 따라 글자가 커지면 단추가 내용을 가릴 수 있다 → 장면이 열리거나 바뀔 때 다시 재서 비켜 놓는다
function watchPush(sc, pb) {
  let timer = 0;
  const place = () => {
    if (!sc.classList.contains('active') || !pb.offsetWidth) return;
    const box = sc.getBoundingClientRect(), k = box.width / 1920;
    if (!k) return;
    const rel = (r) => ({ l: (r.left - box.left) / k, t: (r.top - box.top) / k, r: (r.right - box.left) / k, b: (r.bottom - box.top) / k });
    const area = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
    if (!pb.classList.contains('low')) {
      // 위쪽 단추: 제목이 단추 밑으로 들어가면 제목 글자를 줄인다
      const h1 = sc.querySelector('.head h1');
      if (!h1) return;
      const range = document.createRange();
      range.selectNodeContents(h1);
      for (let n = 0; n < 12; n++) {
        const p = rel(pb.getBoundingClientRect());
        if (!Array.from(range.getClientRects()).some((r) => area(rel(r), p) > 60)) break;
        h1.style.fontSize = parseFloat(getComputedStyle(h1).fontSize) * 0.94 + 'px';
      }
      return;
    }
    // 아래쪽 단추: 글·그림·단추를 가장 덜 가리는 자리를 고른다
    const items = [];
    sc.querySelectorAll('*').forEach((el) => {
      if (pb.contains(el) || el === pb) return;
      const text = Array.from(el.childNodes).some((c) => c.nodeType === 3 && c.textContent.trim());
      if (!text && !/^(BUTTON|INPUT|CANVAS|IMG|SVG)$/i.test(el.tagName) && !el.classList.contains('card')) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
      const r = rel(el.getBoundingClientRect());
      if ((r.r - r.l) * (r.b - r.t) > 1920 * 1080 * 0.3) return;
      items.push(r);
    });
    let best = null;
    for (const right of [420, 650, 900, 1150, 1360, 120]) {
      pb.style.right = right + 'px';
      const p = rel(pb.getBoundingClientRect());
      let cost = items.reduce((sum, r) => sum + area(p, r), 0);
      if (right === 120) cost += 4000; // 쪽수·도구 단추 자리
      if (!best || cost < best.cost) best = { right, cost };
      if (!cost) break;
    }
    pb.style.right = best.right + 'px';
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(place, 250); };
  new MutationObserver(later).observe(sc, { attributes: true, attributeFilter: ['class'], subtree: true });
  window.addEventListener('resize', later);
  later();
}
const TRY_SEL = 'input[type=range], button:not(.ansbtn), .rvc, svg [data-p], svg [data-i], [data-mv], [data-pick]';
const tryId = (i) => 'scene-' + i;
const pushIdOf = (i) => L.scenes[i].dataset.push || (L.scenes[i].dataset.try ? tryId(i) : null);
const titleOfPush = (id) => (ITEMS[id] && ITEMS[id].title) || (id && id.startsWith('scene-') ? '직접 해 보기 · ' + L.title(+id.slice(6)) : id);
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

/* ================= 장면 찾기 (연결과 상관없이) ================= */
function sceneText(i) {
  const sc = L.scenes[i];
  const sp = $('.script', sc);
  return (L.title(i) + ' ' + sc.textContent + ' ' + (sp ? sp.textContent : '')).replace(/\s+/g, ' ');
}
const TEXTS = L.scenes.map((_, i) => sceneText(i));
function tokens(s) { return (s.match(/[가-힣A-Za-z0-9]{2,}/g) || []).map((t) => t.replace(/(은|는|이|가|을|를|에|의|도|로|으로|와|과|요|까|나요|해요|인가요)$/, '')).filter((t) => t.length >= 2); }
function bestScenes(q, n) {
  const ts = tokens(q);
  if (!ts.length) return [];
  return TEXTS.map((tx, i) => {
    let sc = 0;
    ts.forEach((t) => { if (L.title(i).includes(t)) sc += 3; sc += Math.min(4, tx.split(t).length - 1); });
    return { i, sc };
  }).filter((x) => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, n);
}

const css = document.createElement('style');
css.textContent = `
#lvChip{position:absolute;right:120px;top:12px;z-index:32;display:flex;gap:8px;align-items:center;background:rgba(30,30,32,.86);color:#fff;border-radius:999px;padding:6px 8px 6px 20px;font-size:22px;font-family:inherit;line-height:1.2}
#lvChip b{font-size:26px;letter-spacing:.06em}
#lvChip button{padding:8px 16px;border-radius:999px;font-size:20px;color:#fff;background:rgba(255,255,255,.12)}
#lvChip .qn{background:#FF9F0A;color:#000;font-weight:700}
#lvChip .qn.zero{background:rgba(255,255,255,.12);color:#fff;font-weight:400}
#lvConnect{position:fixed;left:16px;bottom:18px;z-index:31;background:rgba(60,60,64,.55);color:#fff;border-radius:999px;padding:12px 18px;font-size:15px}
#lvConnect:hover{background:rgba(60,60,64,.9)}
#lvMenu{position:absolute;right:120px;top:74px;z-index:33;background:rgba(22,22,24,.97);color:#fff;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:4px;min-width:220px}
#lvMenu button{text-align:left;padding:12px 16px;border-radius:12px;font-size:22px;color:#fff}
#lvMenu button:hover{background:rgba(255,255,255,.12)}
#lvMenu .m{font-size:18px;color:#a1a1a6;padding:4px 16px}
#lvAway{position:fixed;left:16px;bottom:70px;z-index:32;background:#0066cc;color:#fff;border-radius:999px;padding:6px 8px 6px 16px;font-size:15px;display:flex;gap:8px;align-items:center}
#lvAway button{background:rgba(255,255,255,.2);color:#fff;border-radius:999px;padding:6px 12px;font-size:14px}
#lvToast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:34;background:#FF9F0A;color:#000;border-radius:16px;padding:14px 18px;font-size:19px;font-weight:600;display:flex;gap:12px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.35)}
#lvToast button{background:#000;color:#fff;border-radius:999px;padding:8px 14px;font-size:15px}
#lvQ,#lvFind{position:fixed;right:0;top:0;bottom:0;width:min(520px,92vw);z-index:41;background:rgba(22,22,24,.98);color:#fff;padding:18px;overflow:auto;font-family:inherit;box-shadow:-8px 0 30px rgba(0,0,0,.45)}
#lvFind{left:50%;right:auto;top:12vh;bottom:auto;transform:translateX(-50%);border-radius:20px;max-height:76vh}
#lvQ h3,#lvFind h3{font-size:20px;display:flex;align-items:center;gap:10px;margin-bottom:12px}
#lvQ h3 button,#lvFind h3 button{margin-left:auto;font-size:24px;width:36px;height:36px;border-radius:50%;color:#fff}
.lvq{background:rgba(255,255,255,.07);border-radius:14px;padding:14px;margin-bottom:10px}
.lvq .tx{font-size:22px;line-height:1.5}
.lvq .mt{font-size:13px;color:#a1a1a6;margin-top:6px}
.lvq .bt{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.lvq .bt button{background:rgba(255,255,255,.12);color:#fff;border-radius:999px;padding:7px 12px;font-size:14px}
.lvq .bt button.ok{background:#34C759;color:#000;font-weight:700}
.lvq.seen{opacity:.45}
#lvFind input{width:100%;font:inherit;font-size:22px;padding:12px 14px;border-radius:12px;border:0;outline:none;background:#fff;color:#000}
#lvFind .r{padding:10px 12px;border-radius:10px;cursor:pointer;font-size:17px;display:flex;gap:10px}
#lvFind .r b{color:#8e8e93;width:28px;text-align:right;flex:none}
#lvFind .r.sel,#lvFind .r:hover{background:rgba(41,151,255,.25)}
.pushbox{position:absolute;right:120px;top:150px;z-index:4;display:none;gap:12px;align-items:center}
.pushbox.withans{right:420px}
#sc-end .pushbox:not(.low){top:126px}
.pushbox.low{top:968px;right:420px}
.pushbox.low .pbmenu{top:auto;bottom:76px}
.lvb{display:none}
body.live .lvb.on{display:block}
.board{display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:rgba(255,214,10,.14);border-radius:18px;padding:16px 24px;font-size:28px}
.board b{color:#FFD60A}
.board .rk{background:rgba(255,255,255,.1);border-radius:999px;padding:6px 16px}
.bossp{height:100%;display:grid;grid-template-columns:640px 1fr;gap:30px;background:#0d1520;border-radius:22px;padding:28px 34px;box-sizing:border-box;box-shadow:0 0 0 2px #2c2c2e;color:#fff}
.bossp .bl{display:flex;flex-direction:column;align-items:center;gap:14px;justify-content:center}
.bossp .bnm{font-size:40px;font-weight:900}.bossp .bst{font-size:30px;font-weight:800;color:#c7c7cc;text-align:center;line-height:1.4}
.bossp .bhp{position:relative;width:100%;height:44px;border-radius:22px;background:#3a3a3c;overflow:hidden}.bossp .bhp i{position:absolute;left:0;top:0;bottom:0;background:#ff453a;border-radius:22px;transition:width .5s}
.bossp .bhp.fin i{background:#ff9f0a}.bossp .bhp u{position:absolute;top:-4px;bottom:-4px;width:4px;background:#fff;opacity:.8}
.bossp .bnum{font-size:34px;font-weight:900}.bossp .bwin{color:#30d158}
.bossp .br{display:grid;grid-template-rows:auto 1fr;gap:14px;min-height:0}.bossp .bth{font-size:28px;color:#a1a1a8;font-weight:700}
.bossp .bts{display:grid;gap:14px;grid-auto-flow:column;grid-auto-columns:1fr;min-height:0}
.bossp .bt{background:rgba(255,255,255,.07);border-radius:18px;padding:14px 18px;min-height:0;overflow:hidden;font-size:24px;line-height:1.45}
.bossp .bt h3{margin:0 0 6px;font-size:30px}.bossp .bt .bn{color:#e5e5ea;word-break:keep-all}.bossp .bt .bh{color:#ffd60a;font-weight:800;margin-bottom:6px}
body.live .pushbox{display:flex}
.pushbox button{font-size:26px;font-weight:600;padding:12px 26px;border-radius:999px;background:var(--acc);color:#fff}
.s-dark .pushbox button,.s-black .pushbox button{color:#000}
.pushbox button.ghost{background:transparent;border:2px solid var(--acc);color:var(--acc)}
.pushbox button.on{background:#FF9F0A;color:#000}
.pushbox .st2{font-size:24px;color:var(--mute);white-space:nowrap}
.pbmenu{position:absolute;right:0;top:76px;z-index:6;display:flex;flex-direction:column;gap:8px;background:rgba(22,22,24,.97);border-radius:20px;padding:12px;min-width:520px}
.pushbox .pbmenu button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;background:rgba(255,255,255,.08);color:#fff;border-radius:14px;padding:16px 20px;font-size:26px}
.pushbox .pbmenu button span{font-size:19px;color:#a1a1a6;font-weight:400}
.pushbox .pbmenu button:hover{background:rgba(41,151,255,.3)}
.lv{display:none}
body.live .scene.lvshow .shnolive{display:none}
.shrow{display:flex;flex-wrap:wrap;gap:12px;align-content:flex-start;max-height:270px;overflow-y:auto}
.shcard{position:relative;background:rgba(255,255,255,.1);border-radius:14px;padding:10px 40px 10px 16px;font-size:26px;line-height:1.3;color:var(--fg);cursor:pointer;max-width:520px}
.shcard small{display:block;font-size:21px;color:var(--mute)}
.shcard .shx{position:absolute;right:8px;top:6px;font-size:24px;color:var(--mute);background:none;border:0;cursor:pointer}
.shcard.big{max-width:none;width:100%;font-size:40px;background:rgba(255,159,67,.22)}
.shcard.big small{font-size:32px}
.shlab{font-size:26px;font-weight:800;color:var(--fg);margin:8px 0 6px}
body.live .scene.lvshow .lv{display:block}
body.live .scene.lvshow span.lv{display:inline-block}
.lvrow{display:flex;align-items:center;gap:14px;font-size:24px;color:var(--mute);margin-top:8px}
.lvrow .bar{flex:1;height:14px;border-radius:7px;background:rgba(128,128,128,.25);overflow:hidden;min-width:120px}
.lvrow .bar i{display:block;height:100%;background:var(--acc);border-radius:7px;transition:width .6s}
.lvrow b{color:var(--fg)}
#lvQr{position:fixed;inset:0;z-index:48;background:rgba(0,0,0,.92);color:#fff;display:flex;align-items:center;justify-content:center;gap:6vw;font-family:inherit;cursor:pointer}
#lvQr .qb{background:#fff;border-radius:3vh;padding:3vh}
#lvQr img{width:62vh;height:62vh;display:block}
#lvQr .c{font-size:18vh;font-weight:700;letter-spacing:.08em;line-height:1}
#lvQr .u{font-size:3.4vh;color:#2997ff;margin-top:2vh}
#lvQr .n{font-size:4vh;margin-top:4vh}
#lvQr .h{font-size:2.6vh;color:#a1a1a6;margin-top:2vh}
`;
document.head.appendChild(css);

function mk(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

/* ---------- 찾기 창 ---------- */
let findSel = 0;
function openFind() {
  closeQ();
  let box = $('#lvFind');
  if (box) { box.remove(); return; }
  box = mk('<div id="lvFind" class="ui"><h3>장면 찾기<button aria-label="닫기">×</button></h3><input placeholder="단어를 쳐 보세요 (예: 작용점, 단위, 풍선)"><div class="res" style="margin-top:10px"></div></div>');
  document.body.appendChild(box);
  const inp = $('input', box), res = $('.res', box);
  function render() {
    const q = inp.value.trim();
    const list = q ? bestScenes(q, 8) : L.scenes.map((_, i) => ({ i }));
    findSel = Math.min(findSel, Math.max(0, list.length - 1));
    res.innerHTML = list.length ? list.map((x, k) => '<div class="r' + (k === findSel ? ' sel' : '') + '" data-i="' + x.i + '"><b>' + (x.i + 1) + '</b><span>' + esc(L.title(x.i)) + '</span></div>').join('') : '<div class="r">찾는 장면이 없어요</div>';
  }
  inp.addEventListener('input', () => { findSel = 0; render(); });
  inp.addEventListener('keydown', (e) => {
    e.stopPropagation();
    const rs = $$('.r[data-i]', res);
    if (e.key === 'ArrowDown') { findSel = Math.min(rs.length - 1, findSel + 1); render(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { findSel = Math.max(0, findSel - 1); render(); e.preventDefault(); }
    else if (e.key === 'Enter') { const r = rs[findSel]; if (r) { L.show(+r.dataset.i, 0); box.remove(); } }
    else if (e.key === 'Escape') box.remove();
  });
  res.addEventListener('click', (e) => { const r = e.target.closest('.r[data-i]'); if (r) { L.show(+r.dataset.i, 0); box.remove(); } });
  $('h3 button', box).addEventListener('click', () => box.remove());
  render(); setTimeout(() => inp.focus(), 30);
}
if (!SOLO) addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === '/' || e.key.toLowerCase() === 's') { e.preventDefault(); openFind(); }
  if (e.key.toLowerCase() === 'q' && live) { e.preventDefault(); toggleQ(); }
  if (e.key.toLowerCase() === 'j' && live) { e.preventDefault(); toggleQr(); }
  if (e.key === 'Escape') { const o = $('#lvQr'); if (o) o.remove(); }
});

/* ================= 실시간 연결 (선생님) ================= */
let live = null; // { code, ref }
let sess = null, members = [], answers = [], questions = [];
let unsubs = [], lastCmd = null, pubT = 0, toastT = 0;
let SHARE_HIDE = new Set(), SHARE_BIG = null; // 조사 공유판: 숨긴 카드, 크게 본 카드

function init() {
  // 보내기 단추를 장면에 붙이기
  L.scenes.forEach((sc, i) => {
    if (!sc.dataset.push && sc.id !== 'sc-join' && sc.querySelector(TRY_SEL)) sc.dataset.try = '1';
    // 미션 활동이 있으면서 화면 자체도 조작할 수 있는 장면 → 두 가지 중 골라 보내기
    if (sc.dataset.push && ITEMS[sc.dataset.push] && /^(sim-|predict)/.test(ITEMS[sc.dataset.push].type) && sc.querySelector(TRY_SEL)) sc.dataset.dual = '1';
    const id = pushIdOf(i);
    if (!id || (!ITEMS[id] && !sc.dataset.try)) return;
    const pb = mk('<div class="pushbox nonav"><span class="st2"></span>' + (sc.dataset.try ? '' : '<button class="ghost pb-res">결과 보기</button>') + '<button class="pb-send">학생에게 보내기</button></div>');
    if ($('.ansbtn', sc)) pb.classList.add('withans');
    // 장면 오른쪽 위에 이미 단추가 있으면(예: 지구에서/달에서) 보내기 단추는 아래쪽으로
    const clash = $$('.abs', sc).some((el) => {
      if (el.querySelector('.ansbtn')) return false;
      const t = parseFloat(el.style.top), l = parseFloat(el.style.left);
      return t <= 215 && l >= 900 && !el.closest('.head');
    });
    if (clash) pb.classList.add('low');
    sc.appendChild(pb);
    fitHeadToPush(sc, pb);
    watchPush(sc, pb);
    $('.pb-send', pb).addEventListener('click', (e) => {
      e.stopPropagation(); e.target.blur();
      const cur = sess && sess.push && sess.push.id;
      if (sc.dataset.dual && cur !== id && cur !== tryId(i)) { dualMenu(pb, id, tryId(i)); return; }
      if (sc.dataset.tries && cur !== id) { triesMenu(pb, id, sc.dataset.tries.split(',').map(Number)); return; }
      togglePush(cur === tryId(i) ? tryId(i) : id);
    });
    const rb = $('.pb-res', pb);
    if (rb) rb.addEventListener('click', (e) => { e.stopPropagation(); sc.classList.toggle('lvshow'); paintScene(sc); e.target.blur(); });
  });
  const cb = mk('<button id="lvConnect" class="ui">수업 연결</button>');
  document.body.appendChild(cb);
  cb.addEventListener('click', connectClick);
  onAuthStateChanged(auth, async (u) => {
    if (live || !isTeacherUser(u)) return;
    try { const s = await findMyActiveSession(u.uid); if (s) attach(s.id); } catch (e) { /* 규칙 설정 전이면 조용히 넘어감 */ }
  });
  L.onChange.push(onScene);
  paintJoin();
}

async function connectClick() {
  const cb = $('#lvConnect');
  cb.textContent = '연결하는 중…';
  try {
    let u = auth.currentUser;
    if (!isTeacherUser(u)) u = await teacherLogin();
    const old = await findMyActiveSession(u.uid);
    const code = old ? old.id : await createSession(u.uid, baseInfo());
    attach(code);
  } catch (e) { cb.textContent = '수업 연결'; alert(errMsg(e)); }
}

function baseInfo() {
  const pushes = {};
  L.scenes.forEach((sc, i) => { const id = pushIdOf(i); if (id) pushes[i] = id; });
  return { page: (location.pathname.match(/(g[123]\/[a-z0-9]+\/(?:lesson|gas)\d+\.html|quantum\/lesson\d+\.html)$/) || [LESSON_PATH])[0], tryTitles: Object.fromEntries(L.scenes.map((sc, i) => [i, sc.dataset.try ? L.title(i) : null]).filter((x) => x[1])), joinMode: (sess && sess.joinMode) || 'sid', lesson: LESSON_ID, lessonTitle: LESSON_TITLE, titles: L.scenes.map((_, i) => L.title(i)), pushes, scene: L.cur, step: L.step, sceneTitle: L.title(L.cur) };
}

function attach(code) {
  unsubs.forEach((f) => f()); unsubs = [];
  live = { code, ref: doc(db, 'sessions', code) };
  if (auth.currentUser) loadNames(auth.currentUser.uid).then(() => paintAll());
  document.body.classList.add('live');
  const cb = $('#lvConnect'); if (cb) cb.remove();
  lastCmd = null;
  unsubs.push(onSnapshot(live.ref, (d) => {
    sess = d.data();
    if (!sess || !sess.active) { detach(); return; }
    if (lastCmd === null) {
      lastCmd = sess.cmd ? sess.cmd.seq : 0; // 연결 전에 쌓인 명령은 무시
      // 같은 입장 코드로 다른 차시를 열면 학생들은 그대로 두고 차시만 바꿈
      if (sess.lesson !== LESSON_ID) { const b = baseInfo(); delete b.joinMode; updateDoc(live.ref, { ...b, push: null }).catch(() => {}); }
    }
    else if (sess.cmd && sess.cmd.seq > lastCmd) { lastCmd = sess.cmd.seq; runCmd(sess.cmd); }
    paintAll();
  }));
  unsubs.push(onSnapshot(collection(live.ref, 'members'), (qs) => { members = qs.docs.map((d) => ({ uid: d.id, ...d.data() })); paintAll(); }));
  unsubs.push(onSnapshot(collection(live.ref, 'answers'), (qs) => { answers = qs.docs.map((d) => d.data()); paintAll(); }));
  unsubs.push(onSnapshot(collection(live.ref, 'questions'), (qs) => {
    const before = questions.length;
    questions = qs.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => ((a.at && a.at.toMillis()) || 0) - ((b.at && b.at.toMillis()) || 0));
    if (questions.length > before && before) ding();
    paintAll();
  }));
  publish(true);
}

function detach() {
  unsubs.forEach((f) => f()); unsubs = [];
  live = null; sess = null; members = []; answers = []; questions = [];
  document.body.classList.remove('live');
  ['#lvChip', '#lvMenu', '#lvAway', '#lvQ', '#lvToast', '#lvQr'].forEach((s) => { const e = $(s); if (e) e.remove(); });
  if (!$('#lvConnect')) { const cb = mk('<button id="lvConnect" class="ui">수업 연결</button>'); document.body.appendChild(cb); cb.addEventListener('click', connectClick); }
  paintJoin();
}

function ding() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 1320; g.gain.setValueAtTime(.08, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .4); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + .45); } catch (e) {} }

/* ---------- 리모컨 명령 ---------- */
function runCmd(c) {
  if (c.a === 'next') L.next();
  else if (c.a === 'prev') L.prev();
  else if (c.a === 'go') L.show(+c.i, 0);
}

/* ---------- 장면이 바뀔 때 ---------- */
let prevScene = -1;
function onScene(i, s) {
  if (prevScene >= 0 && i > prevScene && L.scenes[prevScene].dataset.qcheck !== undefined) qNotice();
  const moved = i !== prevScene;
  prevScene = i;
  if (moved) publish(false);
  paintAll();
}
function publish(now) {
  if (!live) return;
  clearTimeout(pubT);
  pubT = setTimeout(() => {
    updateDoc(live.ref, { scene: L.cur, sceneTitle: L.title(L.cur), pushHere: pushIdOf(L.cur), triesHere: L.scenes[L.cur].dataset.tries || null, pushHereTry: L.scenes[L.cur].dataset.dual ? tryId(L.cur) : null, step: L.step }).catch(() => {});
  }, now ? 0 : 200);
}

async function togglePush(id, tries) {
  if (!live) return;
  const on = sess && sess.push && sess.push.id === id;
  const p = { id, seq: Date.now() };
  if (id.startsWith('scene-')) { p.scene = +id.slice(6); p.step = L.cur === p.scene ? L.step : 0; p.title = L.title(p.scene); if (tries) p.tries = tries;
    const bsc = L.scenes[p.scene]; if (!on && bsc && bsc.dataset.boss !== undefined) p.boss = bossCfg(bsc, p.seq); }
  try { await updateDoc(live.ref, { push: on ? null : p }); } catch (e) { alert(errMsg(e)); }
}

/* ================= 그리기 ================= */
function paintAll() { if (!live) return; paintChip(); paintAway(); paintJoin(); L.scenes.forEach(paintScene); paintQ(); }

function unseen() { return questions.filter((q) => !q.seen); }

function paintChip() {
  let c = $('#lvChip');
  if (!c) {
    c = mk('<div id="lvChip" class="ui nonav"><span>코드 <b class="cd"></b></span><span class="mm"></span><button class="qr">QR</button><button class="qn"></button><button class="mn" aria-label="메뉴">⋯</button></div>');
    $('#stage').appendChild(c);
    $('.qr', c).addEventListener('click', toggleQr);
    $('.qn', c).addEventListener('click', toggleQ);
    $('.mn', c).addEventListener('click', toggleMenu);
  }
  $('.cd', c).textContent = live.code;
  $('.mm', c).textContent = '· ' + members.length + '명';
  const qc = $('#lvQr .cnt'); if (qc) qc.textContent = members.length;
  const n = unseen().length, q = $('.qn', c);
  q.textContent = '질문 ' + n; q.classList.toggle('zero', !n);
}

function toggleMenu() {
  let m = $('#lvMenu'); if (m) { m.remove(); return; }
  m = mk('<div id="lvMenu" class="ui nonav"><div class="m">' + esc((auth.currentUser && auth.currentUser.email) || '') + '</div><button data-m="find">장면 찾기 (S)</button><button data-m="mode">입장 방식 : ' + (sess && sess.joinMode === 'name' ? '이름 → 학번으로 바꾸기' : '학번 → 이름으로 바꾸기') + '</button><button data-m="names">TV 이름 표시 : ' + MODE_LABEL[getMode()] + ' (누르면 바뀜)</button><button data-m="remote">휴대폰 리모컨 QR</button><button data-m="new">새 입장 코드 만들기</button><button data-m="end">수업 끝내기</button><button data-m="out">로그아웃</button></div>');
  $('#stage').appendChild(m);
  m.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-m]'); if (!b) return; m.remove();
    const k = b.dataset.m;
    if (k === 'find') openFind();
    if (k === 'mode') updateDoc(live.ref, { joinMode: sess && sess.joinMode === 'name' ? 'sid' : 'name' }).catch((er) => alert(errMsg(er)));
    if (k === 'names') { nextMode(); paintAll(); }
    if (k === 'remote') remoteQr();
    if (k === 'new' && confirm('지금 수업을 끝내고 새 입장 코드를 만들까요? 학생들은 새 코드로 다시 들어와야 해요.')) {
      const u = auth.currentUser; await updateDoc(live.ref, { active: false }).catch(() => {});
      const code = await createSession(u.uid, baseInfo()); attach(code);
    }
    if (k === 'end' && confirm('수업을 끝낼까요? 학생 화면에 「수업이 끝났어요」가 떠요.')) { await updateDoc(live.ref, { active: false, push: null }).catch(() => {}); }
    if (k === 'out') { detach(); signOut(auth); }
  });
}

function paintAway() {
  const p = sess && sess.push;
  const here = pushIdOf(L.cur);
  let a = $('#lvAway');
  if (!p || p.id === here || (L.scenes[L.cur].dataset.dual && p.id === tryId(L.cur))) { if (a) a.remove(); return; }
  if (!a) {
    a = mk('<div id="lvAway" class="ui"><span class="t"></span><button>회수</button></div>');
    document.body.appendChild(a);
    $('button', a).addEventListener('click', () => updateDoc(live.ref, { push: null }).catch(() => {}));
  }
  $('.t', a).textContent = '학생 화면: ' + titleOfPush(p.id) + ' 진행 중';
}

function paintJoin() {
  const sc = $('#sc-join'); if (!sc) return;
  const url = studentUrl();
  if (live) {
    const full = url + '?c=' + live.code;
    $('#joinCode', sc).textContent = live.code;
    const img = $('#joinQr', sc);
    const src = 'https://api.qrserver.com/v1/create-qr-code/?size=460x460&margin=0&data=' + encodeURIComponent(full);
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    img.style.visibility = 'visible';
    $('#joinUrl', sc).textContent = url.replace(/^https?:\/\//, '');
    $('#joinCount', sc).textContent = members.length;
    $('#joinHint', sc).textContent = 'QR을 찍거나 주소에 들어가서 코드와 ' + (sess && sess.joinMode === 'name' ? '이름' : '학번') + '을 넣어요.';
  } else {
    $('#joinCode', sc).textContent = '----';
    $('#joinQr', sc).style.visibility = 'hidden';
    $('#joinUrl', sc).textContent = url.replace(/^https?:\/\//, '');
    $('#joinCount', sc).textContent = 0;
    $('#joinHint', sc).textContent = '선생님이 왼쪽 아래 「수업 연결」을 누르면 입장 코드가 나와요.';
  }
}

/* ---------- QR 크게 보기 : 늦게 온 학생용 (J 키) ---------- */
function toggleQr() {
  let o = $('#lvQr'); if (o) { o.remove(); return; }
  if (!live) return;
  const url = studentUrl(), full = url + '?c=' + live.code;
  o = mk('<div id="lvQr" class="ui"><div class="qb"><img alt="입장 QR 코드" src="https://api.qrserver.com/v1/create-qr-code/?size=600x600&margin=0&data=' + encodeURIComponent(full) + '"></div>' +
    '<div><div style="font-size:3vh;color:#a1a1a6">입장 코드</div><div class="c">' + esc(live.code) + '</div><div class="u">' + esc(url.replace(/^https?:\/\//, '')) + '</div><div class="n"><span class="cnt">' + members.length + '</span>명 들어왔어요</div><div class="h">코드와 ' + (sess && sess.joinMode === 'name' ? '이름' : '학번') + '을 넣어요 · 아무 곳이나 누르면 닫혀요 (J)</div></div></div>');
  document.body.appendChild(o);
  o.addEventListener('click', () => o.remove());
}

/* ---------- 선생님 휴대폰 리모컨 QR ---------- */
function remoteQr() {
  const old = $('#lvQr'); if (old) old.remove();
  const url = new URL('remote.html', import.meta.url).href.split('?')[0];
  const o = mk('<div id="lvQr" class="ui"><div class="qb"><img alt="리모컨 QR 코드" src="https://api.qrserver.com/v1/create-qr-code/?size=600x600&margin=0&data=' + encodeURIComponent(url) + '"></div>' +
    '<div><div style="font-size:3vh;color:#a1a1a6">선생님 전용</div><div class="c" style="font-size:9vh;letter-spacing:0">휴대폰 리모컨</div><div class="u">' + esc(url.replace(/^https?:\/\//, '')) + '</div>' +
    '<div class="h" style="font-size:3vh;line-height:1.6;margin-top:4vh">1. 휴대폰 카메라로 QR을 찍어요<br>2. 이 노트북과 같은 구글 계정으로 로그인 (처음 한 번만)<br>3. 홈 화면에 추가해 두면 다음부터 바로 열려요</div>' +
    '<div class="h">학생들이 보지 않을 때 여세요 · 아무 곳이나 누르면 닫혀요</div></div></div>');
  document.body.appendChild(o);
  o.addEventListener('click', () => o.remove());
}

/* ---------- 두 가지 보내기 고르기 ---------- */
function dualMenu(pb, id, tid) {
  const old = $('.pbmenu', pb); if (old) { old.remove(); return; }
  const m = mk('<div class="pbmenu nonav"><button data-k="a"><b>미션 활동</b><span>' + esc(titleOfPush(id)) + ' · 제출하면 채점돼요</span></button><button data-k="b"><b>이 장면 그대로</b><span>화면 속 실험을 학생이 직접 조작해요</span></button></div>');
  pb.appendChild(m);
  m.addEventListener('click', (e) => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; m.remove(); togglePush(b.dataset.k === 'a' ? id : tid); });
}

/* ---------- 기회 수 고르기 (자 잡기 등) ---------- */
function triesMenu(pb, id, opts) {
  const old = $('.pbmenu', pb); if (old) { old.remove(); return; }
  const m = mk('<div class="pbmenu nonav">' + opts.map((n) => '<button data-n="' + n + '"><b>기회 ' + n + '번</b><span>학생마다 ' + n + '번까지 할 수 있어요</span></button>').join('') + '<button data-n="0"><b>제한 없이</b><span>몇 번이든 할 수 있어요</span></button></div>');
  pb.appendChild(m);
  m.addEventListener('click', (e) => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; m.remove(); togglePush(id, +b.dataset.n || null); });
}

/* ---------- 결과 집계 ---------- */
// 같은 수업 코드로 여러 차시를 해도 이 차시의 답만 센다
const LID = (document.querySelector('meta[name=lesson]') || {}).content || '';
const sameAct = (x, id) => (x.item || x.pushId) === id && (!x.lesson || x.lesson === LID);
function stats(id) {
  const a = answers.filter((x) => sameAct(x, id));
  const ok = a.filter((x) => x.correct === true).length;
  return { a, n: a.length, ok, pct: a.length ? Math.round(ok / a.length * 100) : 0 };
}
// 기회 수가 있는 장면(자 잡기)은 보낼 때마다 새 판: 이번 판 기록만 센다
const lastRound = {};
function roundStats(id) {
  if (sess && sess.push && sess.push.id === id) lastRound[id] = sess.push.seq;
  let r = lastRound[id];
  const all = answers.filter((x) => sameAct(x, id));
  if (r == null) r = all.reduce((m, x) => Math.max(m, (x.value && x.value.round) || 0), 0) || null;
  const a = all.filter((x) => x.value && x.value.round === r);
  return { a, n: a.length, ok: 0, pct: 0 };
}
function bar(p) { return '<span class="bar"><i style="width:' + p + '%"></i></span>'; }
function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }

/* ---------- 반 협동 보스전 (공통 틀) ----------
   보스 장면(data-boss)을 보낼 때: 반 인원에 맞춘 보스 체력 · 마지막 한 방 체력 · 모둠 나눔(번호 차례로 k 모둠)을 push.boss 에 담는다.
   학생 기록(value.hit · miss · fhit)을 모두 더해 보스 체력을 세고, session.bossHp 에 적어 학생 태블릿에 알린다(student.html → bossnet.js → 게임).
   체력 = 처음 체력 − 맞힘 + 틀림 ÷ 2 (마지막 한 방 체력 아래로는 내려가지 않음) − 마지막 한 방 맞힘 */
const BOSS_SHAPE = ['▲', '●', '■', '◆'], BOSS_TEAM = ['가', '나', '다', '라'];
function bossCfg(sc, seq) {
  const k = Math.min(4, Math.max(2, +sc.dataset.bossTeams || 3)), per = +sc.dataset.bossHp || 4, n = Math.max(1, members.length);
  const ms = members.slice().sort((a, b) => String(a.sid || '').localeCompare(String(b.sid || ''), 'ko', { numeric: true }) || String(a.uid).localeCompare(String(b.uid)));
  const teams = {}; ms.forEach((m, i) => { teams[m.uid] = Math.floor(i * k / ms.length); });
  return { seed: Math.floor(Math.random() * 1e6), k, max: Math.max(8, Math.round(n * per)), fin: Math.max(3, Math.round(n / 3)), teams, seq };
}
function bossTeamOf(cfg, uid) { if (cfg.teams && cfg.teams[uid] != null) return cfg.teams[uid]; let h = 0; String(uid).split('').forEach((c) => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h % cfg.k; }
const bossSeen = {}; let bossPutT = 0, bossPut = '';
function bossState(id, S) {
  const cfg = sess && sess.push && sess.push.id === id && sess.push.boss ? sess.push.boss : (bossSeen[id] || null);
  if (!cfg) return null; bossSeen[id] = cfg;
  let hit = 0, miss = 0, fhit = 0; const per = {};
  S.a.forEach((x) => { const v = x.value || {}; hit += v.hit | 0; miss += v.miss | 0; fhit += v.fhit | 0; per[x.uid] = (v.hit | 0) + (v.fhit | 0); });
  const ord = Math.min(cfg.max, Math.max(cfg.fin, cfg.max - hit + Math.floor(miss / 2))), hp = Math.max(0, ord - fhit);
  const prev = sess && sess.bossHp && sess.bossHp.seq === cfg.seq ? sess.bossHp : null;
  const beat = prev && prev.beat ? prev.beat : (hp <= 0 ? Math.max(1, Date.now() - cfg.seq) : 0);
  return { cfg, hit, miss, fhit, hp: beat ? 0 : hp, beat, per };
}
function bossWrite(B) {
  if (!live || !sess || !sess.push || !sess.push.boss || sess.push.boss.seq !== B.cfg.seq) return;
  const v = { seq: B.cfg.seq, hp: B.hp, max: B.cfg.max, fin: B.cfg.fin, beat: B.beat || 0 }, key = JSON.stringify(v);
  if (key === bossPut || (sess.bossHp && JSON.stringify(sess.bossHp) === key)) return;
  bossPut = key; clearTimeout(bossPutT);
  bossPutT = setTimeout(() => { updateDoc(live.ref, { bossHp: v }).catch(() => {}); }, 700);
}
function bossPaint(sc, id, S, on) {
  let el = $('.lvb[data-k="boss"]', sc);
  if (!el) { const g = $('.gm', sc); el = mk('<div class="abs lvb nonav" data-k="boss" style="z-index:3"></div>'); if (g) { el.style.left = g.style.left; el.style.top = g.style.top; el.style.width = g.style.width; el.style.height = '620px'; } sc.appendChild(el); }
  const B = bossState(id, S); el.classList.toggle('on', !!B && (on || S.n > 0)); if (!B) { el.innerHTML = ''; return; }
  if (on) bossWrite(B);
  const c = B.cfg, f = c.max ? B.hp / c.max : 0, fin = B.hp > 0 && B.hp <= c.fin, win = B.hp <= 0;
  const cloud = win ? '<svg width="260" height="200" viewBox="0 0 260 200"><circle cx="130" cy="100" r="56" fill="#ffd60a"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return '<line x1="' + (130 + Math.cos(a) * 70) + '" y1="' + (100 + Math.sin(a) * 70) + '" x2="' + (130 + Math.cos(a) * 92) + '" y2="' + (100 + Math.sin(a) * 92) + '" stroke="#ffd60a" stroke-width="9" stroke-linecap="round"/>'; }).join('') + '</svg>'
    : '<svg width="300" height="200" viewBox="0 0 300 200"><g fill="' + (f > .35 ? '#3c4350' : '#6b7280') + '"><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="2.4s" repeatCount="indefinite"/><circle cx="150" cy="96" r="66"/><circle cx="90" cy="118" r="50"/><circle cx="212" cy="118" r="52"/><circle cx="120" cy="66" r="44"/><circle cx="180" cy="70" r="40"/><circle cx="128" cy="104" r="12" fill="#fff"/><circle cx="172" cy="104" r="12" fill="#fff"/><circle cx="130" cy="108" r="6" fill="#1c1c1e"/><circle cx="174" cy="108" r="6" fill="#1c1c1e"/><path d="M110 82 L138 90 M190 82 L162 90" stroke="#1c1c1e" stroke-width="5"/></g></svg>';
  const tm = Array.from({ length: c.k }, () => ({ names: [], n: 0, hit: 0 }));
  members.forEach((m) => { const t = tm[bossTeamOf(c, m.uid)]; if (!t) return; t.n++; t.hit += B.per[m.uid] || 0; const w = who(m.sid); if (w) t.names.push(w); });
  const sec = B.beat ? Math.round(B.beat / 1000) : 0;
  el.innerHTML = '<div class="bossp"><div class="bl">' + cloud + '<div class="bnm' + (win ? ' bwin' : '') + '">' + (win ? '반이 이겼어요!' : esc(sc.dataset.bossName || '반 보스')) + '</div>' +
    '<div class="bhp' + (fin ? ' fin' : '') + '"><i style="width:' + Math.round(f * 100) + '%"></i><u style="left:' + (c.fin / c.max * 100) + '%"></u></div>' +
    '<div class="bnum">체력 ' + B.hp + ' / ' + c.max + '</div>' +
    '<div class="bst">' + (win ? (sec ? sec + '초 만에 물리쳤어요' : '물리쳤어요') : fin ? '마지막 한 방! ' + esc(sc.dataset.bossFin || '') : '맞힘 ' + (B.hit + B.fhit) + ' · 틀림 ' + B.miss + (on ? '' : ' · 회수함')) + '</div></div>' +
    '<div class="br"><div class="bth">모둠 · 맞힌 개수 ' + (sc.dataset.bossTeamNote ? '· ' + esc(sc.dataset.bossTeamNote) : '') + '</div><div class="bts">' +
    tm.map((t, i) => '<div class="bt"><h3>' + BOSS_TEAM[i] + ' ' + BOSS_SHAPE[i] + ' 모둠</h3><div class="bh">맞힘 ' + t.hit + ' · ' + t.n + '명</div><div class="bn">' + (t.names.length ? t.names.map(esc).join(', ') : '') + '</div></div>').join('') + '</div></div></div>';
}

function paintScene(sc) {
  if (sc.dataset.try && live) {
    const id = tryId(L.scenes.indexOf(sc)), S = sc.dataset.tries ? roundStats(id) : stats(id), pb = $('.pushbox', sc), on = sess && sess.push && sess.push.id === id;
    const lim = on && sess.push.tries ? ' · 기회 ' + sess.push.tries + '번' : '';
    if (pb) { const b = $('.pb-send', pb); b.textContent = on ? '회수하기' : '학생에게 보내기'; b.classList.toggle('on', on); $('.st2', pb).textContent = (on || S.n) ? S.n + ' / ' + members.length + (sc.dataset.tries ? '명 참여' : '명 해 봤어요') + lim : ''; }
    const boss = sc.dataset.boss !== undefined;
    if (boss) bossPaint(sc, id, S, on);
    const bd = $('.lvb[data-k="board"]', sc);
    if (bd) {
      const rec = S.a.filter((x) => x.value && typeof x.value.best === 'number').sort((a, b) => (a.value.low === false ? b.value.best - a.value.best : a.value.best - b.value.best));
      bd.classList.toggle('on', rec.length > 0 && !(boss && on));   /* 보스전은 진행 중에 개인 순위를 숨기고, 회수한 뒤에 보여 줌 */
      bd.innerHTML = rec.length ? '<div class="board"><span>🏆 최고 기록</span>' + rec.slice(0, 5).map((x, k) => '<span class="rk">' + (k + 1) + '위 ' + (who(x.sid) ? '<b>' + esc(who(x.sid)) + '</b> ' : '') + esc(x.value.bestTxt || x.value.best.toFixed(1) + ' cm') + '</span>').join('') + '</div>' : '';
    }
    return;
  }
  const id = sc.dataset.push;
  if (!id || !ITEMS[id] || !live) return;
  const it = ITEMS[id], S = stats(id), pb = $('.pushbox', sc);
  const tid = tryId(L.scenes.indexOf(sc)), onTry = !!(sc.dataset.dual && sess && sess.push && sess.push.id === tid);
  const on = (sess && sess.push && sess.push.id === id) || onTry;
  if (pb && onTry) {
    const b = $('.pb-send', pb); b.textContent = '회수하기'; b.classList.add('on');
    $('.st2', pb).textContent = '장면 그대로 · ' + stats(tid).n + ' / ' + members.length + '명 해 봤어요';
  } else if (pb) {
    const b = $('.pb-send', pb); b.textContent = on ? '회수하기' : '학생에게 보내기'; b.classList.toggle('on', on);
    $('.pb-res', pb).textContent = sc.classList.contains('lvshow') ? '결과 숨기기' : '결과 보기';
    $('.st2', pb).textContent = (on || S.n) ? S.n + ' / ' + members.length + '명 제출' + (it.type === 'predict' || it.type === 'exit' || it.type === 'share' ? '' : ' · ' + (it.type.startsWith('sim-') ? '미션 성공 ' : '정답 ') + S.pct + '%') : '';
  }
  if (it.type === 'ox') {
    const pre = id === 'ox-post' ? stats('ox-pre') : null;
    $$('.lv[data-i]', sc).forEach((el) => {
      const i = +el.dataset.i, st = it.statements[i];
      const o = S.a.filter((x) => x.value && x.value[i] === true).length, xx = S.a.filter((x) => x.value && x.value[i] === false).length;
      const right = st.a ? o : xx;
      let h = '<div class="lvrow"><span>O <b>' + o + '</b></span><span>X <b>' + xx + '</b></span>' + bar(pct(right, S.n)) + '<span>정답 <b>' + pct(right, S.n) + '%</b></span>';
      if (pre) { const pr = pre.a.filter((x) => x.value && x.value[i] === st.a).length; h += '<span>수업 전 <b>' + pct(pr, pre.n) + '%</b></span>'; }
      el.innerHTML = h + '</div>';
    });
  } else if (it.type === 'predict') {
    const lab = (o) => (it.labels && it.labels[o]) || o;
    const cnt = (c) => (c.options || it.options).map((o) => '<span>' + esc(it.short && it.short[o] || lab(o)) + ' <b>' + S.a.filter((x) => x.value && (x.value[c.k] || []).includes(o)).length + '</b></span>').join('');
    $$('.lv[data-k]', sc).forEach((el) => {
      if (el.dataset.k === 'all') {
        el.innerHTML = it.cards.map((c) => '<div class="lvrow" style="font-size:24px"><b style="min-width:30px">' + c.k + '</b><span style="color:var(--fg)">' + esc(c.t) + '</span>' + cnt(c) + '</div>').join('');
        return;
      }
      const c = it.cards.find((x) => x.k === el.dataset.k); if (!c) return;
      el.innerHTML = '<div class="lvrow" style="font-size:24px;flex-wrap:wrap">' + cnt(c) + '</div>';
    });
  } else if (it.type.startsWith('sim-')) {
    $$('.lv[data-k="sum"]', sc).forEach((el) => {
      el.innerHTML = '<div class="lvrow"><span>미션 「' + esc(it.target.text) + '」 성공 <b>' + S.ok + '</b> / ' + S.n + '명</span>' + bar(S.pct) + '</div>';
    });
  } else if (it.type === 'choice') {
    $$('.lv[data-i]', sc).forEach((el) => {
      const i = +el.dataset.i, c = S.a.filter((x) => x.value === i).length;
      el.innerHTML = '<b>' + c + '명</b> (' + pct(c, S.n) + '%)';
    });
  } else if (it.type === 'exit') {
    // 결과 보기: 「아직 궁금한 것」을 이름 없이 보여 줌 (다음 시간 시작에 쓰기 좋음)
    $$('.lv[data-k="exit"]', sc).forEach((el) => {
      const w = S.a.map((x) => x.value && x.value.wonder).filter((t) => t && t.length >= 4).slice(-8);
      el.innerHTML = w.length ? '<div class="lvrow" style="flex-wrap:wrap;gap:10px;font-size:24px">' + w.map((t) => '<span style="background:rgba(255,255,255,.1);border-radius:12px;padding:6px 14px;color:var(--fg)">' + esc(t) + '</span>').join('') + '</div>' : '';
    });
  } else if (it.type === 'share') {
    // 조사 공유판: 이름 없이 두 줄(방출·흡수)로 카드를 모음 · 누르면 크게, ×는 숨기기
    $$('.lv[data-k="share"]', sc).forEach((el) => {
      if (!el.dataset.bound) {
        el.dataset.bound = '1';
        el.addEventListener('click', (e) => {
          const card = e.target.closest('.shcard'); if (!card) return;
          e.stopPropagation(); e.preventDefault();
          const key = card.dataset.key;
          if (e.target.closest('.shx')) { SHARE_HIDE.add(key); if (SHARE_BIG === key) SHARE_BIG = null; }
          else SHARE_BIG = SHARE_BIG === key ? null : key;
          paintScene(sc);
        });
      }
      el.innerHTML = it.rows.map((r) => {
        const cards = [];
        S.a.forEach((x, i) => {
          const v = x.value || {}, t = (v[r.k] || '').trim(); if (t.length < 2) return;
          const key = (x.sid || x.uid || i) + '|' + r.k; if (SHARE_HIDE.has(key)) return;
          const why = (v[r.why] || '').trim();
          cards.push('<div class="shcard' + (SHARE_BIG === key ? ' big' : '') + '" data-key="' + esc(key) + '">' + esc(t) + (why ? '<small>' + esc(why) + '</small>' : '') + '<button class="shx" aria-label="숨기기">×</button></div>');
        });
        return '<div class="shlab">' + esc(r.label) + ' · ' + cards.length + '</div><div class="shrow">' + (cards.join('') || '<span class="lvrow">아직 없어요</span>') + '</div>';
      }).join('');
    });
  } else if (it.type === 'numbers') {
    $$('.lv[data-i]', sc).forEach((el) => {
      const i = +el.dataset.i, f = it.fields[i];
      const c = S.a.filter((x) => x.value && Number(x.value[i]) === f.a).length;
      el.innerHTML = '<div class="lvrow"><span>' + esc(f.label) + ' 정답 <b>' + c + '</b> / ' + S.n + '명</span>' + bar(pct(c, S.n)) + '</div>';
    });
  }
}

/* ---------- 질문 ---------- */
function closeQ() { const q = $('#lvQ'); if (q) q.remove(); }
function toggleQ() { if ($('#lvQ')) { closeQ(); return; } const f = $('#lvFind'); if (f) f.remove(); const t = $('#lvToast'); if (t) t.remove(); document.body.appendChild(mk('<div id="lvQ" class="ui"></div>')); paintQ(); }
function paintQ() {
  const box = $('#lvQ'); if (!box) return;
  const list = questions.slice().sort((a, b) => (a.seen - b.seen));
  box.innerHTML = '<h3>학생 질문 <span style="font-size:14px;color:#a1a1a6">이름 없이 보여요</span><button aria-label="닫기">×</button></h3>' +
    (list.length ? list.map((q) => {
      const hits = bestScenes(q.text, 2);
      return '<div class="lvq' + (q.seen ? ' seen' : '') + '"><div class="tx">' + esc(q.text) + '</div><div class="mt">' + (q.sceneTitle ? '보낸 때 · ' + esc(q.sceneTitle) : '') + '</div><div class="bt">' +
        hits.map((h) => '<button data-go="' + h.i + '">→ ' + esc(L.title(h.i)) + '</button>').join('') +
        (q.seen ? '' : '<button class="ok" data-ok="' + q.id + '">답했어요</button>') + '</div></div>';
    }).join('') : '<p style="color:#a1a1a6">아직 들어온 질문이 없어요.</p>');
  $('h3 button', box).onclick = closeQ;
  box.onclick = (e) => {
    const g = e.target.closest('button[data-go]'); if (g) { L.show(+g.dataset.go, 0); return; }
    const o = e.target.closest('button[data-ok]'); if (o) updateDoc(doc(live.ref, 'questions', o.dataset.ok), { seen: true }).catch((er) => alert(errMsg(er)));
  };
}
function qNotice() {
  const n = unseen().length; if (!n) return;
  let t = $('#lvToast'); if (t) t.remove();
  t = mk('<div id="lvToast" class="ui"><span>질문이 ' + n + '개 들어와 있어요</span><button>열기 (Q)</button></div>');
  document.body.appendChild(t);
  $('button', t).addEventListener('click', () => { t.remove(); toggleQ(); });
  clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 8000);
}

/* ---------- 시작 (학생 복습판 ?s=1 에서는 실시간 기능을 쓰지 않음) ---------- */
if (!STU) init();

if (!STU) {   /* 수업 끼워넣기 (교사 화면만, 모든 차시) */
  const qi = document.createElement('script');
  qi.src = new URL('./insert/quick-insert-v2.js?v=20261226r15', import.meta.url).href;
  document.head.appendChild(qi);
}

import('./gamefx.js?v=20261227b').catch(() => {});   /* 학생 태블릿 게임 큰 화면 (solo 일 때만 동작) */
import('./bossnet.js?v=20261218a').catch(() => {});   /* 반 협동 보스전: 학생 태블릿 게임 ↔ 학생 앱 연결 (solo 일 때만 동작) */
