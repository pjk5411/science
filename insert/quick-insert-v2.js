/* ============================================================================
 * 교사 수업 끼워넣기 v2 — 시범 미리보기 (2026-12-24)
 * ----------------------------------------------------------------------------
 * - 모든 수업 화면에서 live-tv.js 가 불러온다 (차시 파일에는 따로 넣지 않는다).
 * - 안내·영상·뉴스·자료 데이터는 quick-insert-sample.json (또는 구글 시트 CSV) 에서 읽는다.
 *   → HTML 을 다시 배포해도 데이터 파일은 그대로 남는다.
 * - 수업 화면 위에 상시 버튼을 새로 띄우지 않는다.
 *   기존 「도구」 패널 안에 두 항목(📌 끼워넣기 · 📄 A4 학습지)만 조용히 더한다.
 * - I 키: 끼워넣기 열기 (Q 는 live-tv.js 질문 기능) (입력칸 포커스 중엔 무시) · Esc / ✕ : 바로 닫아 보던 장면으로.
 * ========================================================================== */
(function () {
  'use strict';
  if (window.__quickInsert2) return;
  window.__quickInsert2 = true;

  var QS = new URLSearchParams(location.search);
  if (QS.get('s') === '1' || document.body.classList.contains('solo')) return; /* 학생 복습판 제외 */

  var ME = document.currentScript;
  var SCRIPT_URL = (ME && ME.src) ? ME.src : (location.origin + '/quick-insert-v2.js');
  var BASE = new URL('.', SCRIPT_URL).href;                 /* …/science-pilot-l3/ */
  var A4_BASE = new URL('notes/', SCRIPT_URL).href;         /* …/quick-insert-l3-preview/notes/ (미니앱 번들에 복사한 A4 5판) */
  /* 2026-12-25 미니앱 체험판: 외부 유튜브 썸네일(i.ytimg.com) 대신 번들 안 로컬 썸네일을 쓴다 */
  var LOCAL_THUMBS = { 'oKb2tCtpvNU': 'thumbs/slinky.jpg', 'oYEgdZ3iEKA': 'thumbs/apollo15.jpg', '3cODjNUwaFo': 'thumbs/gravity-kor.jpg' };
  var DATA_URL = new URL('quick-insert-sample.json', SCRIPT_URL).href;

  /* ---------------------------------------------------------------- 저장 키 */
  var K = {
    badges: 'qi2.badges.v1',
    pick: 'qi2.pick.v1',
    score: 'qi2.score.v1',
    videos: 'qi2.videos.v1',
    mats: 'qi2.mats.v1',
    sheet: 'qi2.sheetUrl.v1',
    team: 'qi2.team.v1',
    roster: 'qi2.roster.v1',      /* v2.1 반 명렬표 (이 브라우저에만 저장) */
    noticeEdit: 'qi2.noticeEdit.v1', /* v2.1 안내 카드 추가·수정·삭제분 */
    matMeta: 'qi2.matMeta.v1',    /* v2.1 내 수업자료 고정·보관·수정·지움 */
    teams: 'qi2.teams.v1'         /* v2.1 저장한 모둠 배정 목록 */
  };

  /* ---------------------------------------------------------------- 도우미 */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function clamp(n, a, b) { n = parseInt(n, 10); if (isNaN(n)) n = a; return Math.max(a, Math.min(b, n)); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function absUrl(u) { u = String(u || '').trim(); if (!u) return ''; if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return u; try { return new URL(u, BASE).href; } catch (e) { return u; } }
  function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u || ''; } }
  function isTyping(t) {
    if (!t) return false;
    var tag = t.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable === true;
  }

  /* ---------------------------------------------------------------- 유튜브 */
  function parseTime(s) {
    var m = String(s || '').match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
    if (!m || !(m[1] || m[2] || m[3])) return 0;
    return (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0));
  }
  function parseYouTube(text) {
    var s = String(text || '').trim();
    if (!s) return null;
    var id = '';
    var m = s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) id = m[1];
    else if (/^[\w-]{11}$/.test(s)) id = s;
    if (!id) return null;
    var tm = s.match(/[?&#](?:t|start)=([0-9hms]+)/i);
    var start = tm ? parseTime(tm[1]) : 0;
    return {
      id: id,
      start: start,
      url: 'https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start + 's' : ''),
      embed: 'https://www.youtube-nocookie.com/embed/' + id +
        '?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3' + (start ? '&start=' + start : ''),
      thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'
    };
  }

  /* ---------------------------------------------------------------- 구글 시트 CSV */
  function normalizeSheetUrl(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/docs\.google\.com\/spreadsheets\/.*\/pubhtml/.test(u)) {
      u = u.replace(/\/pubhtml.*$/, '/pub');
      u += (u.indexOf('?') >= 0 ? '&' : '?') + 'output=csv';
    } else if (/docs\.google\.com\/spreadsheets\/.*\/pub(?:[?#]|$)/.test(u) && !/[?&]output=/.test(u)) {
      u += (u.indexOf('?') >= 0 ? '&' : '?') + 'output=csv';
    }
    return u;
  }
  function parseCSV(text) {
    var rows = [], row = [], cur = '', q = false;
    text = String(text || '').replace(/^\uFEFF/, '');
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\r') { /* skip */ }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
  }
  var ALIAS = {
    type: ['유형', '종류', '분류', 'type'],
    label: ['라벨', '구분', 'label'],
    title: ['제목', '이름', 'title'],
    body: ['내용', '설명', '요약', 'body'],
    url: ['링크', '주소', 'url', 'link'],
    image: ['이미지', '사진', 'image', 'img']
  };
  function normKey(s) { return String(s == null ? '' : s).replace(/\s+/g, '').toLowerCase(); }
  function findCol(header, key) {
    var hs = header.map(normKey), as = ALIAS[key];
    for (var i = 0; i < hs.length; i++) if (as.indexOf(hs[i]) >= 0) return i;
    return -1;
  }
  function sheetKind(v, url) {
    var s = String(v || '').trim().toLowerCase();
    if (/유튜브|영상|동영상|video|youtube/.test(s) || parseYouTube(url)) return 'video';
    if (/뉴스|기사|news/.test(s)) return 'news';
    if (/자료|이미지|사진|pdf|드라이브|슬라이드|링크|material|image|drive|link/.test(s)) return 'material';
    return 'notice';
  }
  function matTypeFromLabel(v, url) {
    var s = String(v || '').trim().toLowerCase();
    var u = String(url || '');
    if (/pdf/.test(s) || /\.pdf(\?|$)/i.test(u)) return 'pdf';
    if (/드라이브|슬라이드|drive|slide/.test(s) || /docs\.google\.com\/(presentation|document)/.test(u)) return 'drive';
    if (/이미지|사진|image|img/.test(s) || /\.(png|jpe?g|gif|webp|svg)(\?|$)/i.test(u)) return 'image';
    return 'link';
  }
  function rowsToData(rows) {
    var out = { notices: [], videos: [], news: [], materials: [] };
    if (!rows || !rows.length) return out;
    var header = rows[0];
    var hasHeader = findCol(header, 'type') >= 0 || findCol(header, 'title') >= 0;
    var ci = hasHeader ? {
      type: findCol(header, 'type'), label: findCol(header, 'label'), title: findCol(header, 'title'),
      body: findCol(header, 'body'), url: findCol(header, 'url'), image: findCol(header, 'image')
    } : { type: 0, label: 1, title: 2, body: 3, url: 4, image: 5 };
    var tones = ['blue', 'yellow', 'green', 'purple'];
    for (var r = hasHeader ? 1 : 0; r < rows.length; r++) {
      var row = rows[r];
      var cell = function (i) { return i >= 0 && i < row.length ? String(row[i]).trim() : ''; };
      var url = cell(ci.url), title = cell(ci.title), body = cell(ci.body), label = cell(ci.label), image = cell(ci.image);
      var kind = sheetKind(cell(ci.type), url);
      if (!title && !body && !url) continue;
      if (kind === 'video') {
        var yt = parseYouTube(url) || parseYouTube(title) || parseYouTube(body);
        if (yt) out.videos.push({ id: yt.id + '-' + out.videos.length, title: title || '유튜브 영상', sub: label || '', url: yt.url });
      } else if (kind === 'news') {
        out.news.push({
          id: 'sheet-news-' + out.news.length,
          title: title, summary: body.split(/\r?\n|\s\|\s/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 2),
          image: image, source: label || '', url: url
        });
      } else if (kind === 'material') {
        out.materials.push({ id: 'sheet-mat-' + out.materials.length, type: matTypeFromLabel(label || cell(ci.type), url), name: title || hostOf(url), url: url });
      } else {
        out.notices.push({
          id: 'sheet-notice-' + out.notices.length, label: label || '안내', tone: tones[out.notices.length % 4],
          title: title || '안내', body: body.split(/\r?\n|\s\|\s/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 3)
        });
      }
    }
    return out;
  }

  /* ---------------------------------------------------------------- 데이터 기본값 (JSON 을 못 읽을 때만) */
  /* 오프라인 체험판: fetch 가 막혀도(피클 미니앱) 전체 데이터가 보이도록 quick-insert-sample.json 내용을 그대로 내장 */
  var FALLBACK = {
    "_안내": "안내·영상·뉴스·자료를 여기에 적거나 구글 시트(웹에 게시 CSV)를 연결해요.",
    "version": 2,
    "lesson": {
      "subject": "과학",
      "title": "수업 끼워넣기"
    },
    "badges": [
      {
        "id": "tablet",
        "icon": "💻",
        "text": "태블릿 꺼내기",
        "on": true
      },
      {
        "id": "textbook",
        "icon": "📘",
        "text": "교과서 펴기",
        "on": true
      },
      {
        "id": "worksheet",
        "icon": "📄",
        "text": "활동지 받기",
        "on": true
      },
      {
        "id": "pencil",
        "icon": "✏️",
        "text": "필기구",
        "on": true
      }
    ],
    "notices": [],
    "videos": [],
    "news": [],
    "sheet": {
      "csvUrl": ""
    },
    "materials": []
  };

  /* ---------------------------------------------------------------- 상태 */
  var state = {
    lesson: { subject: '과학', title: '수업 끼워넣기' },
    base: null,             /* 파일/기본값 데이터 */
    sheet: null,            /* 시트에서 읽은 데이터 (있으면 우선) */
    source: 'file',         /* file | sheet | fallback */
    tab: 'notice',
    badges: [],             /* 합쳐진 배지 [{id,icon,text,on}] */
    notices: [],
    videos: [],             /* 파일 + 사용자 추가 */
    news: [],
    materials: [],          /* 파일 + 사용자 추가 */
    customVideos: lsGet(K.videos, []) || [],
    customMats: lsGet(K.mats, []) || [],
    badgeOv: lsGet(K.badges, {}) || {},
    playing: null,
    previewMode: false,
    zoom: null,
    viewing: null,
    a4Open: false,
    matFilter: 'lesson',
    matQuery: ''
  };
  var pick = (function () {
    var d = lsGet(K.pick, null) || {};
    return {
      count: clamp(d.count == null ? 28 : d.count, 1, 40),
      groups: clamp(d.groups == null ? 4 : d.groups, 1, 12),
      nodup: d.nodup !== false,
      log: Array.isArray(d.log) ? d.log : [],
      rolling: false
    };
  })();
  var score = (function () {
    var d = lsGet(K.score, null) || {};
    var c = clamp(d.count == null ? 4 : d.count, 1, 6);
    var sc = Array.isArray(d.scores) ? d.scores.slice(0, c).map(function (v) { return Math.max(0, parseInt(v, 10) || 0); }) : [];
    while (sc.length < c) sc.push(0);
    return { count: c, scores: sc };
  })();
  var team = (function () {
    var d = lsGet(K.team, null) || {};
    return {
      total: clamp(d.total == null ? 28 : d.total, 1, 60),
      groups: clamp(d.groups == null ? 4 : d.groups, 1, 12),
      result: null
    };
  })();
  function savePick() { lsSet(K.pick, { count: pick.count, groups: pick.groups, nodup: pick.nodup, log: pick.log }); }
  function saveScore() { lsSet(K.score, { count: score.count, scores: score.scores }); }
  function saveTeam() { lsSet(K.team, { total: team.total, groups: team.groups }); }
  function saveBadgeOv() { lsSet(K.badges, state.badgeOv); }

  /* ---------------- v2.1 반 명렬표 (이 브라우저에만 저장 · 서버/깃허브 전송 0건) ---------------- */
  var roster = (function () {
    var d = lsGet(K.roster, null);
    if (!d || !Array.isArray(d.list) || !d.list.length) d = { active: 'c1', mode: 'num', list: [{ id: 'c1', name: '1-1', students: [] }, { id: 'c2', name: '1-2', students: [] }] };
    d.list = d.list.map(function (c, i) {
      return {
        id: c.id || ('c' + i), name: c.name || ('반 ' + (i + 1)),
        students: Array.isArray(c.students) ? c.students.filter(function (s) { return s && s.name; }).map(function (s, j) { return { n: parseInt(s.n, 10) || (j + 1), name: String(s.name) }; }) : []
      };
    });
    if (!d.list.some(function (c) { return c.id === d.active; })) d.active = d.list[0].id;
    if (d.mode !== 'name') d.mode = 'num';
    return d;
  })();
  function saveRoster() { lsSet(K.roster, { active: roster.active, mode: roster.mode, list: roster.list }); }
  function activeClass() { return roster.list.filter(function (c) { return c.id === roster.active; })[0] || roster.list[0]; }
  function nameOfNum(n) { var c = activeClass(); if (!c) return ''; for (var i = 0; i < c.students.length; i++) if (c.students[i].n === n) return c.students[i].name; return ''; }
  function studentLabel(n) { var nm = nameOfNum(n); return (roster.mode === 'name' && nm) ? (n + ' ' + nm) : String(n); }
  function studentLabelFull(n) { var nm = nameOfNum(n); return nm ? (n + ' ' + nm) : String(n); }

  /* ---------------- v2.1 안내 카드 편집분 · 자료 메타 · 저장한 모둠 배정 ---------------- */
  var noticeEdit = (function () { var d = lsGet(K.noticeEdit, null) || {}; return { deleted: Array.isArray(d.deleted) ? d.deleted : [], edited: d.edited || {}, added: Array.isArray(d.added) ? d.added : [] }; })();
  function saveNoticeEdit() { lsSet(K.noticeEdit, noticeEdit); }
  var matMeta = lsGet(K.matMeta, null) || {};
  function saveMatMeta() { lsSet(K.matMeta, matMeta); }
  var teamsSaved = lsGet(K.teams, null) || [];
  if (!Array.isArray(teamsSaved)) teamsSaved = [];
  var big = { kind: null };

  /* ---------------------------------------------------------------- 스타일 */
  var CSS = `
#qi2-overlay,#qi2-a4,#qi2-a4view,#qi2-zoom,#qi2-player,#qi2-viewer,#qi2-big,#qi2-modal,#qi2-toast,#qi2-print{font-family:'Pretendard Variable',Pretendard,system-ui,-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#f5f5f7;-webkit-font-smoothing:antialiased;word-break:keep-all;line-height:1.3}
#qi2-overlay *,#qi2-a4 *,#qi2-a4view *,#qi2-zoom *,#qi2-player *,#qi2-viewer *,#qi2-big *,#qi2-modal *,#qi2-toast *,.qi-tools-extra *{box-sizing:border-box}
#qi2-overlay button,#qi2-a4 button,#qi2-a4view button,#qi2-zoom button,#qi2-player button,#qi2-viewer button,#qi2-big button,#qi2-modal button{font-family:inherit;cursor:pointer}
.qi2-layer{position:fixed;inset:0;display:none;flex-direction:column;background:#101012}
.qi2-layer.on{display:flex}
#qi2-overlay{z-index:70;outline:none}
#qi2-a4{z-index:72}
#qi2-a4view{z-index:74;background:#0e0e10;outline:none}
#qi2-player{z-index:76;background:#000}
#qi2-viewer{z-index:78;background:#0b0b0d}
#qi2-zoom{z-index:80;background:#0c0c0e;cursor:pointer;outline:none}
.qi-head{flex:none;display:flex;align-items:center;gap:clamp(10px,1.4vw,22px);padding:clamp(9px,1.3vh,16px) clamp(14px,2vw,36px);border-bottom:1px solid rgba(255,255,255,.09);background:#141416}
.qi-title{display:flex;flex-direction:column;line-height:1.16;flex:none;min-width:0}
.qi-title small{font-size:clamp(11px,.82vw,14px);color:#8e8e93;font-weight:600;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.qi-title b{font-size:clamp(15px,1.4vw,23px);font-weight:800;letter-spacing:-.01em}
.qi-tabs{display:flex;gap:5px;margin-left:auto;background:rgba(255,255,255,.06);padding:5px;border-radius:999px;min-width:0}
.qi-tab{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;color:#d2d2d7;font-weight:700;font-size:clamp(13px,1.1vw,19px);padding:clamp(6px,.85vh,11px) clamp(10px,1.1vw,20px);border-radius:999px;white-space:nowrap}
.qi-tab:hover{background:rgba(255,255,255,.1)}
.qi-tab.on{background:#2997ff;color:#00131f}
.qi-x{flex:none;display:inline-flex;align-items:center;gap:6px;border:0;background:rgba(255,255,255,.11);color:#fff;font-weight:700;font-size:clamp(13px,1.05vw,18px);padding:clamp(7px,.95vh,11px) clamp(11px,1.2vw,20px);border-radius:999px;white-space:nowrap;text-decoration:none}
.qi-x:hover{background:rgba(255,255,255,.2)}
.qi-body{flex:1;min-height:0;overflow:auto;padding:clamp(10px,1.6vh,22px) clamp(14px,2.2vw,40px)}
.qi-panel{display:none}
.qi-panel.on{display:block;animation:qiFade .22s ease-out}
@keyframes qiFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.qi-foot{flex:none;display:flex;justify-content:center;gap:clamp(10px,2vw,28px);flex-wrap:wrap;padding:4px 12px 9px;font-size:clamp(11px,.82vw,14px);color:#7c7c82;font-weight:600}
.qi-shead{display:flex;align-items:baseline;gap:12px;margin:2px 2px 9px;flex-wrap:wrap}
.qi-shead h2{font-size:clamp(16px,1.4vw,23px);font-weight:800;letter-spacing:-.01em}
.qi-shead p{font-size:clamp(12px,.92vw,15px);color:#8e8e93}
.qi-sp{margin-left:auto}
.qi-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;font-weight:700;font-size:clamp(14px,1.1vw,19px);padding:clamp(8px,1.05vh,13px) clamp(12px,1.25vw,22px);border-radius:14px;background:rgba(255,255,255,.1);color:#f5f5f7;text-decoration:none;transition:transform .08s,background .15s;white-space:nowrap}
.qi-btn:hover{background:rgba(255,255,255,.18)}
.qi-btn:active{transform:scale(.97)}
.qi-btn.primary{background:#2997ff;color:#00131f}
.qi-btn.primary:hover{background:#3ea5ff}
.qi-btn.ghost{background:transparent;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22)}
.qi-btn.ghost:hover{background:rgba(255,255,255,.08)}
.qi-btn.sm{font-size:clamp(12px,.9vw,15px);padding:7px 13px;border-radius:11px;font-weight:700}
.qi-btn[disabled]{opacity:.45;pointer-events:none}
.qi-in{min-width:0;border:0;outline:none;background:rgba(255,255,255,.08);color:#f5f5f7;font:inherit;font-weight:600;font-size:clamp(14px,1.05vw,18px);padding:clamp(8px,1.05vh,13px) 14px;border-radius:12px}
.qi-in::placeholder{color:#8e8e93;font-weight:500}
.qi-in:focus{box-shadow:0 0 0 2px #2997ff;background:rgba(255,255,255,.12)}
select.qi-in{appearance:none;-webkit-appearance:none;padding-right:32px;background-image:linear-gradient(45deg,transparent 50%,#a1a1a6 50%),linear-gradient(135deg,#a1a1a6 50%,transparent 50%);background-position:calc(100% - 17px) 55%,calc(100% - 12px) 55%;background-size:5px 5px,5px 5px;background-repeat:no-repeat}
.qi-stat{font-size:clamp(12px,.9vw,14px);color:#8e8e93;font-weight:600;min-height:1.2em}
.qi-stat.err{color:#ff8078}
.qi-stat.ok{color:#5ee085}
/* ---- 탭1: 입실 배지 ---- */
.qi-badges{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,.95vw,16px);margin-bottom:clamp(10px,1.7vh,22px)}
.qi-badge{position:relative;display:flex;flex-direction:column;align-items:center;gap:clamp(3px,.6vh,10px);padding:clamp(11px,1.65vh,22px) clamp(8px,.9vw,16px) clamp(10px,1.4vh,18px);border-radius:22px;background:#1d1d20;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);transition:opacity .2s,background .2s;min-width:0}
.qi-badge .qi-bicon{font-size:clamp(38px,4vw,66px);line-height:1.05}
.qi-badge .qi-btxt{width:100%;background:transparent;border:0;outline:none;text-align:center;color:#f5f5f7;font:inherit;font-weight:800;font-size:clamp(19px,1.85vw,32px);letter-spacing:-.01em;padding:4px 6px;border-radius:10px;word-break:keep-all}
.qi-badge .qi-btxt:hover{background:rgba(255,255,255,.07)}
.qi-badge .qi-btxt:focus{background:rgba(41,151,255,.2);box-shadow:0 0 0 2px #2997ff}
.qi-badge.off{background:#18181a}
.qi-badge.off .qi-bicon{filter:grayscale(1);opacity:.5}
.qi-badge.off .qi-btxt{text-decoration:line-through;text-decoration-thickness:2px;color:#7c7c82}
.qi-sw{display:inline-flex;align-items:center;gap:7px;border:0;background:transparent;color:#8e8e93;font:inherit;font-size:clamp(11px,.82vw,14px);font-weight:700;padding:3px 4px}
.qi-sw .qi-track{width:42px;height:24px;border-radius:999px;background:rgba(255,255,255,.16);position:relative;transition:background .18s;flex:none}
.qi-sw .qi-track::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .18s}
.qi-sw[aria-checked="true"]{color:#64d2ff}
.qi-sw[aria-checked="true"] .qi-track{background:#2997ff}
.qi-sw[aria-checked="true"] .qi-track::after{transform:translateX(18px)}
.qi-ncards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,.95vw,16px)}
.qi-ncard{position:relative;display:flex;flex-direction:column;border-radius:22px;background:#1d1d20;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);min-width:0;min-height:clamp(130px,19vh,205px);overflow:hidden}
.qi-ncard-main{flex:1;display:flex;flex-direction:column;gap:clamp(3px,.55vh,8px);text-align:left;padding:clamp(12px,1.7vh,22px) clamp(15px,1.4vw,28px) clamp(6px,.8vh,10px);border-radius:22px 22px 0 0;border:0;background:transparent;color:#f5f5f7;font:inherit;transition:background .15s;min-width:0;justify-content:center;width:100%}
.qi-ncard-main:hover{background:#25252a}
.qi-ncard-main:active{background:#2d2d33}
.qi-nlab{font-size:clamp(12px,.95vw,17px);font-weight:800;letter-spacing:.02em}
.qi-nlab.blue{color:#64d2ff}.qi-nlab.yellow,.qi-nlab.amber{color:#ffd60a}.qi-nlab.green{color:#30d158}.qi-nlab.purple{color:#bf5af2}
.qi-ntitle{font-size:clamp(21px,2.05vw,35px);font-weight:800;letter-spacing:-.015em;line-height:1.24}
.qi-nbody{font-size:clamp(15px,1.4vw,23px);color:#d2d2d7;line-height:1.45;font-weight:500}
.qi-nfoot{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:2px clamp(10px,1.1vw,20px) clamp(9px,1.2vh,14px) clamp(15px,1.4vw,28px)}
.qi-nzoom{display:block;margin-right:auto;text-align:left;font-size:clamp(10px,.78vw,13px);color:#7c7c82;font-weight:700}
.qi-nact{border:0;background:rgba(255,255,255,.08);color:#d2d2d7;font-weight:700;font-size:clamp(11px,.85vw,14px);padding:5px 11px;border-radius:9px;white-space:nowrap;min-height:30px}
.qi-nact:hover{background:rgba(255,255,255,.16)}
.qi-nact.armed{background:#ff453a;color:#fff}
/* ---- 확대(줌) ---- */
.qi-zbar{flex:none;display:flex;align-items:center;gap:12px;padding:clamp(10px,1.5vh,18px) clamp(16px,2vw,36px);font-size:clamp(13px,1vw,18px);color:#a1a1a6;font-weight:700}
.qi-zbar button{margin-left:auto}
.qi-zmain{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 clamp(18px,5vw,120px) 6vh;gap:clamp(8px,1.8vh,26px);overflow:auto}
.qi-zlab{font-size:clamp(17px,1.65vw,30px);font-weight:800}
.qi-zlab.blue{color:#64d2ff}.qi-zlab.yellow,.qi-zlab.amber{color:#ffd60a}.qi-zlab.green{color:#30d158}.qi-zlab.purple{color:#bf5af2}
.qi-ztitle{font-size:clamp(32px,4.3vw,80px);font-weight:800;letter-spacing:-.02em;line-height:1.16}
.qi-zbody{font-size:clamp(22px,2.55vw,48px);line-height:1.4;color:#e5e5ea;font-weight:700;max-width:1700px}
.qi-zbody div+div{margin-top:.35em}
.qi-zhint{font-size:clamp(12px,.9vw,16px);color:#7c7c82;font-weight:600}
.qi-zbadges{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:clamp(10px,1.6vw,28px);width:min(100%,1700px)}
.qi-zbadge{display:flex;flex-direction:column;align-items:center;gap:clamp(4px,1vh,14px);padding:clamp(14px,2.4vh,34px) 14px;border-radius:30px;background:#1d1d20;box-shadow:inset 0 0 0 2px rgba(255,255,255,.1)}
.qi-zbadge i{font-style:normal;font-size:clamp(56px,7vw,120px);line-height:1}
.qi-zbadge b{font-size:clamp(24px,2.9vw,56px);font-weight:800;letter-spacing:-.015em;line-height:1.2}
/* ---- 탭2: 영상·뉴스 ---- */
.qi-urlrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.qi-urlrow .qi-in{flex:1 1 180px}
.qi-vgrid,.qi-ngrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,.95vw,16px);margin-bottom:clamp(10px,1.7vh,20px)}
.qi-vcard{position:relative;display:flex;flex-direction:row;align-items:center;gap:clamp(10px,.9vw,16px);text-align:left;padding:clamp(7px,.85vw,11px);border:0;background:#1d1d20;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);color:#f5f5f7;font:inherit;transition:background .15s,transform .1s;min-width:0}
.qi-vcard:hover{background:#25252a}
.qi-vcard:active{transform:scale(.985)}
.qi-vthumb{position:relative;flex:none;width:clamp(140px,11.4vw,220px);aspect-ratio:16/9;border-radius:13px;background:#000;overflow:hidden}
.qi-vthumb img{width:100%;height:100%;object-fit:cover;display:block}
.qi-vthumb::before{content:'';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:clamp(34px,2.6vw,48px);height:clamp(34px,2.6vw,48px);border-radius:50%;background:rgba(0,0,0,.62);z-index:1}
.qi-vthumb::after{content:'';position:absolute;left:calc(50% + 2px);top:50%;transform:translate(-50%,-50%);border-style:solid;border-color:transparent transparent transparent #fff;border-width:clamp(7px,.58vw,10px) 0 clamp(7px,.58vw,10px) clamp(10px,.85vw,16px);z-index:2}
.qi-vmeta{display:flex;flex-direction:column;gap:4px;min-width:0;padding-right:4px}
.qi-vt{padding:0;font-size:clamp(15px,1.25vw,21px);font-weight:800;line-height:1.28;letter-spacing:-.01em}
.qi-vs{padding:0;font-size:clamp(12px,.88vw,15px);color:#8e8e93;font-weight:600}
.qi-vdel{position:absolute;right:8px;top:8px;z-index:3;width:30px;height:30px;border-radius:50%;border:0;background:rgba(0,0,0,.66);color:#fff;font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center}
.qi-vdel:hover{background:#ff453a}
.qi-vempty{grid-column:1/-1;padding:18px;border:1.5px dashed rgba(255,255,255,.16);border-radius:16px;color:#7c7c82;font-weight:600;font-size:clamp(13px,.95vw,16px);text-align:center}
.qi-news{display:flex;flex-direction:column;background:#1d1d20;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);min-width:0}
.qi-nimg{aspect-ratio:16/9;background:#26262a;overflow:hidden;width:100%}
.qi-nimg img{width:100%;height:100%;object-fit:cover;display:block}
.qi-nimg.noph{display:flex;align-items:center;justify-content:center;color:#7c7c82;font-size:clamp(12px,.9vw,15px);font-weight:700}
.qi-nwrap{padding:clamp(8px,1.1vh,13px) 16px clamp(10px,1.3vh,15px);display:flex;flex-direction:column;gap:5px;flex:1}
.qi-nt{font-size:clamp(16px,1.35vw,23px);font-weight:800;line-height:1.26;letter-spacing:-.012em}
.qi-ns{font-size:clamp(13px,1.05vw,18px);color:#d2d2d7;line-height:1.45;font-weight:500}
.qi-nfoot{display:flex;align-items:center;gap:10px;margin-top:4px}
.qi-nsrc{font-size:clamp(11px,.8vw,13px);color:#8e8e93;font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.qi-orig{flex:none;font-size:clamp(11px,.82vw,14px);padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#d2d2d7;text-decoration:none;font-weight:700}
.qi-orig:hover{background:rgba(255,255,255,.18)}
/* ---- 플레이어 ---- */
.qi-phead{flex:none;display:flex;align-items:center;gap:10px;padding:clamp(8px,1.2vh,14px) clamp(12px,1.8vw,28px);background:#101012;border-bottom:1px solid rgba(255,255,255,.09)}
.qi-pname{font-weight:800;font-size:clamp(14px,1.2vw,20px);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
.qi-pbody{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:clamp(8px,1.5vh,20px)}
.qi-frame{position:relative;width:min(100%,calc((100vh - 150px) * 16 / 9));aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.12)}
.qi-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.qi-poster{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:min(100%,1200px)}
.qi-poster img{width:min(100%,calc((100vh - 290px) * 16 / 9));aspect-ratio:16/9;object-fit:cover;border-radius:16px;display:block;background:#1d1d20}
.qi-poster p{font-size:clamp(13px,1vw,17px);color:#a1a1a6;font-weight:600}
.qi-playercol{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;max-width:100%;min-height:0}
.qi-pnote{font-size:clamp(12px,.9vw,15px);color:#8e8e93;font-weight:600;text-align:center;line-height:1.4}
/* ---- 탭3: 수업 도구 ---- */
.qi-tgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,1.05vw,18px);align-items:stretch;flex:1;width:100%}
.qi-panel[data-qi-panel="tools"].on{display:flex;min-height:100%}
.qi-tool{display:flex;flex-direction:column;gap:clamp(6px,.95vh,13px);background:#18181b;border-radius:24px;padding:clamp(13px,1.45vw,24px);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);min-width:0}
.qi-th{display:flex;align-items:center;gap:9px;font-size:clamp(17px,1.5vw,26px);font-weight:800;letter-spacing:-.01em;flex-wrap:wrap}
.qi-no{display:inline-flex;align-items:center;justify-content:center;width:clamp(23px,1.9vw,32px);height:clamp(23px,1.9vw,32px);border-radius:9px;background:rgba(41,151,255,.2);color:#64d2ff;font-size:clamp(13px,1.05vw,18px);font-weight:800;flex:none}
.qi-stp{display:inline-flex;align-items:center;gap:3px;background:rgba(255,255,255,.07);border-radius:12px;padding:3px}
.qi-stp button{width:clamp(30px,2.5vw,40px);height:clamp(30px,2.5vw,40px);border-radius:9px;border:0;background:rgba(255,255,255,.1);color:#f5f5f7;font-size:clamp(17px,1.45vw,24px);font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;padding:0}
.qi-stp button:hover{background:rgba(255,255,255,.2)}
.qi-stp input{width:clamp(42px,3.3vw,56px);background:transparent;border:0;outline:none;text-align:center;color:#fff;font:inherit;font-weight:800;font-size:clamp(17px,1.45vw,24px);-moz-appearance:textfield;padding:0}
.qi-stp input::-webkit-outer-spin-button,.qi-stp input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.qi-stp input:focus{box-shadow:0 0 0 2px #2997ff;border-radius:8px}
.qi-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:clamp(12px,.95vw,16px);color:#a1a1a6;font-weight:700}
.qi-fl{white-space:nowrap}
.qi-chk{display:flex;align-items:center;gap:8px;font-size:clamp(12px,.95vw,16px);color:#d2d2d7;font-weight:600;cursor:pointer;user-select:none}
.qi-chk input{width:22px;height:22px;accent-color:#2997ff;cursor:pointer;flex:none}
.qi-rou{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1 1 auto;min-height:clamp(96px,16.5vh,176px);border-radius:20px;background:#0c0c0e;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.1);overflow:hidden}
.qi-rou b{font-size:clamp(56px,10vh,150px);font-weight:800;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:#f5f5f7}
.qi-rou.done b{color:#ffd60a}
.qi-rou[data-state="idle"] b{color:#3a3a40}
.qi-rou small{position:absolute;left:14px;top:9px;font-size:clamp(11px,.82vw,13px);color:#8e8e93;font-weight:800}
.qi-rou.rolling b{animation:qiShake .07s linear infinite}
@keyframes qiShake{50%{transform:translateY(-2px) scale(1.02)}}
.qi-btnrow{display:flex;gap:6px;flex-wrap:wrap}
.qi-btnrow .qi-btn{flex:1 1 auto}
.qi-hist{display:flex;flex-wrap:wrap;gap:5px;min-height:30px;align-content:flex-start;max-height:86px;overflow:auto}
.qi-chipx{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:4px 9px;border-radius:9px;background:rgba(41,151,255,.16);color:#64d2ff;font-weight:800;font-size:clamp(12px,.95vw,16px);font-variant-numeric:tabular-nums}
.qi-chipx.g{background:rgba(191,90,242,.18);color:#d59bff}
.qi-chipx.latest{background:#2997ff;color:#00131f}
.qi-hempty{font-size:clamp(12px,.88vw,14px);color:#7c7c82;font-weight:600}
.qi-sgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:clamp(6px,.7vw,12px);align-content:stretch;flex:1}
.qi-scol{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:rgba(255,255,255,.05);border-radius:18px;padding:clamp(6px,.9vh,12px) 6px clamp(8px,1vh,14px)}
.qi-scol.lead{background:rgba(255,214,10,.12);box-shadow:inset 0 0 0 2px rgba(255,214,10,.8)}
.qi-scrown{height:clamp(16px,2.1vh,22px);display:flex;align-items:center}
.qi-scrown svg{display:block;width:auto;height:100%}
.qi-sname{font-size:clamp(12px,.9vw,15px);color:#a1a1a6;font-weight:800}
.qi-scol.lead .qi-sname{color:#ffd60a}
.qi-sval{font-size:clamp(34px,5vh,68px);font-weight:800;line-height:1.05;font-variant-numeric:tabular-nums}
.qi-sbtns{display:flex;gap:5px;width:100%;margin-top:4px}
.qi-sbtn{flex:1;height:clamp(40px,5.6vh,62px);border-radius:12px;border:0;font-size:clamp(17px,1.5vw,26px);font-weight:800;display:flex;align-items:center;justify-content:center;padding:0;font-family:inherit;cursor:pointer}
.qi-sbtn.plus{background:#2997ff;color:#00131f}
.qi-sbtn.plus:hover{background:#3ea5ff}
.qi-sbtn.minus{background:rgba(255,255,255,.12);color:#f5f5f7}
.qi-sbtn.minus:hover{background:rgba(255,255,255,.2)}
.qi-sbtn:active{transform:scale(.95)}
.qi-teamr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:1fr;gap:clamp(6px,.7vw,12px);align-content:stretch;flex:1;overflow:auto}
.qi-tm{display:flex;flex-direction:column;justify-content:center;background:rgba(255,255,255,.05);border-radius:16px;padding:10px 13px}
.qi-tmh{display:flex;align-items:center;gap:6px;font-size:clamp(13px,1.05vw,18px);font-weight:800;color:#64d2ff;margin-bottom:4px}
.qi-tmh i{width:10px;height:10px;border-radius:50%;flex:none}
.qi-tmh span{color:#8e8e93;font-weight:700;margin-left:auto}
.qi-tmn{font-size:clamp(15px,1.22vw,21px);font-weight:700;line-height:1.48;color:#f5f5f7;word-break:break-word}
.qi-tempty{grid-column:1/-1;display:flex;align-items:center;justify-content:center;padding:16px 10px;border:1.5px dashed rgba(255,255,255,.15);border-radius:16px;color:#7c7c82;font-weight:600;font-size:clamp(13px,.98vw,16px);text-align:center;line-height:1.5}
/* ---- 탭4: 내 수업자료 ---- */
.qi-mtop{display:grid;grid-template-columns:1.15fr 1fr;gap:clamp(8px,.95vw,16px);margin-bottom:clamp(8px,1.3vh,16px)}
.qi-box{display:flex;flex-direction:column;gap:7px;background:#1a1a1d;border-radius:20px;padding:clamp(11px,1.3vw,19px);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);min-width:0}
.qi-box h3{font-size:clamp(14px,1.15vw,19px);font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.qi-box p{font-size:clamp(11px,.9vw,14px);color:#a1a1a6;line-height:1.5}
.qi-box code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.95em;color:#64d2ff}
.qi-chip2{font-size:clamp(10px,.78vw,12px);font-weight:800;color:#8e8e93;background:rgba(255,255,255,.09);padding:3px 9px;border-radius:999px}
.qi-mgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,.9vw,14px)}
.qi-mcard{display:flex;align-items:center;gap:11px;background:#1d1d20;border-radius:18px;padding:11px 13px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);min-width:0}
.qi-mtag{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:48px;padding:6px 7px;border-radius:10px;font-size:clamp(10px,.78vw,12px);font-weight:800;letter-spacing:.04em}
.qi-mtag.image{background:rgba(48,209,88,.18);color:#5ee085}
.qi-mtag.pdf{background:rgba(255,69,58,.18);color:#ff8078}
.qi-mtag.drive{background:rgba(255,214,10,.18);color:#ffd60a}
.qi-mtag.link{background:rgba(191,90,242,.18);color:#d59bff}
.qi-mmeta{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.qi-mname{font-size:clamp(13px,1.08vw,18px);font-weight:700;line-height:1.3}
.qi-msub{font-size:clamp(10px,.8vw,13px);color:#8e8e93;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.qi-mact{flex:none;display:flex;gap:5px;align-items:center}
.qi-mdel{width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.08);font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;color:#a1a1a6}
.qi-mdel:hover{background:rgba(255,69,58,.4);color:#fff}
.qi-vbody{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:clamp(6px,1.2vh,16px);background:#000;overflow:hidden}
.qi-vbody img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px;display:block}
.qi-vbody iframe{width:100%;height:100%;border:0;background:#fff;border-radius:8px}
/* ---- A4 학습지 5판 ---- */
.qi-a4body{flex:1;min-height:0;overflow:auto;padding:clamp(10px,1.6vh,22px) clamp(14px,2.2vw,40px)}
.qi-a4note{margin:0 2px clamp(8px,1.2vh,14px);font-size:clamp(12px,.95vw,16px);color:#a1a1a6;line-height:1.55}
.qi-a4note b{color:#f5f5f7}
.qi-a4grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(8px,1vw,18px)}
.qi-a4card{display:flex;flex-direction:column;background:#1c1c1f;border-radius:22px;overflow:hidden;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.09);text-decoration:none;color:#f5f5f7;transition:transform .12s,box-shadow .15s;min-width:0;border:0;padding:0;font:inherit;text-align:left;cursor:pointer;width:100%}
/* A4 인페이지 뷰어(미니앱: 새 탭 대신 화면 안 iframe) */
.qi-a4vbody{flex:1;min-height:0;background:#e9edf2;display:flex}
.qi-a4vbody iframe{width:100%;height:100%;border:0;display:block;background:#fff}
.qi-a4v-seg{display:none!important;gap:4px;background:rgba(255,255,255,.08);padding:4px;border-radius:12px;flex:none}
.qi-a4v-seg button{border:0;background:transparent;color:#d2d2d7;font-weight:800;font-size:clamp(13px,1vw,17px);padding:clamp(6px,.8vh,10px) clamp(10px,1vw,18px);border-radius:9px;white-space:nowrap}
.qi-a4v-seg button.on{background:#2997ff;color:#00131f}
.qi-a4v-back{flex:none;display:inline-flex;align-items:center;gap:6px;border:0;background:#2997ff;color:#00131f;font-weight:800;font-size:clamp(14px,1.1vw,19px);padding:clamp(8px,1vh,11px) clamp(12px,1.2vw,20px);border-radius:999px;white-space:nowrap}
.qi-a4v-back:hover{background:#3ea5ff}
.qi-vthumb.ph{background:linear-gradient(135deg,#26262b,#131315)}
.qi-poster-ph{width:min(100%,calc((100vh - 290px) * 16 / 9));aspect-ratio:16/9;border-radius:16px;background:linear-gradient(135deg,#26262b,#131315);display:flex;align-items:center;justify-content:center;font-size:clamp(40px,5vw,72px);color:#636366}
.qi-a4card:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 2px #2997ff}
.qi-a4thumb{position:relative;background:#fff;aspect-ratio:940/1250;overflow:hidden;flex:none}
.qi-a4thumb img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
.qi-a4info{padding:10px 13px 13px;display:flex;flex-direction:column;gap:2px}
.qi-a4no{font-size:clamp(11px,.82vw,14px);color:#64d2ff;font-weight:800}
.qi-a4name{font-size:clamp(16px,1.42vw,24px);font-weight:800;letter-spacing:-.01em}
.qi-a4desc{font-size:clamp(11px,.88vw,14px);color:#a1a1a6;line-height:1.4;font-weight:500}
.qi-a4open{font-size:clamp(11px,.9vw,15px);font-weight:800;color:#2997ff;margin-top:3px}
/* ---- 좁은 화면 ---- */
@media (max-width:1100px){
  .qi-tgrid{grid-template-columns:1fr}
  .qi-mtop{grid-template-columns:1fr}
  .qi-a4grid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media (max-width:980px){
  .qi-head{flex-wrap:wrap;gap:8px}
  .qi-tabs{order:3;width:100%;margin-left:0;overflow-x:auto;justify-content:flex-start;border-radius:16px}
  .qi-title{flex:1}
  .qi-vgrid,.qi-ngrid,.qi-mgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:760px){
  .qi-badges{grid-template-columns:repeat(2,minmax(0,1fr))}
  .qi-ncards{grid-template-columns:1fr}
  .qi-a4grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .qi-tabs{border-radius:14px}
}
@media (max-width:560px){
  .qi-vgrid,.qi-ngrid,.qi-mgrid{grid-template-columns:1fr}
  .qi-foot{display:none}
  /* 미니앱 체험판: 390px 폰에서도 탭 4개가 전부 보이게 2×2 로 펼침 */
  .qi-tabs{flex-wrap:wrap;overflow:visible;width:100%;border-radius:16px}
  .qi-tabs .qi-tab{flex:1 1 calc(50% - 3px);justify-content:center;font-size:clamp(13px,3.6vw,15px);padding:9px 8px}
}
@media (max-width:760px){
  /* A4 인페이지 뷰어 헤더: 1줄 [돌아가기 … 닫기] / 2줄 제목 / 3줄 학생용·교사용 */
  #qi2-a4view .qi-head{flex-wrap:wrap;row-gap:8px;column-gap:8px}
  #qi2-a4view .qi-a4v-back{order:1}
  #qi2-a4view .qi-sp{display:none}
  #qi2-a4view .qi-title{order:3;flex:1 1 100%;min-width:0}
  #qi2-a4view #qi-a4v-close{order:2;margin-left:auto}
  #qi2-a4view .qi-a4v-seg{order:4;flex:1 1 100%}
  #qi2-a4view .qi-a4v-seg button{flex:1}
  /* A4 5판 목록 헤더도 [닫기] / [제목 전체 폭] 2줄로 */
  #qi2-a4 .qi-head{flex-wrap:wrap;row-gap:6px}
  #qi2-a4 .qi-title{order:2;flex:1 1 100%;min-width:0}
  #qi2-a4 .qi-sp{display:none}
  #qi2-a4 #qi-a4-close{order:1;margin-left:auto}
}
@media (orientation:portrait) and (max-width:820px){
  .qi-tgrid{grid-template-columns:1fr}
}
@media (prefers-reduced-motion:reduce){
  .qi-panel.on,.qi-rou.rolling b{animation:none}
}
/* ---- 기존 「도구」 패널에 추가한 두 항목 ---- */
.qi-tools-extra{display:flex;flex-direction:column;gap:6px;padding:8px 0 4px;margin:2px 0 0;border-top:1px solid rgba(255,255,255,.16);border-bottom:1px solid rgba(255,255,255,.16)}
#tools button.qi-toolitem{display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:12px 14px;border-radius:12px;font-size:17px;font-weight:700;color:#f5f5f7!important;background:rgba(41,151,255,.16);box-shadow:inset 0 0 0 1px rgba(41,151,255,.4);white-space:nowrap}
#tools button.qi-toolitem:hover{background:rgba(41,151,255,.3)}
#tools button.qi-toolitem .qi-kbd{margin-left:auto;font-size:12px;font-weight:800;color:#64d2ff;background:rgba(255,255,255,.1);padding:2px 8px;border-radius:8px}
@media (max-height:760px){#tools{max-height:calc(100vh - 100px);overflow:auto}}
/* ================= v2.1 ================= */
/* ---- 수업 도구: 반 명렬표 상자 ---- */
.qi-tools-wrap{display:flex;flex-direction:column;gap:clamp(8px,1.2vh,14px);flex:1;width:100%;min-height:0;min-width:0}
.qi-rbox{display:flex;flex-direction:column;gap:8px;background:#1a1a1d;border-radius:22px;padding:clamp(11px,1.3vw,18px) clamp(12px,1.4vw,22px);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);min-width:0}
.qi-rhead{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.qi-rhead h3{font-size:clamp(14px,1.15vw,20px);font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0}
.qi-rclass{display:flex;gap:6px;align-items:center;margin-left:auto;flex-wrap:wrap}
.qi-rclass select{min-width:120px;padding:7px 30px 7px 12px;font-size:clamp(13px,1vw,17px)}
.qi-rstat{font-size:clamp(12px,.95vw,15px);font-weight:800;color:#64d2ff}
.qi-rpriv{margin:0;font-size:clamp(11px,.85vw,14px);color:#8e8e93;line-height:1.45;font-weight:600}
.qi-rrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.qi-rview{margin-left:auto;display:inline-flex;align-items:center;gap:6px}
.qi-filebtn{position:relative;cursor:pointer}
.qi-filebtn input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.qi-rpaste{display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap}
.qi-rpaste textarea{flex:1 1 240px;min-height:44px;resize:vertical;font-size:clamp(13px,1vw,16px);line-height:1.4}
.qi-rlistdet summary{cursor:pointer;font-size:clamp(12px,.92vw,15px);font-weight:700;color:#a1a1a6;padding:2px 0}
.qi-rlist{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 8px;max-height:120px;overflow:auto}
.qi-rchip{font-size:clamp(11px,.85vw,14px);background:rgba(255,255,255,.08);padding:3px 9px;border-radius:8px;font-weight:700;color:#d2d2d7;white-space:nowrap}
.qi-seg{display:inline-flex;background:rgba(255,255,255,.08);border-radius:13px;padding:3px;gap:3px}
.qi-seg button{border:0;background:transparent;color:#d2d2d7;font-weight:800;font-size:clamp(12px,.95vw,16px);padding:7px 14px;border-radius:10px;white-space:nowrap}
.qi-seg button.on{background:#2997ff;color:#00131f}
.qi-rou-name{font-size:clamp(13px,1.05vw,18px);font-weight:800;color:#ffd60a;min-height:1.2em;line-height:1.2}
.qi-teamout{margin-top:2px}
.qi-tsaved{margin-top:6px}
.qi-tsaved summary{cursor:pointer;font-size:clamp(12px,.92vw,15px);font-weight:700;color:#a1a1a6;padding:2px 0}
.qi-tslist{display:flex;flex-direction:column;gap:5px;margin-top:6px}
.qi-tsrow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:rgba(255,255,255,.05);border-radius:12px;padding:6px 8px 6px 11px;font-size:clamp(12px,.9vw,15px);font-weight:700}
.qi-tsrow span{flex:1 1 120px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.qi-btn.sm.danger.armed{background:#ff453a;color:#fff}
/* ---- 전자칠판 크게 띄우기 ---- */
#qi2-big{z-index:84;background:#0b0b0d;outline:none}
.qi-bhead{flex:none;display:flex;align-items:center;gap:12px;padding:clamp(10px,1.6vh,20px) clamp(16px,2.4vw,44px);border-bottom:1px solid rgba(255,255,255,.09);background:#131315}
.qi-btag{font-size:clamp(11px,.9vw,16px);font-weight:800;color:#64d2ff;background:rgba(41,151,255,.16);padding:4px 12px;border-radius:999px;white-space:nowrap}
.qi-bhead b{font-size:clamp(16px,1.6vw,30px);font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.qi-bmain{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;justify-content:safe center;gap:clamp(8px,1.6vh,22px);padding:clamp(10px,2vh,28px) clamp(14px,3vw,60px)}
.qi-bcap{font-size:clamp(20px,2.4vw,46px);font-weight:800;color:#8e8e93}
.qi-bnum{font-size:clamp(120px,34vh,420px);font-weight:900;line-height:.95;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#ffd60a}
.qi-bnum[data-state="idle"]{color:#3a3a40}
.qi-bnum[data-state="rolling"]{color:#f5f5f7}
.qi-bname{font-size:clamp(34px,6vh,110px);font-weight:800;min-height:1.2em;text-align:center;line-height:1.15}
.qi-bctrls{display:flex;align-items:center;justify-content:center;gap:clamp(6px,1vw,14px);flex-wrap:wrap}
.qi-bbtn{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:18px;font-weight:800;font-size:clamp(18px,2vw,38px);padding:clamp(12px,1.8vh,22px) clamp(20px,2.6vw,46px);background:rgba(255,255,255,.14);color:#f5f5f7;white-space:nowrap}
.qi-bbtn.primary{background:#2997ff;color:#00131f}
.qi-bbtn.ghost{background:transparent;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
.qi-bbtn[disabled]{opacity:.45;pointer-events:none}
.qi-bseg button{font-size:clamp(15px,1.5vw,28px);padding:clamp(8px,1.1vh,14px) clamp(12px,1.4vw,24px)}
.qi-bhist{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:1400px;max-height:22vh;overflow:auto}
.qi-bhist .qi-chipx{font-size:clamp(14px,1.2vw,24px);padding:5px 13px;min-width:44px}
.qi-bmsg{font-size:clamp(13px,1.1vw,22px);color:#a1a1a6;font-weight:700;min-height:1.2em;text-align:center}
.qi-bsgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:clamp(10px,1.6vw,26px);width:100%;max-width:1900px}
.qi-bscol{display:flex;flex-direction:column;align-items:center;gap:4px;background:rgba(255,255,255,.05);border-radius:28px;padding:clamp(12px,2vh,30px) 14px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.08);min-width:0}
.qi-bscol.lead{background:rgba(255,214,10,.12);box-shadow:inset 0 0 0 3px rgba(255,214,10,.85)}
.qi-bsname{font-size:clamp(18px,2vw,44px);font-weight:800;color:#a1a1a6}
.qi-bscol.lead .qi-bsname{color:#ffd60a}
.qi-bsval{font-size:clamp(70px,17vh,260px);font-weight:900;line-height:1;font-variant-numeric:tabular-nums}
.qi-bsbtns{display:flex;gap:8px;width:100%}
.qi-bsbtn{flex:1;height:clamp(64px,10vh,150px);border:0;border-radius:18px;font-weight:900;font-size:clamp(26px,3.4vh,64px);color:#00131f;background:#2997ff;display:flex;align-items:center;justify-content:center;padding:0}
.qi-bsbtn.minus{background:rgba(255,255,255,.16);color:#f5f5f7}
.qi-btoprow{display:flex;align-items:center;gap:clamp(6px,1vw,14px);flex-wrap:wrap;justify-content:center;width:100%}
.qi-bsum{font-size:clamp(14px,1.2vw,26px);color:#a1a1a6;font-weight:700;text-align:center}
.qi-bteam-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:clamp(10px,1.4vw,24px);width:100%;max-width:1900px}
.qi-bmain.qi-bteam{justify-content:flex-start;justify-content:safe center;align-items:stretch}
.qi-bmain.qi-bteam .qi-bteam-grid{flex:1;grid-auto-rows:1fr}
.qi-bteam-c{display:flex;flex-direction:column;justify-content:center;background:rgba(255,255,255,.05);border-radius:26px;padding:clamp(12px,1.8vw,32px) clamp(14px,1.8vw,32px);box-shadow:inset 0 0 0 2px rgba(255,255,255,.08);min-width:0}
.qi-bteam-h{display:flex;align-items:center;gap:10px;font-size:clamp(24px,2.8vw,64px);font-weight:900;margin-bottom:8px}
.qi-bteam-h i{width:clamp(14px,1.3vw,26px);height:clamp(14px,1.3vw,26px);border-radius:50%;flex:none}
.qi-bteam-h span{margin-left:auto;font-size:clamp(14px,1.3vw,30px);color:#8e8e93;font-weight:700}
.qi-bteam-n{font-size:clamp(24px,3vw,66px);font-weight:700;line-height:1.45;word-break:keep-all;overflow-wrap:anywhere}
.qi-bempty{display:flex;flex-direction:column;align-items:center;gap:16px;font-size:clamp(20px,2.4vw,46px);font-weight:800;color:#a1a1a6;text-align:center}
/* ---- 인페이지 모달 ---- */
#qi2-modal{z-index:90;background:rgba(0,0,0,.66);align-items:center;justify-content:center;padding:14px;outline:none}
.qi-mbox{width:min(100%,640px);max-height:100%;display:flex;flex-direction:column;background:#1c1c1f;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.5),inset 0 0 0 1.5px rgba(255,255,255,.1);min-width:0;overflow:hidden}
.qi-mhead{flex:none;display:flex;align-items:center;gap:10px;padding:14px 18px 8px}
.qi-mhead b{font-size:clamp(17px,1.3vw,22px);font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.qi-mhead .qi-x{margin-left:auto;flex:none}
.qi-mbody{padding:4px 18px 10px;overflow:auto;min-height:0;flex:1}
.qi-mfoot{flex:none;display:flex;gap:8px;justify-content:flex-end;padding:8px 18px 16px;flex-wrap:wrap}
.qi-mform{display:flex;flex-direction:column;gap:10px}
.qi-mform label{display:flex;flex-direction:column;gap:5px;font-size:clamp(12px,.95vw,15px);color:#a1a1a6;font-weight:700}
.qi-mform .qi-in{width:100%;min-width:0}
.qi-mform textarea.qi-in{resize:vertical;line-height:1.45;min-height:96px}
.qi-mrow{display:flex;gap:10px;flex-wrap:wrap}
.qi-mrow label{flex:1 1 150px}
.qi-hint{font-size:clamp(11px,.85vw,14px);color:#8e8e93;line-height:1.45;margin:0;font-weight:600}
.qi-merr{color:#ff8078;font-size:clamp(12px,.9vw,15px);font-weight:700;min-height:1.2em}
.qi-imgprev{display:block;width:100%;height:auto;border-radius:12px;background:#fff}
/* ---- 내 수업자료 v2.1 ---- */
.qi-mlead{margin:0 2px 10px;font-size:clamp(14px,1.1vw,18px);font-weight:700;color:#e5e5ea;line-height:1.5}
.qi-mlead b{color:#64d2ff}
.qi-matwrap{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}
.qi-sheetdet>summary{cursor:pointer;font-size:clamp(12px,.95vw,15px);font-weight:700;color:#a1a1a6;padding:9px 13px;background:#18181b;border-radius:14px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08);list-style:none}
.qi-sheetdet>summary::-webkit-details-marker{display:none}
.qi-sheetdet>summary::before{content:'▸ ';color:#64d2ff}
.qi-sheetdet[open]>summary::before{content:'▾ '}
.qi-sheetin{margin-top:8px}
.qi-mfilter{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.qi-chips2{display:flex;gap:4px;background:rgba(255,255,255,.07);padding:4px;border-radius:14px}
.qi-fchip{border:0;background:transparent;color:#d2d2d7;font-weight:800;font-size:clamp(13px,1vw,17px);padding:8px 15px;border-radius:10px;white-space:nowrap}
.qi-fchip.on{background:#2997ff;color:#00131f}
.qi-msearch{flex:1 1 150px;min-width:0}
.qi-mcount{font-size:clamp(11px,.85vw,14px);color:#8e8e93;font-weight:700;white-space:nowrap}
.qi-mcard{flex-wrap:wrap;row-gap:8px}
.qi-mgrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr))}
.qi-mact{flex:1 1 100%;justify-content:flex-end;flex-wrap:wrap}
.qi-msub2 .qi-msub{min-width:0;flex:0 1 auto}
.qi-mpin{width:34px;height:34px;border-radius:10px;border:0;background:rgba(255,255,255,.08);color:#8e8e93;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;flex:none}
.qi-mpin.on{color:#ffd60a;background:rgba(255,214,10,.16)}
.qi-mact .qi-btn.sm{padding:6px 10px;font-size:clamp(11px,.85vw,14px)}.qi-msub2{display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0}
.qi-mscope{font-size:clamp(10px,.78vw,12px);font-weight:800;color:#8e8e93;background:rgba(255,255,255,.08);padding:2px 7px;border-radius:999px;white-space:nowrap}
.qi-mscope.pin{color:#ffd60a;background:rgba(255,214,10,.14)}
/* ---- 토스트 ---- */
#qi2-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);z-index:95;background:#2997ff;color:#00131f;font-weight:800;font-size:clamp(13px,1vw,17px);padding:10px 18px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;max-width:calc(100vw - 32px);text-align:center}
#qi2-toast.on{opacity:1;transform:translate(-50%,0)}
/* ---- A4 인쇄 영역 ---- */
#qi2-print{display:none}
@media print{
  body.qi2-printing > *{display:none!important}
  body.qi2-printing > #qi2-print{display:block!important;color:#000;background:#fff}
  #qi2-print h1{font-size:22pt;margin:0 0 4pt}
  #qi2-print .qi-pmeta{font-size:11pt;color:#444;margin-bottom:10pt}
  #qi2-print .qi-pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10pt}
  #qi2-print .qi-pcard{border:1.5pt solid #222;border-radius:8pt;padding:8pt 10pt;break-inside:avoid}
  #qi2-print .qi-pcard h2{font-size:14pt;margin:0 0 4pt}
  #qi2-print .qi-pcard div{font-size:12pt;line-height:1.55}
}
@page{size:A4;margin:12mm}
@media (max-width:560px){
  .qi-rclass{margin-left:0;width:100%}
  .qi-rclass select{flex:1 1 100px}
  .qi-rview{margin-left:0}
  .qi-mact{flex:1 1 100%;justify-content:flex-end}
  .qi-bnum{font-size:clamp(90px,26vh,300px)}
  .qi-bteam-n{font-size:clamp(16px,4.3vw,24px)}
  .qi-bteam-h{font-size:clamp(17px,4.6vw,26px)}
}
`;

  /* ---------------------------------------------------------------- 레이어 만들기 */
  var L = {}; /* 레이어 요소들 */

  function buildLayers() {
    var st = document.createElement('style');
    st.id = 'qi2-css';
    st.textContent = CSS;
    document.head.appendChild(st);

    var div = document.createElement('div');

    /* ① 끼워넣기 본체 */
    div.innerHTML = `
<div id="qi2-overlay" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="수업 끼워넣기" tabindex="-1">
  <header class="qi-head">
    <div class="qi-title"><small id="qi-head-sub">수업 끼워넣기</small><b id="qi-head-title">수업 끼워넣기</b></div>
    <div class="qi-tabs" role="tablist" aria-label="끼워넣기 탭">
      <button type="button" class="qi-tab on" role="tab" aria-selected="true" data-qi-tab="notice">📣 안내 · 일정</button>
      <button type="button" class="qi-tab" role="tab" aria-selected="false" data-qi-tab="media">🎬 영상 · 뉴스</button>
      <button type="button" class="qi-tab" role="tab" aria-selected="false" data-qi-tab="tools">🎮 수업 도구</button>
      <button type="button" class="qi-tab" role="tab" aria-selected="false" data-qi-tab="materials">📄 내 수업자료</button>
    </div>
    <button type="button" class="qi-x" id="qi-close" aria-label="끼워넣기 닫기">✕ 닫기</button>
  </header>
  <div class="qi-body" id="qi-body">
    <section class="qi-panel on" data-qi-panel="notice" role="tabpanel" aria-label="안내 일정">
      <div class="qi-shead">
        <h2>입실 안내 배지</h2>
        <p>켜 둔 배지만 「크게 띄우기」에 모여 나와요. 글자를 눌러 바로 고칠 수 있어요.</p>
        <button type="button" class="qi-btn sm qi-sp" id="qi-badge-show">전자칠판에 크게 띄우기</button>
      </div>
      <div class="qi-badges" id="qi-badges"></div>
      <div class="qi-shead">
        <h2>오늘의 안내 카드 <span class="qi-chip2" id="qi-notice-count"></span></h2>
        <p>카드를 누르면 전자칠판에 꽉 차게 크게 보여요. ✏ 수정 · 삭제로 바로 고쳐요.</p>
        <button type="button" class="qi-btn sm primary qi-sp" id="qi-notice-add">＋ 안내 카드 추가</button>
      </div>
      <div class="qi-ncards" id="qi-notices"></div>
    </section>

    <section class="qi-panel" data-qi-panel="media" role="tabpanel" aria-label="영상 뉴스">
      <div class="qi-shead">
        <h2>유튜브 영상</h2>
        <p>주소를 붙여넣으면 광고·추천 없는 깔끔한 플레이어로 바로 열려요.</p>
      </div>
      <form class="qi-urlrow" id="qi-video-form" autocomplete="off" style="margin-bottom:4px">
        <input class="qi-in" id="qi-video-url" type="text" inputmode="url" placeholder="https://www.youtube.com/watch?v=…  또는  youtu.be/… / shorts/…">
        <button type="submit" class="qi-btn primary" id="qi-video-add">불러오기</button>
      </form>
      <div class="qi-stat" id="qi-video-msg" style="margin-bottom:6px"></div>
      <div class="qi-vgrid" id="qi-video-list"></div>
      <div class="qi-shead">
        <h2>과학 뉴스 · 기사</h2>
        <p>큰 사진과 핵심 두 줄만 크게 보여요. 자세한 내용은 원문에서 확인해요.</p>
      </div>
      <div class="qi-ngrid" id="qi-news-list"></div>
    </section>

    <section class="qi-panel" data-qi-panel="tools" role="tabpanel" aria-label="수업 도구">
      <div class="qi-tools-wrap">
        <section class="qi-rbox" id="qi-roster-box" aria-label="반 명렬표">
          <div class="qi-rhead">
            <h3>반 명렬표 <span class="qi-chip2">이 기기에만 저장</span></h3>
            <div class="qi-rclass">
              <select class="qi-in" id="qi-roster-class" aria-label="반 선택"></select>
              <button type="button" class="qi-btn sm" id="qi-roster-addcls">＋ 반 추가</button>
              <button type="button" class="qi-btn sm ghost" id="qi-roster-delcls">반 삭제</button>
            </div>
            <span class="qi-rstat" id="qi-roster-stat"></span>
          </div>
          <p class="qi-rpriv">🔒 명렬표는 이 브라우저(이 기기)에만 저장돼요. 서버나 깃허브로 아무것도 보내지 않아요.</p>
          <div class="qi-rrow">
            <label class="qi-btn sm primary qi-filebtn" for="qi-roster-file">📄 파일 올리기 (CSV · 엑셀 · 한글)<input type="file" id="qi-roster-file" accept=".csv,.tsv,.txt,.xlsx,.hwpx,.hwp"></label>
            <button type="button" class="qi-btn sm" id="qi-roster-demo">예시 명렬표 넣기</button>
            <span class="qi-rview"><span class="qi-fl">보기</span>
              <span class="qi-seg" role="group" aria-label="번호만 이름 같이">
                <button type="button" data-qi-rmode="num" class="on" aria-pressed="true">번호만</button>
                <button type="button" data-qi-rmode="name" aria-pressed="false">이름 같이</button>
              </span>
            </span>
          </div>
          <div class="qi-rpaste">
            <textarea class="qi-in" id="qi-roster-paste" rows="2" placeholder="여기에 표를 붙여넣기(Ctrl+V) — 엑셀·나이스·한글 표 그대로. 한 줄에 「번호,이름」 또는 이름만 있어도 돼요." aria-label="명렬표 붙여넣기"></textarea>
            <button type="button" class="qi-btn sm primary" id="qi-roster-paste-btn">붙여넣기로 등록</button>
          </div>
          <div class="qi-stat" id="qi-roster-msg"></div>
          <details class="qi-rlistdet"><summary>명렬표 보기 · 비우기</summary>
            <div class="qi-rlist" id="qi-roster-list"></div>
            <button type="button" class="qi-btn sm ghost" id="qi-roster-clear">이 반 명렬표 비우기</button>
          </details>
        </section>

      <div class="qi-tgrid">
        <section class="qi-tool" id="qi-tool-pick" aria-label="번호 모둠 뽑기">
          <div class="qi-th"><span class="qi-no">1</span>번호 · 모둠 뽑기<button type="button" class="qi-btn sm qi-sp" data-qi-big="pick">⛶ 크게 띄우기</button></div>
          <div class="qi-row">
            <span class="qi-fl">총 인원</span>
            <span class="qi-stp"><button type="button" data-qi-step="pickCount" data-d="-1" aria-label="총 인원 줄이기">−</button><input id="qi-pick-count" type="number" inputmode="numeric" min="1" max="40" value="28" aria-label="총 인원"><button type="button" data-qi-step="pickCount" data-d="1" aria-label="총 인원 늘리기">+</button></span>
            <span class="qi-fl">모둠 수</span>
            <span class="qi-stp"><button type="button" data-qi-step="pickGroups" data-d="-1" aria-label="모둠 수 줄이기">−</button><input id="qi-pick-groups" type="number" inputmode="numeric" min="1" max="12" value="4" aria-label="모둠 수"><button type="button" data-qi-step="pickGroups" data-d="1" aria-label="모둠 수 늘리기">+</button></span>
          </div>
          <label class="qi-chk"><input type="checkbox" id="qi-pick-nodup" checked><span>중복 제외 — 이미 뽑은 번호는 다시 안 나와요</span></label>
          <div class="qi-rou" id="qi-pick-display" data-state="idle" data-result=""><small id="qi-pick-cap">번호</small><b>?</b><span class="qi-rou-name" id="qi-pick-name"></span></div>
          <div class="qi-btnrow">
            <button type="button" class="qi-btn primary" id="qi-pick-btn">번호 뽑기</button>
            <button type="button" class="qi-btn" id="qi-pick-group-btn">모둠 뽑기</button>
            <button type="button" class="qi-btn ghost" id="qi-pick-reset">리셋</button>
          </div>
          <div class="qi-hist" id="qi-pick-history"></div>
          <div class="qi-stat" id="qi-pick-msg"></div>
        </section>

        <section class="qi-tool" id="qi-tool-score" aria-label="모둠 점수판">
          <div class="qi-th"><span class="qi-no">2</span>모둠 점수판
            <span class="qi-stp qi-sp"><button type="button" id="qi-score-dec" aria-label="모둠 수 줄이기">−</button><input id="qi-score-count" type="number" inputmode="numeric" min="1" max="6" value="4" aria-label="모둠 수"><button type="button" id="qi-score-inc" aria-label="모둠 수 늘리기">+</button></span>
            <button type="button" class="qi-btn sm" data-qi-big="score">⛶ 크게 띄우기</button>
          </div>
          <div class="qi-sgrid" id="qi-score-grid"></div>
          <button type="button" class="qi-btn ghost" id="qi-score-reset">점수 모두 0으로</button>
        </section>

        <section class="qi-tool" id="qi-tool-team" aria-label="랜덤 모둠 짜기">
          <div class="qi-th"><span class="qi-no">3</span>랜덤 모둠 짜기<button type="button" class="qi-btn sm qi-sp" data-qi-big="team">⛶ 크게 띄우기</button></div>
          <div class="qi-row">
            <span class="qi-fl">총 인원</span>
            <span class="qi-stp"><button type="button" data-qi-step="teamTotal" data-d="-1" aria-label="총 인원 줄이기">−</button><input id="qi-team-total" type="number" inputmode="numeric" min="1" max="60" value="28" aria-label="총 인원"><button type="button" data-qi-step="teamTotal" data-d="1" aria-label="총 인원 늘리기">+</button></span>
            <span class="qi-fl">모둠 수</span>
            <span class="qi-stp"><button type="button" data-qi-step="teamGroups" data-d="-1" aria-label="모둠 수 줄이기">−</button><input id="qi-team-groups" type="number" inputmode="numeric" min="1" max="12" value="4" aria-label="모둠 수"><button type="button" data-qi-step="teamGroups" data-d="1" aria-label="모둠 수 늘리기">+</button></span>
          </div>
          <div class="qi-btnrow">
            <button type="button" class="qi-btn primary" id="qi-team-make">모둠 짜기</button>
            <button type="button" class="qi-btn" id="qi-team-again">다시 짜기</button>
          </div>
          <div class="qi-stat" id="qi-team-sum"></div>
          <div class="qi-teamr" id="qi-team-result"><div class="qi-tempty">총 인원과 모둠 수를 정하고 「모둠 짜기」를 누르면 1초 만에 짜여요.</div></div>
          <div class="qi-btnrow qi-teamout">
            <button type="button" class="qi-btn sm" id="qi-team-save">💾 이 배정 저장</button>
            <button type="button" class="qi-btn sm" id="qi-team-png">🖼 이미지 저장(PNG)</button>
            <button type="button" class="qi-btn sm" id="qi-team-csv">📊 CSV 저장</button>
            <button type="button" class="qi-btn sm" id="qi-team-print">🖨 인쇄(A4)</button>
          </div>
          <details class="qi-tsaved" id="qi-team-saved-det"><summary id="qi-team-saved-sum">저장한 배정 0개</summary><div class="qi-tslist" id="qi-team-saved"></div></details>
        </section>
      </div>
      </div>
    </section>

    <section class="qi-panel" data-qi-panel="materials" role="tabpanel" aria-label="내 수업자료">
      <p class="qi-mlead">수업 중에 딴 창 안 켜고 바로 띄우는 <b>내 수업 링크 서랍</b>이에요. 주소를 넣어 두면 눌러서 꽉 찬 화면으로 바로 열려요.</p>
      <div class="qi-matwrap">
        <section class="qi-box">
          <h3>수업자료 즉석 추가 <span class="qi-chip2">이 컴퓨터에만 저장</span></h3>
          <div class="qi-urlrow">
            <select class="qi-in" id="qi-mat-type" aria-label="자료 종류"><option value="image">이미지</option><option value="pdf">PDF</option><option value="drive">드라이브 슬라이드</option><option value="link">웹 링크</option></select>
            <input class="qi-in" id="qi-mat-name" type="text" placeholder="이름 (예: 중력 도입 그림)">
            <input class="qi-in" id="qi-mat-url" type="text" inputmode="url" placeholder="주소(URL) 붙여넣기">
            <select class="qi-in" id="qi-mat-scope" aria-label="보이는 범위"><option value="lesson">자주 쓰는 자료</option><option value="all">그 밖의 자료</option></select>
            <button type="button" class="qi-btn primary" id="qi-mat-add">추가</button>
          </div>
          <div class="qi-stat" id="qi-mat-msg"></div>
        </section>
        <details class="qi-sheetdet" id="qi-sheet-det">
          <summary>여러 교실 PC에서 한꺼번에 관리하기 · 선택</summary>
          <div class="qi-sheetin">
            <section class="qi-box">
              <h3>구글 시트로 한 번에 바꾸기 <span class="qi-chip2">선택</span></h3>
              <p>시트에서 「파일 → 공유 → 웹에 게시 → CSV」로 연 주소를 넣으면 안내·영상·뉴스·자료가 시트 내용으로 바뀌어요. 첫 줄 머리글: <code>유형 · 라벨 · 제목 · 내용 · 링크 · 이미지</code></p>
              <div class="qi-urlrow"><input class="qi-in" id="qi-sheet-url" type="text" inputmode="url" placeholder="https://docs.google.com/spreadsheets/d/…/pub?output=csv"><button type="button" class="qi-btn primary" id="qi-sheet-save">연결</button><button type="button" class="qi-btn ghost" id="qi-sheet-clear">해제</button></div>
              <div class="qi-stat" id="qi-sheet-stat"></div>
              <p class="qi-hint">시트를 연결해도 여기서 고친 안내 카드·자료는 이 기기에 남아요.</p>
            </section>
          </div>
        </details>
      </div>
      <div class="qi-mfilter">
        <div class="qi-chips2" role="group" aria-label="자료 거르기">
          <button type="button" class="qi-fchip on" data-qi-mfilter="lesson" aria-pressed="true">자주 쓰는 자료</button>
          <button type="button" class="qi-fchip" data-qi-mfilter="all" aria-pressed="false">전체</button>
          <button type="button" class="qi-fchip" data-qi-mfilter="archive" aria-pressed="false">보관함</button>
        </div>
        <input class="qi-in qi-msearch" id="qi-mat-search" type="search" placeholder="🔎 자료 찾기 (이름 · 주소)" aria-label="자료 찾기">
        <span class="qi-mcount" id="qi-mat-count"></span>
      </div>
      <div class="qi-mgrid" id="qi-mat-list"></div>
    </section>
  </div>
  <div class="qi-foot"><span>Esc · ✕ → 보던 장면 그대로</span><span>I → 끼워넣기 열고 닫기</span><span>데이터 · quick-insert-sample.json</span></div>
</div>

<div id="qi2-a4" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="A4 학습지" tabindex="-1">
  <header class="qi-head">
    <div class="qi-title"><small>A4 학습지</small><b>A4 학습지 — 골라서 열기</b></div>
    <span class="qi-sp" style="flex:1"></span>
    <button type="button" class="qi-x" id="qi-a4-close">✕ 닫기 (Esc)</button>
  </header>
  <div class="qi-a4body">
    <p class="qi-a4note">카드를 누르면 <b>이 화면 안에서</b> 열려요. 인쇄할 때는 위쪽의 <b>PDF 열기</b>를 누르세요.</p>
    <div class="qi-a4grid" id="qi-a4-grid"></div>
  </div>
</div>

<div id="qi2-a4view" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="A4 학습지 보기" tabindex="-1">
  <header class="qi-head">
    <button type="button" class="qi-a4v-back" id="qi-a4v-back" aria-label="A4 학습지 목록으로 돌아가기">← 돌아가기</button>
    <div class="qi-title"><small id="qi-a4v-sub">A4 학습지</small><b id="qi-a4v-name">학습지</b></div>
    <span class="qi-sp" style="flex:1"></span>
    <div class="qi-a4v-seg" role="group" aria-label="학생용 교사용 전환">
      <button type="button" class="on" id="qi-a4v-student" data-qi-a4v-aud="student" aria-pressed="true">학생용</button>
      <button type="button" id="qi-a4v-teacher" data-qi-a4v-aud="teacher" aria-pressed="false">교사용</button>
    </div>
    <button type="button" class="qi-x" id="qi-a4v-close">✕ 닫기 (Esc)</button>
  </header>
  <div class="qi-a4vbody"><iframe id="qi-a4v-frame" title="A4 학습지" src="about:blank"></iframe></div>
</div>

<div id="qi2-player" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="영상 플레이어">
  <div class="qi-phead">
    <span class="qi-pname" id="qi-pname"></span>
    <button type="button" class="qi-btn sm" id="qi-ptoggle">미리보기 카드로 보기</button>
    <a class="qi-btn sm ghost" id="qi-popen" target="_blank" rel="noopener">유튜브에서 열기</a>
    <button type="button" class="qi-x" id="qi-player-close">✕ 닫기 (Esc)</button>
  </div>
  <div class="qi-pbody"><div id="qi-pstage"></div></div>
</div>

<div id="qi2-viewer" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="수업자료 뷰어">
  <div class="qi-phead">
    <span class="qi-mtag" id="qi-view-tag"></span>
    <span class="qi-pname" id="qi-view-name"></span>
    <a class="qi-btn sm ghost" id="qi-view-open" target="_blank" rel="noopener">새 창에서 열기</a>
    <button type="button" class="qi-x" id="qi-view-close">✕ 닫기 (Esc)</button>
  </div>
  <div class="qi-vbody" id="qi-view-body"></div>
</div>

<div id="qi2-zoom" class="qi2-layer ui" role="dialog" aria-modal="false" aria-label="크게 보기" tabindex="-1">
  <div class="qi-zbar"><span id="qi-zoom-cap">안내 카드</span><button type="button" class="qi-btn sm" id="qi-zoom-close">✕ 닫기 (Esc)</button></div>
  <div class="qi-zmain" id="qi-zoom-main"></div>
</div>

<div id="qi2-big" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="전자칠판 크게 띄우기" tabindex="-1">
  <header class="qi-bhead"><span class="qi-btag" id="qi-big-tag">수업 도구</span><b id="qi-big-title">크게 띄우기</b><span class="qi-sp" style="flex:1"></span><button type="button" class="qi-x" id="qi-big-close">✕ 닫기 (Esc)</button></header>
  <div class="qi-bmain" id="qi-big-main"></div>
</div>

<div id="qi2-modal" class="qi2-layer ui" role="dialog" aria-modal="true" aria-label="편집" tabindex="-1">
  <div class="qi-mbox" role="document">
    <div class="qi-mhead"><b id="qi-modal-title"></b><button type="button" class="qi-x" id="qi-modal-x" aria-label="닫기">✕</button></div>
    <div class="qi-mbody" id="qi-modal-body"></div>
    <div class="qi-mfoot" id="qi-modal-foot"></div>
  </div>
</div>
<div id="qi2-toast" class="ui" role="status" aria-live="polite"></div>
<div id="qi2-print" aria-hidden="true"></div>`;
    while (div.firstElementChild) document.body.appendChild(div.firstElementChild);

    ['qi2-overlay', 'qi2-a4', 'qi2-a4view', 'qi2-player', 'qi2-viewer', 'qi2-zoom', 'qi2-big', 'qi2-modal'].forEach(function (id) { L[id] = document.getElementById(id); });
  }

  /* ---------------------------------------------------------------- 도구 패널에 두 항목 추가 */
  /* A4 학습지가 있는 차시만 (학습지를 만들면 여기에 더한다) — 단원별 차시 제목 */
  var A4_LESSONS = {
    force: { '1': '힘의 표현', '2': '힘의 평형', '3': '중력', '4': '탄성력', '5': '마찰력', '6': '부력', '7': '힘과 운동', '8': '힘의 평형 관계' },
    heat: { '1': '온도와 입자 운동', '2': '열평형', '3': '전도', '4': '대류와 복사', '5': '열의 이동 정리와 단열', '6': '비열', '7': '열팽창', '8': '단원 정리와 열 사용 설명서' },
    state: { '1': '증발', '2': '확산', '3': '세 가지 상태', '4': '상태 변화의 종류', '5': '질량과 부피', '6': '열 흡수', '7': '열 방출', '8': '열의 이용과 단원 정리' },
    life: { '1': '세포 관찰', '2': '세포의 구조와 기능', '3': '생물의 구성 단계', '4': '변이와 생물다양성', '5': '생물 분류와 종', '6': '생물의 5계', '7': '생물다양성 보전의 필요성', '8': '생물다양성 보전 방법과 단원 정리' },
    solar: { '1': '태양계 구성 천체', '2': '행성 관측과 행성 분류', '3': '태양의 표면과 대기', '4': '태양의 활동이 지구에 미치는 영향', '5': '지구의 자전과 천체의 일주 운동', '6': '지구의 공전과 별자리의 변화', '7': '달의 위상 변화', '8': '일식과 월식', '9': '천체 망원경 관측' },
    gas: { '1': '기체의 압력', '2': '기체의 압력과 부피 (탐구)', '3': '보일 법칙', '4': '생활 속 압력과 부피', '5': '오줌싸개 인형의 비밀', '6': '기체의 온도와 부피 (탐구)', '7': '샤를 법칙', '8': '생활 속 온도와 부피' },
    property: { '1': '물질의 특성과 밀도', '2': '용해와 용해도', '3': '기체의 용해도', '4': '녹는점과 끓는점', '5': '순물질과 혼합물', '6': '밀도·용해도 차를 이용한 분리', '7': '끓는점·녹는점 차를 이용한 분리', '8': '혼합물 분리 실험 설계와 단원 정리' },
    crust: { '1': '지구계와 지권의 층상 구조', '2': '광물의 특성', '3': '화성암', '4': '퇴적암', '5': '변성암과 암석의 쓰임', '6': '암석의 순환', '7': '풍화와 토양', '8': '대륙의 옛 모습', '9': '흔들리는 땅의 지도' },
    element: { '1': '물질을 이루는 성분', '2': '원소를 나타내는 약속', '3': '물질을 기호로 나타내기', '4': '원자의 구조', '5': '원소를 배치한 표', '6': '닮은 원소 찾기', '7': '입자와 전하', '8': '이온의 이동' },
    electricity: { '1': '마찰 전기', '2': '정전기 유도', '3': '전류와 전압', '4': '전류, 전압, 저항 사이의 관계', '5': '옴의 법칙과 도체·부도체·반도체', '6': '저항의 직렬연결과 병렬연결', '7': '전기 에너지의 전환과 소비 전력', '8': '전류가 흐르는 코일 주위의 자기장', '9': '자기장 속에서 전류가 흐르는 코일이 받는 힘', '10': '전동기의 원리와 생활 속 활용' },
    light: { '1': '빛이 가는 길', '2': '물체가 보이는 길', '3': '거울 속 모습', '4': '거울과 렌즈', '5': '물체의 색', '6': '빛의 합성', '7': '파동의 발생과 전달', '8': '파동이 실어 나르는 것', '9': '소리를 눈으로 보기', '10': '소리를 과학의 말로' },
    star: { '1': '닿지 않는 별까지의 거리', '2': '별의 밝기와 거리', '3': '겉보기 등급과 절대 등급', '4': '별의 색과 표면 온도', '5': '태양계가 있는 우리은하', '6': '성운과 성단', '7': '멀어지는 은하들', '8': '우주로 보낸 눈과 손' },
    animal: { '1': '음식물 속 영양소', '2': '음식이 가는 길과 침', '3': '작게, 그리고 몸속으로', '4': '쉬지 않는 펌프', '5': '온몸에 뻗은 길', '6': '돌아오는 두 갈래 길', '7': '숨이 닿는 곳', '8': '숨이 드나드는 까닭', '9': '오줌이 만들어지는 길', '10': '온몸이 함께 일하는 까닭' },
    plant: { '1': '식물이 양분을 만드는 일', '2': '광합성에 영향을 미치는 환경요인', '3': '식물의 호흡', '4': '광합성과 호흡의 관계', '5': '광합성으로 만든 양분의 저장과 이용' },
    motion: { '1': '속력이 일정한 물체의 운동', '2': '속력이 변하는 물체의 운동', '3': '자유 낙하 하는 물체의 운동', '4': '물체에 한 일', '5': '중력에 대해서 한 일과 위치 에너지', '6': '중력이 한 일과 운동 에너지', '7': '역학적 에너지의 전환과 보존', '8': '운동 예측과 단원 정리' },
    sense: { '1': '눈의 구조와 보는 과정', '2': '밝기·거리에 따른 눈의 변화', '3': '청각과 평형감각을 담당하는 귀', '4': '미각과 후각(혀와 코)', '5': '피부감각', '6': '자극을 전달하는 신경계 (1)', '7': '자극을 전달하는 신경계 (2)', '8': '여러 가지 반응', '9': '호르몬', '10': '일정하게 유지되는 몸' }
  };
  var A4_UNIT_NAME = { force: '힘의 작용', heat: '열', state: '물질의 상태 변화', life: '생물의 구성과 다양성', solar: '태양계', gas: '기체의 성질', property: '물질의 특성', crust: '지권의 변화', element: '물질의 구성', electricity: '전기와 자기', light: '빛과 파동', star: '별과 우주', animal: '동물과 에너지', plant: '식물과 에너지', motion: '운동과 에너지', sense: '자극과 반응' };
  var A4_GRADE = { property: '중2', crust: '중2', element: '중2', electricity: '중2', light: '중2', star: '중2', animal: '중2', plant: '중2', motion: '중3', sense: '중3' };
  /* gas 차시는 파일 이름이 lessonN.html 이 아니라 gasN.html 이다 */
  var A4_M = location.pathname.match(/\/g1\/(force|heat|state|life|solar)\/lesson(\d+)(\.html)?$/);
  if (!A4_M) { var A4_GM = location.pathname.match(/\/g1\/gas\/gas(\d+)(\.html)?$/); if (A4_GM) A4_M = [A4_GM[0], 'gas', A4_GM[1]]; }
  /* 중2 차시는 g2/<단원>/lessonN.html 이다 (property 1~8 · crust 1~9 · element 1~8 · electricity 1~10 · light 1~10 · star 1~8 · animal 1~10 · plant 1~5) */
  if (!A4_M) { var A4_G2 = location.pathname.match(/\/g2\/(property|crust|element|electricity|light|star|animal|plant)\/lesson(\d+)(\.html)?$/); if (A4_G2) A4_M = [A4_G2[0], A4_G2[1], A4_G2[2]]; }
  /* 중3 차시는 g3/<단원>/lessonN.html 이다 (motion 1~8 · sense 1~10) */
  if (!A4_M) { var A4_G3 = location.pathname.match(/\/g3\/(motion|sense)\/lesson(\d+)(\.html)?$/); if (A4_G3) A4_M = [A4_G3[0], A4_G3[1], A4_G3[2]]; }
  var A4_UNIT = (A4_M && A4_LESSONS[A4_M[1]] && A4_LESSONS[A4_M[1]][A4_M[2]]) ? A4_M[1] : '';
  var A4_N = A4_UNIT ? A4_M[2] : '';
  var HAS_A4 = !!A4_N;
  /* A4 학습지는 학년별 저장소에 있다: science-notes-g1 · g2 · g3 (2026-12-26) */
  var A4_REPO = { '중2': 'g2', '중3': 'g3' }[A4_GRADE[A4_UNIT]] || 'g1';
  A4_BASE = new URL('../../science-notes-' + A4_REPO + '/notes/', SCRIPT_URL).href;
  var A4_LABEL = (A4_GRADE[A4_UNIT] || '중1') + ' 과학 ' + (A4_UNIT ? A4_UNIT_NAME[A4_UNIT] : '') + ' ' + A4_N + '차시 「' + (A4_UNIT ? A4_LESSONS[A4_UNIT][A4_N] : '') + '」';
  function injectToolsMenu() {
    var tools = document.getElementById('tools');
    if (!tools || tools.querySelector('.qi-tools-extra')) return;
    var wrap = document.createElement('div');
    wrap.className = 'qi-tools-extra ui';
    wrap.innerHTML =
      '<button type="button" class="qi-toolitem" id="qi-open-insert" data-qi-open="insert">📌 끼워넣기<span class="qi-kbd">I</span></button>' +
      (HAS_A4 ? '<button type="button" class="qi-toolitem" id="qi-open-a4" data-qi-open="a4">📄 A4 학습지<span class="qi-kbd">4종</span></button>' : '');
    var box = tools.querySelector('.inkbox');
    if (box && box.nextSibling) tools.insertBefore(wrap, box.nextSibling);
    else if (box) tools.appendChild(wrap);
    else tools.insertBefore(wrap, tools.firstChild);
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-qi-open]');
      if (!b) return;
      tools.classList.add('hide');
      if (b.dataset.qiOpen === 'a4') openA4(); else openMain(state.tab || 'notice');
    });
    var help = document.getElementById('help');
    if (help && !help.querySelector('.qi-helpline')) {
      var hl = document.createElement('div');
      hl.className = 'qi-helpline';
      hl.innerHTML = '<b>I</b>끼워넣기 &nbsp; · &nbsp; 도구 메뉴: 📌 끼워넣기' + (HAS_A4 ? ' · 📄 A4 학습지' : '');
      help.appendChild(hl);
    }
  }

  /* ---------------------------------------------------------------- 데이터 합치기 */
  function normalizeData(j) {
    j = j || {};
    return {
      lesson: j.lesson || FALLBACK.lesson,
      badges: Array.isArray(j.badges) && j.badges.length ? j.badges : FALLBACK.badges,
      notices: Array.isArray(j.notices) ? j.notices : [],
      videos: Array.isArray(j.videos) ? j.videos : [],
      news: Array.isArray(j.news) ? j.news : [],
      materials: Array.isArray(j.materials) ? j.materials : [],
      sheet: j.sheet || { csvUrl: '' }
    };
  }
  function applyData() {
    var src = state.sheet ? Object.assign({}, state.base, state.sheet) : state.base;
    if (state.sheet) {
      /* 시트에 있는 목록만 시트 것으로 바꾼다 */
      src = Object.assign({}, state.base);
      ['notices', 'videos', 'news', 'materials'].forEach(function (k) {
        if (Array.isArray(state.sheet[k]) && state.sheet[k].length) src[k] = state.sheet[k];
      });
    }
    state.lesson = src.lesson || FALLBACK.lesson;

    /* 배지 + localStorage 덮어쓰기 */
    state.badges = (src.badges || []).map(function (b) {
      var ov = state.badgeOv[b.id] || {};
      return { id: b.id, icon: b.icon, text: ov.text != null ? ov.text : b.text, on: ov.on != null ? !!ov.on : b.on !== false };
    });

    state.notices = [];
    var nlist = (src.notices || []).map(function (n, i) {
      return {
        id: n.id || ('auto-' + i), label: n.label || '안내', tone: n.tone || 'blue', title: n.title || '안내',
        body: Array.isArray(n.body) ? n.body.slice() : String(n.body || '').split(/\r?\n/).filter(Boolean)
      };
    }).filter(function (n) { return noticeEdit.deleted.indexOf(n.id) < 0; }).map(function (n) {
      var ov = noticeEdit.edited[n.id]; if (!ov) return n;
      return { id: n.id, label: ov.label != null ? ov.label : n.label, tone: ov.tone || n.tone, title: ov.title != null ? ov.title : n.title, body: ov.body != null ? ov.body : n.body };
    });
    noticeEdit.added.forEach(function (n) {
      if (noticeEdit.deleted.indexOf(n.id) >= 0) return;
      nlist.push({ id: n.id, label: n.label || '안내', tone: n.tone || 'blue', title: n.title || '', body: Array.isArray(n.body) ? n.body : String(n.body || '').split(/\r?\n/).filter(Boolean), added: true });
    });
    state.notices = nlist;
    state.news = src.news || [];

    /* 영상: 데이터 + 사용자 추가 */
    var seen = {};
    state.videos = [];
    (src.videos || []).forEach(function (v) {
      var yt = parseYouTube(v.url || '') || parseYouTube(v.youtube || '') || parseYouTube(v.id || '');
      var key = yt ? yt.id : (v.id || v.url || v.title);
      if (seen[key]) return; seen[key] = 1;
      state.videos.push({ id: key, yt: yt ? yt.id : '', title: v.title || '유튜브 영상', sub: v.sub || '', url: (yt ? yt.url : (v.url || '')), embed: yt ? yt.embed : '', custom: false });
    });
    state.customVideos.forEach(function (v) {
      var yt = parseYouTube(v.url) || null; if (!yt) return;
      if (seen[yt.id]) return; seen[yt.id] = 1;
      state.videos.push({ id: yt.id, yt: yt.id, title: v.title || '붙여넣은 영상', sub: v.sub || '', url: yt.url, embed: yt.embed, custom: true });
    });

    /* 자료: 데이터 + 사용자 추가 + 이 기기에서 고친 내용(고정·보관·수정·지움) */
    state.materials = [];
    var mseen = {};
    function pushMat(m) {
      var id = m.id || ('m-' + state.materials.length);
      if (mseen[id]) return; mseen[id] = 1;
      var mm = matMeta[id] || {};
      if (mm.deleted) return;
      state.materials.push({
        id: id, type: mm.type || m.type || 'link', name: mm.name || m.name || hostOf(m.url), url: mm.url || m.url,
        scope: mm.scope === 'all' ? 'all' : 'lesson', pinned: !!mm.pinned, archived: !!mm.archived, custom: !!m.custom
      });
    }
    (src.materials || []).forEach(function (m, i) {
      if (!m || !m.url) return;
      pushMat({ id: m.id || ('m-' + i), type: m.type, name: m.name, url: m.url, custom: false });
    });
    state.customMats.forEach(function (m) {
      if (m && m.url) pushMat({ id: m.id, type: m.type, name: m.name, url: m.url, custom: true });
    });

    /* 머리말 문구 */
    var ht = $('#qi-head-title'), hs = $('#qi-head-sub');
    if (ht) ht.textContent = state.lesson.title || '수업 끼워넣기';
    if (hs) hs.textContent = state.lesson.subject || '과학';
    renderAll();
  }

  function loadSample() {
    return fetch(DATA_URL, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { state.base = normalizeData(j); state.source = state.sheet ? 'sheet' : 'file'; applyData(); })
      .catch(function () { state.base = normalizeData(FALLBACK); state.source = state.sheet ? 'sheet' : 'fallback'; applyData(); });
  }
  function loadSheet(url) {
    var u = normalizeSheetUrl(url);
    if (!u) { state.sheet = null; state.source = 'file'; applyData(); setSheetStat(''); return Promise.resolve(false); }
    setSheetStat('구글 시트에서 불러오는 중…');
    return fetch(u, { credentials: 'omit', cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (txt) {
        var rows = parseCSV(txt);
        if (!rows.length) throw new Error('빈 시트');
        var d = rowsToData(rows);
        var n = d.notices.length + d.videos.length + d.news.length + d.materials.length;
        if (!n) throw new Error('읽을 줄이 없어요');
        state.sheet = d; state.source = 'sheet';
        lsSet(K.sheet, u);
        applyData();
        setSheetStat('구글 시트에서 ' + n + '건을 불러왔어요 (안내 ' + d.notices.length + ' · 영상 ' + d.videos.length + ' · 뉴스 ' + d.news.length + ' · 자료 ' + d.materials.length + ')', 'ok');
        return true;
      })
      .catch(function (err) {
        state.sheet = null; state.source = state.base ? 'file' : 'fallback'; applyData();
        setSheetStat('시트를 읽지 못했어요 (' + (err && err.message || '오류') + '). 웹에 게시한 CSV 주소인지 확인해 주세요. 지금은 기본 목록을 보여요.', 'err');
        return false;
      });
  }
  function setSheetStat(msg, cls) { var el = $('#qi-sheet-stat'); if (!el) return; el.textContent = msg || ''; el.className = 'qi-stat' + (cls ? ' ' + cls : ''); }
  function sourceLabel() {
    if (state.source === 'sheet') return '지금 데이터: 구글 시트 CSV';
    if (state.source === 'file') return '지금 데이터: quick-insert-sample.json';
    if (state.source === 'fallback') return '지금 데이터: 체험판 내장 데이터 (quick-insert-sample.json 과 같은 내용)';
    return '';
  }

  /* ---------------------------------------------------------------- 렌더: 탭1 */
  function renderBadges() {
    var box = $('#qi-badges'); if (!box) return;
    box.innerHTML = state.badges.map(function (b) {
      return '<div class="qi-badge' + (b.on ? '' : ' off') + '" data-id="' + esc(b.id) + '">' +
        '<div class="qi-bicon" aria-hidden="true">' + esc(b.icon) + '</div>' +
        '<input class="qi-btxt" type="text" value="' + esc(b.text) + '" aria-label="배지 문구 수정" maxlength="30" data-qi-badge-text="' + esc(b.id) + '">' +
        '<button type="button" class="qi-sw" role="switch" aria-checked="' + (b.on ? 'true' : 'false') + '" data-qi-badge-sw="' + esc(b.id) + '" aria-label="' + esc(b.text) + ' 배지 ' + (b.on ? '끄기' : '켜기') + '">' +
        '<span class="qi-track"></span><span class="qi-swtx">' + (b.on ? '켜짐' : '꺼짐') + '</span></button>' +
        '</div>';
    }).join('');
  }
  function renderNotices() {
    var box = $('#qi-notices'); if (!box) return;
    if (!state.notices.length) {
      box.innerHTML = '<div class="qi-vempty">안내 카드가 없어요. 「＋ 안내 카드 추가」로 바로 만들어 보세요.</div>';
    } else {
      box.innerHTML = state.notices.map(function (n, i) {
        var lines = Array.isArray(n.body) ? n.body : String(n.body || '').split(/\r?\n/).filter(Boolean);
        var tone = n.tone === 'amber' ? 'amber' : (n.tone || 'blue');
        return '<div class="qi-ncard" data-qi-ncard="' + i + '">' +
          '<button type="button" class="qi-ncard-main" data-qi-notice="' + i + '">' +
          '<span class="qi-nlab ' + esc(tone) + '">' + esc(n.label || '안내') + '</span>' +
          '<span class="qi-ntitle">' + esc(n.title || '') + '</span>' +
          '<span class="qi-nbody">' + lines.map(esc).join('<br>') + '</span></button>' +
          '<div class="qi-nfoot"><span class="qi-nzoom">크게 보기 →</span>' +
          '<button type="button" class="qi-nact" data-qi-notice-edit="' + i + '" aria-label="' + esc(n.title || '안내') + ' 카드 수정">✏ 수정</button>' +
          '<button type="button" class="qi-nact danger" data-qi-notice-del="' + i + '" aria-label="' + esc(n.title || '안내') + ' 카드 삭제">삭제</button></div></div>';
      }).join('');
    }
    var cnt = $('#qi-notice-count'); if (cnt) cnt.textContent = state.notices.length ? (state.notices.length + '장') : '';
  }

  /* ---------------------------------------------------------------- 렌더: 탭2 */
  function renderVideos() {
    var box = $('#qi-video-list'); if (!box) return;
    if (!state.videos.length) { box.innerHTML = '<div class="qi-vempty">영상이 없어요. 위에 유튜브 주소를 붙여넣어 바로 띄워 보세요.</div>'; return; }
    box.innerHTML = state.videos.map(function (v, i) {
      var yt = v.yt || (parseYouTube(v.url) || {}).id || '';
      var thumb = (yt && LOCAL_THUMBS[yt]) ? new URL(LOCAL_THUMBS[yt], BASE).href : ''; /* 오프라인: 번들 로컬 썸네일만 */
      return '<button type="button" class="qi-vcard" data-qi-video="' + i + '">' +
        (v.custom ? '<span class="qi-vdel" role="button" data-qi-vdel="' + i + '" aria-label="이 영상 지우기" title="지우기">×</span>' : '') +
        '<span class="qi-vthumb' + (thumb ? '' : ' ph') + '">' + (thumb ? '<img src="' + esc(thumb) + '" alt="" loading="lazy">' : '') + '</span>' +
        '<span class="qi-vmeta"><span class="qi-vt">' + esc(v.title) + '</span>' +
        '<span class="qi-vs">' + esc(v.sub || '유튜브 영상') + '</span></span></button>';
    }).join('');
  }
  function renderNews() {
    var box = $('#qi-news-list'); if (!box) return;
    if (!state.news.length) { box.innerHTML = '<div class="qi-vempty">뉴스 카드가 없어요. quick-insert-sample.json 의 news 에 넣어 주세요.</div>'; return; }
    box.innerHTML = state.news.map(function (n, i) {
      var lines = Array.isArray(n.summary) ? n.summary : String(n.summary || '').split(/\r?\n/).filter(Boolean);
      lines = lines.slice(0, 2);
      var img = n.image ? '<span class="qi-nimg"><img src="' + esc(n.image) + '" alt="" loading="lazy" data-qi-newsimg="' + i + '"></span>' : '<span class="qi-nimg noph">사진 없음</span>';
      return '<article class="qi-news">' + img +
        '<div class="qi-nwrap">' +
        '<div class="qi-nt">' + esc(n.title || '') + '</div>' +
        '<div class="qi-ns">' + lines.map(esc).join('<br>') + '</div>' +
        '<div class="qi-nfoot"><span class="qi-nsrc">' + esc(n.source || '') + '</span>' +
        (n.url ? '<a class="qi-orig" href="' + esc(n.url) + '" target="_blank" rel="noopener">원문 열기</a>' : '') +
        '</div></div></article>';
    }).join('');
    $$('.qi-nimg img', box).forEach(function (img) {
      img.addEventListener('error', function () {
        var p = img.parentNode; p.classList.add('noph'); p.textContent = '사진을 불러오지 못했어요';
      });
    });
  }

  /* ---------------------------------------------------------------- 렌더: 탭3 */
  function drawnOf(kind) {
    return pick.log.filter(function (x) { return x.k === kind; }).map(function (x) { return x.v; });
  }
  function renderPick() {
    var ci = $('#qi-pick-count'), gi = $('#qi-pick-groups'), nd = $('#qi-pick-nodup');
    if (ci) ci.value = pick.count;
    if (gi) gi.value = pick.groups;
    if (nd) nd.checked = pick.nodup;
    var disp = $('#qi-pick-display');
    if (!pick.rolling) {
      var last = pick.log.length ? pick.log[pick.log.length - 1] : null;
      disp.className = 'qi-rou' + (last ? ' done' : '');
      disp.dataset.state = last ? 'done' : 'idle';
      disp.dataset.result = last ? String(last.v) : '';
      disp.dataset.kind = last ? last.k : '';
      $('#qi-pick-cap').textContent = last ? (last.k === 'grp' ? '모둠' : '번호') : '번호';
      $('b', disp).textContent = last ? String(last.v) : '?';
      var pn = $('#qi-pick-name'); if (pn) pn.textContent = (last && last.k === 'num' && roster.mode === 'name') ? nameOfNum(last.v) : '';
    }
    renderPickHistory();
  }
  function renderPickHistory() {
    var box = $('#qi-pick-history'); if (!box) return;
    if (!pick.log.length) { box.innerHTML = '<span class="qi-hempty">아직 뽑은 기록이 없어요.</span>'; return; }
    box.innerHTML = pick.log.map(function (x, i) {
      var last = i === pick.log.length - 1;
      return '<span class="qi-chipx' + (x.k === 'grp' ? ' g' : '') + (last ? ' latest' : '') + '">' + (x.k === 'grp' ? ('모둠 ' + x.v) : esc(studentLabel(x.v))) + '</span>';
    }).join('');
  }
  function finishRoll(kind, result) {
    pick.rolling = false;
    pick.log.push({ k: kind, v: result });
    savePick();
    var disp = $('#qi-pick-display');
    disp.classList.remove('rolling'); disp.classList.add('done');
    disp.dataset.state = 'done'; disp.dataset.result = String(result); disp.dataset.kind = kind;
    $('#qi-pick-cap').textContent = kind === 'grp' ? '모둠' : '번호';
    $('b', disp).textContent = String(result);
    $('#qi-pick-btn').disabled = false; $('#qi-pick-group-btn').disabled = false;
    renderPickHistory();
    var msg = $('#qi-pick-msg');
    if (kind === 'num') {
      var drawn = drawnOf('num').length, left = pick.count - drawnOf('num').filter(function (v) { return v <= pick.count; }).length;
      msg.textContent = pick.nodup ? (drawn + '명 뽑았어요 · 남은 번호 ' + Math.max(0, left) + '개') : (drawn + '번째로 뽑았어요');
    } else {
      msg.textContent = '모둠 ' + result + ' 뽑았어요' + (pick.nodup ? ' · 남은 모둠 ' + Math.max(0, pick.groups - drawnOf('grp').filter(function (v) { return v <= pick.groups; }).length) + '개' : '');
    }
    var pn = $('#qi-pick-name'); if (pn) pn.textContent = (kind === 'num' && roster.mode === 'name') ? nameOfNum(result) : '';
    if (big.kind === 'pick') renderBig();
  }
  function roll(kind) {
    if (pick.rolling) return;
    var max = kind === 'num' ? pick.count : pick.groups;
    var drawn = drawnOf(kind);
    var pool = [];
    for (var i = 1; i <= max; i++) if (!(pick.nodup && drawn.indexOf(i) >= 0)) pool.push(i);
    var msg = $('#qi-pick-msg');
    if (!pool.length) {
      msg.textContent = kind === 'num'
        ? '1~' + max + '번을 모두 뽑았어요. 「리셋」을 누르면 처음부터 다시 뽑아요.'
        : '1~' + max + '모둠을 모두 뽑았어요. 「리셋」을 누르면 처음부터 다시 뽑아요.';
      return;
    }
    msg.textContent = '';
    pick.rolling = true;
    var disp = $('#qi-pick-display'), b = $('b', disp);
    disp.classList.remove('done'); disp.classList.add('rolling');
    disp.dataset.state = 'rolling'; disp.dataset.result = ''; disp.dataset.kind = kind;
    $('#qi-pick-cap').textContent = kind === 'grp' ? '모둠' : '번호';
    $('#qi-pick-btn').disabled = true; $('#qi-pick-group-btn').disabled = true;
    var result = pool[rnd(pool.length)];
    if (big.kind === 'pick') renderBig();
    var iv = setInterval(function () {
      var v = String(pool[rnd(pool.length)]);
      b.textContent = v;
      var bb = document.getElementById('qi-big-result'); if (bb) bb.textContent = v;
    }, 55);
    setTimeout(function () { clearInterval(iv); finishRoll(kind, result); }, 1400);
  }
  function resetPick() {
    if (pick.rolling) return;
    pick.log = []; savePick();
    var disp = $('#qi-pick-display');
    disp.classList.remove('done', 'rolling'); disp.classList.add('done');
    disp.dataset.state = 'idle'; disp.dataset.result = ''; disp.dataset.kind = '';
    $('#qi-pick-cap').textContent = '번호';
    $('b', disp).textContent = '?';
    $('#qi-pick-msg').textContent = '';
    var pn = $('#qi-pick-name'); if (pn) pn.textContent = '';
    renderPickHistory();
    if (big.kind === 'pick') renderBig();
  }

  function renderScore() {
    var cnt = $('#qi-score-count'); if (cnt) cnt.value = score.count;
    var grid = $('#qi-score-grid'); if (!grid) return;
    var max = Math.max.apply(null, score.scores.concat([0]));
    var crown = '<svg viewBox="0 0 26 19" aria-hidden="true"><path d="M2 16.5h22l1.6-12.2-6.8 4.9L13 2.2 7.2 9.2 0.4 4.3z" fill="#ffd60a"/><rect x="2" y="15.4" width="22" height="3.1" rx="1.1" fill="#ffd60a"/></svg>';
    grid.innerHTML = score.scores.map(function (v, i) {
      var lead = max > 0 && v === max;
      return '<div class="qi-scol' + (lead ? ' lead' : '') + '" data-g="' + (i + 1) + '">' +
        '<span class="qi-scrown">' + (lead ? crown : '') + '</span>' +
        '<span class="qi-sname">' + (i + 1) + '모둠' + (lead ? ' · 1등' : '') + '</span>' +
        '<span class="qi-sval" data-qi-score-val="' + i + '">' + v + '</span>' +
        '<span class="qi-sbtns"><button type="button" class="qi-sbtn plus" data-qi-score="' + i + '" data-d="1" aria-label="' + (i + 1) + '모둠 +1">+1</button>' +
        '<button type="button" class="qi-sbtn minus" data-qi-score="' + i + '" data-d="-1" aria-label="' + (i + 1) + '모둠 -1">−1</button></span></div>';
    }).join('');
    if (big.kind === 'score') renderBig();
  }
  function setScoreCount(n) {
    n = clamp(n, 1, 6);
    score.count = n;
    while (score.scores.length < n) score.scores.push(0);
    score.scores = score.scores.slice(0, n);
    saveScore(); renderScore();
  }

  function renderTeam() {
    var ti = $('#qi-team-total'), gi = $('#qi-team-groups');
    if (ti) ti.value = team.total;
    if (gi) gi.value = team.groups;
    var box = $('#qi-team-result'), sum = $('#qi-team-sum');
    if (!team.result) {
      if (sum) sum.textContent = '';
      box.innerHTML = '<div class="qi-tempty">총 인원과 모둠 수를 정하고 「모둠 짜기」를 누르면 1초 만에 짜여요.</div>';
      return;
    }
    var cols = ['#2997ff', '#30d158', '#ffd60a', '#bf5af2', '#ff9f0a', '#64d2ff', '#ff6a8a', '#8e8e93'];
    if (sum) sum.textContent = team.total + '명 → ' + team.groups + '모둠 · 모둠마다 ' + Math.floor(team.total / team.groups) + '명' + (team.total % team.groups ? ' (앞 ' + (team.total % team.groups) + '모둠은 +1명)' : '');
    box.innerHTML = team.result.map(function (arr, i) {
      return '<div class="qi-tm" data-qi-team="' + (i + 1) + '"><div class="qi-tmh"><i style="background:' + cols[i % cols.length] + '"></i>' + (i + 1) + '모둠<span>' + arr.length + '명</span></div>' +
        '<div class="qi-tmn">' + arr.map(function (n) { return esc(roster.mode === 'name' ? studentLabelFull(n) : String(n)); }).join(', ') + '</div></div>';
    }).join('');
    box.dataset.groups = String(team.result.length);
    box.dataset.sig = team.result.map(function (a) { return a.join('.'); }).join('|');
    if (big.kind === 'team') renderBig();
  }
  function makeTeams() {
    var total = clamp(team.total, 1, 60), groups = clamp(team.groups, 1, Math.min(12, total));
    team.total = total; team.groups = groups; saveTeam();
    var nums = []; for (var i = 1; i <= total; i++) nums.push(i);
    for (var j = nums.length - 1; j > 0; j--) { var k = rnd(j + 1); var t = nums[j]; nums[j] = nums[k]; nums[k] = t; }
    var base = Math.floor(total / groups), rem = total % groups, out = [], idx = 0;
    for (var g = 0; g < groups; g++) {
      var take = base + (g < rem ? 1 : 0);
      var arr = nums.slice(idx, idx + take).sort(function (a, b) { return a - b; });
      out.push(arr); idx += take;
    }
    team.result = out;
    renderTeam();
  }

  /* ---------------------------------------------------------------- 렌더: 탭4 */
  var MAT_LABEL = { image: 'IMG', pdf: 'PDF', drive: 'SLIDE', link: 'LINK' };
  function driveViewUrl(u) {
    u = String(u || '');
    var m = u.match(/docs\.google\.com\/(presentation|document|spreadsheets)\/d\/([\w-]+)/);
    if (m) return 'https://docs.google.com/' + m[1] + '/d/' + m[2] + '/preview';
    m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
    return u;
  }
  var matArmed = '', matArmedT = 0;
  function armMatDel(id) {
    matArmed = id; clearTimeout(matArmedT);
    matArmedT = setTimeout(function () { if (matArmed === id) { matArmed = ''; renderMaterials(); } }, 4200);
    renderMaterials();
  }
  function renderMaterials() {
    var box = $('#qi-mat-list'); if (!box) return;
    var f = state.matFilter || 'lesson', q = String(state.matQuery || '').trim().toLowerCase();
    var idxs = [];
    state.materials.forEach(function (m, i) {
      if (!!m.archived !== (f === 'archive')) return;
      if (f === 'lesson' && !(m.scope === 'lesson' || m.pinned)) return;
      if (q && (m.name + ' ' + m.url).toLowerCase().indexOf(q) < 0) return;
      idxs.push(i);
    });
    idxs.sort(function (a, b) { return (state.materials[b].pinned ? 1 : 0) - (state.materials[a].pinned ? 1 : 0) || a - b; });
    var nLesson = 0, nAll = 0, nArch = 0;
    state.materials.forEach(function (m) { if (m.archived) nArch++; else { nAll++; if (m.scope === 'lesson' || m.pinned) nLesson++; } });
    var cnt = $('#qi-mat-count'); if (cnt) cnt.textContent = '자주 씀 ' + nLesson + ' · 전체 ' + nAll + ' · 보관함 ' + nArch;
    $$('.qi-fchip', box.parentNode).forEach(function (b) { var on = b.dataset.qiMfilter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (!idxs.length) {
      var empt = f === 'archive' ? '보관함이 비어 있어요. 카드의 「보관」을 누르면 여기로 옮겨져요.'
        : (q ? ('「' + esc(state.matQuery) + '」에 맞는 자료가 없어요.') : '자료가 없어요. 위에서 주소를 넣어 추가해 보세요.');
      box.innerHTML = '<div class="qi-vempty">' + empt + '</div>';
      return;
    }
    box.innerHTML = idxs.map(function (i) {
      var m = state.materials[i];
      var armed = (matArmed === m.id);
      return '<div class="qi-mcard' + (m.archived ? ' arch' : '') + '" data-qi-mat="' + i + '" data-qi-mid="' + esc(m.id) + '">' +
        '<span class="qi-mtag ' + esc(m.type) + '">' + (MAT_LABEL[m.type] || 'LINK') + '</span>' +
        '<span class="qi-mmeta"><span class="qi-mname">' + esc(m.name) + '</span><span class="qi-msub2"><span class="qi-msub">' + esc(hostOf(absUrl(m.url))) + '</span>' +
        '<span class="qi-mscope' + (m.pinned ? ' pin' : '') + '">' + (m.pinned ? '★ 고정 · ' : '') + (m.scope === 'all' ? '그 밖' : '자주 씀') + '</span></span></span>' +
        '<span class="qi-mact">' +
        '<button type="button" class="qi-mpin' + (m.pinned ? ' on' : '') + '" data-qi-matpin="' + i + '" aria-pressed="' + (m.pinned ? 'true' : 'false') + '" aria-label="' + esc(m.name) + ' 고정" title="고정(★)">' + (m.pinned ? '★' : '☆') + '</button>' +
        (m.archived ? '' : '<button type="button" class="qi-btn sm primary" data-qi-matopen="' + i + '">열기</button>') +
        '<button type="button" class="qi-btn sm ghost" data-qi-matedit="' + i + '">수정</button>' +
        '<button type="button" class="qi-btn sm ghost" data-qi-matarch="' + i + '">' + (m.archived ? '복원' : '보관') + '</button>' +
        '<button type="button" class="qi-btn sm ghost danger' + (armed ? ' armed' : '') + '" data-qi-matdel="' + i + '">' + (armed ? '정말 삭제?' : '삭제') + '</button>' +
        '</span></div>';
    }).join('');
  }
  function updateSheetInput() {
    var inp = $('#qi-sheet-url'); if (!inp) return;
    var saved = ''; try { saved = localStorage.getItem(K.sheet) || ''; } catch (e) {}
    if (document.activeElement !== inp) inp.value = saved || (state.base && state.base.sheet && state.base.sheet.csvUrl) || '';
    setSheetStat(sourceLabel());
  }

  function renderAll() {
    renderBadges(); renderNotices(); renderVideos(); renderNews();
    renderPick(); renderScore(); renderTeam(); renderMaterials();
    renderRoster(); renderTeamSaved();
    updateSheetInput();
  }

  /* ================================================================ v2.1: 토스트 · 모달 */
  var toastT = 0;
  function toast(msg) {
    var el = $('#qi2-toast'); if (!el) return;
    el.textContent = msg || ''; el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }
  var modalActs = null;
  function openModal(opts) {
    opts = opts || {};
    $('#qi-modal-title').textContent = opts.title || '';
    $('#qi-modal-body').innerHTML = opts.body || '';
    var foot = $('#qi-modal-foot'); foot.innerHTML = '';
    modalActs = opts.actions || {};
    (opts.buttons || []).forEach(function (b) {
      var el = document.createElement('button');
      el.type = 'button'; el.className = 'qi-btn ' + (b.cls || '');
      if (b.id) el.id = b.id;
      el.textContent = b.label || '';
      if (b.close) el.addEventListener('click', closeModal);
      else if (b.act) el.addEventListener('click', function () { if (modalActs && modalActs[b.act]) modalActs[b.act](); });
      foot.appendChild(el);
    });
    L['qi2-modal'].classList.add('on');
    try { L['qi2-modal'].focus({ preventScroll: true }); } catch (e) {}
    if (typeof opts.onMount === 'function') opts.onMount($('#qi-modal-body'));
  }
  function closeModal() {
    L['qi2-modal'].classList.remove('on');
    $('#qi-modal-body').innerHTML = ''; $('#qi-modal-foot').innerHTML = '';
    modalActs = null;
  }
  function modalErr(msg) { var e = $('#qi-modal-err'); if (e) e.textContent = msg || ''; }

  /* ================================================================ v2.1: 반 명렬표 */
  var DEMO_NAMES = ['강서윤','고민준','권하은','김도윤','김서연','김지후','박서준','박지민','박하린','배수아','서예준','신유진','안도현','양채원','오시우','유지우','윤서현','이건우','이서아','임하준','장예린','정우진','조민서','최유준','최지안','한수빈','홍서우','황예은'];
  function rosterLabel(c) { return c.name + (c.students.length ? (' (' + c.students.length + '명)') : ' (빈 반)'); }
  function rosterMsg(msg, cls) { var el = $('#qi-roster-msg'); if (!el) return; el.textContent = msg || ''; el.className = 'qi-stat' + (cls ? ' ' + cls : ''); }
  function renderRoster() {
    var sel = $('#qi-roster-class');
    if (sel) sel.innerHTML = roster.list.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === roster.active ? ' selected' : '') + '>' + esc(rosterLabel(c)) + '</option>'; }).join('');
    var act = activeClass() || { students: [] }, n = act.students.length;
    var stat = $('#qi-roster-stat'); if (stat) stat.textContent = n ? ('총 인원 ' + n + '명') : '아직 명렬표가 없어요';
    $$('[data-qi-rmode]').forEach(function (b) { var on = b.dataset.qiRmode === roster.mode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var list = $('#qi-roster-list');
    if (list) list.innerHTML = n ? act.students.map(function (s) { return '<span class="qi-rchip">' + s.n + ' ' + esc(s.name) + '</span>'; }).join('') : '<span class="qi-hempty">비어 있어요. 파일을 올리거나 아래 붙여넣기 칸에 표를 붙여넣어 주세요.</span>';
    var delc = $('#qi-roster-delcls');
    if (delc) { delc.classList.remove('armed'); delc.textContent = '반 삭제'; delc.disabled = roster.list.length <= 1; }
    var armedC = $('#qi-roster-delcls'); if (armedC) armedC.dataset.armed = '0';
  }
  function syncCountsFromRoster(silent) {
    var act = activeClass(), n = act ? act.students.length : 0;
    if (!n) return false;
    pick.count = clamp(n, 1, 40); team.total = clamp(n, 1, 60);
    savePick(); saveTeam(); renderPick(); renderTeam();
    if (!silent) toast('총 인원을 ' + n + '명으로 맞췄어요');
    return true;
  }
  function setRosterMode(mode) {
    roster.mode = (mode === 'name') ? 'name' : 'num';
    saveRoster(); renderRoster(); renderPick(); renderTeam();
    if (big.kind) renderBig();
  }
  function setClassStudents(students) {
    var act = activeClass(); if (!act) return;
    act.students = students; saveRoster();
    syncCountsFromRoster(true);
    renderRoster();
    rosterMsg(act.name + ' 반에 ' + students.length + '명을 등록했어요 · 총 인원을 ' + students.length + '명으로 맞췄어요', 'ok');
    toast(act.name + ' 명렬표 ' + students.length + '명 등록');
  }
  function clearRosterStudents() {
    var act = activeClass(); if (!act) return;
    act.students = []; saveRoster(); renderRoster(); renderPick(); renderTeam();
    rosterMsg(act.name + ' 반 명렬표를 비웠어요.', 'ok');
  }
  function nextClassName() {
    var used = {}; roster.list.forEach(function (c) { used[c.name] = 1; });
    for (var g = 1; g <= 3; g++) for (var k = 1; k <= 12; k++) { var nm = g + '-' + k; if (!used[nm]) return nm; }
    return '반 ' + (roster.list.length + 1);
  }
  function addRosterClass() {
    var id = 'c' + Date.now().toString(36);
    var nm = nextClassName();
    roster.list.push({ id: id, name: nm, students: [] });
    roster.active = id; saveRoster(); renderRoster();
    rosterMsg(nm + ' 반을 추가했어요. 명렬표를 올리거나 붙여넣어 주세요.', 'ok');
    toast(nm + ' 반 추가');
  }
  function deleteRosterClass() {
    if (roster.list.length <= 1) { rosterMsg('반이 하나뿐이라 지울 수 없어요.', 'err'); return; }
    var i = roster.list.map(function (c) { return c.id; }).indexOf(roster.active);
    var removed = roster.list.splice(i, 1)[0];
    var next = roster.list[Math.max(0, i - 1)];
    if (!next.students.length) { var withS = roster.list.filter(function (c) { return c.students.length; })[0]; if (withS) next = withS; }
    roster.active = next.id;
    saveRoster();
    if (next.students.length) syncCountsFromRoster(true);
    renderRoster(); renderPick(); renderTeam();
    rosterMsg(removed.name + ' 반을 삭제했어요' + (next.students.length ? (' · ' + next.name + ' ' + next.students.length + '명으로 맞췄어요') : ''), 'ok');
    toast(removed.name + ' 반 삭제');
  }
  function cleanCell(s) { return String(s == null ? '' : s).replace(/\u00a0/g, ' ').trim(); }
  function isGenderLike(s) { return /^(남|여|남자|여자|m|f|male|female)$/i.test(s); }
  function isHeaderRow(cells) {
    var joined = cells.join(' ');
    if (/\d/.test(joined)) return false;
    return /(번호|연번|순번|no\.?|num)/i.test(joined) && /(이름|성명|name)/i.test(joined);
  }
  function cellsToStudents(rows) {
    var out = [];
    for (var r = 0; r < rows.length; r++) {
      var cells = (rows[r] || []).map(cleanCell).filter(function (c) { return c !== ''; });
      if (!cells.length) continue;
      if (isHeaderRow(cells)) continue;
      var num = null, name = '';
      if (cells.length >= 2) {
        for (var j = 0; j < cells.length; j++) {
          var c = cells[j].replace(/번$|\.$/, '');
          if (/^\d{1,3}$/.test(c)) { if (num == null) num = parseInt(c, 10); }
        }
        var cands = cells.filter(function (c) { return !/^\d{1,3}(\.|번)?$/.test(c) && !isGenderLike(c); });
        if (!cands.length) continue;
        name = cands[0].replace(/\s+/g, ' ').trim();
      } else {
        var one = cells[0];
        var m = one.match(/^(\d{1,3})\s*[.)\-:·]\s*(.+)$/) || one.match(/^(\d{1,3})\s+(.+)$/);
        if (m) { num = parseInt(m[1], 10); name = m[2].trim(); }
        else if (/^\d{1,3}(\.|번)?$/.test(one)) continue;
        else name = one;
      }
      if (!name) continue;
      if (name.length > 30) name = name.slice(0, 30);
      out.push({ n: num, name: name });
    }
    var used = {}, next = 1, res = [];
    for (var i = 0; i < out.length; i++) {
      var n = out[i].n;
      if (!n || used[n]) { while (used[next]) next++; n = next; }
      used[n] = 1;
      res.push({ n: n, name: out[i].name });
    }
    res.sort(function (a, b) { return a.n - b.n; });
    return res;
  }
  function parseRosterText(text) {
    text = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    var lines = text.split('\n').map(function (l) { return l.replace(/\u00a0/g, ' ').trim(); }).filter(Boolean);
    var rows;
    if (text.indexOf('\t') >= 0) rows = lines.map(function (l) { return l.split('\t'); });
    else if (text.indexOf(',') >= 0) rows = parseCSV(text);
    else rows = lines.map(function (l) { return [l]; });
    return cellsToStudents(rows);
  }
  function decodeTextBuf(buf) {
    var u8 = new Uint8Array(buf), t = '';
    try { t = new TextDecoder('utf-8').decode(u8); } catch (e) {}
    if (t.indexOf('\uFFFD') >= 0) { try { var t2 = new TextDecoder('euc-kr').decode(u8); if (t2.indexOf('\uFFFD') < 0) return t2; } catch (e2) {} }
    return t;
  }
  /* ---- ZIP 해제: 외부 라이브러리 없이 브라우저 내장 DecompressionStream('deflate-raw') ---- */
  function z16(b, o) { return b[o] | (b[o + 1] << 8); }
  function z32(b, o) { return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0; }
  function zipList(buf) {
    var b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    var i = b.length - 22, eocd = -1;
    for (; i >= Math.max(0, b.length - 66000); i--) { if (b[i] === 0x50 && b[i + 1] === 0x4b && b[i + 2] === 0x05 && b[i + 3] === 0x06) { eocd = i; break; } }
    if (eocd < 0) throw new Error('not-zip');
    var cnt = z16(b, eocd + 10), off = z32(b, eocd + 16), out = {}, dec = new TextDecoder('utf-8');
    for (var k = 0; k < cnt; k++) {
      if (z32(b, off) !== 0x02014b50) break;
      var method = z16(b, off + 10), csize = z32(b, off + 20), nlen = z16(b, off + 28), elen = z16(b, off + 30), clen = z16(b, off + 32), loff = z32(b, off + 42);
      var name = dec.decode(b.subarray(off + 46, off + 46 + nlen));
      var lnlen = z16(b, loff + 26), lelen = z16(b, loff + 28);
      var start = loff + 30 + lnlen + lelen;
      out[name] = { method: method, data: b.subarray(start, start + csize) };
      off += 46 + nlen + elen + clen;
    }
    return out;
  }
  function inflateRaw(u8) {
    if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('no-decompression'));
    var ds = new DecompressionStream('deflate-raw');
    var st = new Blob([u8]).stream().pipeThrough(ds);
    return new Response(st).arrayBuffer().then(function (ab) { return new Uint8Array(ab); });
  }
  function zipRead(entries, name) {
    var e = entries[name]; if (!e) return Promise.resolve(null);
    if (e.method === 0) return Promise.resolve(e.data.slice());
    return inflateRaw(e.data);
  }
  function xmlDoc(u8) { return new DOMParser().parseFromString(new TextDecoder('utf-8').decode(u8), 'application/xml'); }
  function allByLocal(root, local) {
    var list = root.getElementsByTagNameNS ? root.getElementsByTagNameNS('*', local) : root.getElementsByTagName(local);
    return Array.prototype.slice.call(list || []);
  }
  function hasAncestor(root, el, local) {
    var p = el.parentNode;
    while (p && p !== root) { if (p.localName === local) return true; p = p.parentNode; }
    return false;
  }
  function parseXlsxBuf(buf) {
    var z = zipList(buf), shared = [];
    return zipRead(z, 'xl/sharedStrings.xml').then(function (sb) {
      if (sb) {
        var sd = xmlDoc(sb);
        allByLocal(sd, 'si').forEach(function (si, i) {
          var txt = '';
          allByLocal(si, 't').forEach(function (t) { if (!hasAncestor(si, t, 'rPh')) txt += t.textContent || ''; });
          shared[i] = txt;
        });
      }
      var cands = Object.keys(z).filter(function (n) { return /^xl\/worksheets\/sheet\d+\.xml$/i.test(n); }).sort();
      var wp = (z['xl/workbook.xml'] && z['xl/_rels/workbook.xml.rels'])
        ? Promise.all([zipRead(z, 'xl/workbook.xml'), zipRead(z, 'xl/_rels/workbook.xml.rels')]).then(function (arr) {
            try {
              var wb = xmlDoc(arr[0]), rels = xmlDoc(arr[1]);
              var sh = allByLocal(wb, 'sheet')[0];
              var rid = sh ? (sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id')) : '';
              var target = '';
              allByLocal(rels, 'Relationship').forEach(function (r) { if (r.getAttribute('Id') === rid) target = r.getAttribute('Target') || ''; });
              target = target.replace(/^\/+/, '').replace(/^xl\//, '');
              if (target && z['xl/' + target]) return 'xl/' + target;
            } catch (e) {}
            return '';
          }) : Promise.resolve('');
      return wp.then(function (sn) {
        if (!sn) sn = z['xl/worksheets/sheet1.xml'] ? 'xl/worksheets/sheet1.xml' : cands[0];
        if (!sn) throw new Error('no-sheet');
        return zipRead(z, sn);
      }).then(function (b2) {
        var sd = xmlDoc(b2), rows = [];
        allByLocal(sd, 'row').forEach(function (r) {
          var arr = [];
          allByLocal(r, 'c').forEach(function (c) {
            var ref = c.getAttribute('r') || '', col = 0;
            for (var i = 0; i < ref.length; i++) { var ch = ref.charCodeAt(i); if (ch >= 65 && ch <= 90) col = col * 26 + (ch - 64); else break; }
            col = Math.max(0, col - 1);
            var t = c.getAttribute('t') || '', val = '';
            if (t === 'inlineStr') { allByLocal(c, 't').forEach(function (x) { val += x.textContent || ''; }); }
            else { var v = allByLocal(c, 'v')[0]; val = v ? (v.textContent || '') : ''; if (t === 's') val = shared[parseInt(val, 10)] || ''; }
            arr[col] = cleanCell(val);
          });
          rows.push(arr);
        });
        return cellsToStudents(rows);
      });
    });
  }
  function parseHwpxBuf(buf) {
    var z = zipList(buf);
    var names = Object.keys(z).filter(function (n) { return /^Contents\/section\d*\.xml$/i.test(n); }).sort();
    if (!names.length) return Promise.reject(new Error('no-section'));
    return Promise.all(names.map(function (n) { return zipRead(z, n); })).then(function (arrs) {
      var rows = [];
      arrs.forEach(function (bytes) {
        if (!bytes) return;
        var d = xmlDoc(bytes);
        var trs = allByLocal(d, 'tr');
        if (trs.length) {
          trs.forEach(function (tr) {
            var cells = allByLocal(tr, 'tc').map(function (tc) { var s = ''; allByLocal(tc, 't').forEach(function (t) { s += t.textContent || ''; }); return s; });
            rows.push(cells);
          });
        } else {
          allByLocal(d, 'p').forEach(function (p) { var s = ''; allByLocal(p, 't').forEach(function (t) { s += t.textContent || ''; }); rows.push([s]); });
        }
      });
      return cellsToStudents(rows);
    });
  }
  function handleRosterFile(file) {
    if (!file) return;
    var nm = String(file.name || '').toLowerCase();
    var ext = (nm.match(/\.([a-z0-9]+)$/) || [])[1] || '';
    var fr = new FileReader();
    fr.onerror = function () { rosterMsg('파일을 읽지 못했어요. 붙여넣기 칸에 표를 붙여넣어 주세요.', 'err'); };
    fr.onload = function () {
      var buf = fr.result;
      if (ext === 'hwp') {
        rosterMsg('옛 한글(.hwp) 파일은 브라우저에서 바로 열 수 없어요. 한글에서 표를 복사해 아래 붙여넣기 칸에 붙여넣거나, 「다른 이름으로 저장 → .hwpx / .csv」로 저장해 올려 주세요.', 'err');
        return;
      }
      if (ext === 'xlsx' || ext === 'hwpx') {
        rosterMsg('명렬표를 읽는 중…');
        var p = (ext === 'xlsx') ? parseXlsxBuf(buf) : parseHwpxBuf(buf);
        p.then(function (students) {
          if (!students.length) throw new Error('empty');
          setClassStudents(students);
        }).catch(function (err) {
          var reason = (err && err.message) || '';
          if (reason === 'no-decompression') rosterMsg('이 브라우저에서는 ' + ext + ' 파일을 바로 풀지 못해요. 엑셀·한글에서 표를 복사해 붙여넣기 칸에 그대로 붙여넣거나 CSV로 저장해 올려 주세요.', 'err');
          else rosterMsg(ext + ' 파일에서 이름을 찾지 못했어요. 표의 첫 줄에 「번호·이름」이 있는지 확인하거나, 표를 복사해 붙여넣기 칸에 붙여넣어 주세요.', 'err');
        });
        return;
      }
      var students = parseRosterText(decodeTextBuf(buf));
      if (!students.length) { rosterMsg('파일에서 이름을 찾지 못했어요. 한 줄에 「번호,이름」 또는 이름만 있어야 해요.', 'err'); return; }
      setClassStudents(students);
    };
    fr.readAsArrayBuffer(file);
  }

  /* ================================================================ v2.1: 전자칠판 크게 띄우기 */
  var BIG_TITLE = { pick: '번호 · 모둠 뽑기', score: '모둠 점수판', team: '랜덤 모둠 배정' };
  var TEAM_COLS = ['#2997ff', '#30d158', '#ffd60a', '#bf5af2', '#ff9f0a', '#64d2ff', '#ff6a8a', '#8e8e93'];
  function openBig(kind) {
    big.kind = kind;
    $('#qi-big-tag').textContent = state.lesson.subject || '수업 도구';
    $('#qi-big-title').textContent = BIG_TITLE[kind] || '수업 도구';
    L['qi2-big'].classList.add('on');
    renderBig();
    try { L['qi2-big'].focus({ preventScroll: true }); } catch (e) {}
  }
  function closeBig() { big.kind = null; L['qi2-big'].classList.remove('on'); }
  function bigHistHtml() {
    if (!pick.log.length) return '<span class="qi-hempty">아직 뽑은 기록이 없어요.</span>';
    return pick.log.map(function (x, i) {
      var last = i === pick.log.length - 1;
      return '<span class="qi-chipx' + (x.k === 'grp' ? ' g' : '') + (last ? ' latest' : '') + '">' + (x.k === 'grp' ? ('모둠 ' + x.v) : esc(studentLabel(x.v))) + '</span>';
    }).join('');
  }
  function bigModeSeg() {
    return '<span class="qi-seg qi-bseg" role="group" aria-label="번호만 이름 같이"><button type="button" data-qi-rmode="num" class="' + (roster.mode === 'num' ? 'on' : '') + '" aria-pressed="' + (roster.mode === 'num' ? 'true' : 'false') + '">번호만</button><button type="button" data-qi-rmode="name" class="' + (roster.mode === 'name' ? 'on' : '') + '" aria-pressed="' + (roster.mode === 'name' ? 'true' : 'false') + '">이름 같이</button></span>';
  }
  function renderBig() {
    var box = $('#qi-big-main'); if (!box || !L['qi2-big'].classList.contains('on')) return;
    var kind = big.kind; if (!kind) return;
    if (kind === 'pick') {
      var last = pick.log.length ? pick.log[pick.log.length - 1] : null;
      var val = last ? (last.k === 'grp' ? (last.v + '모둠') : String(last.v)) : '?';
      var nm = (last && last.k === 'num' && roster.mode === 'name') ? nameOfNum(last.v) : '';
      var msgEl = $('#qi-pick-msg');
      box.className = 'qi-bmain qi-bpick';
      box.innerHTML =
        '<div class="qi-bcap">' + (last ? (last.k === 'grp' ? '모둠' : '번호') : '번호') + (pick.nodup ? ' · 중복 제외' : '') + '</div>' +
        '<div class="qi-bnum" id="qi-big-result" data-state="' + (pick.rolling ? 'rolling' : last ? 'done' : 'idle') + '">' + esc(val) + '</div>' +
        '<div class="qi-bname" id="qi-big-name">' + esc(nm) + '</div>' +
        '<div class="qi-bctrls">' +
          '<button type="button" class="qi-bbtn primary" data-qi-bigpick="num"' + (pick.rolling ? ' disabled' : '') + '>' + (last ? '다시 뽑기' : '번호 뽑기') + ' (1~' + pick.count + ')</button>' +
          '<button type="button" class="qi-bbtn" data-qi-bigpick="grp"' + (pick.rolling ? ' disabled' : '') + '>모둠 뽑기</button>' +
          '<button type="button" class="qi-bbtn ghost" data-qi-bigreset="1"' + (pick.rolling ? ' disabled' : '') + '>리셋</button>' +
          bigModeSeg() +
        '</div>' +
        '<div class="qi-bhist" id="qi-big-hist">' + bigHistHtml() + '</div>' +
        '<div class="qi-bmsg">' + (pick.rolling ? '' : esc(msgEl ? msgEl.textContent : '')) + '</div>';
      return;
    }
    if (kind === 'score') {
      var max = Math.max.apply(null, score.scores.concat([0]));
      box.className = 'qi-bmain qi-bscore';
      box.innerHTML = '<div class="qi-bsgrid">' + score.scores.map(function (v, i) {
        var lead = max > 0 && v === max;
        return '<div class="qi-bscol' + (lead ? ' lead' : '') + '">' +
          '<div class="qi-bsname">' + (i + 1) + '모둠' + (lead ? ' 👑' : '') + '</div>' +
          '<div class="qi-bsval" data-qi-bscore-val="' + i + '">' + v + '</div>' +
          '<div class="qi-bsbtns"><button type="button" class="qi-bsbtn plus" data-qi-bscore="' + i + '" data-d="1" aria-label="' + (i + 1) + '모둠 +1">+1</button>' +
          '<button type="button" class="qi-bsbtn minus" data-qi-bscore="' + i + '" data-d="-1" aria-label="' + (i + 1) + '모둠 -1">−1</button></div></div>';
      }).join('') + '</div>' +
        '<div class="qi-bctrls"><button type="button" class="qi-bbtn ghost" data-qi-bigscorereset="1">점수 모두 0으로</button></div>';
      return;
    }
    if (kind === 'team') {
      box.className = 'qi-bmain qi-bteam';
      if (!team.result || !team.result.length) {
        box.innerHTML = '<div class="qi-bempty"><span>아직 모둠 배정이 없어요</span><button type="button" class="qi-bbtn primary" data-qi-bigteam="make">모둠 짜기 (' + team.total + '명 · ' + team.groups + '모둠)</button>' + bigModeSeg() + '</div>';
        return;
      }
      var G = team.result.length;
      box.innerHTML =
        '<div class="qi-btoprow"><span class="qi-bsum">' + esc((activeClass() ? activeClass().name + ' · ' : '') + team.total + '명 → ' + team.groups + '모둠') + '</span>' + bigModeSeg() +
          '<button type="button" class="qi-bbtn" data-qi-bigteam="again">다시 짜기</button></div>' +
        '<div class="qi-bteam-grid" style="grid-template-columns:repeat(' + (G <= 2 ? G : (G <= 4 ? 2 : (G <= 6 ? 3 : 4))) + ',minmax(0,1fr))">' + team.result.map(function (arr, i) {
          return '<div class="qi-bteam-c"><div class="qi-bteam-h"><i style="background:' + TEAM_COLS[i % TEAM_COLS.length] + '"></i>' + (i + 1) + '모둠<span>' + arr.length + '명</span></div>' +
            '<div class="qi-bteam-n">' + arr.map(function (n) { return esc(roster.mode === 'name' ? studentLabelFull(n) : String(n)); }).join(', ') + '</div></div>';
        }).join('') + '</div>';
    }
  }

  /* ================================================================ v2.1: 안내 카드 추가·수정·삭제 */
  var NOTICE_TONES = [['blue', '파랑'], ['amber', '노랑'], ['green', '초록'], ['purple', '보라']];
  var NOTICE_LABELS = ['평가계획', '시험 · 수행평가', '진도 안내', '다음 시간 준비물'];
  function openNoticeEdit(idx) {
    var n = idx >= 0 ? state.notices[idx] : null;
    if (idx >= 0 && !n) return;
    var tone = n ? (n.tone === 'yellow' ? 'amber' : (n.tone || 'blue')) : 'blue';
    var body = n ? (Array.isArray(n.body) ? n.body.join('\n') : String(n.body || '')) : '';
    var html =
      '<datalist id="qi-nf-labels">' + NOTICE_LABELS.map(function (l) { return '<option value="' + esc(l) + '"></option>'; }).join('') + '</datalist>' +
      '<div class="qi-mform">' +
        '<div class="qi-mrow">' +
          '<label>라벨 <input class="qi-in" id="qi-nf-label" list="qi-nf-labels" maxlength="20" placeholder="예: 평가계획" value="' + esc(n ? n.label : '') + '"></label>' +
          '<label>색상 <select class="qi-in" id="qi-nf-tone">' + NOTICE_TONES.map(function (t) { return '<option value="' + t[0] + '"' + (t[0] === tone ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select></label>' +
        '</div>' +
        '<label>제목 <input class="qi-in" id="qi-nf-title" maxlength="80" placeholder="예: 힘의 작용 수행평가 — 탐구 노트 10~12쪽" value="' + esc(n ? n.title : '') + '"></label>' +
        '<label>내용 <textarea class="qi-in" id="qi-nf-body" placeholder="한 줄에 하나씩 적어 주세요. 줄바꿈은 그대로 나뉘어요.">' + esc(body) + '</textarea></label>' +
        '<p class="qi-hint">저장하면 이 기기(브라우저)에 바로 남아요. 구글 시트를 연결해도 여기서 고친 내용은 이 기기에 남아요.</p>' +
        '<div class="qi-merr" id="qi-modal-err"></div>' +
      '</div>';
    openModal({
      title: idx >= 0 ? '안내 카드 수정' : '안내 카드 추가',
      body: html,
      buttons: [
        { label: '취소', cls: 'ghost', close: true },
        { label: '저장', cls: 'primary', id: 'qi-nf-save', act: 'save' }
      ],
      actions: { save: function () { saveNoticeForm(idx); } }
    });
    var f = $('#qi-nf-title'); if (f) setTimeout(function () { try { f.focus(); } catch (e) {} }, 30);
  }
  function saveNoticeForm(idx) {
    var label = (($('#qi-nf-label') && $('#qi-nf-label').value) || '').trim() || '안내';
    var tone = (($('#qi-nf-tone') && $('#qi-nf-tone').value) || 'blue');
    var title = (($('#qi-nf-title') && $('#qi-nf-title').value) || '').trim();
    var body = (($('#qi-nf-body') && $('#qi-nf-body').value) || '').replace(/\r\n?/g, '\n').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!title) { modalErr('제목을 넣어 주세요.'); try { $('#qi-nf-title').focus(); } catch (e) {} return; }
    if (idx >= 0) {
      var cur = state.notices[idx]; if (!cur) return;
      if (cur.added) {
        var a = noticeEdit.added.filter(function (x) { return x.id === cur.id; })[0];
        if (a) { a.label = label; a.tone = tone; a.title = title; a.body = body; }
      } else {
        noticeEdit.edited[cur.id] = { label: label, tone: tone, title: title, body: body };
      }
      saveNoticeEdit(); closeModal(); applyData(); toast('안내 카드를 고쳤어요');
    } else {
      var id = 'u' + Date.now().toString(36) + rnd(1000);
      noticeEdit.added.push({ id: id, label: label, tone: tone, title: title, body: body });
      saveNoticeEdit(); closeModal(); applyData(); toast('안내 카드를 추가했어요');
    }
  }
  function deleteNotice(idx) {
    var n = state.notices[idx]; if (!n) return;
    if (n.added) noticeEdit.added = noticeEdit.added.filter(function (x) { return x.id !== n.id; });
    else if (noticeEdit.deleted.indexOf(n.id) < 0) noticeEdit.deleted.push(n.id);
    saveNoticeEdit(); applyData(); toast('안내 카드를 삭제했어요');
  }

  /* ================================================================ v2.1: 모둠 배정 저장·PNG·CSV·인쇄 */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  function fmtDate(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' (' + WD[d.getDay()] + ')'; }
  function fmtDateTime(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function teamFileBase() {
    var c = activeClass(), d = new Date();
    return '모둠배정_' + String(c ? c.name : '반').replace(/[\\/:*?"<>| ]+/g, '-') + '_' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());
  }
  function teamHasNames() { return !!(activeClass() && activeClass().students.length); }
  function downloadBlob(name, blobOrUrl) {
    try {
      var a = document.createElement('a');
      a.href = (typeof blobOrUrl === 'string') ? blobOrUrl : URL.createObjectURL(blobOrUrl);
      a.download = name; a.rel = 'noopener';
      document.body.appendChild(a); a.click();
      setTimeout(function () { try { a.remove(); if (typeof blobOrUrl !== 'string') URL.revokeObjectURL(a.href); } catch (e) {} }, 1500);
      return true;
    } catch (e) { return false; }
  }
  function saveTeamAssignment() {
    if (!team.result) { toast('먼저 모둠을 짜 주세요'); return; }
    var c = activeClass();
    var rec = { id: 't' + Date.now().toString(36) + rnd(100), at: new Date().toISOString(), cls: c ? c.name : '', total: team.total, groups: team.groups, result: team.result.map(function (a) { return a.slice(); }) };
    teamsSaved.unshift(rec); teamsSaved = teamsSaved.slice(0, 30);
    lsSet(K.teams, teamsSaved); renderTeamSaved(); toast('모둠 배정을 저장했어요');
  }
  function renderTeamSaved() {
    var list = $('#qi-team-saved'), sum = $('#qi-team-saved-sum');
    if (sum) sum.textContent = '저장한 배정 ' + teamsSaved.length + '개';
    if (!list) return;
    if (!teamsSaved.length) { list.innerHTML = '<div class="qi-hempty">저장한 배정이 없어요. 「💾 이 배정 저장」을 누르면 여기에 쌓여요.</div>'; return; }
    list.innerHTML = teamsSaved.map(function (r) {
      return '<div class="qi-tsrow" data-qi-tsrow="' + esc(r.id) + '"><span>' + esc(fmtDateTime(r.at)) + ' · ' + esc(r.cls || '반') + ' · ' + r.total + '명 → ' + r.groups + '모둠</span>' +
        '<button type="button" class="qi-btn sm" data-qi-tsopen="' + esc(r.id) + '">열기</button>' +
        '<button type="button" class="qi-btn sm ghost danger" data-qi-tsdel="' + esc(r.id) + '">삭제</button></div>';
    }).join('');
  }
  function openSavedTeam(id) {
    var r = teamsSaved.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    team.total = clamp(r.total, 1, 60); team.groups = clamp(r.groups, 1, 12);
    team.result = r.result.map(function (a) { return a.slice(); });
    saveTeam(); renderTeam(); toast('저장한 배정을 열었어요 (' + fmtDateTime(r.at) + ')');
  }
  function deleteSavedTeam(id) {
    teamsSaved = teamsSaved.filter(function (x) { return x.id !== id; });
    lsSet(K.teams, teamsSaved); renderTeamSaved(); toast('저장한 배정을 지웠어요');
  }
  function csvCell(v) { v = String(v == null ? '' : v); return /[",\r\n]/.test(v) ? ('"' + v.replace(/"/g, '""') + '"') : v; }
  function teamCsvText() {
    var c = activeClass(), d = fmtDate().split(' ')[0];
    var lines = ['반,날짜,모둠,번호,이름'];
    team.result.forEach(function (arr, gi) {
      arr.forEach(function (n) { lines.push([csvCell(c ? c.name : ''), csvCell(d), csvCell((gi + 1) + '모둠'), n, csvCell(nameOfNum(n))].join(',')); });
    });
    return '\uFEFF' + lines.join('\r\n');
  }
  function saveTeamCsv() {
    if (!team.result) { toast('먼저 모둠을 짜 주세요'); return; }
    var blob = new Blob([teamCsvText()], { type: 'text/csv;charset=utf-8' });
    var ok = downloadBlob(teamFileBase() + '.csv', blob);
    toast(ok ? 'CSV 파일을 저장했어요 (엑셀에서 한글 안 깨져요)' : 'CSV 다운로드가 막혔어요');
  }
  function roundRectPath(x, px, py, w, h, r) {
    x.beginPath();
    if (x.roundRect) { x.roundRect(px, py, w, h, r); return; }
    x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath();
  }
  function buildTeamCanvas() {
    if (!team.result || !team.result.length) return null;
    var c = activeClass(), groups = team.result, G = groups.length;
    var withNames = teamHasNames();
    var ncol = G <= 3 ? G : (G <= 4 ? 2 : (G <= 6 ? 3 : 4));
    var nrow = Math.ceil(G / ncol);
    var W = 2400, pad = 90, gap = 36, headH = 250;
    var maxN = Math.max.apply(null, groups.map(function (a) { return a.length; }));
    var colW = Math.floor((W - pad * 2 - gap * (ncol - 1)) / ncol);
    var lineH = withNames ? 64 : 76, fontSize = withNames ? 40 : 54;
    var cardHead = 96, cardPad = 28;
    var cardH = cardHead + maxN * lineH + cardPad * 2;
    var H = headH + nrow * cardH + Math.max(0, nrow - 1) * gap + pad;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    var FONT = "'Pretendard Variable',Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
    x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    x.font = '700 36px ' + FONT; x.fillStyle = '#6b7280';
    x.fillText((state.lesson.subject || '') + ' · ' + (state.lesson.title || ''), pad, 84);
    x.fillStyle = '#111114'; x.font = '900 96px ' + FONT;
    x.fillText((c ? c.name : '') + ' 모둠 배정', pad, 192);
    x.textAlign = 'right'; x.font = '800 42px ' + FONT; x.fillStyle = '#374151';
    x.fillText(fmtDate() + ' · ' + team.total + '명 → ' + G + '모둠', W - pad, 186);
    x.textAlign = 'left';
    for (var g = 0; g < G; g++) {
      var cx = pad + (g % ncol) * (colW + gap), cy = headH + Math.floor(g / ncol) * (cardH + gap);
      var col = TEAM_COLS[g % TEAM_COLS.length];
      x.fillStyle = '#f4f5f7'; roundRectPath(x, cx, cy, colW, cardH, 28); x.fill();
      x.save(); roundRectPath(x, cx, cy, colW, cardH, 28); x.clip();
      x.fillStyle = col; x.fillRect(cx, cy, colW, cardHead); x.restore();
      x.fillStyle = '#ffffff'; x.font = '900 54px ' + FONT;
      x.fillText((g + 1) + '모둠', cx + cardPad + 4, cy + 68);
      x.textAlign = 'right'; x.font = '800 38px ' + FONT;
      x.fillText(groups[g].length + '명', cx + colW - cardPad - 4, cy + 66); x.textAlign = 'left';
      var arr = groups[g].slice().sort(function (a, b) { return a - b; });
      for (var k = 0; k < arr.length; k++) {
        var n = arr[k], ty = cy + cardHead + cardPad + 46 + k * lineH;
        x.fillStyle = '#111114'; x.font = '800 ' + fontSize + 'px ' + FONT;
        x.fillText(withNames ? (pad2(n) + '  ' + nameOfNum(n)) : pad2(n), cx + cardPad + 6, ty);
      }
    }
    x.fillStyle = '#9ca3af'; x.font = '600 30px ' + FONT;
    x.fillText('수업 도구 · 모둠 배정표', pad, H - 34);
    return cv;
  }
  function saveTeamPng() {
    if (!team.result) { toast('먼저 모둠을 짜 주세요'); return; }
    var cv = buildTeamCanvas(); if (!cv) return;
    var fname = teamFileBase() + '.png', url = '';
    try { url = cv.toDataURL('image/png'); } catch (e) { toast('이미지를 만들지 못했어요'); return; }
    downloadBlob(fname, url);
    openModal({
      title: '모둠 배정표 이미지 (PNG)',
      body: '<img class="qi-imgprev" id="qi-team-pngimg" src="' + url + '" alt="모둠 배정표 미리보기"><p class="qi-hint" style="margin-top:8px">내려받기가 막히면 이 그림을 길게 눌러(또는 오른쪽 클릭) 저장해도 돼요. 파일 이름: ' + esc(fname) + ' · ' + cv.width + '×' + cv.height + 'px</p>',
      buttons: [
        { label: '닫기', cls: 'ghost', close: true },
        { label: '⬇ 이미지 다시 저장', cls: 'primary', id: 'qi-team-pngdl', act: 'dl' }
      ],
      actions: { dl: function () { downloadBlob(fname, url); toast('이미지 저장을 다시 시도했어요'); } }
    });
  }
  function buildPrintHtml() {
    var c = activeClass(), withNames = teamHasNames();
    return '<h1>' + esc((c ? c.name : '') + ' 모둠 배정') + '</h1>' +
      '<div class="qi-pmeta">' + esc((state.lesson.subject || '') + ' · ' + (state.lesson.title || '') + ' · ' + fmtDate() + ' · ' + team.total + '명 → ' + team.result.length + '모둠') + '</div>' +
      '<div class="qi-pgrid">' + team.result.map(function (arr, i) {
        var list = arr.slice().sort(function (a, b) { return a - b; }).map(function (n) { return esc(withNames ? studentLabelFull(n) : String(n)); }).join(' &nbsp;·&nbsp; ');
        return '<div class="qi-pcard"><h2>' + (i + 1) + '모둠 (' + arr.length + '명)</h2><div>' + list + '</div></div>';
      }).join('') + '</div>';
  }
  function printTeam() {
    if (!team.result) { toast('먼저 모둠을 짜 주세요'); return; }
    var pr = $('#qi2-print'); pr.innerHTML = buildPrintHtml();
    document.body.classList.add('qi2-printing');
    toast('인쇄 창이 열려요 (A4)');
    try { window.print(); } catch (e) {}
    setTimeout(function () { document.body.classList.remove('qi2-printing'); }, 900);
  }

  /* ================================================================ v2.1: 수업자료 수정 */
  function openMatEdit(idx) {
    var m = state.materials[idx]; if (!m) return;
    var types = [['image', '이미지'], ['pdf', 'PDF'], ['drive', '드라이브 슬라이드'], ['link', '웹 링크']];
    var html = '<div class="qi-mform">' +
      '<label>이름 <input class="qi-in" id="qi-me-name" maxlength="80" value="' + esc(m.name) + '"></label>' +
      '<label>주소(URL) <input class="qi-in" id="qi-me-url" value="' + esc(m.url) + '"></label>' +
      '<div class="qi-mrow">' +
      '<label>종류 <select class="qi-in" id="qi-me-type">' + types.map(function (t) { return '<option value="' + t[0] + '"' + (t[0] === m.type ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select></label>' +
      '<label>보이는 범위 <select class="qi-in" id="qi-me-scope"><option value="lesson"' + (m.scope === 'lesson' ? ' selected' : '') + '>자주 쓰는 자료</option><option value="all"' + (m.scope === 'all' ? ' selected' : '') + '>그 밖의 자료</option></select></label>' +
      '</div><p class="qi-hint">저장하면 이 기기의 자료 카드에 바로 반영돼요.</p><div class="qi-merr" id="qi-modal-err"></div></div>';
    openModal({
      title: '수업자료 수정', body: html,
      buttons: [{ label: '취소', cls: 'ghost', close: true }, { label: '저장', cls: 'primary', id: 'qi-me-save', act: 'save' }],
      actions: { save: function () { saveMatForm(m.id); } }
    });
  }
  function saveMatForm(id) {
    var name = (($('#qi-me-name') && $('#qi-me-name').value) || '').trim();
    var url = (($('#qi-me-url') && $('#qi-me-url').value) || '').trim();
    if (!url) { modalErr('주소(URL)를 넣어 주세요.'); return; }
    if (!/^([a-z][a-z0-9+.-]*:|\/|\.\.?\/)/i.test(url)) url = 'https://' + url;
    var meta = matMeta[id] || (matMeta[id] = {});
    meta.name = name || hostOf(url); meta.url = url;
    meta.type = ($('#qi-me-type') && $('#qi-me-type').value) || 'link';
    meta.scope = ($('#qi-me-scope') && $('#qi-me-scope').value) === 'all' ? 'all' : 'lesson';
    saveMatMeta(); closeModal(); applyData(); toast('수업자료를 고쳤어요');
  }
  function archiveMat(idx) {
    var m = state.materials[idx]; if (!m) return;
    var meta = matMeta[m.id] || (matMeta[m.id] = {});
    meta.archived = !m.archived;
    saveMatMeta(); applyData(); toast(m.archived ? '보관을 풀었어요' : '보관함으로 옮겼어요');
  }
  function deleteMat(idx) {
    var m = state.materials[idx]; if (!m) return;
    if (m.custom) state.customMats = state.customMats.filter(function (x) { return x.id !== m.id; });
    if (matMeta[m.id]) { matMeta[m.id].deleted = true; }
    matArmed = ''; clearTimeout(matArmedT);
    lsSet(K.mats, state.customMats); saveMatMeta(); applyData(); toast('수업자료를 삭제했어요');
  }
  function pinMat(idx) {
    var m = state.materials[idx]; if (!m) return;
    var meta = matMeta[m.id] || (matMeta[m.id] = {});
    meta.pinned = !m.pinned;
    saveMatMeta(); applyData(); toast(m.pinned ? '고정을 풀었어요' : '★ 고정했어요 — 「자주 쓰는 자료」에 항상 보여요');
  }

  /* ---------------------------------------------------------------- 레이어 열기/닫기 */
  function anyLayerOpen() {
    return L['qi2-overlay'].classList.contains('on') || L['qi2-a4'].classList.contains('on') || L['qi2-a4view'].classList.contains('on') ||
      L['qi2-player'].classList.contains('on') || L['qi2-viewer'].classList.contains('on') ||
      L['qi2-zoom'].classList.contains('on') || L['qi2-big'].classList.contains('on') || L['qi2-modal'].classList.contains('on');
  }
  function setTab(name) {
    state.tab = name;
    $$('.qi-tab', L['qi2-overlay']).forEach(function (b) {
      var on = b.dataset.qiTab === name;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.qi-panel', L['qi2-overlay']).forEach(function (p) { p.classList.toggle('on', p.dataset.qiPanel === name); });
    var body = $('#qi-body'); if (body) body.scrollTop = 0;
  }
  function openMain(tab) {
    if (tab) state.tab = tab;
    setTab(state.tab || 'notice');
    L['qi2-overlay'].classList.add('on');
    try { L['qi2-overlay'].focus({ preventScroll: true }); } catch (e) {}
  }
  function closeMain() { L['qi2-overlay'].classList.remove('on'); }
  function openA4() {
    renderA4();
    L['qi2-a4'].classList.add('on');
    try { L['qi2-a4'].focus({ preventScroll: true }); } catch (e) {}
  }
  function closeA4() { closeA4View(true); L['qi2-a4'].classList.remove('on'); }

  /* ---- A4 인페이지 뷰어 (피클 미니앱: 새 탭이 막히므로 화면 안 iframe) ---- */
  var a4v = { ver: null, aud: 'student' };
  function a4vInfo(ver) {
    for (var i = 0; i < A4_VERSIONS.length; i++) if (A4_VERSIONS[i].ver === ver) return A4_VERSIONS[i];
    return null;
  }
  function a4vFrameDoc() {
    var fr = document.getElementById('qi-a4v-frame');
    try { return (fr && fr.contentDocument) || null; } catch (e) { return null; }
  }
  function a4vSync() {
    var doc = a4vFrameDoc(); if (!doc || !doc.documentElement) return;
    var de = doc.documentElement;
    var a = de.getAttribute('data-aud') || de.getAttribute('data-audience') || '';
    if (a !== 'student' && a !== 'teacher') return;
    a4v.aud = a;
    $$('#qi2-a4view [data-qi-a4v-aud]').forEach(function (b) {
      var on = b.dataset.qiA4vAud === a;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function a4vSetAud(a) {
    a = (a === 'teacher') ? 'teacher' : 'student';
    var doc = a4vFrameDoc();
    if (doc) {
      try {
        if (typeof doc.defaultView.__setAud === 'function') doc.defaultView.__setAud(a);
        else {
          var btn = doc.querySelector('[data-aud-btn="' + a + '"], [data-aud="' + a + '"]');
          if (btn) btn.click();
        }
      } catch (e) {}
    }
    a4v.aud = a;
    a4vSync();
  }
  function openA4View(ver) {
    var v = a4vInfo(ver); if (!v) return;
    a4v.ver = v.ver; a4v.aud = 'student';
    $('#qi-a4v-sub').textContent = 'A4 학습지 · ' + v.no + ' ' + v.name;
    $('#qi-a4v-name').textContent = A4_LABEL + ' · ' + v.name;
    var fr = document.getElementById('qi-a4v-frame');
    fr.onload = function () {
      var doc = a4vFrameDoc();
      if (doc && !doc.__qiA4Hook) {
        doc.__qiA4Hook = 1;
        /* 안쪽 페이지에서 학생용/교사용을 직접 눌러도 위쪽 토글이 따라오게 */
        doc.addEventListener('click', function () { setTimeout(a4vSync, 0); });
      }
      a4vSync();
      a4vSetAud('student');
    };
    fr.removeAttribute('srcdoc'); fr.src = new URL(v.file, A4_BASE).href;
    L['qi2-a4view'].classList.add('on');
    try { L['qi2-a4view'].focus({ preventScroll: true }); } catch (e) {}
  }
  function closeA4View(silent) {
    if (!L['qi2-a4view'].classList.contains('on')) return;
    L['qi2-a4view'].classList.remove('on');
    var fr = document.getElementById('qi-a4v-frame');
    if (fr) { fr.onload = null; if (!silent) { fr.removeAttribute('srcdoc'); fr.src = 'about:blank'; } }
    a4v.ver = null;
  }

  /* ---- 확대(줌) ---- */
  function openZoom(html, cap) {
    $('#qi-zoom-cap').textContent = cap || '크게 보기';
    $('#qi-zoom-main').innerHTML = html;
    L['qi2-zoom'].classList.add('on');
  }
  function closeZoom() { L['qi2-zoom'].classList.remove('on'); }
  function zoomNotice(i) {
    var n = state.notices[i]; if (!n) return;
    var lines = Array.isArray(n.body) ? n.body : String(n.body || '').split(/\r?\n/).filter(Boolean);
    openZoom('<div class="qi-zlab ' + esc(n.tone || 'blue') + '">' + esc(n.label || '안내') + '</div>' +
      '<div class="qi-ztitle">' + esc(n.title || '') + '</div>' +
      '<div class="qi-zbody">' + lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') + '</div>' +
      '<div class="qi-zhint">아무 곳이나 누르면 돌아가요 · Esc 닫기</div>', '안내 카드 · 크게 보기');
  }
  function zoomBadges() {
    var on = state.badges.filter(function (b) { return b.on; });
    if (!on.length) { openZoom('<div class="qi-ztitle">켜 둔 입실 배지가 없어요</div><div class="qi-zhint">배지의 스위치를 켜면 여기에 크게 나와요 · 아무 곳이나 누르면 돌아가요</div>', '입실 안내 · 크게 보기'); return; }
    openZoom('<div class="qi-zlab blue">오늘 준비</div><div class="qi-zbadges">' +
      on.map(function (b) { return '<div class="qi-zbadge"><i>' + esc(b.icon) + '</i><b>' + esc(b.text) + '</b></div>'; }).join('') +
      '</div><div class="qi-zhint">아무 곳이나 누르면 돌아가요 · Esc 닫기</div>', '입실 안내 · 크게 보기');
  }

  /* ---- 영상 플레이어 ---- */
  function openPlayer(v) {
    if (!v) return;
    state.playing = v; state.previewMode = true; /* 체험판: 먼저 미리보기 카드, 「영상으로 보기」를 눌러야 임베드 */
    $('#qi-pname').textContent = v.title || '유튜브 영상';
    var open = $('#qi-popen'); if (open) open.href = v.url || ('https://www.youtube.com/watch?v=' + v.yt);
    renderPlayer();
    L['qi2-player'].classList.add('on');
  }
  function closePlayer() { L['qi2-player'].classList.remove('on'); }
  function renderPlayer() {
    var v = state.playing; if (!v) return;
    var yt = v.yt || (parseYouTube(v.url) || {}).id;
    var embed = v.embed || (yt ? ('https://www.youtube-nocookie.com/embed/' + yt + '?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3') : '');
    var stage = $('#qi-pstage'); if (!stage) return;
    var offline = (typeof navigator !== 'undefined' && navigator.onLine === false);
    var showPoster = state.previewMode || offline || !embed;
    var tg = $('#qi-ptoggle'); if (tg) tg.textContent = showPoster ? '영상으로 보기' : '미리보기 카드로 보기';
    if (showPoster) {
      var pth = (yt && LOCAL_THUMBS[yt]) ? new URL(LOCAL_THUMBS[yt], BASE).href : '';
      stage.innerHTML = '<div class="qi-poster">' + (pth ? '<img src="' + esc(pth) + '" alt="영상 미리보기">' : '<div class="qi-poster-ph" aria-hidden="true">▶</div>') + '<p>' +
        (offline ? '인터넷이 연결되지 않아 깔끔한 미리보기 카드로 보여요.' : '미리보기 카드예요. 「영상으로 보기」를 누르면 플레이어가 열려요. (피클 미니앱 체험판은 외부 인터넷이 막혀 영상이 재생되지 않아요.)') + '</p></div>';
    } else {
      stage.innerHTML = '<div class="qi-playercol"><div class="qi-frame"><iframe src="' + esc(embed) + '" title="' + esc(v.title || '유튜브 영상') +
        '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
        '<div class="qi-pnote">영상이 안 나오면 인터넷이 막힌 곳(피클 미니앱 체험판)이에요 — 위 「미리보기 카드로 보기」를 누르면 카드로 돌아와요.</div></div>';
    }
  }

  /* ---- 내 수업자료 뷰어 ---- */
  function openViewer(m) {
    if (!m) return;
    state.viewing = m;
    var url = absUrl(m.url);
    var tag = $('#qi-view-tag'); tag.textContent = MAT_LABEL[m.type] || 'LINK'; tag.className = 'qi-mtag ' + m.type;
    $('#qi-view-name').textContent = m.name || '';
    $('#qi-view-open').href = url;
    var body = $('#qi-view-body');
    if (m.type === 'image') body.innerHTML = '<img src="' + esc(url) + '" alt="' + esc(m.name || '') + '">';
    else if (m.type === 'pdf') body.innerHTML = '<iframe src="' + esc(url) + '" title="' + esc(m.name || 'PDF') + '"></iframe>';
    else if (m.type === 'drive') body.innerHTML = '<iframe src="' + esc(driveViewUrl(url)) + '" title="' + esc(m.name || '드라이브 슬라이드') + '" allowfullscreen></iframe>';
    else body.innerHTML = '<iframe src="' + esc(url) + '" title="' + esc(m.name || '링크') + '" allowfullscreen></iframe>';
    L['qi2-viewer'].classList.add('on');
  }
  function closeViewer() { L['qi2-viewer'].classList.remove('on'); $('#qi-view-body').innerHTML = ''; state.viewing = null; }

  /* ---- A4 4종: notes/<단원>-N/ ---- */
  var A4_VERSIONS = [['basic', '①', '기본형 · 학생용', '컬러 2쪽 — 문제'], ['basic-teacher', '②', '기본형 · 교사용', '컬러 2쪽 — 정답과 풀이'],
    ['hw-blank', '③', '손글씨 · 빈칸용', '2쪽 — 빈칸을 채우며 정리'], ['hw-full', '④', '손글씨 · 완성본', '2쪽 — 정답이 적힌 소장용 노트']].map(function (a) {
    return { ver: a[0], no: a[1], name: a[2], desc: a[3], file: A4_UNIT + '-' + A4_N + '/' + a[0] + '.html', thumb: A4_UNIT + '-' + A4_N + '/' + a[0] + '-1.jpg' };
  });
  function renderA4() {
    var head = $('#qi2-a4 .qi-title small'); if (head) head.textContent = 'A4 학습지 · ' + A4_LABEL;
    var box = $('#qi-a4-grid'); if (!box) return;
    box.innerHTML = A4_VERSIONS.map(function (v) {
      var thumb = new URL(v.thumb, A4_BASE).href;
      return '<button type="button" class="qi-a4card" data-ver="' + v.ver + '" data-qi-a4open="' + v.ver + '" aria-label="' + esc(v.name) + ' 화면 안에서 열기">' +
        '<span class="qi-a4thumb"><img src="' + esc(thumb) + '" alt="' + esc(v.name) + ' 1쪽 미리보기" loading="lazy"></span>' +
        '<span class="qi-a4info"><span class="qi-a4no">' + v.no + '</span>' +
        '<span class="qi-a4name">' + esc(v.name) + '</span>' +
        '<span class="qi-a4desc">' + esc(v.desc) + '</span>' +
        '<span class="qi-a4open">화면 안에서 열기 →</span></span></button>';
    }).join('');
    $$('.qi-a4thumb img', box).forEach(function (img) {
      img.addEventListener('error', function () {
        var p = img.parentNode; p.style.background = '#2a2a2e'; img.remove();
        p.insertAdjacentHTML('beforeend', '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8e8e93;font-weight:700;font-size:15px">미리보기 없음</span>');
      });
    });
  }

  /* ---------------------------------------------------------------- 이벤트 */
  function bindEvents() {
    var main = L['qi2-overlay'], a4 = L['qi2-a4'], a4view = L['qi2-a4view'], zoom = L['qi2-zoom'], player = L['qi2-player'], viewer = L['qi2-viewer'];
    [main, a4, a4view, zoom, player, viewer].forEach(function (el) {
      el.addEventListener('contextmenu', function (e) { e.stopPropagation(); });
    });
    L['qi2-big'].addEventListener('contextmenu', function (e) { e.stopPropagation(); });
    L['qi2-modal'].addEventListener('contextmenu', function (e) { e.stopPropagation(); });

    /* v2.1: 모달 닫기 · 바깥 누르면 닫기 */
    $('#qi-modal-x').addEventListener('click', closeModal);
    L['qi2-modal'].addEventListener('click', function (e) { if (e.target === L['qi2-modal']) closeModal(); });
    /* v2.1: 전자칠판 크게 띄우기 안에서 핵심 조작 */
    $('#qi-big-close').addEventListener('click', closeBig);
    L['qi2-big'].addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-qi-bigpick]'))) { roll(b.dataset.qiBigpick); return; }
      if ((b = e.target.closest('[data-qi-bigreset]'))) { resetPick(); return; }
      if ((b = e.target.closest('[data-qi-rmode]'))) { setRosterMode(b.dataset.qiRmode); return; }
      if ((b = e.target.closest('[data-qi-bscore]'))) {
        var i = +b.dataset.qiBscore, d = +b.dataset.d;
        score.scores[i] = Math.max(0, (score.scores[i] || 0) + d);
        saveScore(); renderScore(); return;
      }
      if ((b = e.target.closest('[data-qi-bigscorereset]'))) {
        score.scores = score.scores.map(function () { return 0; }); saveScore(); renderScore(); return;
      }
      if ((b = e.target.closest('[data-qi-bigteam]'))) {
        if (b.dataset.qiBigteam === 'make' || b.dataset.qiBigteam === 'again') makeTeams();
        return;
      }
    });

    /* 닫기 */
    $('#qi-close').addEventListener('click', closeMain);
    $('#qi-a4-close').addEventListener('click', closeA4);
    /* A4 5판: 카드 클릭 → 화면 안 뷰어 · 돌아가기/닫기/학생용·교사용 */
    a4.addEventListener('click', function (e) {
      var c = e.target.closest('[data-qi-a4open]');
      if (c) { e.preventDefault(); openA4View(c.dataset.qiA4open); }
    });
    $('#qi-a4v-back').addEventListener('click', function () { closeA4View(); });
    $('#qi-a4v-close').addEventListener('click', function () { closeA4View(true); closeA4(); });
    a4view.addEventListener('click', function (e) {
      var b = e.target.closest('[data-qi-a4v-aud]');
      if (b) a4vSetAud(b.dataset.qiA4vAud);
    });
    $('#qi-player-close').addEventListener('click', closePlayer);
    $('#qi-view-close').addEventListener('click', closeViewer);
    $('#qi-zoom-close').addEventListener('click', function (e) { e.stopPropagation(); closeZoom(); });
    zoom.addEventListener('click', function () { closeZoom(); });

    /* 탭 */
    main.addEventListener('click', function (e) {
      var tb = e.target.closest('[data-qi-tab]');
      if (tb) { setTab(tb.dataset.qiTab); return; }
    });

    /* 탭1: 배지 */
    main.addEventListener('click', function (e) {
      var sw = e.target.closest('[data-qi-badge-sw]');
      if (sw) {
        var id = sw.dataset.qiBadgeSw;
        var b = state.badges.filter(function (x) { return x.id === id; })[0]; if (!b) return;
        b.on = !b.on;
        state.badgeOv[id] = Object.assign({}, state.badgeOv[id] || {}, { on: b.on });
        saveBadgeOv(); renderBadges();
        return;
      }
      var nc = e.target.closest('[data-qi-notice]');
      if (nc) { zoomNotice(+nc.dataset.qiNotice); return; }
    });
    main.addEventListener('input', function (e) {
      var bi = e.target.closest('[data-qi-badge-text]');
      if (bi) {
        var id = bi.dataset.qiBadgeText;
        var b = state.badges.filter(function (x) { return x.id === id; })[0]; if (!b) return;
        b.text = bi.value;
        state.badgeOv[id] = Object.assign({}, state.badgeOv[id] || {}, { text: bi.value });
        saveBadgeOv();
        var sw = main.querySelector('[data-qi-badge-sw="' + id + '"]');
        if (sw) sw.setAttribute('aria-label', bi.value + ' 배지 ' + (b.on ? '끄기' : '켜기'));
      }
    });
    main.addEventListener('keydown', function (e) {
      var bi = e.target.closest && e.target.closest('[data-qi-badge-text]');
      if (bi && (e.key === 'Enter' || e.key === 'Escape')) { bi.blur(); }
    });
    $('#qi-badge-show').addEventListener('click', zoomBadges);

    /* 탭2: 영상 */
    $('#qi-video-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('#qi-video-url'), msg = $('#qi-video-msg');
      var txt = inp.value.trim();
      if (!txt) { msg.textContent = '유튜브 주소를 붙여넣어 주세요.'; msg.className = 'qi-stat err'; inp.focus(); return; }
      var yt = parseYouTube(txt);
      if (!yt) { msg.textContent = '유튜브 주소가 아니에요. youtube.com/watch?v=… · youtu.be/… · shorts/… 주소를 넣어 주세요.'; msg.className = 'qi-stat err'; return; }
      var exist = state.videos.filter(function (v) { return (v.yt || (parseYouTube(v.url) || {}).id) === yt.id; })[0];
      var v;
      if (exist) { v = exist; }
      else {
        v = { id: yt.id, yt: yt.id, title: '붙여넣은 영상', sub: 'youtube.com', url: yt.url, embed: yt.embed, custom: true };
        state.customVideos.push({ id: yt.id, title: v.title, sub: v.sub, url: yt.url });
        lsSet(K.videos, state.customVideos);
        applyData();
      }
      msg.textContent = ''; msg.className = 'qi-stat';
      inp.value = '';
      openPlayer(v);
      /* 제목을 유튜브 oEmbed 에서 가져와 조용히 채운다 (실패해도 그대로) */
      if (v.title === '붙여넣은 영상') {
        fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(v.url))
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) {
            if (!j || !j.title) return;
            v.title = j.title; v.sub = j.author_name || 'youtube.com';
            var cv = state.customVideos.filter(function (x) { return x.id === yt.id; })[0];
            if (cv) { cv.title = v.title; cv.sub = v.sub; lsSet(K.videos, state.customVideos); }
            var dv = state.videos.filter(function (x) { return x.id === yt.id; })[0];
            if (dv) { dv.title = v.title; dv.sub = v.sub; }
            if (state.playing === v) $('#qi-pname').textContent = v.title;
            renderVideos();
          }).catch(function () {});
      }
    });
    main.addEventListener('click', function (e) {
      var del = e.target.closest('[data-qi-vdel]');
      if (del) {
        e.stopPropagation();
        var v = state.videos[+del.dataset.qiVdel]; if (!v) return;
        state.customVideos = state.customVideos.filter(function (x) { return x.id !== v.id; });
        lsSet(K.videos, state.customVideos);
        applyData();
        return;
      }
      var vc = e.target.closest('[data-qi-video]');
      if (vc) { openPlayer(state.videos[+vc.dataset.qiVideo]); return; }
    });
    $('#qi-ptoggle').addEventListener('click', function () { state.previewMode = !state.previewMode; renderPlayer(); });

    /* 탭3: 뽑기 */
    $('#qi-pick-btn').addEventListener('click', function () { roll('num'); });
    $('#qi-pick-group-btn').addEventListener('click', function () { roll('grp'); });
    $('#qi-pick-reset').addEventListener('click', resetPick);
    $('#qi-pick-nodup').addEventListener('change', function (e) { pick.nodup = !!e.target.checked; savePick(); });
    main.addEventListener('click', function (e) {
      var st = e.target.closest('[data-qi-step]'); if (!st) return;
      var d = +st.dataset.d, key = st.dataset.qiStep;
      if (key === 'pickCount') { pick.count = clamp(pick.count + d, 1, 40); savePick(); $('#qi-pick-count').value = pick.count; }
      else if (key === 'pickGroups') { pick.groups = clamp(pick.groups + d, 1, 12); savePick(); $('#qi-pick-groups').value = pick.groups; }
      else if (key === 'teamTotal') { team.total = clamp(team.total + d, 1, 60); saveTeam(); $('#qi-team-total').value = team.total; }
      else if (key === 'teamGroups') { team.groups = clamp(team.groups + d, 1, 12); saveTeam(); $('#qi-team-groups').value = team.groups; }
    });
    $('#qi-pick-count').addEventListener('change', function (e) { pick.count = clamp(e.target.value, 1, 40); e.target.value = pick.count; savePick(); });
    $('#qi-pick-groups').addEventListener('change', function (e) { pick.groups = clamp(e.target.value, 1, 12); e.target.value = pick.groups; savePick(); });

    /* 탭3: 점수판 */
    main.addEventListener('click', function (e) {
      var b = e.target.closest('[data-qi-score]'); if (!b) return;
      var i = +b.dataset.qiScore, d = +b.dataset.d;
      score.scores[i] = Math.max(0, (score.scores[i] || 0) + d);
      saveScore(); renderScore();
    });
    $('#qi-score-inc').addEventListener('click', function () { setScoreCount(score.count + 1); });
    $('#qi-score-dec').addEventListener('click', function () { setScoreCount(score.count - 1); });
    $('#qi-score-count').addEventListener('change', function (e) { setScoreCount(e.target.value); });
    $('#qi-score-reset').addEventListener('click', function () { score.scores = score.scores.map(function () { return 0; }); saveScore(); renderScore(); });

    /* 탭3: 모둠 짜기 */
    $('#qi-team-make').addEventListener('click', makeTeams);
    $('#qi-team-again').addEventListener('click', makeTeams);
    $('#qi-team-total').addEventListener('change', function (e) { team.total = clamp(e.target.value, 1, 60); e.target.value = team.total; saveTeam(); });
    $('#qi-team-groups').addEventListener('change', function (e) { team.groups = clamp(e.target.value, 1, 12); e.target.value = team.groups; saveTeam(); });

    /* 탭4: 시트·자료 */
    $('#qi-sheet-save').addEventListener('click', function () {
      var u = normalizeSheetUrl($('#qi-sheet-url').value);
      if (!u) { setSheetStat('주소를 먼저 넣어 주세요.', 'err'); return; }
      loadSheet(u);
    });
    $('#qi-sheet-clear').addEventListener('click', function () {
      try { localStorage.removeItem(K.sheet); } catch (e) {}
      $('#qi-sheet-url').value = '';
      state.sheet = null; state.source = state.base ? 'file' : 'fallback';
      applyData(); setSheetStat(sourceLabel());
    });
    $('#qi-mat-add').addEventListener('click', function () {
      var type = $('#qi-mat-type').value, name = $('#qi-mat-name').value.trim(), url = $('#qi-mat-url').value.trim();
      var msg = $('#qi-mat-msg');
      if (!url) { msg.textContent = '주소(URL)를 넣어 주세요.'; msg.className = 'qi-stat err'; $('#qi-mat-url').focus(); return; }
      if (!/^([a-z][a-z0-9+.-]*:|\/|\.\.?\/)/i.test(url)) url = 'https://' + url;
      var id = 'u' + Date.now().toString(36) + rnd(1000);
      var scopeEl = $('#qi-mat-scope'), scope = (scopeEl && scopeEl.value === 'all') ? 'all' : 'lesson';
      state.customMats.push({ id: id, type: type, name: name || hostOf(url), url: url });
      matMeta[id] = { scope: scope };
      lsSet(K.mats, state.customMats); saveMatMeta();
      msg.textContent = (scope === 'all' ? '그 밖의 자료로' : '자주 쓰는 자료로') + ' 추가했어요. 바로 열어 볼게요.'; msg.className = 'qi-stat ok';
      $('#qi-mat-name').value = ''; $('#qi-mat-url').value = '';
      applyData();
      var idx = state.materials.map(function (m) { return m.id; }).indexOf(id);
      if (idx >= 0) openViewer(state.materials[idx]);
    });
    main.addEventListener('click', function (e) {
      var op = e.target.closest('[data-qi-matopen]');
      if (op) { openViewer(state.materials[+op.dataset.qiMatopen]); return; }
    });

    /* ============ v2.1: 도구 탭 · 안내 카드 · 내 수업자료 ============ */
    main.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-qi-big]'))) { openBig(t.dataset.qiBig); return; }
      if ((t = e.target.closest('[data-qi-rmode]'))) { setRosterMode(t.dataset.qiRmode); return; }
      if ((t = e.target.closest('[data-qi-notice-edit]'))) { e.stopPropagation(); openNoticeEdit(+t.dataset.qiNoticeEdit); return; }
      if ((t = e.target.closest('[data-qi-notice-del]'))) {
        e.stopPropagation();
        if (!t.classList.contains('armed')) {
          $$('[data-qi-notice-del].armed', main).forEach(function (b) { b.classList.remove('armed'); b.textContent = '삭제'; });
          t.classList.add('armed'); t.textContent = '정말 삭제?';
          setTimeout(function () { if (t.isConnected && t.classList.contains('armed')) { t.classList.remove('armed'); t.textContent = '삭제'; } }, 4000);
        } else deleteNotice(+t.dataset.qiNoticeDel);
        return;
      }
      if ((t = e.target.closest('[data-qi-matpin]'))) { pinMat(+t.dataset.qiMatpin); return; }
      if ((t = e.target.closest('[data-qi-matedit]'))) { openMatEdit(+t.dataset.qiMatedit); return; }
      if ((t = e.target.closest('[data-qi-matarch]'))) { archiveMat(+t.dataset.qiMatarch); return; }
      if ((t = e.target.closest('[data-qi-matdel]'))) {
        var mi = +t.dataset.qiMatdel, mm = state.materials[mi]; if (!mm) return;
        if (matArmed !== mm.id) armMatDel(mm.id); else deleteMat(mi);
        return;
      }
      if ((t = e.target.closest('[data-qi-mfilter]'))) { state.matFilter = t.dataset.qiMfilter; renderMaterials(); return; }
      if ((t = e.target.closest('[data-qi-tsopen]'))) { openSavedTeam(t.dataset.qiTsopen); return; }
      if ((t = e.target.closest('[data-qi-tsdel]'))) {
        if (!t.classList.contains('armed')) {
          t.classList.add('armed'); t.textContent = '정말 삭제?';
          setTimeout(function () { if (t.isConnected && t.classList.contains('armed')) { t.classList.remove('armed'); t.textContent = '삭제'; } }, 4000);
        } else deleteSavedTeam(t.dataset.qiTsdel);
        return;
      }
    });

    /* v2.1: 명렬표 */
    $('#qi-roster-class').addEventListener('change', function (e) {
      roster.active = e.target.value; saveRoster(); renderRoster();
      var act = activeClass(), n = act ? act.students.length : 0;
      if (n) { syncCountsFromRoster(true); rosterMsg(act.name + ' 반 — ' + n + '명, 총 인원을 ' + n + '명으로 맞췄어요', 'ok'); }
      else rosterMsg(act.name + ' 반은 아직 비어 있어요. 파일을 올리거나 붙여넣어 주세요.', '');
    });
    $('#qi-roster-addcls').addEventListener('click', addRosterClass);
    $('#qi-roster-delcls').addEventListener('click', function () {
      var b = $('#qi-roster-delcls'); if (b.disabled) return;
      if (!b.classList.contains('armed')) {
        b.classList.add('armed'); b.textContent = '정말 삭제?';
        setTimeout(function () { if (b.isConnected && b.classList.contains('armed')) { b.classList.remove('armed'); b.textContent = '반 삭제'; } }, 3500);
      } else deleteRosterClass();
    });
    $('#qi-roster-demo').addEventListener('click', function () {
      var students = DEMO_NAMES.map(function (nm, i) { return { n: i + 1, name: nm }; });
      setClassStudents(students);
      var det = $('.qi-rlistdet'); if (det) det.open = true;
    });
    $('#qi-roster-file').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      handleRosterFile(f);
      try { e.target.value = ''; } catch (er) {}
    });
    $('#qi-roster-paste-btn').addEventListener('click', function () {
      var ta = $('#qi-roster-paste'), txt = ta ? ta.value : '';
      var students = parseRosterText(txt);
      if (!students.length) { rosterMsg('붙여넣은 내용에서 이름을 찾지 못했어요. 한 줄에 「번호,이름」 또는 이름만 있어야 해요.', 'err'); return; }
      if (ta) ta.value = '';
      setClassStudents(students);
      var det = $('.qi-rlistdet'); if (det) det.open = true;
    });
    $('#qi-roster-clear').addEventListener('click', clearRosterStudents);

    /* v2.1: 안내 카드 추가 · 모둠 배정 저장/출력 · 자료 검색 */
    $('#qi-notice-add').addEventListener('click', function () { openNoticeEdit(-1); });
    $('#qi-team-save').addEventListener('click', saveTeamAssignment);
    $('#qi-team-png').addEventListener('click', saveTeamPng);
    $('#qi-team-csv').addEventListener('click', saveTeamCsv);
    $('#qi-team-print').addEventListener('click', printTeam);
    $('#qi-mat-search').addEventListener('input', function (e) { state.matQuery = e.target.value; renderMaterials(); });
  }

  /* ---------------------------------------------------------------- 키보드 */
  var NAV_KEYS = { ArrowDown: 1, ArrowUp: 1, PageDown: 1, PageUp: 1, Home: 1, End: 1, ' ': 1 };
  function activeScroller() {
    if (L['qi2-modal'] && L['qi2-modal'].classList.contains('on')) return null;
    if (L['qi2-big'] && L['qi2-big'].classList.contains('on')) return null;
    if (L['qi2-zoom'] && L['qi2-zoom'].classList.contains('on')) return $('#qi-zoom-main');
    if (L['qi2-a4view'] && L['qi2-a4view'].classList.contains('on')) return null; /* iframe 안에서 스크롤 */
    if (L['qi2-a4'] && L['qi2-a4'].classList.contains('on')) return L['qi2-a4'].querySelector('.qi-a4body');
    if (L['qi2-overlay'] && L['qi2-overlay'].classList.contains('on')) return $('#qi-body');
    return null;
  }
  function bindKeys() {
    function isI(e) { return e.code === 'KeyI' || e.key === 'i' || e.key === 'I'; } /* 한글 자판에서도 */
    window.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key || '';
      var t = e.target;
      var zoomOn = L['qi2-zoom'].classList.contains('on'), viewOn = L['qi2-viewer'].classList.contains('on');
      var playOn = L['qi2-player'].classList.contains('on'), a4On = L['qi2-a4'].classList.contains('on');
      var a4vOn = L['qi2-a4view'].classList.contains('on');
      var mainOn = L['qi2-overlay'].classList.contains('on');
      var bigOn = L['qi2-big'].classList.contains('on'), modalOn = L['qi2-modal'].classList.contains('on');

      if (k === 'Escape') {
        if (modalOn) { e.preventDefault(); e.stopImmediatePropagation(); closeModal(); return; }
        if (bigOn) { e.preventDefault(); e.stopImmediatePropagation(); closeBig(); return; }
        if (zoomOn) { e.preventDefault(); e.stopImmediatePropagation(); closeZoom(); return; }
        if (viewOn) { e.preventDefault(); e.stopImmediatePropagation(); closeViewer(); return; }
        if (playOn) { e.preventDefault(); e.stopImmediatePropagation(); closePlayer(); return; }
        if (a4vOn) { e.preventDefault(); e.stopImmediatePropagation(); closeA4View(); return; } /* 뷰어 → 5판 목록 */
        if (a4On) { e.preventDefault(); e.stopImmediatePropagation(); closeA4(); return; }
        if (mainOn) { e.preventDefault(); e.stopImmediatePropagation(); closeMain(); return; }
        return;
      }
      if (!anyLayerOpen()) {
        /* 닫힌 상태: Q 로 끼워넣기 열기 (입력칸 포커스 중엔 무시) */
        if (isI(e) && !isTyping(t)) {
          e.preventDefault(); e.stopImmediatePropagation();
          openMain(state.tab || 'notice');
        }
        return;
      }
      /* 레이어가 떠 있는 동안: 아래 수업 화면 단축키(→, Space, T, O …)가 새지 않게 막는다 */
      var tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return; /* 입력칸: 글자는 그대로 */
      var inSelect = tag === 'SELECT';
      var inBtn = !!(t && t.closest && t.closest('button,a,label'));
      if (tag !== 'SELECT') e.stopImmediatePropagation();
      else { e.stopImmediatePropagation(); return; }
      if ((modalOn || bigOn) && isI(e)) { e.preventDefault(); return; }
      if (isI(e)) {
        if (mainOn && !zoomOn && !viewOn && !playOn && !a4On && !a4vOn) { e.preventDefault(); closeMain(); return; }
        if (a4vOn && !zoomOn && !viewOn && !playOn) { e.preventDefault(); closeA4View(); return; }
        if (a4On && !a4vOn && !zoomOn && !viewOn && !playOn) { e.preventDefault(); closeA4(); return; }
      }
      if (inBtn && (k === 'Enter' || k === ' ' || k === 'Spacebar')) return; /* 버튼 누르기는 살린다 */
      if (NAV_KEYS[k]) {
        e.preventDefault();
        var sc = activeScroller();
        if (sc) {
          var step = (k === 'PageDown' || k === ' ') ? sc.clientHeight * 0.8 : (k === 'PageUp' ? -sc.clientHeight * 0.8 : 0);
          if (k === 'ArrowDown') step = 70; else if (k === 'ArrowUp') step = -70;
          else if (k === 'Home') step = -1e7; else if (k === 'End') step = 1e7;
          sc.scrollTop += step;
        }
      }
    }, true);
  }

  /* ---------------------------------------------------------------- v2.1: 도구 패널 「전체 화면」은 항상 맨 아래 ---- */
  function pinFullscreenLast() {
    var tools = document.getElementById('tools'); if (!tools) return;
    var fsb = tools.querySelector('[data-act="fs"]'); if (!fsb) return;
    if (tools.lastElementChild !== fsb) tools.appendChild(fsb);
    if (/^전체\s+화면/.test(fsb.textContent || '')) fsb.textContent = '전체화면 (F)';
    fsb.dataset.qiFsPinned = '1';
  }
  function watchToolsOrder() {
    pinFullscreenLast();
    var tools = document.getElementById('tools');
    if (!tools) return;
    try {
      if (typeof MutationObserver !== 'undefined' && !tools.__qiMo) {
        tools.__qiMo = new MutationObserver(function () { pinFullscreenLast(); });
        tools.__qiMo.observe(tools, { childList: true, subtree: false });
      }
    } catch (e) {}
  }

  /* ---------------------------------------------------------------- 시작 */
  function init() {
    buildLayers();
    bindEvents();
    bindKeys();
    injectToolsMenu();
    watchToolsOrder();
    window.addEventListener('load', pinFullscreenLast);
    /* 저장된 시트 주소가 있으면 시트, 아니면 JSON 파일 */
    var savedSheet = ''; try { savedSheet = localStorage.getItem(K.sheet) || ''; } catch (e) {}
    var p = loadSample();
    if (savedSheet) p.then(function () { loadSheet(savedSheet); });
    /* 디버그·검수용 손잡이 */
    window.QI2 = {
      open: openMain, close: closeMain, a4: openA4, closeA4: closeA4, state: state, pick: pick, score: score, team: team,
      parseYouTube: parseYouTube, parseCSV: parseCSV, rowsToData: rowsToData, A4_BASE: A4_BASE, BASE: BASE,
      a4view: openA4View, closeA4View: closeA4View, a4vSetAud: a4vSetAud,
      roster: roster, noticeEdit: noticeEdit, matMeta: matMeta, teamsSaved: function () { return teamsSaved; },
      openBig: openBig, closeBig: closeBig, parseRosterText: parseRosterText, cellsToStudents: cellsToStudents,
      buildTeamCanvas: buildTeamCanvas, teamCsvText: teamCsvText, buildPrintHtml: buildPrintHtml,
      pinFullscreenLast: pinFullscreenLast, applyData: applyData, toast: toast
    };
    /* 모듈 스크립트(ink.js·live-tv.js·feedback.js)가 늦게 도구 메뉴에 단추를 더해도 「전체 화면」을 맨 아래로 */
    setTimeout(pinFullscreenLast, 300);
    setTimeout(pinFullscreenLast, 1200);
    setTimeout(pinFullscreenLast, 2500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
