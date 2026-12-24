// 생식과 유전 3차시 「체세포분열」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson3.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231c1';

export const LESSON_ID = 'repro-3';
export const LESSON_TITLE = '생식과 유전 3차시 · 체세포분열';

const OX = [{"t": "체세포분열 결과 만들어진 세포의 염색체 수는 원래 세포의 절반이다.", "a": false}, {"t": "체세포분열이 일어나기 전에 DNA가 복제된다.", "a": true}, {"t": "체세포분열이 일어나면 두 세포 가운데 하나는 원래 세포이다.", "a": false}, {"t": "동물 세포와 식물 세포는 세포질이 나누어지는 모습이 다르다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro3': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "세포가 나누어지기 전에 DNA의 양은?", "options": ["2배가 된다", "그대로이다"], "a": ["2배가 된다"]}, {"k": "B", "t": "염색체가 4개인 체세포가 나누어진 뒤, 한 세포의 염색체는?", "options": ["2개", "4개", "8개"], "a": ["4개"]}, {"k": "C", "t": "동물 세포와 식물 세포의 세포질이 나누어지는 모습은?", "options": ["서로 같다", "서로 다르다"], "a": ["서로 다르다"]}]},
  "sim-mitosis": {"type": "sim-rp-mitosis", "title": "탐구 · 염색체를 움직여 나누기", "guide": "버튼을 누르고 염색체를 끌어 세포 2개가 될 때까지 진행해요.", "target": {"text": "세포 2개가 될 때까지 진행하기"}, "ok": v => !!(v && v.n >= 5)},
  "sim-cyto": {"type": "sim-rp-cyto", "title": "탐구 · 동물 세포와 식물 세포", "guide": "노란 동그라미를 끌어 두 세포의 세포질을 나눠요.", "target": {"text": "두 세포 모두 나누기"}, "ok": v => !!(v && v.n >= 2)},
  "q-order": {"type": "choice", "title": "확인 문제 · 분열의 차례", "guide": "체세포분열에서 염색체가 행동하는 차례로 옳은 것은?", "choices": ["① 염색체가 나타남 → 가운데 배열 → 염색분체 분리 → 염색체가 풀어짐", "② 염색체가 나타남 → 염색분체 분리 → 가운데 배열 → 염색체가 풀어짐", "③ 가운데 배열 → 염색체가 나타남 → 염색분체 분리 → 염색체가 풀어짐", "④ 염색분체 분리 → 염색체가 나타남 → 가운데 배열 → 염색체가 풀어짐"], "a": 0},
  "q-num": {"type": "choice", "title": "확인 문제 · 염색체 수", "guide": "염색체가 46개인 사람의 체세포 1개가 체세포분열을 했어요. 옳은 것은?", "choices": ["① 23개인 딸세포 2개", "② 46개인 딸세포 2개", "③ 92개인 딸세포 1개", "④ 46개인 딸세포 4개"], "a": 1},
  "q-cyto": {"type": "choice", "title": "확인 문제 · 세포질", "guide": "세포 가운데에 판이 생겨 바깥쪽으로 자라면서 세포질이 나누어지는 세포가 있어요. 옳은 설명은?", "choices": ["① 동물 세포이고, 세포막이 안으로 잘록해진다", "② 식물 세포이고, 새로 생긴 판은 세포벽이 된다", "③ 동물 세포이고, 새로 생긴 판은 핵막이 된다", "④ 식물 세포이고, 세포벽이 안으로 잘록해진다"], "a": 1},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 분열하기 전에 DNA가 복제된다는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 두 가닥이 나뉘어도 염색체 수는 그대로라는 것을 알았어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 실제 세포에서도 이 모습이 보일까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
