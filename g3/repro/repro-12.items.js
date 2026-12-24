// 생식과 유전 12차시 「가계도 분석」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson12.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231l1';

export const LESSON_ID = 'repro-12';
export const LESSON_TITLE = '생식과 유전 12차시 · 가계도 분석';

const OX = [{"t": "젖은 귀지인 부모 사이에서는 젖은 귀지인 자녀만 태어난다.", "a": false}, {"t": "마른 귀지인 사람의 유전자형은 겉모습만 보고 알 수 있다.", "a": true}, {"t": "젖은 귀지인 사람은 모두 유전자형이 같다.", "a": false}, {"t": "A형과 B형인 부모 사이에서 O형인 자녀가 태어날 수 있다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro12': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "젖은 귀지인 부부에게서 마른 귀지인 자녀가 태어날 수 있을까?", "options": ["있다", "없다"], "a": ["있다"]}, {"k": "B", "t": "마른 귀지인 부부에게서 젖은 귀지인 자녀가 태어날 수 있을까?", "options": ["있다", "없다"], "a": ["없다"]}, {"k": "C", "t": "귀지 상태가 같은 두 사람은 유전자형도 늘 같을까?", "options": ["늘 같다", "다를 수 있다"], "a": ["다를 수 있다"]}]},
  "sim-kids": {"type": "sim-rp-kids", "title": "탐구 · 부모와 자녀", "guide": "부부를 고르고 [자녀 20명 보기]를 눌러요. 세 쌍 넘게 살펴봐요.", "target": {"text": "세 쌍 넘게 살펴보기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-geno": {"type": "sim-rp-geno", "title": "해 보기 · 가족의 유전자형", "guide": "유전자형 카드를 가족에게 끌어 놓고 [확인하기]를 눌러요.", "target": {"text": "8명 모두 맞게 놓기"}, "ok": v => !!(v && v.n >= 8)},
  "sim-abo": {"type": "sim-rp-abo", "title": "탐구 · 혈액형 조합", "guide": "아버지와 어머니의 유전자형을 고르고 [자녀 조합 보기]를 눌러요. 네 가지 조합을 모두 살펴봐요.", "target": {"text": "네 가지 조합 살펴보기"}, "ok": v => !!(v && v.n >= 4)},
  "q-dom": {"type": "choice", "title": "확인 문제 · 우열 판단", "guide": "이 가족 하나만 보고도 귀지 상태의 <b>우열 관계</b>를 알 수 있는 것은?", "choices": ["① 젖은 × 마른 → 자녀 젖은", "② 젖은 × 젖은 → 자녀 마른", "③ 마른 × 마른 → 자녀 마른", "④ 젖은 × 젖은 → 자녀 젖은"], "a": 1},
  "q-geno": {"type": "choice", "title": "확인 문제 · 유전자형", "guide": "아버지는 젖은 귀지, 어머니는 마른 귀지이다. 두 사람 사이에서 태어난 <b>젖은 귀지</b> 자녀의 유전자형은?", "choices": ["① EE", "② Ee", "③ ee", "④ 알 수 없다"], "a": 1},
  "q-abo": {"type": "choice", "title": "확인 문제 · ABO식 혈액형", "guide": "유전자형이 AB인 사람과 OO인 사람 사이에서 태어날 수 있는 자녀의 혈액형은? (드문 예외는 생각하지 않아요.)", "choices": ["① AB형, O형", "② A형, B형", "③ A형, B형, AB형, O형", "④ O형"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 부모와 다른 형질의 자녀를 보면 우열 관계를 알 수 있다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 젖은 귀지라고 모두 EE는 아니라는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 유전자를 직접 분석하면 무엇을 더 알 수 있을까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
