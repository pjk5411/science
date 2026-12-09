// 학번 → 이름 (교실 화면에만 쓰는 이름 붙이기)
// - 학생은 학번만 보내고, 이름은 선생님 명렬표(선생님만 읽는 곳)에서 찾아 화면에만 보여 줌
// - 순위표 · 게임 등 TV에 학생을 띄울 때는 모두 who(학번)을 거침
// - 표시 방식: name(이름) · num(번호) · hide(숨김). 명렬표에서 '번호로 표시'한 학생은 늘 번호
import { db, collection, getDocs } from './live-common.js?v=20261209d';

const MODES = ['name', 'num', 'hide'];
export const MODE_LABEL = { name: '이름', num: '번호', hide: '숨김' };
let MAP = null, mode = MODES.includes(localStorage.getItem('sc.tvName')) ? localStorage.getItem('sc.tvName') : 'name';

const pad = (x) => String(x).padStart(2, '0');
function codesOf(r) { const out = [r.g + pad(r.c) + pad(r.n)]; if (r.c < 10) out.push(r.g + String(r.c) + pad(r.n)); if (r.sid) out.push(String(r.sid)); return out; }
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };

// 오늘이 들어 있는 학기의 명렬표 (없으면 가장 최근 학기)
export async function loadNames(uid) {
  try {
    const ts = (await getDocs(collection(db, 'teachers', uid, 'terms'))).docs.map((d) => ({ id: d.id, ...d.data() }));
    const t = today(), cur = ts.find((x) => x.start && x.end && x.start <= t && t <= x.end) || ts.sort((a, b) => String(b.start || b.id).localeCompare(String(a.start || a.id)))[0];
    const M = {};
    ((cur && cur.roster) || []).forEach((r) => codesOf(r).forEach((k) => { M[k] = r; }));
    Object.entries((cur && cur.alias) || {}).forEach(([w, c]) => { if (M[c]) M[w] = M[c]; });
    MAP = M;
  } catch (e) { MAP = {}; }
  return MAP;
}
export const getMode = () => mode;
export function nextMode() { mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length]; localStorage.setItem('sc.tvName', mode); return mode; }

// 화면에 띄울 이름. joinMode가 'name'인 수업(연수·행사)은 들어온 이름 그대로
export function who(sid, joinMode) {
  const s = String(sid == null ? '' : sid).trim();
  if (mode === 'hide') return '';
  if (joinMode === 'name') return s;
  const r = MAP && MAP[s];
  if (!r) return s;   // 명렬표에 없는 학번 (명렬표 올리기 전, 잘못 입력, 전입생)
  if (mode === 'num' || r.noName) return r.n + '번';
  return r.name;
}
