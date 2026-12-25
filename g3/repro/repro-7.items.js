// 생식과 유전 7차시 「수정란이 개체가 되는 과정」에서 학생 기기로 보내는 활동과 정답 (g3/repro/tools/build_repro.py 가 g3/repro/src/lesson7.meta.json 으로 만듦)
import { makeGrade, makeScore } from '../../items-core.js?v=20261231z1';

export const LESSON_ID = 'repro-7';
export const LESSON_TITLE = '생식과 유전 7차시 · 수정란이 개체가 되는 과정';

const OX = [{"t": "수정란은 하나의 세포이다.", "a": true}, {"t": "수정란의 초기 세포분열이 진행될수록 세포 하나의 크기는 점점 커진다.", "a": false}, {"t": "정자와 난자가 합쳐진 수정란의 염색체 수는 부모의 체세포와 같다.", "a": true}, {"t": "수정란의 초기 세포분열은 체세포분열이다.", "a": true}];
export const ITEMS = {
  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },
  'predict-repro7': {"type": "predict", "title": "예상하기 · 어떻게 될까?", "guide": "카드마다 하나씩 골라 보세요.", "cards": [{"k": "A", "t": "사람의 정자와 난자가 합쳐진 수정란의 염색체 수는?", "options": ["23개", "46개"], "a": ["46개"]}, {"k": "B", "t": "수정란이 분열을 거듭하는 처음 시기에 세포 하나의 크기는?", "options": ["커진다", "작아진다"], "a": ["작아진다"]}, {"k": "C", "t": "그때 세포가 모인 덩어리 전체의 크기는?", "options": ["수정란과 거의 같다", "세포 수만큼 커진다"], "a": ["수정란과 거의 같다"]}]},
  "sim-cleave": {"type": "sim-rp-cleave", "title": "탐구 · 두 세포의 분열 비교하기", "guide": "노란 손잡이를 끌어 분열시키고 [지금 모습 적기]를 눌러요.", "target": {"text": "분열 1·2·3번 모습 적기"}, "ok": v => !!(v && v.n >= 3)},
  "sim-path": {"type": "sim-rp-path", "title": "탐구 · 난자 따라가기", "guide": "난자를 끌어 수란관을 따라 자궁 안쪽 벽까지 가요.", "target": {"text": "자궁 안쪽 벽까지 가기"}, "ok": v => !!(v && v.n >= 5)},
  "q-cleave": {"type": "choice", "title": "확인 문제 · 초기 분열", "guide": "수정란의 초기 세포분열(난할)에 대한 설명으로 옳은 것은?", "choices": ["① 분열할 때마다 염색체 수가 절반이 된다", "② 분열할 때마다 세포 하나의 크기가 커진다", "③ 세포 수는 늘고 세포 하나의 크기는 작아진다", "④ 덩어리 전체의 크기가 세포 수만큼 커진다"], "a": 2},
  "q-num": {"type": "choice", "title": "확인 문제 · 염색체 수", "guide": "사람의 수정란이 분열해 세포가 8개가 되었어요. 세포 하나에 들어 있는 염색체는 몇 개일까?", "choices": ["① 23개", "② 46개", "③ 92개", "④ 368개"], "a": 1},
  "q-order": {"type": "choice", "title": "확인 문제 · 과정의 순서", "guide": "사람이 태어나기까지의 과정을 순서대로 옳게 나열한 것은?", "choices": ["① 난할 → 수정 → 착상 → 출산", "② 수정 → 착상 → 난할 → 출산", "③ 착상 → 수정 → 난할 → 출산", "④ 수정 → 난할 → 착상 → 출산"], "a": 3},
  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },
  'exit': {"type": "exit", "title": "나가기 질문", "guide": "오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.", "fields": [{"k": "learn", "label": "오늘 새로 알게 된 것", "ph": "예) 수정되면 염색체 수가 다시 46개가 되는 것을 알았어요."}, {"k": "change", "label": "생각이 바뀐 점", "ph": "예) 처음 분열에서는 세포가 점점 작아진다는 것이 새로웠어요."}, {"k": "wonder", "label": "아직 궁금한 것", "ph": "예) 부모의 생김새는 어떤 규칙으로 전해질까요?"}]},
};
export const grade = makeGrade(ITEMS);
export const score = makeScore(ITEMS);
